import { divisions } from '@/data/content';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { ContactBand } from '@/components/ContactBand';

export const metadata = { title: 'Corporate and MICE Travel', description: 'Corporate travel management and Meetings, Incentives, Conferences and Exhibitions support.' };

export default function CorporatePage() {
  return <main id="top"><PageHero eyebrow="CORPORATE & MICE" title="Bring people" italic="together, well." intro={divisions[2].description} image="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=2200&q=88"/>
    <section className="section shell detail-intro"><div data-reveal><span className="eyebrow"><i/>FOR TEAMS & ORGANISATIONS</span><h2>Make connection<br/><em>count.</em></h2></div><div className="detail-copy" data-reveal><p>We provide strategic event support and on-the-ground logistics for corporate groups of all sizes. Our team coordinates the details of meetings, incentives, conferences and exhibitions with care.</p><a className="pill pill-dark" href="/contact?enquiry=corporate">Plan an event<span className="round-arrow round-arrow-light">↗</span></a></div></section>
    <section className="section shell"><SectionHeading index="01" eyebrow="CORPORATE TRAVEL" title="Smooth logistics." italic="Clear communication." text="End-to-end travel management solutions tailored for corporate travellers and groups."/><div className="corporate-points"><article data-reveal><span>01</span><h3>Corporate travel solutions</h3><p>Strategic travel management designed to optimise corporate budgets, ensure policy compliance, and provide 24/7 support for executives.</p></article><article data-reveal><span>02</span><h3>MICE</h3><p>End-to-end event logistics, managing venue sourcing, accommodation and on-site execution for corporate gatherings.</p></article></div></section><ContactBand/>
  </main>;
}
