# ShipYard

ShipYard is a responsive product catalog built with Next.js, React, TypeScript, and the App Router. Browse six everyday products, view product details and specifications, and compare features.

## Live site and Lighthouse

- **Live site:** Add the deployed GitHub Pages URL here.
- **Local Lighthouse:** 99 Performance, 95 Accessibility, 100 Best Practices, and 100 SEO. Scores vary by browser and device; run Lighthouse against the deployed site for its current results.

## Run locally

Requirements: Node.js 20.9 or later and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000/shipyard/](http://localhost:3000/shipyard/).

## Available commands

```bash
npm run lint
npm run build
npm start
```

The production build creates a static export in `out/`. Run `npm start` after building to preview it locally. It uses port 3000 when available, otherwise it selects the next available port; use the URL printed in the terminal.

## Deploy to GitHub Pages

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and deploys the static export. The site is configured for the repository path `/shipyard/`. After deployment, replace the live-site placeholder above with the published URL and add a real Lighthouse result.
