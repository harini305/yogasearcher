import Link from 'next/link';
import { formatPrice } from '@/lib/data';

export default function ProductCard({ product }) {
  return <article className="product-card" data-reveal>
    <Link href={`/shop/${product.slug}`} prefetch={false} className="product-card__media">
      <img src={`/images/${product.image}.webp`} alt={`${product.name} ${product.type.toLowerCase()} in ${product.color}`} loading="lazy" />
      {product.regularPrice && <span className="sale-tag">Last chance</span>}
      <span className="product-card__view">View piece</span>
    </Link>
    <div className="product-card__info">
      <div><Link href={`/shop/${product.slug}`} prefetch={false}>{product.name}</Link><p>{product.type} · {product.material}</p></div>
      <div className="product-card__price">{product.regularPrice && <del>{formatPrice(product.regularPrice)}</del>}<span>{formatPrice(product.price)}</span></div>
    </div>
  </article>;
}
