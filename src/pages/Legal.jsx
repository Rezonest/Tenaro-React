import { Fragment } from 'react';
import { PageHero } from '../components/ui';
import { PHOTO_CREDITS } from '../data/photoCredits';
import { interpolate, useT } from '../i18n';
import legalEn from '../i18n/legal/en';

// Disclaimer and Privacy Policy. The text is in src/i18n/legal/<lang>.js, one string per block
// (the markers are explained at the top of en.js). English is loaded with this page only.
const useLegal = () => useT().page('legal') ?? legalEn;

const ExternalLink = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

// **bold**, ***bold italic*** and [text](address)
const INLINE = /\*\*\*(.+?)\*\*\*|\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
function Inline({ text }) {
  const parts = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    parts.push(text.slice(last, m.index));
    const [, boldItalic, bold, label, href] = m;
    if (boldItalic) parts.push(<strong key={m.index}><em>{boldItalic}</em></strong>);
    else if (bold) parts.push(<strong key={m.index}>{bold}</strong>);
    else if (href.startsWith('#')) parts.push(<a key={m.index} href={href}>{label}</a>);
    else parts.push(<ExternalLink key={m.index} href={href}>{label}</ExternalLink>);
    last = m.index + m[0].length;
  }
  parts.push(text.slice(last));
  return parts;
}

const parseHeading = (block) => {
  const [id, title] = block.slice(2).split('| ');
  return { id, title };
};

function Blocks({ blocks, inShort }) {
  const out = [];
  for (let i = 0; i < blocks.length; i += 1) {
    const b = blocks[i];
    if (b.startsWith('# ')) {
      const { id, title } = parseHeading(b);
      out.push(<h4 key={i} id={id}>{title}</h4>);
    } else if (b.startsWith('> ')) {
      out.push(
        <p key={i}>
          <strong><em>{inShort} </em></strong>
          <em>{b.slice(2)}</em>
        </p>
      );
    } else if (b.startsWith('* ') || b.startsWith('- ')) {
      const mark = b.slice(0, 2);
      const items = [];
      const start = i;
      while (blocks[i]?.startsWith(mark)) {
        items.push(blocks[i].slice(2));
        i += 1;
      }
      i -= 1;
      out.push(
        <ul key={start} className={mark === '* ' ? 'square' : undefined}>
          {items.map((text) => (
            <li key={text}><Inline text={text} /></li>
          ))}
        </ul>
      );
    } else if (b.startsWith('@toc ')) {
      out.push(
        <Fragment key={i}>
          <p id="toc"><strong>{b.slice(5)}</strong></p>
          {blocks.filter((x) => x.startsWith('# ')).map(parseHeading).map(({ id, title }) => (
            <p key={id} className="toc-item">
              <a href={`#${id}`}>{title}</a>
            </p>
          ))}
        </Fragment>
      );
    } else {
      out.push(<p key={i}><Inline text={b} /></p>);
    }
  }
  return out;
}

export function Disclaimer() {
  const { t } = useT();
  const c = useLegal();
  const usedFor = ({ sector, company, part }) =>
    sector ? `${t('nav.home')} — ${t(`home.sectors.${sector}.title`)}` : `${company} — ${c.credits[part]}`;
  return (
    <>
      <PageHero title={c.disclaimerTitle} crumbs={[{ label: c.disclaimerTitle }]} compact />
      <section className="legal">
        <div className="container legal__inner">
          <Blocks blocks={c.disclaimer} />
          <h2 id="photo-credits">{c.credits.title}</h2>
          <p>{c.credits.text}</p>
          <ul>
            {PHOTO_CREDITS.map((p) => (
              <li key={p.file}>
                <Inline
                  text={interpolate(p.author ? c.credits.item : c.credits.itemNoAuthor, {
                    usedFor: usedFor(p.usedFor),
                    title: `[${p.title}](${p.source.replaceAll('(', '%28').replaceAll(')', '%29')})`,
                    author: p.author,
                    licence: `[${p.licence}](${p.licenceUrl})`,
                  })}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export function PrivacyPolicy() {
  const c = useLegal();
  return (
    <>
      <PageHero title={c.privacyTitle} crumbs={[{ label: c.privacyTitle }]} compact />
      <section className="legal">
        <div className="container legal__inner">
          <Blocks blocks={c.privacy} inShort={c.inShort} />
        </div>
      </section>
    </>
  );
}
