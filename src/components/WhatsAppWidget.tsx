'use client';

import { useState } from 'react';
import { company } from '@/data/content';

const topics = [
  ['Plan a trip', 'Hello Imadi Travel, I would like help planning a trip.'],
  ['Winter Expedition', 'Hello Imadi Travel, please share details about the Winter Expedition 2026–27.'],
  ['Business travel', 'Hello Imadi Travel, I would like to discuss corporate or B2B travel.'],
];

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const href = (message: string) => `https://wa.me/${company.phoneHref.replace('+', '')}?text=${encodeURIComponent(message)}`;
  return <div className="whatsapp-widget">
    {open && <section className="whatsapp-panel" aria-label="WhatsApp concierge">
      <div className="whatsapp-panel-head"><span className="whatsapp-dot"/><div><b>Imadi Travel</b><small>Chat with our travel team</small></div><button type="button" onClick={() => setOpen(false)} aria-label="Close WhatsApp panel">×</button></div>
      <p>How can we help with your journey?</p>
      <div className="whatsapp-topics">{topics.map(([title, message]) => <a key={title} href={href(message)} target="_blank" rel="noreferrer">{title}<span>↗</span></a>)}</div>
      <small className="whatsapp-note">Opens a WhatsApp conversation with Imadi’s official number.</small>
    </section>}
    <button className="whatsapp-trigger" type="button" aria-expanded={open} onClick={() => setOpen(!open)} aria-label={open ? 'Close WhatsApp concierge' : 'Open WhatsApp concierge'}>
      <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3.1A12.3 12.3 0 0 0 5.5 21.8L4 28l6.4-1.7A12.4 12.4 0 1 0 16 3.1Zm0 22.5a10 10 0 0 1-5.1-1.4l-.4-.2-3.8 1 1-3.7-.3-.4A10 10 0 1 1 16 25.6Zm5.5-7.5c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.1 8.1 0 0 1-2.4-1.5 9.2 9.2 0 0 1-1.7-2.1c-.2-.4 0-.5.2-.7l.5-.6.3-.5c.1-.2 0-.4 0-.5l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.4 1 2.8 1.2 3c.1.2 2 3 4.8 4.2.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.8-.8 2-1.5.3-.7.3-1.3.2-1.4s-.2-.2-.5-.4Z"/></svg><span>{open ? 'Close' : 'Chat with us'}</span>
    </button>
  </div>;
}
