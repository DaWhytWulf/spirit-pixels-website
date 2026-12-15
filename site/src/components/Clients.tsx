import {clients} from '../content';
import {useReveals} from '../hooks/useReveals';
import {asset} from '../lib/asset';
import {Title} from './Title';

/** Client logos, each on its own light tile: the source JPGs come with every kind of ground. */
export function Clients() {
  const ref = useReveals<HTMLElement>();
  return (
    <section ref={ref} id="clients" aria-labelledby="clients-title" className="relative bg-ink-2 px-4 py-24 sm:px-6 md:px-[6vw] md:py-32">
      <div data-reveal>
        <p className="font-mono text-label text-accent uppercase">{clients.eyebrow}</p>
        <h2 id="clients-title" className="wide mt-4 text-display text-paper uppercase">
          <Title text={clients.heading} />
        </h2>
      </div>
      <ul className="mt-12 grid grid-cols-3 gap-3 sm:grid-cols-4 md:mt-16 md:grid-cols-6 md:gap-4 lg:grid-cols-8" data-reveal>
        {clients.logos.map((l) => (
          <li key={l.name} className="flex aspect-[3/2] items-center justify-center overflow-hidden rounded-[14px] bg-[#f4f1ea] p-2.5">
            <img src={asset(l.src)} alt={l.name} loading="lazy" decoding="async" className="max-h-full max-w-full object-contain" />
          </li>
        ))}
      </ul>
    </section>
  );
}
