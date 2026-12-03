import { createContext, Fragment, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import en from './en';

// Lightweight i18n, no libraries.
// - Strings live in flat dictionaries (en.js is the source of truth; ar.js / fr.js mirror its keys).
// - t(key, vars) looks up the active language, falls back to English, then to the key itself.
// - <Rich k="..." /> renders strings containing whitelisted inline tags (<em>, <strong>, <span>)
//   as React elements, without dangerouslySetInnerHTML.
// - The choice is remembered in localStorage and mirrored to <html lang dir>.

export const STORAGE_KEY = 'tenaro.lang';
export const DEFAULT_LANGUAGE = 'en';

export const LANGUAGES = {
  en: { label: 'English', dir: 'ltr' },
  ar: { label: 'العربية', dir: 'rtl' },
  fr: { label: 'Français', dir: 'ltr' },
};

// English ships with the site; Arabic and French are separate files downloaded only when chosen
// (English shows until they arrive, a fraction of a second).
const LOADERS = {
  ar: () => import('./ar'),
  fr: () => import('./fr'),
};
const DICTIONARIES = { en };

const isSupported = (code) => typeof code === 'string' && Object.hasOwn(LANGUAGES, code);

function readStoredLanguage() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isSupported(stored) ? stored : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

function interpolate(str, vars) {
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

// Default value lets components render in English even outside the provider (e.g. in isolation).
const LanguageContext = createContext({
  lang: DEFAULT_LANGUAGE,
  dir: LANGUAGES[DEFAULT_LANGUAGE].dir,
  setLanguage: () => {},
  t: (key, vars) => translate(DEFAULT_LANGUAGE, key, vars),
});

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readStoredLanguage);
  const [loaded, setLoaded] = useState(() => Object.keys(DICTIONARIES));
  const { dir } = LANGUAGES[lang];

  // Fetch the chosen language's strings the first time it is needed
  useEffect(() => {
    if (DICTIONARIES[lang] || !LOADERS[lang]) return;
    let active = true;
    LOADERS[lang]()
      .then((m) => {
        DICTIONARIES[lang] = m.default;
        if (active) setLoaded((l) => [...l, lang]);
      })
      .catch(() => {
        // Network error: the site simply stays in English
      });
    return () => {
      active = false;
    };
  }, [lang]);

  // Before paint, so the page never flashes with the wrong direction
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
  }, [lang, dir]);

  // Keep several open tabs in sync
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) setLang(isSupported(e.newValue) ? e.newValue : DEFAULT_LANGUAGE);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setLanguage = useCallback((next) => {
    if (!isSupported(next)) return;
    setLang(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable (private mode, blocked cookies); the choice then lasts for this visit only.
    }
  }, []);

  // `loaded` is a dependency so text re-renders once a language file arrives
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const t = useCallback((key, vars) => translate(lang, key, vars), [lang, loaded]);

  const value = useMemo(() => ({ lang, dir, setLanguage, t }), [lang, dir, setLanguage, t]);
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
  const source = t(k);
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
