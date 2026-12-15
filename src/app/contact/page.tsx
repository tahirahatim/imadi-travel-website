import { company } from '@/data/content';
import { PageHero } from '@/components/PageHero';
import { ContactBand } from '@/components/ContactBand';
import { ContactForm } from '@/components/ContactForm';

export const metadata = { title: 'Contact', description: 'Contact Imadi Travel to discuss a personal, group, corporate or B2B journey.' };

export default function ContactPage() {
  return <main id="top"><PageHero eyebrow="GET IN TOUCH" title="Let’s start" italic="with a conversation." intro="Tell us where you’re headed, what you’re planning, or how we can support your travel business." image="https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=2200&q=88"/>
    <section className="section shell contact-options"><div className="contact-heading" data-reveal><span className="eyebrow"><i/>CONTACT IMADI TRAVEL</span><h2>We’re here<br/>to <em>help you plan.</em></h2><p>Reach out directly using the contact details supplied by Imadi Travel.</p></div><div className="contact-option-list"><a href={`mailto:${company.email}`} data-reveal><span>EMAIL</span><b>{company.email}</b><i>↗</i></a><a href={`tel:${company.phoneHref}`} data-reveal><span>PHONE</span><b>{company.phone}</b><i>↗</i></a><a href={`https://wa.me/${company.phoneHref.replace('+','')}`} target="_blank" rel="noreferrer"><span>WHATSAPP</span><b>Message Imadi Travel</b><i>↗</i></a><a href={company.instagram} target="_blank" rel="noreferrer"><span>INSTAGRAM</span><b>@imaditravel</b><i>↗</i></a></div></section><section className="section shell contact-form-section"><ContactForm/></section><ContactBand/>
  </main>;
}
