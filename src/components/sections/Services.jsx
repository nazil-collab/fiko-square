import Reveal from '../common/Reveal.jsx';
import SectionHeading from '../common/SectionHeading.jsx';
import { venues } from '../../data/services.js';

export default function Services({ heading = true }) {
  return (
    <section className="band services">
      {heading && (
        <SectionHeading
          kicker="What we do"
          title="Food, coffee and the moments in between"
          text="Two places under one roof — step into either to see what's served."
        />
      )}

      <div className="venue-grid">
        {venues.map((v, i) => (
          <Reveal as="a" href={v.href} className="venue-card" key={v.id} delay={i * 140}>
            <span className="venue-card-img">
              <img src={v.cover} alt="" loading="lazy" />
            </span>
            <span className="venue-card-body">
              <h3>{v.name}</h3>
              <span className="venue-card-text">{v.short}</span>
              <span className="venue-card-link">
                See what's served
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </span>
          </Reveal>
        ))}
      </div>

    </section>
  );
}
