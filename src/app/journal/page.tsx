import { journalNotes } from '@/data/content';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { ContactBand } from '@/components/ContactBand';

export const metadata = { title: 'Travel Journal', description: 'Travel ideas and notes based on Imadi Travel’s approach and journeys.' };

export default function JournalPage() {
  return <main id="top"><PageHero eyebrow="TRAVEL JOURNAL" title="Notes for" italic="the way ahead." intro="Ideas from the places, people and care that shape the Imadi approach to travel." image="https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=2200&q=88"/>
    <section className="section shell"><SectionHeading index="01" eyebrow="FROM IMADI TRAVEL" title="A few things" italic="worth knowing." text="These notes draw from the company story, travel services and package information supplied by Imadi."/><div className="journal-index-grid">{journalNotes.map((note,index)=><a href={note.href} key={note.number} className="journal-index-card" data-reveal><span className="journal-meta"><i/>{note.category}<b>{note.number}</b></span><h3>{note.title}</h3><p>{note.text}</p><span className="journal-index-link">Continue exploring <i>↗</i></span><div className={`journal-index-photo journal-index-photo-${index+1}`} /></a>)}</div></section><ContactBand/>
  </main>;
}
