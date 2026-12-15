'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function MotionScene() {
  const pathname = usePathname();
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.hero-copy, .page-hero-copy').forEach((copy) => {
        const children = Array.from(copy.children);
        gsap.fromTo(children, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.11, ease: 'power3.out', delay: 0.16 });
      });
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.fromTo(element, { y: 32, opacity: 0, filter: 'blur(3px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.82, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 88%', once: true } });
      });
      gsap.utils.toArray<HTMLElement>('[data-image-reveal]').forEach((element) => {
        gsap.fromTo(element, { clipPath: 'inset(8% 0 8% 0 round 22px)', scale: 1.035 }, { clipPath: 'inset(0% 0 0% 0 round 22px)', scale: 1, duration: 1.15, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 85%', once: true } });
      });
      gsap.utils.toArray<HTMLElement>('.division-grid, .service-grid, .journal-grid, .journal-index-grid, .principle-grid').forEach((grid) => {
        const cards = Array.from(grid.children);
        gsap.fromTo(cards, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.09, ease: 'power2.out', scrollTrigger: { trigger: grid, start: 'top 86%', once: true } });
      });
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((element) => {
        gsap.to(element, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    });
    return () => context.revert();
  }, [pathname]);
  return null;
}
