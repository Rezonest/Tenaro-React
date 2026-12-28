import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CONTACT } from '../data/site';
import { OFFICE } from '../data/international';
import { useT } from '../i18n';
import { ArrowRight, ArrowUp, CloseIcon, MailIcon, MessageIcon, PhoneIcon } from './Icons';

// wa.me needs the full international number as digits only (no +, spaces or dashes)
const WHATSAPP_DIGITS = (OFFICE.whatsapp ?? '').replace(/\D/g, '');

// Floating quick-contact panel plus a back-to-top button
// (stands in for the WordPress chat plugin and "Scroll to Top" on the live site).
export default function ChatWidget() {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    // Read scroll position at most once per frame
    let frame = 0;
    const update = () => {
      frame = 0;
      setShowTop(window.scrollY > 80); // from just below the top of the page
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className={`float-dock ${open ? 'is-open' : ''}`}>
      <button
        type="button"
        className={`to-top ${showTop ? 'is-visible' : ''}`}
        aria-label={t('chat.toTop')}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowUp size={14} />
      </button>

      {open && (
        <div className="chat-panel" role="dialog" aria-label={t('chat.dialog')}>
          <div className="chat-panel__head">
            <p className="chat-panel__title">{t('chat.title')}</p>
            <p className="chat-panel__sub">{t('chat.hours')}</p>
          </div>
          <a href={CONTACT.phoneHref} className="chat-panel__row">
            <PhoneIcon size={18} />
            <span>
              <small>{t('chat.call')}</small>
              {CONTACT.phoneDisplay}
            </span>
          </a>
          {WHATSAPP_DIGITS && (
            <a
              href={`https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(t('chat.whatsappMessage'))}`}
              target="_blank"
              rel="noopener noreferrer"
              className="chat-panel__row"
            >
              <MessageIcon size={18} />
              <span>
                <small>{t('chat.whatsapp')}</small>
                {OFFICE.whatsapp}
                <span className="visually-hidden"> {t('common.newTab')}</span>
              </span>
            </a>
          )}
          <a href={`mailto:${CONTACT.email}`} className="chat-panel__row">
            <MailIcon size={18} />
            <span>
              <small>{t('chat.email')}</small>
              {CONTACT.email}
            </span>
          </a>
          <Link to="/contact" onClick={() => setOpen(false)} className="btn btn--primary btn--block">
            {t('common.submitEnquiry')} <ArrowRight size={18} />
          </Link>
        </div>
      )}

      <button
        type="button"
        className="chat-btn"
        aria-label={open ? t('chat.close') : t('chat.open')}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <CloseIcon size={19} /> : <MessageIcon size={19} />}
      </button>
    </div>
  );
}
