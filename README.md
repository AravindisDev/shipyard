# ShipYard

ShipYard is a responsive product catalog built with Next.js, React, TypeScript, and the App Router. Browse six everyday products, view product details and specifications, and compare features.

## Live site and Lighthouse

- **Live site:** Add the deployed GitHub Pages URL here.
- **Lighthouse score:** Not measured yet. Run Lighthouse against the deployed site and record the result here.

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
```

The production build creates a static export in `out/`.

## Deploy to GitHub Pages

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and deploys the static export. The site is configured for the repository path `/shipyard/`. After deployment, replace the live-site placeholder above with the published URL and add a real Lighthouse result.
