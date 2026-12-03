import Reveal from '../common/Reveal.jsx';
import SectionHeading from '../common/SectionHeading.jsx';
import corner from '../../assets/images/moment-corner.jpg';
import frames from '../../assets/images/moment-frames.jpg';

// Little moments at FIKO
const notes = [
  { img: corner, line: 'the filter coffee corner', alt: 'The green Fiko Emperia corner with brass lanterns and high stools' },
  { img: frames, line: 'cafe dates', alt: 'Yellow textured wall with framed prints, a rattan lamp and café tables' },
];

export default function Testimonials() {
  return (
    <section className="band journal">
      <SectionHeading kicker="From our journal" title="Little moments at FIKO" align="center" />
      <div className="journal-grid">
        {notes.map((n, i) => (
          <Reveal as="figure" className="journal-card" key={n.line} delay={i * 160} variant={i ? 'right' : 'left'}>
            <img src={n.img} alt={n.alt} loading="lazy" />
            <figcaption>{n.line}</figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
