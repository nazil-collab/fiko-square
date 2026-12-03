import Reveal from '../components/common/Reveal.jsx';
import ServicesSection from '../components/sections/Services.jsx';
import CTA from '../components/sections/CTA.jsx';

export default function Services() {
  return (
    <>
      <section className="page-head">
        <Reveal as="p" className="sh-kicker">Experiences</Reveal>
        <Reveal as="h1" delay={100}>More than just a café</Reveal>
        <Reveal as="p" className="page-head-text" delay={200}>
          Built around warmth, creativity and a love for bringing people together — here's what a visit to FIKO can look like.
        </Reveal>
      </section>
      <ServicesSection heading={false} />
      <CTA />
    </>
  );
}
