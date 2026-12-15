export function SectionHeading({ index, eyebrow, title, italic, text, href, link = 'Explore more' }: { index?: string; eyebrow: string; title: string; italic?: string; text?: string; href?: string; link?: string }) {
  return <div className="section-heading" data-reveal>
    <div><span className="eyebrow"><i />{index ? `${index} / ` : ''}{eyebrow}</span><h2>{title}{italic && <><br/><em>{italic}</em></>}</h2></div>
    {(text || href) && <div className="heading-side">{text && <p>{text}</p>}{href && <a className="pill pill-outline" href={href}>{link}<span className="round-arrow">↗</span></a>}</div>}
  </div>;
}
