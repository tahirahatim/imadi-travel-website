import { divisions, services } from '@/data/content';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { ContactBand } from '@/components/ContactBand';

export const metadata = { title: 'B2B Travel Solutions', description: 'Destination management and travel operations support for travel agency partners across Pakistan.' };

export default function B2BPage() {
  const division = divisions[0];
  return <main id="top"><PageHero eyebrow="B2B TRAVEL SOLUTIONS" title="A reliable partner" italic="behind your journeys." intro={division.description} image="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=2200&q=88"/>
    <section className="section shell detail-intro"><div data-reveal><span className="eyebrow"><i/>FOR TRAVEL AGENCIES</span><h2>Make a dependable<br/>extension of <em>your team.</em></h2></div><div className="detail-copy" data-reveal><p>We serve as a destination management and operations partner for travel agencies across Pakistan. Our team manages domestic and international logistics to help partners deliver seamless experiences to their clients.</p><a className="pill pill-dark" href="/contact?enquiry=b2b">Discuss a partnership<span className="round-arrow round-arrow-light">↗</span></a></div></section>
    <section className="section shell"><SectionHeading index="01" eyebrow="PARTNER SUPPORT" title="Reliable from" italic="the first request." text="Travel operations that make it easier to look after your clients."/><div className="partner-list">{services.slice(0,5).map((service,index)=><article className="partner-row" key={service.title} data-reveal><span>{String(index+1).padStart(2,'0')}</span><h3>{service.title}</h3><p>{service.description}</p></article>)}</div></section><ContactBand/>
  </main>;
}
