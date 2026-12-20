import Link from 'next/link';

export const metadata = { title: 'Research & writing | Muhammad Mubeen' };

export default function Blog() {
  return (
    <main className="shell section">
      <Link className="text-link" href="/">← Back to portfolio</Link>
      <div className="section-heading" style={{marginTop: '32px'}}>
        <p className="eyebrow">Writing</p>
        <h1 style={{fontSize:'clamp(2.2rem, 5vw, 4rem)'}}>Research & engineering updates</h1>
        <p>Selected public research and engineering updates on LinkedIn.</p>
      </div>
      <div className="skills-grid">
        <article className="education-card"><h2 style={{fontSize:'1.5rem'}}>Multimodal deep learning for flood mapping</h2><p className="education-note">Dual-stream UNet++ and model robustness under input-channel removal.</p><a className="text-link" href="https://www.linkedin.com/feed/update/urn:li:activity:7540545820614418432/" target="_blank" rel="noopener noreferrer">Read update ↗</a></article>
        <article className="education-card"><h2 style={{fontSize:'1.5rem'}}>From satellite imagery to medical imaging</h2><p className="education-note">Exploring missing-modality robustness in multimodal brain tumor segmentation.</p><a className="text-link" href="https://www.linkedin.com/feed/update/urn:li:activity:7540545994619424769/" target="_blank" rel="noopener noreferrer">Read update ↗</a></article>
      </div>
    </main>
  );
}
