import Reveal from '../common/Reveal.jsx';
import Button from '../common/Button.jsx';
import SectionHeading from '../common/SectionHeading.jsx';
import { story } from '../../data/services.js';
import sign from '../../assets/images/about-image.jpg';

export default function About() {
  return (
    <section className="band about">
      <div className="about-grid">
        <Reveal className="about-photo" variant="tilt">
          <div className="about-frame">
            <img src={sign} alt="The FIKO Square sign on the curved yellow wall, framed by plants" />
          </div>
          <p className="about-note">from an old factory…</p>
        </Reveal>
        <div className="about-copy">
          <SectionHeading kicker="Our story" title={story.title} />
          <Reveal as="p" className="lead" delay={150}>
            {story.opening} {story.paragraphs[0]}
          </Reveal>
          <Reveal as="p" delay={240}>
            {story.paragraphs[1]}
          </Reveal>
          <Reveal delay={320}>
            <Button href="#story" variant="primary">Read the full story</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
