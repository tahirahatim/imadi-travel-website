import Image from 'next/image';
import { company, principles } from '@/data/content';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { ContactBand } from '@/components/ContactBand';

export const metadata = { title: 'About', description: 'Our story, mission, vision and approach to travel.' };

export default function AboutPage() {
  return <main id="top"><PageHero eyebrow="ABOUT IMADI" title="Every great journey" italic="begins with a vision." intro={`After ${company.experience} in Pakistan’s travel and tourism sector, we founded Imadi Travel to bring greater transparency and a dependable partner to every journey.`} image="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2200&q=88"/>
    <section className="section shell about-story"><div className="about-story-copy" data-reveal><span className="eyebrow"><i/>OUR STORY</span><h2>A partner you<br/>can <em>implicitly trust.</em></h2><p>We realised that modern travellers and corporate partners crave something deeper than a standard itinerary. They need absolute transparency and a partner they can implicitly trust.</p><p>Imadi was founded to build genuine relationships rooted in total honesty. From the moment you start dreaming of a destination to the moment you arrive safely back home, our team is there to support you.</p><a className="text-cta" href="/contact">Talk with Imadi <span>↗</span></a></div><figure className="about-artwork" data-image-reveal><Image src="/images/about-artwork.webp" alt="Original Imadi Travel brand artwork with the message Every great journey begins with a vision" fill sizes="(max-width:760px) 100vw, 48vw"/><figcaption>THE IMADI STORY · ORIGINAL BRAND ARTWORK</figcaption></figure></section>
    <section className="section shell approach-section"><SectionHeading index="01" eyebrow="OUR APPROACH" title="Clear in every" italic="conversation." text="The principles behind each journey and each partnership."/><div className="principle-grid">{principles.map((item,index)=><article key={item.title} className="principle-card" data-reveal><span>{String(index+1).padStart(2,'0')}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></section>
    <section className="mission-section"><div className="mission-inner shell"><article data-reveal><span className="eyebrow eyebrow-light"><i/>OUR MISSION</span><p>{company.mission}</p></article><article data-reveal><span className="eyebrow eyebrow-light"><i/>OUR VISION</span><p>{company.vision}</p></article></div></section><ContactBand/>
  </main>;
}
