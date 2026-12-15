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
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.fromTo(element, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.72, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 88%', once: true } });
      });
      gsap.utils.toArray<HTMLElement>('[data-image-reveal]').forEach((element) => {
        gsap.fromTo(element, { clipPath: 'inset(8% 0 8% 0 round 22px)' }, { clipPath: 'inset(0% 0 0% 0 round 22px)', duration: 1, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 85%', once: true } });
      });
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((element) => {
        gsap.to(element, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    });
    return () => context.revert();
  }, [pathname]);
  return null;
}
