import {useEffect, useRef} from 'react';
import {hero} from '../content';
import {useReducedMotion} from '../hooks/useReducedMotion';
import {asset} from '../lib/asset';
import {clamp, easeOutCubic, lerp, pinProgress, range} from '../lib/math';
import {onFrame, scrollToHash} from '../lib/scroll';

/**
 * Type-led hero. One pinned stage; the scroll does three things to it:
 *
 *   load        a third of the pixel mosaic over the film drops away on its own
 *   0.00 – 0.34 scrolling clears the rest, square by square, onto the film
 *   0.10 – 0.80 the film frame grows and the headline drifts up
 *   0.78 – 1.00 the whole stage lifts away into the page's own ground
 */

const STAGE_VH = 300;
const CELL = 14; // mosaic square, in CSS px
const COLORS = ['#e9e4d8', '#e9e4d8', '#e9e4d8', '#ff5b2e', '#0e1523'];

type Cell = {t: number; c: string};

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const cells = useRef<Cell[]>([]);
  const cols = useRef(0);
  const dirty = useRef(true);
  const reduced = useReducedMotion();
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;

  // Ambient loops stop under reduced motion.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (reduced) v.pause();
    else void v.play().catch(() => {});
  }, [reduced]);

  // Mosaic size: one random threshold and colour per square, fixed seed.
  useEffect(() => {
    const c = canvasRef.current!;
    const sync = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = Math.round(c.clientWidth * dpr);
      c.height = Math.round(c.clientHeight * dpr);
      cols.current = Math.ceil(c.clientWidth / CELL);
      const rows = Math.ceil(c.clientHeight / CELL);
      let seed = 7;
      const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      cells.current = Array.from({length: cols.current * rows}, () => ({t: rand(), c: COLORS[Math.floor(rand() * COLORS.length)]}));
      dirty.current = true;
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(c);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    let lastP = -1;
    let t0 = 0;

    return onFrame((time) => {
      const root = rootRef.current;
      if (!root) return;
      if (!t0) t0 = time;
      const {p, rect} = pinProgress(root);
      if (rect.bottom < 0) return;

      const auto = reducedRef.current ? 0.34 : easeOutCubic(clamp((time - t0) / 1800)) * 0.34;
      const q = Math.max(auto, range(p, 0, 0.34));
      const settling = auto < 0.34;
      if (!settling && !dirty.current && Math.abs(p - lastP) < 0.00005) return;
      lastP = p;
      dirty.current = false;

      // Mosaic.
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const dpr = canvas.width / Math.max(1, w);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (q < 1) {
        const n = cols.current;
        cells.current.forEach((cell, i) => {
          const a = 1 - clamp((q * 1.25 - cell.t) / 0.25);
          if (a <= 0.01) return;
          ctx.globalAlpha = a;
          ctx.fillStyle = cell.c;
          ctx.fillRect((i % n) * CELL, Math.floor(i / n) * CELL, CELL + 0.5, CELL + 0.5);
        });
        ctx.globalAlpha = 1;
      }
      pctRef.current!.textContent = String(Math.round(q * 100)).padStart(3, '0');

      // Frame grows, headline drifts.
      const grow = easeOutCubic(range(p, 0.1, 0.8));
      frameRef.current!.style.transform = `translate3d(0, ${lerp(0, -5, grow)}vh, 0) scale(${lerp(1, 1.3, grow)})`;
      headRef.current!.style.transform = `translate3d(0, ${-grow * 9}vh, 0)`;

      // Whole stage lifts away at the end.
      const exit = range(p, 0.78, 1);
      const content = contentRef.current!;
      content.style.opacity = String(1 - exit);
      content.style.transform = `translate3d(0, ${-exit * 14}vh, 0)`;
    });
  }, []);

  return (
    <section ref={rootRef} id="top" aria-labelledby="hero-title" className="relative bg-ink" style={{height: `${STAGE_VH}svh`}}>
      <div className="sticky top-0 h-screen-s overflow-hidden">
        <div ref={contentRef} className="relative flex h-full flex-col justify-between px-4 pt-24 pb-8 will-change-transform sm:px-6 md:px-[6vw] md:pt-28 md:pb-12">
          <p className="font-mono text-label text-mute uppercase">{hero.eyebrow}</p>

          {/* The film, behind a pixel mosaic that clears on scroll. */}
          <div
            ref={frameRef}
            className="absolute top-[15svh] right-4 aspect-video w-[min(62vw,52svh)] origin-top-right overflow-hidden rounded-[6px] bg-ink-2 will-change-transform sm:right-6 md:top-[17svh] md:right-[6vw] md:w-[min(32vw,56svh)]"
          >
            <video ref={videoRef} src={asset(hero.video)} muted loop playsInline autoPlay preload="auto" aria-hidden="true" tabIndex={-1} className="size-full object-cover" />
            <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />
            <p className="absolute bottom-2 left-2.5 rounded-[3px] bg-ink/70 px-1.5 py-1 font-mono text-[0.625rem] tracking-[0.14em] text-paper uppercase backdrop-blur" aria-hidden="true">
              Resolving <span ref={pctRef} className="tabular-nums">000</span>%
            </p>
          </div>

          <div className="relative z-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end md:gap-12">
            <h1 id="hero-title" ref={headRef} className="wide text-[clamp(2.4rem,11vw,3.6rem)] leading-[0.92] tracking-[-0.035em] text-paper uppercase will-change-transform md:text-hero">
              {hero.lineA} {hero.lineB} <span className="serif-word text-accent normal-case">{hero.word}</span>
            </h1>
            <div className="max-w-[24rem] md:pb-3">
              <p className="text-body text-text/80">{hero.sub}</p>
              <ul className="mt-4 flex flex-wrap gap-2 max-md:hidden">
                {hero.tags.map((t) => (
                  <li key={t} className="rounded-full px-3 py-1.5 font-mono text-[0.625rem] tracking-[0.12em] text-mute uppercase ring-1 ring-white/15">
                    {t}
                  </li>
                ))}
              </ul>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHash('#projects');
                }}
                className="mt-6 inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3.5 font-mono text-label text-ink uppercase transition-colors hover:bg-paper"
              >
                {hero.cta} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
