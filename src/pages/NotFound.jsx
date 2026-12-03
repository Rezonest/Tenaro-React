import { Link } from 'react-router-dom';
import { ArrowRight } from '../components/Icons';
import { useT } from '../i18n';

export default function NotFound() {
  const { t } = useT();
  return (
    <section className="page-hero" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
      <div className="container page-hero__inner" style={{ textAlign: 'center' }}>
        <p className="page-hero__lead" style={{ margin: '0 auto 12px' }}>
          {t('notFound.code')}
        </p>
        <h1 className="page-hero__title" style={{ margin: '0 auto 18px' }}>
          {t('notFound.title')}
        </h1>
        <p className="page-hero__lead" style={{ margin: '0 auto 32px' }}>
          {t('notFound.text')}
        </p>
        <Link to="/" className="btn btn--light">
          {t('notFound.back')} <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
