import {about} from '../content';
import {useReveals} from '../hooks/useReveals';
import {Title} from './Title';

export function About() {
  const ref = useReveals<HTMLElement>();
  return (
    <section ref={ref} id="about" aria-labelledby="about-title" className="relative bg-ink px-4 py-28 sm:px-6 md:px-[6vw] md:py-40">
      <div data-reveal>
        <p className="font-mono text-label text-accent uppercase">{about.eyebrow}</p>
        <h2 id="about-title" className="wide mt-4 max-w-[16ch] text-display text-paper uppercase">
          <Title text={about.heading} />
        </h2>
      </div>
      <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-8">
        {about.blocks.map((b, i) => (
          <div key={b.title} data-reveal style={{transitionDelay: `${i * 110}ms`}} className="border-t border-white/15 pt-6">
            <p className="font-mono text-label text-accent">0{i + 1}</p>
            <h3 className="wide mt-4 text-[1.125rem] leading-[1.15] tracking-[-0.01em] text-paper uppercase">{b.title}</h3>
            <p className="mt-3 text-body text-text/70">{b.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
