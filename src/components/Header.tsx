'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { BrandLogo } from './BrandLogo';

const links = [
  ['About', '/about'], ['Solutions', '/b2b'], ['Leisure', '/leisure'], ['Corporate', '/corporate-mice'], ['Services', '/services'], ['Destinations', '/destinations'], ['Packages', '/packages'], ['Journal', '/journal'],
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <header className="site-header shell">
    <BrandLogo compactOnMobile />
    <button className={`menu-toggle ${open ? 'is-open' : ''}`} type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
    <nav className={open ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
      {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)} aria-current={pathname === href ? 'page' : undefined}>{label}</a>)}
    </nav>
    <a className="header-cta" href="/contact">Enquire <span aria-hidden="true">↗</span></a>
  </header>;
}
