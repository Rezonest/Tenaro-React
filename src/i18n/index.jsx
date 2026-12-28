import { createContext, Fragment, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import en from './en';
import pagesEn from './pages/en';

// Lightweight i18n, no libraries.
// - Menus, Home, maps and Contact: flat dictionaries in this folder (en.js is the source of truth).
//   t(key, vars) looks up the active language, falls back to English, then to the key itself.
// - Inner pages: pages/<lang>.js, grouped by page. page('career') returns that page's text.
// - Disclaimer and Privacy Policy: legal/<lang>.js, returned by page('legal') (English: see Legal.jsx).
// - `npm run check:i18n` checks that every language has the same keys, lists and placeholders as English.
// - <Rich k="..." /> renders strings containing whitelisted inline tags (<em>, <strong>, <span>)
//   as React elements, without dangerouslySetInnerHTML.
// - The choice is remembered in localStorage and mirrored to <html lang dir>.

export const STORAGE_KEY = 'tenaro.lang';
export const DEFAULT_LANGUAGE = 'en';

// `tag` is the exact language written to <html lang>: Brazilian Portuguese, Simplified Chinese
export const LANGUAGES = {
  en: { label: 'English', dir: 'ltr', tag: 'en' },
  es: { label: 'Español', dir: 'ltr', tag: 'es' },
  pt: { label: 'Português', dir: 'ltr', tag: 'pt-BR' },
  it: { label: 'Italiano', dir: 'ltr', tag: 'it' },
  zh: { label: '简体中文', dir: 'ltr', tag: 'zh-CN' },
  ar: { label: 'العربية', dir: 'rtl', tag: 'ar' },
};

// English ships with the site; every other language is downloaded only when chosen.
// The page changes language once the text has arrived, so it never shows a half-translated page.
const LOADERS = {
  es: () => Promise.all([import('./es'), import('./pages/es'), import('./legal/es')]),
  pt: () => Promise.all([import('./pt'), import('./pages/pt'), import('./legal/pt')]),
  it: () => Promise.all([import('./it'), import('./pages/it'), import('./legal/it')]),
  zh: () => Promise.all([import('./zh'), import('./pages/zh'), import('./legal/zh')]),
  ar: () => Promise.all([import('./ar'), import('./pages/ar'), import('./legal/ar')]),
};
const DICTIONARIES = { en };
const PAGES = { en: pagesEn };

/** Download a language's text (once). */
export async function loadLanguage(lang) {
  if (DICTIONARIES[lang]) return;
  const [main, pages, legal] = await LOADERS[lang]();
  PAGES[lang] = { ...pages.default, legal: legal.default };
  DICTIONARIES[lang] = main.default;
}

// Arabic web font, added to the page only when Arabic is chosen. Chinese uses the device's own fonts.
const FONTS = {
  ar: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap',
};

const isSupported = (code) => typeof code === 'string' && Object.hasOwn(LANGUAGES, code);

export function readStoredLanguage() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isSupported(stored) ? stored : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

export function interpolate(str, vars) {
  if (!vars) return str;
  return str.replace(/\{(\w+)\}/g, (match, name) => (Object.hasOwn(vars, name) ? String(vars[name]) : match));
}

const warned = new Set();

function translate(lang, key, vars) {
  const value = DICTIONARIES[lang]?.[key] ?? en[key];
  if (value == null) {
    if (import.meta.env.DEV && !warned.has(key)) {
      warned.add(key);
      console.warn(`[i18n] Missing key "${key}"`);
    }
    return key;
  }
  return interpolate(value, vars);
}

const readPage = (lang, name) => PAGES[lang]?.[name] ?? pagesEn[name];

// Default value lets components render in English even outside the provider (e.g. in isolation).
const LanguageContext = createContext({
  lang: DEFAULT_LANGUAGE,
  dir: LANGUAGES[DEFAULT_LANGUAGE].dir,
  setLanguage: () => {},
  t: (key, vars) => translate(DEFAULT_LANGUAGE, key, vars),
  page: (name) => readPage(DEFAULT_LANGUAGE, name),
});

export function LanguageProvider({ children }) {
  // Normally main.jsx has already loaded the stored language; if not, start in English and change over
  const [lang, setLang] = useState(() => {
    const stored = readStoredLanguage();
    return DICTIONARIES[stored] ? stored : DEFAULT_LANGUAGE;
  });
  const wanted = useRef(lang);
  const { dir, tag } = LANGUAGES[lang];

  const show = useCallback((next) => {
    wanted.current = next;
    loadLanguage(next)
      .then(() => {
        // Ignore a slow download if another language was picked meanwhile
        if (wanted.current === next) setLang(next);
      })
      .catch(() => {
        // Network error: the site stays in the current language
      });
  }, []);

  useEffect(() => {
    show(readStoredLanguage());
  }, [show]);

  // Before paint, so the page never flashes with the wrong direction
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = tag;
    root.dir = dir;
  }, [tag, dir]);

  useEffect(() => {
    const href = FONTS[lang];
    if (!href || document.head.querySelector(`link[href="${href}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
  }, [lang]);

  // Keep several open tabs in sync
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) show(isSupported(e.newValue) ? e.newValue : DEFAULT_LANGUAGE);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [show]);

  const setLanguage = useCallback((next) => {
    if (!isSupported(next)) return;
    show(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable (private mode, blocked cookies); the choice then lasts for this visit only.
    }
  }, [show]);

  const t = useCallback((key, vars) => translate(lang, key, vars), [lang]);
  const page = useCallback((name) => readPage(lang, name), [lang]);

  const value = useMemo(() => ({ lang, dir, setLanguage, t, page }), [lang, dir, setLanguage, t, page]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useT() {
  return useContext(LanguageContext);
}

const RICH_TAGS = /<(em|strong|span)>(.*?)<\/\1>/gs;

/**
 * Render a translated string that contains simple inline markup.
 * Only <em>, <strong> and <span> are recognised (no attributes, no nesting); everything else is text.
 * @param {{ k: string, vars?: Record<string, string|number>, components?: Record<string, (text: string) => import('react').ReactNode> }} props
 *   components lets a caller replace a tag, e.g. { span: (txt) => <span className="x">{txt}</span> }.
 */
export function Rich({ k, vars, components }) {
  const { t } = useT();
  return <RichText text={t(k)} vars={vars} components={components} />;
}

/** Same as Rich, for text that was already looked up (e.g. from page()). */
export function RichText({ text: source, vars, components }) {
  const parts = [];
  let last = 0;
  let index = 0;
  for (const match of source.matchAll(RICH_TAGS)) {
    if (match.index > last) parts.push(interpolate(source.slice(last, match.index), vars));
    const [, tag, inner] = match;
    const text = interpolate(inner, vars);
    const render = components?.[tag];
    const Tag = tag;
    parts.push(<Fragment key={index}>{render ? render(text) : <Tag>{text}</Tag>}</Fragment>);
    index += 1;
    last = match.index + match[0].length;
  }
  if (last < source.length) parts.push(interpolate(source.slice(last), vars));
  return <>{parts}</>;
}
