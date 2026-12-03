import { EXPORT_SERVICES } from '../data/international';
import { useT } from '../i18n';
import { ClipboardCheck, FileText, Scale, Ship, ShieldCheck } from './Icons';

// Export & logistics strip under the Global Presence map.
// Shows only the EXPORT_SERVICES items Tenaro has confirmed; renders nothing while none are.

const ICONS = { ClipboardCheck, FileText, Scale, Ship, ShieldCheck };

export default function ExportStrip() {
  const { t } = useT();
  const items = EXPORT_SERVICES.filter((s) => s.confirmed);
  if (!items.length) return null;

  return (
    <section className="xport" aria-labelledby="xport-title">
      <h3 id="xport-title" className="xport__title">
        {t('export.title')}
      </h3>
      <ul className="xport__list">
        {items.map((s) => {
          const Icon = ICONS[s.icon] ?? Ship;
          return (
            <li key={s.id} className="xport__item">
              <span className="xport__icon" aria-hidden="true">
                <Icon size={22} />
              </span>
              <span>
                <strong>{t(s.titleKey)}</strong>
                <span>{t(s.textKey, { incoterms: (s.incoterms ?? []).join(', ') })}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
