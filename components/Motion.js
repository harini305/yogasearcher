'use client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

gsap.registerPlugin(ScrollTrigger);

export default function Motion() {
  const pathname = usePathname();
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    let context;
    const timer = setTimeout(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      context = gsap.context(() => {
        gsap.utils.toArray('[data-reveal]').forEach(el => {
          if (el.getBoundingClientRect().top < window.innerHeight) return;
          gsap.from(el, { y: 28, opacity: 0, duration: .75, ease: 'power2.out', immediateRender: false, scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
        });
        gsap.utils.toArray('[data-parallax] img').forEach(img => gsap.fromTo(img, { yPercent: -3 }, { yPercent: 3, ease: 'none', immediateRender: false, scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
      });
    }, 120);
    return () => { clearTimeout(timer); context?.revert(); };
  }, [pathname]);
  return null;
}
