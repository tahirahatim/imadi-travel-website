export function BrandLogo({ className = '' }: { className?: string }) {
  return <a className={`brand-logo ${className}`} href="/" aria-label="Imadi Travel home">
    <picture>
      <img src="/images/imadi-logo.svg" alt="Imadi Travel" width="950" height="411" fetchPriority="high" />
    </picture>
  </a>;
}
