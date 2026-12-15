export function PageHero({ eyebrow, title, italic, intro, image = '/images/explore-banner.webp', compact = false }: { eyebrow: string; title: string; italic?: string; intro: string; image?: string; compact?: boolean }) {
  return <section className={`page-hero shell ${compact ? 'page-hero-compact' : ''}`} style={{ backgroundImage: `linear-gradient(90deg, rgba(7,43,54,.82) 0%, rgba(7,43,54,.35) 58%, rgba(7,43,54,.12) 100%), url("${image}")` }}>
    <div className="page-hero-copy" data-reveal><span className="eyebrow eyebrow-light"><i />{eyebrow}</span><h1>{title}{italic && <><br/><em>{italic}</em></>}</h1><p>{intro}</p></div><span className="page-hero-index">IMADI TRAVEL <i>·</i> {eyebrow.toUpperCase()}</span>
  </section>;
}
