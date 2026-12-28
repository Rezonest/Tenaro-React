import Reveal from '../components/Reveal';
import { CtaBand, IconBadge, PageHero, SectionHead } from '../components/ui';
import { Clock, Globe, LinkIcon, Refresh } from '../components/Icons';
import { img } from '../data/site';
import { useT } from '../i18n';

// Icons for the mission cards, in the same order as mission.items in src/i18n/pages
const ICONS = [Clock, LinkIcon, Globe, Refresh];

export default function MissionVision() {
  const { t, page } = useT();
  const c = page('mission');
  return (
    <>
      <PageHero
        title={t('about.missionVision')}
        lead={c.lead}
        image={img('2026/04/Gemini_Generated_Image_xd09c7xd09c7xd09.jpg')}
        crumbs={[{ label: t('nav.about'), plain: true }, { label: t('about.missionVision') }]}
      />

      <section className="section">
        <div className="container vision">
          <Reveal as="h2" effect="left" className="vision__label">
            {c.vision}
          </Reveal>
          <Reveal as="p" effect="right" className="vision__text">
            {c.visionText}
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHead kicker={c.kicker} title={c.title} />
          <div className="card-grid card-grid--4">
            {c.items.map((m, i) => (
              <Reveal key={m.title} effect="up" delay={i * 90} className="mission-card">
                <IconBadge icon={ICONS[i]} tone="solid" />
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
