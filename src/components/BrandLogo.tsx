import Image from 'next/image';

export function BrandLogo({ className = '' }: { className?: string }) {
  return <a className={`brand-logo ${className}`} href="/" aria-label="Imadi Travel home">
    <Image src="/images/imadi-logo.webp" alt="Imadi Travel" width={310} height={142} priority />
  </a>;
}
