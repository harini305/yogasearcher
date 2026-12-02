'use client';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { categories } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

export default function CategoryExplorer() {
  const root = useRef(null);
  const trigger = useRef(null);
  const active = useRef(0);
  const [category, setCategory] = useState(0);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(min-width: 801px) and (prefers-reduced-motion: no-preference)', () => {
      trigger.current = ScrollTrigger.create({
        trigger: root.current,
        start: () => `top ${parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h'))}px`,
        end: '+=300%',
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate(self) {
          const next = Math.min(categories.length - 1, Math.floor(self.progress * categories.length));
          if (next !== active.current) {
            active.current = next;
            setCategory(next);
          }
        },
      });
    });
    return () => { media.revert(); trigger.current = null; };
  }, { scope: root });

  const chooseCategory = index => {
    active.current = index;
    setCategory(index);
    if (trigger.current) {
      const destination = trigger.current.start + (trigger.current.end - trigger.current.start) * (index / categories.length + .01);
      window.scrollTo({ top: destination, behavior: 'smooth' });
    }
  };

  return <section className="category-section section" ref={root} aria-labelledby="category-title">
    <div className="container"><div className="section-heading"><h2 id="category-title">Find your flow</h2><p>Pieces that feel as good as they move.</p></div>
      <div className="category-explorer"><div className="category-list" role="tablist" aria-label="Product categories">{categories.map((item, index) => <button key={item.name} role="tab" aria-selected={category === index} className={category === index ? 'active' : ''} onClick={() => chooseCategory(index)}><span>{item.name}</span><small>{item.text}</small><span className="circle-arrow">↗</span></button>)}<Link href={`/shop?category=${categories[category].name}`} prefetch={false} className="text-link">Shop {categories[category].name.toLowerCase()}</Link></div><Link href={`/shop?category=${categories[category].name}`} prefetch={false} className="category-visual">{categories.map((item, index) => <img key={item.image} className={category === index ? 'active' : ''} src={`/images/${item.image}.webp`} alt={`${item.name} collection`} loading={index === 0 ? 'eager' : 'lazy'} />)}<span>Made to move with you</span></Link></div>
    </div>
  </section>;
}
