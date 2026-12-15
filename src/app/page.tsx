import Image from 'next/image';
import { company, divisions, journalNotes } from '@/data/content';
import { packages } from '@/data/packages';
import { SectionHeading } from '@/components/SectionHeading';
import { DivisionLinks } from '@/components/DivisionLinks';
import { DestinationGrid } from '@/components/DestinationGrid';
import { TestimonialCarousel } from '@/components/TestimonialCarousel';
import { ContactBand } from '@/components/ContactBand';
import { PackageCard } from '@/components/PackageCard';

const heroPhoto = 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2400&q=88';

export default function HomePage() {
  return <main id="top" className="home-page">
    <section className="hero shell" style={{ backgroundImage: `linear-gradient(90deg,rgba(7,40,50,.58) 0%,rgba(7,40,50,.14) 65%,rgba(7,40,50,.06) 100%),url('${heroPhoto}')` }} aria-labelledby="home-title">
      <div className="hero-copy" data-reveal><span className="eyebrow eyebrow-light"><i/>DOMESTIC & INTERNATIONAL TRAVEL</span><h1 id="home-title">Explore the world<br/><em>like never before.</em></h1><p>Thoughtful travel management for people, families, companies and the partners who bring journeys to life.</p><div className="hero-actions"><a className="pill pill-white" href="/destinations">Discover destinations<span className="round-arrow">↗</span></a><a className="hero-secondary" href="/about">Get to know Imadi <span>↗</span></a></div></div>
      <div className="hero-locations"><span><i/>PAKISTAN</span><span><i/>INTERNATIONAL</span><span><i/>CORPORATE & MICE</span></div>
      <aside className="hero-caption"><p>After {company.experience} in Pakistan’s travel sector, we believe every great journey begins with a partner you can trust.</p><div><span>THE IMADI APPROACH</span><span>01</span></div></aside>
      <a className="hero-scroll" href="#our-approach">SCROLL TO DISCOVER <i/></a>
    </section>

    <section className="section intro-section shell" id="our-approach"><div className="intro-copy" data-reveal><span className="eyebrow"><i/>A TRAVEL PARTNER, BY DESIGN</span><h2>Every great journey<br/>begins with a <em>vision.</em></h2><p>After 12 years of specialised experience in Pakistan’s travel and tourism sector, we realised that modern travellers and corporate partners crave something deeper than a standard itinerary. They need absolute transparency and a partner they can implicitly trust.</p><a className="text-cta" href="/about">Our story <span>↗</span></a></div><a className="brand-art image-reveal" href="/about" data-image-reveal><Image src="/images/explore-banner.webp" alt="Imadi Travel artwork: Explore the world like never before" fill sizes="(max-width: 760px) 100vw, 52vw"/><span>THE IMADI PROMISE <b>↗</b></span></a></section>

    <section className="section divisions-section shell"><SectionHeading index="01" eyebrow="OUR CORE" title="A journey starts" italic="with the right partner." text="Three dedicated travel divisions bring together local experience, transparent support and carefully coordinated details." href="/about" link="Discover Imadi"/><DivisionLinks/></section>

    <section className="section destination-section shell" id="destinations"><SectionHeading index="02" eyebrow="DESTINATIONS" title="Somewhere" italic="that stays with you." text="Explore places named in the Imadi Winter Expedition and guest journeys." href="/destinations" link="Explore destinations"/><DestinationGrid limit={4}/></section>

    <section className="section package-section shell" id="packages"><SectionHeading index="03" eyebrow="THE PACKAGE COLLECTION" title="Your time." italic="Your way." text="A winter journey through northern Pakistan, with three travel options and room-sharing prices." href="/packages" link="View package details"/><PackageCard item={packages[0]}/></section>

    <section className="promise-band"><div className="promise-band-inner shell" data-reveal><div><span className="eyebrow eyebrow-light"><i/>OUR APPROACH</span><h2>Genuine partners.<br/><em>End-to-end care.</em></h2></div><p>We aren’t just here to hand over a ticket. Our team stands by your side at every step—with clear communication, complete transparency and support you can rely on.</p><a href="/about" aria-label="Explore our approach">↗</a></div></section>

    <TestimonialCarousel/>

    <section className="section journal-section shell"><SectionHeading index="04" eyebrow="TRAVEL NOTES" title="Ideas for" italic="the way ahead." text="A few notes on the people, places and care that shape an Imadi journey." href="/journal" link="Visit the journal"/><div className="journal-grid">{journalNotes.map((note,i)=><a href={note.href} className={`journal-card journal-card-${i+1}`} key={note.number} data-reveal><span className="journal-meta"><i/>{note.category}<b>{note.number}</b></span><h3>{note.title}</h3><p>{note.text}</p><span className="journal-arrow">↗</span></a>)}</div></section>

    <ContactBand/>
  </main>;
}
