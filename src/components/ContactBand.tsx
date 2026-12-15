import { company } from '@/data/content';

export function ContactBand() {
  return <section className="contact-band shell" data-reveal><div className="contact-band-inner"><div><span className="eyebrow eyebrow-light"><i/>YOUR NEXT CHAPTER</span><h2>Explore the world<br/><em>like never before.</em></h2><p>From the first idea to the journey home, we’re here to help you plan.</p></div><div className="contact-band-actions"><a className="pill pill-white" href={`mailto:${company.email}?subject=Travel%20enquiry%20for%20Imadi%20Travel`}>Start a conversation<span className="round-arrow">↗</span></a><a className="contact-phone" href={`tel:${company.phoneHref}`}>{company.phone}</a></div></div></section>;
}
