import { destinations } from '@/data/content';

export function DestinationGrid({ limit }: { limit?: number }) {
  const items = limit ? destinations.slice(0, limit) : destinations;
  return <div className="destination-grid">{items.map((destination, index) => <a className={`destination-card destination-${(index % 4) + 1}`} href="/contact" key={destination.title} data-reveal>
    <img src={`https://images.unsplash.com/${destination.image}?auto=format&fit=crop&w=1100&q=82`} alt={`${destination.title}, ${destination.area}`} loading="lazy"/>
    <span className="destination-shade"/><span className="destination-area">{destination.area.toUpperCase()}</span><span className="destination-title">{destination.title}<i aria-hidden="true">↗</i></span>
  </a>)}</div>;
}
