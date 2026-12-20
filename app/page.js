import Script from 'next/script';
import { portfolioMarkup } from './portfolio-content.mjs';

export default function Home() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: portfolioMarkup() }} />
      <Script src="/portfolio-interactions.js" strategy="afterInteractive" />
    </>
  );
}
