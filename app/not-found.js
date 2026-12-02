import Link from 'next/link';
export default function NotFound() { return <section className="not-found fit-footer"><div><h1>A little off balance.</h1><p>This page has moved or no longer exists.</p><Link href="/" prefetch={false} className="button">Back to home</Link></div></section>; }
