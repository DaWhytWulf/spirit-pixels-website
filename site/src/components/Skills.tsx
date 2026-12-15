import {skills} from '../content';
import {useReveals} from '../hooks/useReveals';
import {asset} from '../lib/asset';
import {Title} from './Title';

/** What we do: eight cards, each a door to its own page. */
export function Skills() {
  const ref = useReveals<HTMLElement>();
  return (
    <section ref={ref} id="skills" aria-labelledby="skills-title" className="relative bg-ink px-4 py-28 sm:px-6 md:px-[6vw] md:py-40">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between" data-reveal>
        <div>
          <p className="font-mono text-label text-accent uppercase">{skills.eyebrow}</p>
          <h2 id="skills-title" className="wide mt-4 text-display text-paper uppercase">
            <Title text={skills.heading} />
          </h2>
        </div>
        <a href={asset(skills.all.href)} className="font-mono text-label text-paper uppercase underline decoration-accent underline-offset-4">
          {skills.all.label} →
        </a>
      </div>

      <ol className="mt-14 grid gap-4 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
        {skills.items.map((s, i) => (
          <li key={s.title} data-reveal style={{transitionDelay: `${(i % 4) * 90}ms`}}>
            <a
              href={asset(s.href)}
              className="group flex h-full min-h-[16rem] flex-col rounded-[28px] bg-ink-2 p-6 ring-1 ring-white/10 transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:ring-accent/60 md:p-7"
            >
              <span className="font-mono text-label text-accent">0{i + 1}</span>
              <h3 className="wide mt-6 text-[1.125rem] leading-[1.1] tracking-[-0.01em] text-paper uppercase">{s.title}</h3>
              <p className="mt-3 text-[0.9375rem] text-text/70">{s.body}</p>
              <span aria-hidden="true" className="mt-auto pt-8 font-mono text-label text-mute uppercase transition-colors group-hover:text-accent">
                Read more →
              </span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
