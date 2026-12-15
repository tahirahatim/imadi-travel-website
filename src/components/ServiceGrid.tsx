import { services } from '@/data/content';

export function ServiceGrid() {
  return <div className="service-grid">{services.map((service, index) => <article className="service-card" key={service.title} data-reveal><span className="service-meta"><i/>{service.category}<b>{String(index + 1).padStart(2, '0')}</b></span><h3>{service.title}</h3><p>{service.description}</p></article>)}</div>;
}
