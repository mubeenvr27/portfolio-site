# Muhammad Mubeen — Portfolio

Personal portfolio for Muhammad Mubeen, AI & Full-Stack Engineer and applied deep learning researcher.

**Live:** https://muhammad-mubeen.netlify.app  
**LinkedIn:** https://www.linkedin.com/in/muhammad-mubeen-ml/

## Development

Requires Node.js 20+.

```bash
npm ci
npm run dev
npm run build
```

## Structure

- `app/portfolio-content.mjs`: projects, professional experience, education, skills, credentials and server-rendered portfolio markup.
- `app/portfolio.css`: responsive dark/light design, animations and reduced-motion support.
- `public/portfolio-interactions.js`: theme persistence, project filters/search, mobile navigation, scroll effects and contact submission.
- `app/layout.js`: SEO and social sharing metadata.
- `app/api/contact/route.js`: contact email endpoint, with optional existing Telegram notification and a direct email fallback.
- `public/image/Mubeen.webp`: existing portrait.

Contact delivery uses the existing `EMAIL_ADDRESS` and `GMAIL_PASSKEY` environment variables. Optional Telegram notifications use `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`. Never commit credentials. The site remains readable without these variables and provides an email fallback.

Research and employer projects are described at a public overview level; no patient data, private source code, unpublished results or clinical validation claims are included.

This repository originally adapted the [Developer Portfolio template](https://github.com/said7388/developer-portfolio); the landing experience has since been redesigned.
