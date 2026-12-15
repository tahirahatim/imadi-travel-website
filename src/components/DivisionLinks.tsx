import { divisions } from '@/data/content';

export function DivisionLinks() {
  return <div className="division-grid">{divisions.map(item => <a className="division-card" href={`/${item.slug}`} key={item.slug} data-reveal><span className="division-number"><i/>{item.number}</span><div><h3>{item.title}</h3><p>{item.description}</p></div><span className="round-arrow">↗</span></a>)}</div>;
}
