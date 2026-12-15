import { destinations } from '@/data/content';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { DestinationGrid } from '@/components/DestinationGrid';
import { ContactBand } from '@/components/ContactBand';

export const metadata = { title: 'Destinations', description: 'Explore destinations featured in Imadi Travel’s package and guest journeys.' };

export default function DestinationsPage() {
  return <main id="top"><PageHero eyebrow="DESTINATIONS" title="Find a place" italic="that calls to you." intro="From the Winter Expedition route through northern Pakistan to guest journeys in Murree and Skardu, start with a place and let Imadi help with the details." image="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2200&q=88"/>
    <section className="section shell"><SectionHeading index="01" eyebrow="PLACES IN OUR TRAVEL STORY" title="The north" italic="of Pakistan." text={`${destinations.length} locations featured in Imadi’s current package and company materials.`}/><DestinationGrid/></section><ContactBand/>
  </main>;
}
