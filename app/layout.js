import './portfolio.css';

const url = 'https://muhammad-mubeen.netlify.app';
export const metadata = {
  metadataBase: new URL(url),
  title: 'Muhammad Mubeen | AI & Full-Stack Engineer',
  description: 'Muhammad Mubeen — AI and full-stack engineer, healthcare AI, computer vision, multimodal deep learning and medical imaging research.',
  keywords: ['Muhammad Mubeen', 'AI Engineer', 'Full-Stack Engineer', 'Medical AI', 'Deep Learning', 'Computer Vision', 'UNet++', 'FAST-NUCES'],
  alternates: { canonical: '/' },
  openGraph: { title: 'Muhammad Mubeen | AI & Full-Stack Engineer', description: 'Healthcare AI, intelligent software and multimodal deep learning research.', url, type: 'website', images: [{ url: '/image/mubeen-professional.webp', alt: 'Muhammad Mubeen' }] },
  twitter: { card: 'summary_large_image', title: 'Muhammad Mubeen | AI & Full-Stack Engineer', description: 'Healthcare AI, software engineering and applied research.', images: ['/image/mubeen-professional.webp'] },
  icons: { icon: '/image/mubeen-professional.webp' },
};
const themeScript = "try{let t=localStorage.getItem('mubeen-theme');document.documentElement.dataset.theme=t==='light'||t==='dark'?t:(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark')}catch(e){}";
export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
