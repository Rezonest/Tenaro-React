import { CLIENT_LOGOS } from '../data/international';
import { useT } from '../i18n';

// Endless client-logo strip. Only logos with permission: true; renders nothing while there are none.
// Pauses on hover and keyboard focus; static (wrapped, no duplicate) under prefers-reduced-motion.

const MIN_PER_COPY = 8; // repeat short lists so one copy is wider than the viewport

export default function LogoMarquee() {
  const { t } = useT();
  const logos = CLIENT_LOGOS.filter((l) => l.permission === true);
  if (!logos.length) return null;

  const reps = Math.ceil(MIN_PER_COPY / logos.length);
  const copy = Array.from({ length: reps }, () => logos).flat();

  const renderCopy = (hidden) => (
    <ul className={`logo-strip__copy ${hidden ? 'logo-strip__copy--dup' : ''}`} aria-hidden={hidden || undefined}>
      {copy.map((l, i) => (
        <li key={`${l.name}-${i}`} className={!hidden && i >= logos.length ? 'logo-strip__rep' : undefined}>
          <img
            src={l.logo}
            alt={hidden || i >= logos.length ? '' : l.name}
            width={l.width ?? 160}
            height={l.height ?? 48}
            loading="lazy"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <section className="logo-strip" aria-label={t('logos.label')}>
      <div className="container">
        <p className="logo-strip__title">{t('logos.title')}</p>
      </div>
      <div className="logo-strip__viewport" tabIndex={0} aria-label={t('logos.pauseHint')}>
        <div className="logo-strip__track" style={{ '--logo-strip-duration': `${copy.length * 3}s` }}>
          {renderCopy(false)}
          {renderCopy(true)}
        </div>
      </div>
    </section>
  );
}
