import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { IconBadge, PageHero } from '../components/ui';
import { ArrowUpRight, Clock, Download, MailIcon, MapPin, PhoneIcon, Send } from '../components/Icons';
import { COMPANY, CONTACT, OFFICE_HOURS, img, publicUrl } from '../data/site';
import { CONTACT_REGIONS } from '../data/markets';
import { CONTACT_COUNTRIES, CONTACT_REQUIREMENTS, OFFICE } from '../data/international';
import { DOWNLOADS } from '../data/downloads';
import { utcOffset } from '../utils/time';
import { useT } from '../i18n';

const EMPTY = {
  first: '',
  last: '',
  phone: '',
  email: '',
  company: '',
  country: '',
  requirement: '',
  topic: 'EPC project enquiry',
  region: '',
  message: '',
  trap: '', // hidden from people; only spam robots fill it in
};
// `value` (English) goes into the enquiry email; `key` is the visible, translated label
const TOPICS = [
  { value: 'EPC project enquiry', key: 'contact.topic.epc' },
  { value: 'Procurement ＆ sourcing', key: 'contact.topic.procurement' },
  { value: 'Trade ＆ supply', key: 'contact.topic.trade' },
  { value: 'Partnership', key: 'contact.topic.partnership' },
  { value: 'Careers', key: 'contact.topic.careers' },
  { value: 'Other', key: 'contact.topic.other' },
];

// Router state { country } may be an ISO code ('KE') or an English name ('Kenya')
const matchCountry = (value) => {
  if (typeof value !== 'string') return '';
  const v = value.trim().toLowerCase();
  return CONTACT_COUNTRIES.find((c) => c.code.toLowerCase() === v || c.name.toLowerCase() === v)?.code ?? '';
};

const LOCALES = { en: 'en-GB', es: 'es-ES', pt: 'pt-BR', it: 'it-IT', zh: 'zh-CN', ar: 'ar-u-nu-latn' };
const IST_OFFSET_MIN = 330; // India Standard Time is UTC+5:30 all year (no daylight saving)

/**
 * Office hours (OFFICE_HOURS, India time) expressed in the visitor's own time zone, for today's date.
 * dayShift: -1 if opening falls on the previous day locally, +1 if closing falls on the next day.
 */
function officeHoursForVisitor(locale) {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  const now = new Date();
  const ist = new Date(now.getTime() + IST_OFFSET_MIN * 60_000); // shift so UTC fields read as India date
  const istMidnightUtc = Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate()) - IST_OFFSET_MIN * 60_000;
  const open = new Date(istMidnightUtc + OFFICE_HOURS.open * 60_000);
  const close = new Date(istMidnightUtc + OFFICE_HOURS.close * 60_000);

  const time = new Intl.DateTimeFormat(locale, { timeZone: tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  const ymd = (d, zone) => new Intl.DateTimeFormat('en-CA', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
  const dayDiff = (d) => Math.round((Date.parse(ymd(d, tz)) - Date.parse(ymd(d, OFFICE_HOURS.timeZone))) / 86_400_000);

  return {
    tz,
    offset: utcOffset(now, tz),
    sameZone: utcOffset(now, tz) === utcOffset(now, OFFICE_HOURS.timeZone),
    start: time.format(open),
    end: time.format(close),
    startShift: dayDiff(open),
    endShift: dayDiff(close),
  };
}

export default function Contact() {
  const { t, lang, page } = useT();
  const dl = page('downloads');
  const { state, hash } = useLocation();
  const downloadsRef = useRef(null);
  useEffect(() => {
    if (hash !== '#downloads') return undefined;
    const go = () => downloadsRef.current?.scrollIntoView({ block: 'start', behavior: 'auto' });
    const t1 = setTimeout(go, 60);
    const t2 = setTimeout(go, 400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [hash]);
  // The Global Presence map links here with { region }, other pages may pass { country }, to pre-select fields
  const [form, setForm] = useState(() => {
    const region = CONTACT_REGIONS.some((r) => r.id === state?.region) ? state.region : '';
    return { ...EMPTY, region, country: matchCountry(state?.country) };
  });
  const hours = useMemo(() => officeHoursForVisitor(LOCALES[lang] ?? LOCALES.en), [lang]);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const sending = useRef(false); // stops a double click from sending twice
  const [mapOpen, setMapOpen] = useState(false);

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // Sends the enquiry to public/api/enquiry.php on the hosting, which emails it to Tenaro.
  // Names go in English so the email reads the same whichever language the visitor used.
  const submit = async (e) => {
    e.preventDefault();
    if (sending.current) return;
    sending.current = true;
    setStatus('sending');
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), 45_000);
    try {
      const res = await fetch(publicUrl('/api/enquiry.php'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          country: CONTACT_COUNTRIES.find((c) => c.code === form.country)?.name ?? '',
          requirement: CONTACT_REQUIREMENTS.find((r) => r.id === form.requirement)?.name ?? '',
          region: CONTACT_REGIONS.find((r) => r.id === form.region)?.label ?? '',
        }),
        signal: abort.signal,
      });
      // Hosts without PHP may answer with a web page, so only a clear "ok" counts as sent
      const result = await res.json();
      if (!res.ok || result.ok !== true) throw new Error(result.error);
      setForm(EMPTY);
      setStatus('sent');
    } catch {
      setStatus('error'); // what the visitor typed stays in the form
    } finally {
      clearTimeout(timer);
      sending.current = false;
    }
  };

  return (
    <>
      <PageHero
        title={t('contact.hero.title')}
        lead={t('contact.hero.lead')}
        image={img('2026/04/Untitled-design-15.png')}
        crumbs={[{ label: t('contact.hero.title') }]}
        compact
      />

      <section className="section section--soft">
        <div className="container contact-layout">
          <Reveal effect="left" className="contact-cards">
            <h2 style={{ fontSize: 'var(--fs-block)' }}>{t('contact.cards.title')}</h2>
            <div className="contact-card">
              <IconBadge icon={PhoneIcon} />
              <div>
                <h3>{t('contact.cards.phone')}</h3>
                <p>
                  <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
                </p>
              </div>
            </div>
            <div className="contact-card">
              <IconBadge icon={MailIcon} />
              <div>
                <h3>{t('contact.cards.email')}</h3>
                <ul>
                  {[CONTACT.internationalEmail, CONTACT.businessEmail, CONTACT.email].map((mail) => (
                    <li key={mail}>
                      <a href={`mailto:${mail}`}>
                        {/* On narrow phones a long address breaks before the @, not mid-word */}
                        {mail.split('@')[0]}
                        <wbr />@{mail.split('@')[1]}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="contact-card">
              <IconBadge icon={Clock} />
              <div>
                <h3>{t('contact.cards.hours')}</h3>
                <ul>
                  {CONTACT.hoursKeys.map((k) => (
                    <li key={k}>{t(k)}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="contact-card">
              <IconBadge icon={MapPin} />
              <div>
                <h3>{t('contact.cards.office')}</h3>
                <p>
                  <a href={CONTACT.mapLink} target="_blank" rel="noopener noreferrer">
                    {t('contact.cards.address', { address: CONTACT.address })}
                  </a>
                </p>
              </div>
            </div>
            <section className="book-call book-call--stacked" aria-labelledby="book-call-title">
              <IconBadge icon={Clock} />
              <div className="book-call__body">
                <h2 id="book-call-title">{t('book.title')}</h2>
                <p>
                  {t('book.officeHours')}{' '}
                  {hours.sameZone ? (
                    <span>{t('book.sameZone')}</span>
                  ) : (
                    <>
                      {t('book.yourTime', { tz: hours.tz.replace(/_/g, ' ') })}{' '}
                      <strong dir="ltr">
                        {hours.start}–{hours.end}
                      </strong>{' '}
                      <span dir="ltr">({hours.offset})</span>
                      {hours.startShift < 0 && <> {t('book.prevDay')}</>}
                      {hours.endShift > 0 && <> {t('book.nextDay')}</>}
                    </>
                  )}
                </p>
                <p className="book-call__note">{t('book.sundayClosed')}</p>
                {OFFICE.responseTime && <p className="book-call__response">{OFFICE.responseTime}</p>}
              </div>
              <div className="book-call__actions">
                <a href={CONTACT.phoneHref} className="btn btn--primary btn--sm">
                  <PhoneIcon size={16} /> {CONTACT.phoneDisplay}
                </a>
                <a
                  href={`mailto:${CONTACT.mdEmail},${CONTACT.businessEmail}?subject=${encodeURIComponent(t('book.mailSubject'))}`}
                  className="btn btn--outline btn--sm"
                >
                  <MailIcon size={16} /> {t('book.requestCall')}
                </a>
              </div>
            </section>
          </Reveal>

          <Reveal effect="right" className="form-card">
            <h2>{t('contact.form.title')}</h2>
            <p>{t('contact.form.required')}</p>
            <form onSubmit={submit} className="form-grid">
              <div className="field">
                <label htmlFor="f-first">
                  {t('contact.form.first')} <span className="req">*</span>
                </label>
                <input id="f-first" name="first" required maxLength={100} autoComplete="given-name" value={form.first} onChange={update} />
              </div>
              <div className="field">
                <label htmlFor="f-last">
                  {t('contact.form.last')} <span className="req">*</span>
                </label>
                <input id="f-last" name="last" required maxLength={100} autoComplete="family-name" value={form.last} onChange={update} />
              </div>
              <div className="field">
                <label htmlFor="f-phone">
                  {t('contact.form.phone')} <span className="req">*</span>
                </label>
                <input id="f-phone" name="phone" type="tel" inputMode="tel" pattern="[0-9+ ()-]{6,}" required maxLength={40} autoComplete="tel" value={form.phone} onChange={update} />
              </div>
              <div className="field">
                <label htmlFor="f-email">
                  {t('contact.form.email')} <span className="req">*</span>
                </label>
                <input id="f-email" name="email" type="email" required maxLength={200} autoComplete="email" value={form.email} onChange={update} />
              </div>
              <div className="field">
                <label htmlFor="f-company">{t('contact.form.company')}</label>
                <input id="f-company" name="company" maxLength={200} autoComplete="organization" value={form.company} onChange={update} />
              </div>
              <div className="field">
                <label htmlFor="f-country">
                  {t('contact.country.label')} <span className="req">*</span>
                </label>
                <select id="f-country" name="country" required value={form.country} onChange={update}>
                  <option value="" disabled>
                    {t('contact.country.placeholder')}
                  </option>
                  {CONTACT_COUNTRIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code === 'other' ? t('contact.country.other') : t(`map.country.${c.code}`)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="f-requirement">{t('contact.req.label')}</label>
                <select id="f-requirement" name="requirement" value={form.requirement} onChange={update}>
                  <option value="">{t('contact.req.placeholder')}</option>
                  {CONTACT_REQUIREMENTS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {t(r.key)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="f-topic">{t('contact.form.topic')}</label>
                <select id="f-topic" name="topic" value={form.topic} onChange={update}>
                  {TOPICS.map((topic) => (
                    <option key={topic.value} value={topic.value}>
                      {t(topic.key)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="f-region">{t('contact.region.label')}</label>
                <select id="f-region" name="region" value={form.region} onChange={update}>
                  <option value="">{t('contact.region.placeholder')}</option>
                  {CONTACT_REGIONS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {t(r.key)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field field--full">
                <label htmlFor="f-message">{t('contact.form.message')}</label>
                <textarea id="f-message" name="message" rows={5} maxLength={5000} placeholder={t('contact.form.messagePlaceholder')} value={form.message} onChange={update} />
              </div>
              <div className="field--full form-actions">
                <div className="visually-hidden" aria-hidden="true">
                  <input name="trap" tabIndex={-1} autoComplete="off" value={form.trap} onChange={update} />
                </div>
                <button type="submit" className="btn btn--primary" aria-disabled={status === 'sending'}>
                  {t(status === 'sending' ? 'contact.form.sending' : 'contact.form.submit')} <Send size={18} />
                </button>
                <div role="status">
                  {status === 'sent' && <p className="form-note">{t('contact.form.sent')}</p>}
                  {status === 'error' && (
                    <p className="form-note form-note--error">
                      {/* {email} in the translated sentence is replaced by the mailto link */}
                      {t('contact.form.error').split('{email}')[0]}
                      <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                      {t('contact.form.error').split('{email}')[1]}
                    </p>
                  )}
                </div>
              </div>
            </form>
          </Reveal>
        </div>

        <section className="container downloads" id="downloads" ref={downloadsRef} aria-labelledby="downloads-title">
          <div className="downloads__head">
            <h2 id="downloads-title">{dl.title}</h2>
            <p>{dl.lead}</p>
          </div>
          <ul className="downloads__grid">
            {DOWNLOADS.map((d, i) => (
              <Reveal as="li" key={d.id} effect="up" delay={(i % 5) * 70} className="dl-card">
                <a href={d.file} target="_blank" rel="noopener noreferrer" download className="dl-card__link">
                  <div className="dl-card__cover">
                    <img src={d.cover} alt="" loading="lazy" width="480" height="680" />
                  </div>
                  <div className="dl-card__body">
                    <h3>{dl.docs[d.id]}</h3>
                    <span className="btn btn--primary btn--sm dl-card__btn">
                      <Download size={16} /> {dl.button}
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </ul>
        </section>
      </section>

      <section className="section" style={{ paddingTop: 0, background: 'var(--bg-soft)' }}>
        <div className="container">
          <div className="map-embed">
            {/* Google Maps loads only when the visitor asks for it (see the Privacy Policy, sections 3 and 4) */}
            {mapOpen ? (
              <iframe
                ref={(el) => el?.focus()}
                title={t('contact.map.iframeTitle', { name: COMPANY.name })}
                src={CONTACT.mapEmbed}
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="map-embed__ask">
                <button type="button" className="btn btn--primary" aria-describedby="map-note" onClick={() => setMapOpen(true)}>
                  <MapPin size={18} /> {t('contact.map.show')}
                </button>
                <p id="map-note">{t('contact.map.note')}</p>
              </div>
            )}
            <div className="map-embed__card">
              <strong>{COMPANY.name}</strong>
              <p>{CONTACT.address}</p>
              <a href={CONTACT.mapLink} target="_blank" rel="noopener noreferrer" className="text-link">
                {t('contact.map.directions')} <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
