'use client';

import { FormEvent, useState } from 'react';

type Status = 'idle' | 'sending' | 'success' | 'error';

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('sending');
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch('https://formsubmit.co/ajax/connect@imaditravel.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, _subject: 'New enquiry · Imadi Travel website', _template: 'table' }),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error('Submission failed');
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    } finally {
      window.clearTimeout(timeout);
    }
  }

  return <form className="contact-form" onSubmit={submit}>
    <div className="contact-form-heading"><span className="eyebrow"><i/>SEND AN ENQUIRY</span><h3>Tell us a little<br/>about your <em>plans.</em></h3><p>Share a few details and the Imadi team will be in touch.</p></div>
    <div className="contact-fields">
      <label>Your name<input name="name" autoComplete="name" required placeholder="Full name"/></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com"/></label>
      <label>Phone number <span>(optional)</span><input name="phone" type="tel" autoComplete="tel" placeholder="+92"/></label>
      <label>What can we help with?<select name="travel interest" defaultValue=""><option value="" disabled>Select an enquiry type</option><option>Leisure travel</option><option>Travel package</option><option>Corporate & MICE</option><option>B2B travel solutions</option><option>Other travel services</option></select></label>
      <label className="contact-message">Your message<textarea name="message" required rows={5} placeholder="Where would you like to go?"/></label>
    </div>
    <div className="contact-submit-row"><button className="pill pill-dark" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send your enquiry'} <span className="round-arrow round-arrow-light">↗</span></button>
      <p className={`form-status form-status-${status}`} role="status" aria-live="polite">{status === 'success' ? 'Thank you — your enquiry has been submitted.' : status === 'error' ? 'We could not confirm delivery. Please try again or email connect@imaditravel.com.' : ''}</p></div>
  </form>;
}
