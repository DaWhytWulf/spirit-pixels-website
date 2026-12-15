import {useState, type FormEvent} from 'react';
import {brand, contact} from '../content';
import {useReveals} from '../hooks/useReveals';
import {Title} from './Title';

type Status = 'idle' | 'invalid' | 'sending' | 'sent' | 'error';

/** Contact. Posts to Web3Forms, the same endpoint the live site uses. */
export function Contact() {
  const ref = useReveals<HTMLElement>();
  const [status, setStatus] = useState<Status>('idle');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      setStatus('invalid');
      form.reportValidity();
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {method: 'POST', body: new FormData(form)});
      const json = (await res.json()) as {success?: boolean};
      if (!json.success) throw new Error('rejected');
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  const field =
    'w-full rounded-[4px] bg-white/[0.04] px-4 py-3.5 text-body text-paper ring-1 ring-white/15 outline-none placeholder:text-mute/60 focus:ring-accent user-invalid:ring-red-400/70';
  const reset = () => setStatus('idle');

  return (
    <section ref={ref} id="contact" aria-labelledby="contact-title" className="relative bg-ink px-4 pb-28 sm:px-6 md:px-[6vw] md:pb-40">
      <div className="grid gap-12 border-t border-white/10 pt-20 md:grid-cols-2 md:gap-16 md:pt-28">
        <div data-reveal>
          <p className="font-mono text-label text-accent uppercase">{contact.eyebrow}</p>
          <h2 id="contact-title" className="wide mt-4 text-display text-paper uppercase">
            <Title text={contact.heading} />
          </h2>
          <p className="mt-5 max-w-[28rem] text-body text-text/70">{contact.body}</p>
          <a href={`mailto:${brand.email}`} className="mt-8 inline-block font-mono text-label text-paper uppercase underline decoration-accent underline-offset-4">
            {brand.email}
          </a>
        </div>

        <form noValidate onSubmit={onSubmit} aria-describedby="contact-status" className="space-y-3" data-reveal>
          <input type="hidden" name="access_key" value={brand.formKey} />
          <input type="hidden" name="subject" value="New message from the Spirit Pixels website" />
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block font-mono text-label text-mute uppercase">Your name *</span>
              <input name="name" required autoComplete="name" className={field} onInput={reset} />
            </label>
            <label className="block">
              <span className="mb-1.5 block font-mono text-label text-mute uppercase">Company</span>
              <input name="company" autoComplete="organization" className={field} onInput={reset} />
            </label>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block font-mono text-label text-mute uppercase">Email *</span>
              <input name="email" type="email" required autoComplete="email" className={field} onInput={reset} />
            </label>
            <label className="block">
              <span className="mb-1.5 block font-mono text-label text-mute uppercase">Phone *</span>
              <input name="phone" type="tel" required autoComplete="tel" className={field} onInput={reset} />
            </label>
          </div>
          <label className="block">
            <span className="mb-1.5 block font-mono text-label text-mute uppercase">Message *</span>
            <textarea name="message" required rows={5} className={field} onInput={reset} />
          </label>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="mt-2 w-full rounded-full bg-accent px-6 py-4 font-mono text-label text-ink uppercase transition-colors hover:bg-paper disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p id="contact-status" role="status" className="min-h-[1.25rem] text-[0.8125rem] text-text/70">
            {status === 'invalid' && 'Please fill in the fields marked *, with a valid email.'}
            {status === 'sent' && 'Thanks, your message is on its way. We will get back to you soon.'}
            {status === 'error' && `That did not go through. Please try again, or email ${brand.email}.`}
          </p>
        </form>
      </div>
    </section>
  );
}
