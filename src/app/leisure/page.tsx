import { divisions } from '@/data/content';
import { packages } from '@/data/packages';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { PackageCard } from '@/components/PackageCard';
import { ContactBand } from '@/components/ContactBand';

export const metadata = { title: 'Customised Leisure Travel', description: 'Bespoke domestic and international travel for individuals and families.' };

export default function LeisurePage() {
  return <main id="top"><PageHero eyebrow="CUSTOMISED LEISURE TRAVEL" title="The journey" italic="is yours." intro={divisions[1].description} image="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2200&q=88"/>
    <section className="section shell detail-intro"><div data-reveal><span className="eyebrow"><i/>MADE FOR YOUR PACE</span><h2>Travel with<br/><em>room to discover.</em></h2></div><div className="detail-copy" data-reveal><p>We design bespoke journeys for individual travellers and families, placing clarity, reliability and an exceptional guest experience at the centre of each trip.</p><p>From domestic breaks to international itineraries, our team coordinates the details and stays alongside you through the journey.</p><a className="pill pill-dark" href="/contact?enquiry=leisure">Plan a journey<span className="round-arrow round-arrow-light">↗</span></a></div></section>
    <section className="section shell"><SectionHeading index="01" eyebrow="A JOURNEY TO BEGIN WITH" title="Winter in" italic="northern Pakistan." text="The current Imadi package collection includes a 10-day winter route through six northern destinations." href="/packages" link="View all package details"/><PackageCard item={packages[0]}/></section><ContactBand/>
  </main>;
}
