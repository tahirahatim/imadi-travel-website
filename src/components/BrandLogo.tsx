export function BrandLogo({ className = '', compactOnMobile = false }: { className?: string; compactOnMobile?: boolean }) {
  return <a className={`brand-logo ${compactOnMobile ? 'brand-logo-compact' : ''} ${className}`} href="/" aria-label="Imadi Travel home">
    <picture>
      {compactOnMobile && <source media="(max-width: 900px)" srcSet="/images/imadi-mark.svg" />}
      <img src="/images/imadi-logo.svg" alt="Imadi Travel" width="950" height="411" fetchPriority="high" />
    </picture>
  </a>;
}
