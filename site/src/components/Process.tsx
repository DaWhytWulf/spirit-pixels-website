import {useEffect, useRef, useState} from 'react';
import {process} from '../content';
import {asset} from '../lib/asset';
import {clamp, easeOutCubic, pinProgress, range} from '../lib/math';
import {onFrame} from '../lib/scroll';
import {Title} from './Title';

/**
 * The five working principles, drawn as you scroll. The section pins while
 * five legs of one line ink themselves in order; a marker rides the leg being
 * drawn and each principle's node fills the moment its leg lands.
 */

const SECTION_VH = 380;
const WINDOW = [0.06, 0.94] as const;

// Start point, then one node per principle.
const POINTS = [
  [40, 300],
  [230, 390],
  [440, 150],
  [650, 380],
  [870, 140],
  [1110, 310],
] as const;

const LEGS = POINTS.slice(1).map(([x2, y2], i) => {
  const [x1, y1] = POINTS[i];
  const dx = (x2 - x1) * 0.5;
  return `M${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
});

export function Process() {
  const rootRef = useRef<HTMLElement>(null);
  const legRefs = useRef<SVGPathElement[]>([]);
  const nodeRefs = useRef<SVGRectElement[]>([]);
  const textRefs = useRef<SVGTextElement[]>([]);
  const markerRef = useRef<SVGGElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    let lastP = -1;
    let current = 0;
    return onFrame(() => {
      const root = rootRef.current;
      if (!root) return;
      const {p, rect, vh} = pinProgress(root);
      if (rect.bottom < 0 || rect.top > vh) return;
      if (Math.abs(p - lastP) < 0.00005) return;
      lastP = p;

      const u = range(p, ...WINDOW) * LEGS.length;
      const s = clamp(Math.floor(u), 0, LEGS.length - 1);
      if (s !== current) {
        current = s;
        setStep(s);
      }
      legRefs.current.forEach((path, i) => {
        const k = easeOutCubic(clamp(u - i));
        path.style.strokeDashoffset = String(1 - k);
        const node = nodeRefs.current[i];
        const landed = k > 0.98;
        node.style.fill = landed ? '#ff5b2e' : '#070b14';
        textRefs.current[i].style.fill = landed ? '#070b14' : '#e9e4d8';
        if (i === s) {
          const pt = path.getPointAtLength(path.getTotalLength() * k);
          markerRef.current!.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
        }
      });
    });
  }, []);

  const current = process.steps[step];

  return (
    <section ref={rootRef} id="our-process" aria-labelledby="process-title" className="relative bg-ink" style={{height: `${SECTION_VH}svh`}}>
      <div className="sticky top-0 flex h-screen-s flex-col overflow-hidden px-4 pt-20 pb-8 sm:px-6 md:px-[6vw] md:pt-24">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-label text-accent uppercase">{process.eyebrow}</p>
            <h2 id="process-title" className="wide mt-3 max-w-[18ch] text-display text-paper uppercase">
              <Title text={process.heading} />
            </h2>
          </div>
          <p className="font-mono text-label text-mute uppercase" aria-live="off">
            Principle <span className="text-paper tabular-nums">0{step + 1}</span> / 0{process.steps.length}
          </p>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center">
          <svg viewBox="0 0 1200 520" className="h-auto max-h-full w-full" role="img" aria-label="A line drawn through five points, one for each of our working principles.">
            {/* Ghost of the full route, then the inked legs over it. */}
            {LEGS.map((d, i) => (
              <path key={`g${i}`} d={d} fill="none" stroke="#fff" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="3 7" />
            ))}
            {LEGS.map((d, i) => (
              <path
                key={i}
                ref={(el) => {
                  if (el) legRefs.current[i] = el;
                }}
                d={d}
                pathLength={1}
                fill="none"
                stroke="#e9e4d8"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="1 1"
                strokeDashoffset="1"
              />
            ))}

            {POINTS.slice(1).map(([x, y], i) => (
              <g key={i}>
                <rect
                  ref={(el) => {
                    if (el) nodeRefs.current[i] = el;
                  }}
                  x={x - 20}
                  y={y - 20}
                  width="40"
                  height="40"
                  rx="4"
                  fill="#070b14"
                  stroke="#e9e4d8"
                  strokeWidth="2"
                />
                <text
                  ref={(el) => {
                    if (el) textRefs.current[i] = el;
                  }}
                  x={x}
                  y={y + 7}
                  textAnchor="middle"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="20"
                  fill="#e9e4d8"
                >
                  {i + 1}
                </text>
              </g>
            ))}

            <g ref={markerRef} transform={`translate(${POINTS[0][0]} ${POINTS[0][1]})`}>
              <rect x="-11" y="-11" width="22" height="22" fill="#ff5b2e" opacity="0.3" transform="rotate(45)" />
              <rect x="-5" y="-5" width="10" height="10" fill="#fff" transform="rotate(45)" />
            </g>
          </svg>
        </div>

        {/* Current principle. */}
        <div className="grid gap-4 border-t border-white/10 pt-5 md:grid-cols-[auto_1fr_auto] md:items-end md:gap-10">
          <p className="font-mono text-label text-accent uppercase">0{step + 1}</p>
          <div key={step} className="animate-[leg-in_0.6s_cubic-bezier(0.16,1,0.3,1)]" aria-live="polite">
            <h3 className="wide text-[1.125rem] tracking-[0.01em] text-paper uppercase md:text-[1.5rem]">{current.title}</h3>
            <p className="mt-1.5 max-w-[40rem] text-body text-text/70">{current.body}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5" aria-hidden="true">
              {process.steps.map((_, i) => (
                <span key={i} className={`h-1 w-8 rounded-full transition-colors duration-500 ${i <= step ? 'bg-accent' : 'bg-white/15'}`} />
              ))}
            </div>
            <a href={asset(process.more.href)} className="font-mono text-label text-paper uppercase underline decoration-accent underline-offset-4 max-md:hidden">
              {process.more.label} →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
