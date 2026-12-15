import { packages } from '@/data/packages';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { PackageCard } from '@/components/PackageCard';
import { ContactBand } from '@/components/ContactBand';

export const metadata = { title: 'Travel Packages', description: 'Explore Imadi Travel’s Winter Expedition package and view dates, routes, prices and inclusions.' };

export default function PackagesPage() {
  return <main id="top"><PageHero eyebrow="WINTER EXPEDITION · 2026–27" title="Winter Expedition" italic="all in one epic adventure." intro="10 days across Kashmir, Neelum Valley, Shogran, Swat, Malam Jabba and Kalam. 25 December 2026 — 3 January 2027." image="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2200&q=88"/>
    <section className="section shell"><SectionHeading index="01" eyebrow="THE IMADI COLLECTION" title="Winter in" italic="the mountains." text="Pricing, dates, route and package inclusions are shown as supplied. Contact Imadi to confirm availability."/><div className="package-list">{packages.map(item => <PackageCard item={item} key={item.slug}/>)}</div><p className="package-footnote">Itinerary and exclusions have not been provided in the supplied package material.</p></section><ContactBand/>
  </main>;
}
