# Austin Poythress Portfolio

A modern, developer-focused portfolio built with Astro and designed for GitHub Pages.

## Start locally

```bash
npm install
npm run dev
```

Open `http://localhost:4321`.

## Customize first

Search the project for these placeholders:

- `YOUR_GITHUB_USERNAME`
- `YOUR_EMAIL@example.com`
- `YOUR_LINKEDIN`

Then update:

- `src/data/projects.ts` — project content
- `src/pages/index.astro` — homepage copy
- `public/resume.pdf` — add your résumé
- `astro.config.mjs` — set your final public site URL

## Deploy to GitHub Pages

1. Create a GitHub repository.
2. Push this project to the `main` branch.
3. In GitHub, open **Settings → Pages**.
4. Set **Source** to **GitHub Actions**.
5. Push a new commit or run the workflow manually.

### Project repository URL

For a repository named something other than `YOUR_GITHUB_USERNAME.github.io`, add the repository name as Astro's `base` value:

```js
export default defineConfig({
  site: 'https://YOUR_GITHUB_USERNAME.github.io',
  base: '/REPOSITORY_NAME',
  integrations: [sitemap()],
  output: 'static',
});
```

The cleanest setup is a repository named `YOUR_GITHUB_USERNAME.github.io`, which publishes at the root URL without a base path.

## Build production files

```bash
npm run build
npm run preview
```

The generated site is written to `dist/`.
