import { services } from '@/data/content';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { ServiceGrid } from '@/components/ServiceGrid';
import { ContactBand } from '@/components/ContactBand';

export const metadata = { title: 'Travel Services', description: 'Hotel booking, ticketing, visas, transport, corporate travel, MICE, FITs, group tours and educational travel.' };

export default function ServicesPage() {
  return <main id="top"><PageHero eyebrow="TRAVEL SERVICES" title="Every detail," italic="thoughtfully handled." intro="At Imadi Travel, we deliver streamlined, end-to-end travel management solutions tailored for corporate, independent and group travellers." image="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=2200&q=88"/>
    <section className="section shell"><SectionHeading index="01" eyebrow="HOW WE CAN HELP" title="Support at" italic="every stage." text="Explore the travel services available for individual, family, corporate and group journeys."/><ServiceGrid/></section><ContactBand/>
  </main>;
}
