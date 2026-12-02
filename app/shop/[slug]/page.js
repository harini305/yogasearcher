import { notFound } from 'next/navigation';
import { products } from '@/lib/data';
import ProductDetails from '@/components/ProductDetails';

export function generateStaticParams() { return products.map(product => ({ slug: product.slug })); }
export async function generateMetadata({ params }) { const { slug } = await params; const product = products.find(p => p.slug === slug); return { title: product ? `${product.name} ${product.type}` : 'Product' }; }

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = products.find(p => p.slug === slug);
  if (!product) notFound();
  const related = [...products.filter(p => p.slug !== slug && p.type === product.type), ...products.filter(p => p.slug !== slug && p.type !== product.type)].slice(0, 3);
  return <ProductDetails product={product} related={related} />;
}
