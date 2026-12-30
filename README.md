# Yash Jagani — Personal Portfolio

A responsive personal portfolio website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Features

- Sticky navigation bar with active section indicator and accessible mobile drawer
- Dark-mode obsidian/navy aesthetic with subtle blue and violet accents
- Sections: Home, About Me, Technical Skills, Featured Projects, Education, Interests, Contact, and Footer
- Client-side validated contact form using a transparent `mailto:` fallback (no fake backend)
- Reduced-motion support via Framer Motion `<MotionConfig reducedMotion="user">`
- SEO metadata, Open Graph tags, semantic HTML, and dynamic SVG favicon

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run lint
npm run build
npm start
```

## Deploying to Vercel

1. Push this directory (`Task 1`) to a GitHub repository.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default **Next.js** framework preset (set Root Directory to `Task 1` if deploying from a parent folder).
4. Click **Deploy**. No environment variables or secrets are required.
