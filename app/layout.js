import { Cormorant_Garamond, Jost } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
import { CartProvider } from '@/components/CartProvider';
import CartDrawer from '@/components/CartDrawer';

const display = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-display', weight: ['400', '500', '600'], display: 'swap' });
const body = Jost({ subsets: ['latin'], variable: '--font-body', weight: ['400', '500', '600'], display: 'swap' });

export const metadata = { title: { default: 'Yoga Searcher — Move naturally', template: '%s — Yoga Searcher' }, description: 'Yoga clothing in natural materials, made in Europe. Retreats between the Landes forest and the ocean.' };

export default function RootLayout({ children }) {
  return <html lang="en" className={`${display.variable} ${body.variable}`}><body><CartProvider><a href="#main" className="skip-link">Skip to content</a><Header /><Motion /><main id="main">{children}</main><Footer /><CartDrawer /></CartProvider></body></html>;
}
