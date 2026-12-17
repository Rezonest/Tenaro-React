import Reveal from '../components/Reveal';
import { CtaBand, IconBadge, PageHero, SectionHead } from '../components/ui';
import { Clock, Globe, LinkIcon, Refresh } from '../components/Icons';
import { img } from '../data/site';

const MISSION = [
  {
    icon: Clock,
    title: 'Execution and Discipline',
    text: 'To deliver projects with a strong focus on execution, cost efficiency and timeline discipline.',
  },
  {
    icon: LinkIcon,
    title: 'Partnerships',
    text: 'To build long-term partnerships based on trust, transparency and consistent performance.',
  },
  {
    icon: Globe,
    title: 'Global Sourcing',
    text: 'To leverage global sourcing and supply chain networks for optimized project outcomes.',
  },
  {
    icon: Refresh,
    title: 'Continuous Learning',
    text: 'To continuously learn, adapt and strengthen our execution capabilities.',
  },
];

export default function MissionVision() {
  return (
    <>
      <PageHero
        title="Our Mission ＆ Vision"
        lead="About Tenaro Global EPC Private Limited — what we are building, and how we intend to deliver it."
        image={img('2026/04/Gemini_Generated_Image_xd09c7xd09c7xd09.jpg')}
        crumbs={[{ label: 'About Us', plain: true }, { label: 'Our Mission ＆ Vision' }]}
      />

      <section className="section">
        <div className="container vision">
          <Reveal as="h2" effect="left" className="vision__label">
            Vision
          </Reveal>
          <Reveal as="p" effect="right" className="vision__text">
            To build a globally integrated EPC and trade platform that connects engineering capability with market
            opportunity across regions. We aim to establish Tenaro as a reliable execution partner known for
            disciplined delivery, commercial clarity and a strong presence across international markets.
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHead kicker="Mission" title="Four commitments that guide every project" />
          <div className="card-grid card-grid--4">
            {MISSION.map((m, i) => (
              <Reveal key={m.title} effect="up" delay={i * 90} className="mission-card">
                <IconBadge icon={m.icon} tone="solid" />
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
