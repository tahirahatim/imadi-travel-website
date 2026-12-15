'use client';

import { useState } from 'react';
import type { TravelPackage } from '@/data/packages';

export function PackageCard({ item }: { item: TravelPackage }) {
  const [open, setOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const gallery = [item.coverImage, ...item.gallery];
  const startingPrice = Math.min(...item.options.flatMap(option => Object.values(option.prices)));
  const availability = { available: 'Available', limited: 'Limited availability', 'sold-out': 'Fully booked', unconfirmed: 'Check availability with Imadi' }[item.availability];
  return <article className="package-feature" data-reveal>
    <div className="package-art" data-image-reveal><img src={gallery[activeImage]} alt={`${item.title} ${activeImage === 0 ? 'mountain landscape' : activeImage === 1 ? 'journey poster' : 'pricing and inclusions poster'}`} className="package-art-image" loading="lazy"/><span className="art-tag">{item.season} · {item.duration}</span><div className="art-controls" aria-label="Package gallery">{gallery.map((_, index) => <button type="button" key={index} aria-label={`Show package image ${index + 1}`} aria-pressed={activeImage === index} onClick={() => setActiveImage(index)}>{String(index + 1).padStart(2, '0')}</button>)}</div></div>
    <div className="package-details"><span className="eyebrow"><i />IMADI JOURNEY · {item.season}</span><h3>{item.title}</h3><p className="package-route">{item.destinations.join(' · ')}</p><div className="package-meta"><div><small>DATES</small><b>{item.departureDates.map(date => `${date.start} — ${date.end}`).join(' · ')}</b></div><div><small>DURATION</small><b>{item.duration}</b></div><div><small>FROM</small><b>{item.currency} {startingPrice.toLocaleString('en-PK')} / person</b></div><div><small>AVAILABILITY</small><b>{availability}</b></div></div>
      <a className="pill pill-dark" href={`/contact?package=${encodeURIComponent(item.title)}`}>Enquire about this journey<span className="round-arrow round-arrow-light">↗</span></a>
      <button className="package-expand" type="button" aria-expanded={open} onClick={() => setOpen(!open)}><span>{open ? 'Close trip details' : 'View trip details'}</span><span aria-hidden="true">{open ? '−' : '+'}</span></button>
    </div>
    {open && <div className="package-expanded">
      <div className="package-expanded-top"><div><span className="eyebrow"><i />ROOM SHARING · PER PERSON</span><h4>Choose your travel option.</h4></div><p>Contact Imadi to check current availability and confirm your booking.</p></div>
      <div className="price-grid">{item.options.map(option => <div className="price-card" key={option.title}><span className="price-option">{option.title}</span>{option.note && <small>{option.note}</small>}<div className="prices"><span>Quad <b>{item.currency} {option.prices.quad.toLocaleString('en-PK')}</b></span><span>Triple <b>{item.currency} {option.prices.triple.toLocaleString('en-PK')}</b></span><span>Double <b>{item.currency} {option.prices.double.toLocaleString('en-PK')}</b></span></div></div>)}</div>
      <div className="package-info-grid"><div><span className="eyebrow"><i />PACKAGE INCLUDES</span><ul className="check-list">{item.inclusions.map(value => <li key={value}><i>✓</i>{value}</li>)}</ul></div>{item.exclusions.length > 0 && <div><span className="eyebrow"><i />NOT INCLUDED</span><ul className="check-list">{item.exclusions.map(value => <li key={value}><i>–</i>{value}</li>)}</ul></div>}</div>
      {item.itinerary.length > 0 && <div className="itinerary-list"><span className="eyebrow"><i/>ITINERARY</span>{item.itinerary.map(day=><article key={day.day}><span>DAY {String(day.day).padStart(2,'0')}</span><h5>{day.title}</h5><p>{day.description}</p></article>)}</div>}
    </div>}
  </article>;
}
