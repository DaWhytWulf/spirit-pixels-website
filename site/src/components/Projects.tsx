import {useEffect, useRef} from 'react';
import {work} from '../content';
import {asset} from '../lib/asset';
import {clamp, pinProgress, range} from '../lib/math';
import {onFrame} from '../lib/scroll';
import {Title} from './Title';

/**
 * The work, as a reel. The section pins and the reel slides sideways with
 * the scroll; the frame nearest the focus line is in full colour, the rest
 * dim back, and each picture drifts against its frame.
 */

const SECTION_VH = 340;

export function Projects() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const cardRefs = useRef<HTMLLIElement[]>([]);
  const imgRefs = useRef<HTMLImageElement[]>([]);
  const barRef = useRef<HTMLSpanElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let lastP = -1;
    return onFrame(() => {
      const root = rootRef.current;
      const track = trackRef.current;
      if (!root || !track) return;
      const {p, rect, vh} = pinProgress(root);
      if (rect.bottom < 0 || rect.top > vh) return;
      if (Math.abs(p - lastP) < 0.00005) return;
      lastP = p;

      const vw = window.innerWidth;
      const k = range(p, 0.04, 0.96);
      // offsetLeft is the untransformed layout position, so this is stable
      // while the track itself is being translated.
      const travel = Math.max(0, track.offsetLeft + track.scrollWidth - vw * 0.94);
      track.style.transform = `translate3d(${-k * travel}px, 0, 0)`;

      let nearest = 0;
      let best = Infinity;
      cardRefs.current.forEach((card, i) => {
        const r = card.getBoundingClientRect();
        const off = (r.left + r.width / 2 - vw * 0.62) / vw; // focus line right of centre
        const a = clamp(Math.abs(off) * 1.6);
        card.style.opacity = String(1 - a * 0.55);
        card.style.transform = `scale(${1 - a * 0.07})`;
        imgRefs.current[i].style.transform = `translate3d(${off * -60}px, 0, 0) scale(1.15)`;
        if (Math.abs(off) < best) {
          best = Math.abs(off);
          nearest = i;
        }
      });
      barRef.current!.style.transform = `scaleX(${k})`;
      countRef.current!.textContent = `0${nearest + 1}`;
    });
  }, []);

  return (
    <section ref={rootRef} id="projects" aria-labelledby="projects-title" className="relative bg-ink" style={{height: `${SECTION_VH}svh`}}>
      <div className="sticky top-0 flex h-screen-s flex-col justify-center overflow-hidden pt-16 md:flex-row md:items-center md:pt-0">
        <div className="relative z-10 shrink-0 px-4 sm:px-6 md:w-[32vw] md:pl-[6vw] md:pr-10">
          <p className="font-mono text-label text-accent uppercase">{work.eyebrow}</p>
          <h2 id="projects-title" className="wide mt-4 text-display text-paper uppercase">
            <Title text={work.heading} />
          </h2>
          <p className="mt-5 max-w-[26rem] text-body text-text/70 max-md:hidden">{work.body}</p>
          <div className="mt-8 flex items-center gap-4 font-mono text-label text-mute uppercase max-md:hidden" aria-hidden="true">
            <span>
              <span ref={countRef} className="text-paper">
                01
              </span>{' '}
              / 0{work.items.length}
            </span>
            <span className="relative h-px w-32 bg-white/15">
              <span ref={barRef} className="absolute inset-0 origin-left bg-accent" style={{transform: 'scaleX(0)'}} />
            </span>
          </div>
          <a href={asset(work.all.href)} className="mt-6 inline-block font-mono text-label text-paper uppercase underline decoration-accent underline-offset-4 max-md:hidden">
            {work.all.label} →
          </a>
        </div>

        <ol ref={trackRef} className="mt-8 flex gap-5 pl-4 will-change-transform sm:pl-6 md:mt-0 md:gap-7 md:pl-0">
          {work.items.map((item, i) => (
            <li
              key={item.title}
              ref={(el) => {
                if (el) cardRefs.current[i] = el;
              }}
              className="w-[70vw] shrink-0 origin-bottom sm:w-[44vw] md:w-[clamp(16rem,24vw,23rem)]"
            >
              <a href={asset(item.href)} className="block">
                <figure>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[6px] bg-ink-2">
                    <img
                      ref={(el) => {
                        if (el) imgRefs.current[i] = el;
                      }}
                      src={asset(item.image)}
                      alt={`${item.title}: ${item.body}`}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover will-change-transform"
                    />
                    <span className="absolute top-3 left-3 rounded-[3px] bg-ink/75 px-2 py-1 font-mono text-[0.625rem] tracking-[0.14em] text-paper uppercase backdrop-blur">{item.tag}</span>
                  </div>
                  <figcaption className="mt-4 flex gap-4">
                    <span className="font-mono text-label text-accent">0{i + 1}</span>
                    <span>
                      <span className="wide block text-[0.9375rem] tracking-[0.02em] text-paper uppercase">{item.title}</span>
                      <span className="mt-1.5 block text-[0.875rem] leading-relaxed text-text/65">{item.body}</span>
                    </span>
                  </figcaption>
                </figure>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
