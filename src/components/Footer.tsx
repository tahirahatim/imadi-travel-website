import { BrandLogo } from './BrandLogo';
import { company, services } from '@/data/content';

export function Footer() {
  return <footer className="site-footer shell">
    <div className="footer-top"><div className="footer-brand-group"><BrandLogo className="footer-logo"/><p className="footer-promise">Explore the world like never before.</p></div><a className="back-top" href="#top">Back to top ↑</a></div>
    <div className="footer-columns">
      <div><span className="footer-label">EXPLORE</span><a href="/about">About Imadi</a><a href="/destinations">Destinations</a><a href="/packages">Travel packages</a><a href="/journal">Travel journal</a></div>
      <div><span className="footer-label">TRAVEL WITH US</span><a href="/b2b">B2B travel solutions</a><a href="/leisure">Customised leisure</a><a href="/corporate-mice">Corporate & MICE</a><a href="/services">All services</a></div>
      <div><span className="footer-label">OUR SERVICES</span>{services.slice(0, 4).map(s => <a key={s.title} href="/services">{s.title}</a>)}</div>
      <div><span className="footer-label">SAY HELLO</span><a href={`tel:${company.phoneHref}`}>{company.phone}</a><a href={`mailto:${company.email}`}>{company.email}</a><a href={company.instagram} target="_blank" rel="noreferrer">Instagram · @imaditravel ↗</a></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} IMADI TRAVEL</span><span>DOMESTIC & INTERNATIONAL TRAVEL</span><a href="/contact">CONTACT THE TEAM</a></div>
  </footer>;
}
