import Reveal from './Reveal.jsx';
import { cx } from '../../utils/helpers.js';

export default function SectionHeading({ kicker, title, text, align = 'left', light = false }) {
  return (
    <header className={cx('sh', `sh-${align}`, light && 'sh-light')}>
      {kicker && (
        <Reveal as="p" className="sh-kicker">
          {kicker}
        </Reveal>
      )}
      <Reveal as="h2" className="sh-title" delay={90}>
        {title}
      </Reveal>
      {text && (
        <Reveal as="p" className="sh-text" delay={180}>
          {text}
        </Reveal>
      )}
    </header>
  );
}
