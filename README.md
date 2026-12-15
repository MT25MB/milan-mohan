# Milan Mohan Portfolio

A responsive React portfolio with an animated dialogue scene, a career dossier, four featured GitHub projects, reduced-motion controls, and optional synthesized interface sounds.

## Run locally

Requires Node.js 22 or newer.

```sh
npm ci
npm run dev
```

## Publish with GitHub Pages

This folder includes a GitHub Actions workflow that builds and deploys the site.

1. Upload the contents of this folder to the root of a GitHub repository.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, choose **GitHub Actions**.
4. Push to the `main` branch. The workflow builds the Vite app and publishes it.

The Vite base path is relative, so imported assets work on both project pages and user pages. No manual `dist` upload is needed.

## Content and behavior

- Edit the profile, dialogue, research, education, experience, recognition, and featured projects in `src/data/portfolio.ts`.
- The Projects panel highlights Weightless, Sunny, MurmurAI, and Briefr. Each card links to its GitHub repository and to a project site when one is available.
- LinkedIn profile counts are a public-profile snapshot. The volunteer total reflects Milan's correction to 170+ hours; edit `src/data/portfolio.ts` as the profile changes.
- The centered portrait in `src/assets/milan-mohan-portrait-cropped.png` uses the transparent image Milan supplied.
- Sound effects are synthesized in the browser and start muted. The SFX control enables them after a user click. The Reduce Motion toggle also honors the operating-system preference.
