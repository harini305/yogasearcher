import Link from 'next/link';

export default function Footer() {
  return <footer className="site-footer">
    <div className="footer-main"><Link href="/" prefetch={false} className="footer-brand"><img src="/images/logo.png" alt="Yoga Searcher" /></Link><nav aria-label="Footer navigation"><Link href="/shop" prefetch={false}>Shop</Link><Link href="/retreats" prefetch={false}>Retreats</Link><Link href="/about" prefetch={false}>Our commitments</Link></nav><nav aria-label="Customer service"><Link href="/support" prefetch={false}>Delivery & returns</Link><Link href="/support#size-guide" prefetch={false}>Size guide</Link><Link href="/contact" prefetch={false}>Contact us</Link></nav><a className="footer-mail" href="mailto:sav@yogasearcher.com">sav@yogasearcher.com</a></div>
    <div className="footer-base"><span>© 2026 Yoga Searcher</span><span>Free delivery in France over €60</span></div>
  </footer>;
}
