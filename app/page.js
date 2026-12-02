'use client';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ProductCard from '@/components/ProductCard';
import CategoryExplorer from '@/components/CategoryExplorer';
import { products } from '@/lib/data';

const slides = ['hero-home', 'hero-look', 'hero-emerald'];
const materials = [
  { name: 'Bamboo', title: 'Softness, naturally.', text: 'Thermoregulating, breathable and exceptionally soft. Bamboo keeps you comfortable through changing temperatures and every kind of practice.', image: 'asa-alt' },
  { name: 'Organic cotton', title: 'Let your skin breathe.', text: 'Natural, durable and easy to care for. Organic cotton uses less water and is grown without GMOs.', image: 'kavali' },
  { name: 'Lyocell', title: 'Go with the flow.', text: 'Made from wood pulp with a silk-like touch. Fresh, quick-drying and beautifully fluid in motion.', image: 'morjim' },
];

export default function Home() {
  const hero = useRef(null);
  const [material, setMaterial] = useState(0);
  const [slide, setSlide] = useState(0);
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const frames = gsap.utils.toArray('.hero-frame');
    frames.forEach(frame => gsap.fromTo(frame, { scale: 1 }, { scale: 1.035, duration: 9, ease: 'sine.inOut', yoyo: true, repeat: -1, force3D: true }));
    gsap.from('.hero-content > *', { y: 24, opacity: 0, duration: .8, stagger: .1, ease: 'power2.out', delay: .15 });
    const timer = setInterval(() => setSlide(current => (current + 1) % slides.length), 6500);
    return () => clearInterval(timer);
  }, { scope: hero });

  return <div className="home-page" ref={hero}>
    <section className="home-hero" aria-label="Yoga Searcher collection">
      <div className="hero-media">{slides.map((image, index) => <div className={`hero-slide ${slide === index ? 'active' : ''}`} key={image}><div className="hero-frame"><img src={`/images/${image}.webp`} alt={index === 0 ? 'Woman practising yoga in Yoga Searcher clothing' : ''} fetchPriority={index === 0 ? 'high' : 'auto'} /></div></div>)}</div>
      <div className="hero-shade" />
      <div className="hero-content container"><h1>Move naturally.<br/>Live fully.</h1><p>Yoga clothing in soft, natural materials. Thoughtfully made in Europe for your practice and everything beyond it.</p><div className="hero-actions"><Link href="/shop" prefetch={false} className="button button--light">Shop the collection</Link><Link href="/retreats" prefetch={false} className="button button--ghost-light">Explore retreats</Link></div></div>
      <div className="hero-dots" aria-label="Choose hero image">{slides.map((_, index) => <button key={index} className={slide === index ? 'active' : ''} onClick={() => setSlide(index)} aria-label={`Show image ${index + 1}`} aria-pressed={slide === index} />)}</div>
    </section>

    <CategoryExplorer />

    <section className="favorites-section section"><div className="container"><div className="section-heading section-heading--row"><div><h2>Your favourites</h2><p>The pieces our community returns to.</p></div><Link href="/shop" prefetch={false} className="text-link">Shop all</Link></div><div className="product-grid product-grid--four">{products.slice(0, 4).map(product => <ProductCard key={product.slug} product={product} />)}</div></div></section>

    <section className="materials-section section"><div className="container materials-grid"><div className="material-photo"><img key={materials[material].image} src={`/images/${materials[material].image}.webp`} alt={`${materials[material].name} yoga clothing`} loading="lazy" /></div><div className="material-copy"><h2>{materials[material].title}</h2><p>{materials[material].text}</p><div className="material-tabs" role="tablist" aria-label="Our materials">{materials.map((item, index) => <button role="tab" aria-selected={material === index} className={material === index ? 'active' : ''} key={item.name} onClick={() => setMaterial(index)}>{item.name}</button>)}</div><Link href="/about" prefetch={false} className="button button--outline">Our commitments</Link></div></div></section>

    <section className="retreat-home section"><div className="container retreat-home__grid"><div className="retreat-collage" data-parallax><img className="retreat-collage__main" src="/images/retreat-place.webp" alt="Yoga Searcher retreat venue in Hossegor" loading="lazy" /><img className="retreat-collage__small" src="/images/retreat-experience.webp" alt="Shared vegetarian meal at the retreat" loading="lazy" /></div><div className="retreat-home__copy"><h2>A little closer<br/>to what matters.</h2><p>Between the Landes forest and the ocean, our farm hosts immersive yoga retreats all year round.</p><ul><li>Passionate teachers from across Europe</li><li>Comfortable accommodation</li><li>Nourishing vegetarian meals</li></ul><Link href="/retreats" prefetch={false} className="button button--light">Experience a retreat</Link></div></div></section>

    <section className="reviews-section section"><div className="container"><div className="section-heading"><h2>Worn, loved, recommended.</h2></div><div className="review-grid"><blockquote data-reveal><div className="stars">★★★★★</div><p>“The cuts and materials are impeccable. The online sale and delivery are perfectly smooth.”</p><cite>Charline V.</cite></blockquote><blockquote data-reveal><div className="stars">★★★★★</div><p>“Impeccable quality of products. Finishes, textiles, comfort. Thank you Yoga Searcher!”</p><cite>S. Benedicte</cite></blockquote><blockquote data-reveal><div className="stars">★★★★★</div><p>“Very satisfied with my leggings, pretty colour and eco-friendly material. Quick delivery too.”</p><cite>Sylvia</cite></blockquote></div></div></section>

    <section className="closing-section fit-footer"><img src="/images/hero-look.webp" alt="Yoga Searcher collection in a calm studio" loading="lazy" /><div className="closing-shade" /><div className="container closing-layout"><div className="closing-content"><h2>Your practice.<br/>Your balance.</h2><p>Natural comfort, wherever the day takes you.</p><Link href="/shop" prefetch={false} className="button button--light">Find your pieces</Link></div><nav className="closing-links" aria-label="Shop the essentials"><h3>The essentials</h3><Link href="/shop?category=Leggings" prefetch={false}>Leggings <span>↗</span></Link><Link href="/shop?category=Bras" prefetch={false}>Bras <span>↗</span></Link><Link href="/shop?category=Pants" prefetch={false}>Pants <span>↗</span></Link><Link href="/shop?category=T-shirts" prefetch={false}>T-shirts <span>↗</span></Link></nav><div className="closing-facts"><span>Natural materials</span><span>Made in Europe</span><span>Free France delivery over €60</span></div></div></section>
  </div>;
}
