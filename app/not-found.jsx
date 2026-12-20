import Link from 'next/link';

export default function NotFound() {
  return <main className="shell section"><p className="eyebrow">404</p><h1 style={{fontSize:'clamp(2rem, 5vw, 4rem)'}}>Page not found.</h1><p style={{margin:'16px 0 26px'}}>The page you are looking for does not exist.</p><Link className="button primary" href="/">Back to portfolio ↗</Link></main>;
}
