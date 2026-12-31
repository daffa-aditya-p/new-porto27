# Daffa Aditya Pratama · Portfolio 2027

A bilingual computational exhibition. The production build is a portable Next.js static export. No credentials, remote database, API subscription or environment variables are needed.

## Development

Use Node 24 and npm 11. From this folder run the following commands.

```sh
npm ci
npm run develop
```

Open [localhost](http://localhost:3000/). Use `/id/` for Indonesian. Select EN to clear the Indonesian preference. All assets resolve from the domain root.

## Verification and delivery

```sh
npm run lint
npm run check
npm test
npm run build
npx playwright install chromium
npm run e2e
python3 -m http.server 8080 --directory out
```

Open [the production build](http://localhost:8080/). The Playwright suite uses files from `out/` by default. Set `SITE_URL=http://localhost:8080/` to exercise a running server. Set `QA_DIR=reports` to save browser captures. Set `CHROME_BIN` to an installed Chromium executable for `node tests/audit.mjs`. The latter runs Lighthouse against a live `SITE_URL` or locally intercepted files. Keep the trailing slash on SITE_URL.

On a static host use `npm ci` and `npm run build`, publish only `out/` at the origin root, preserve directory indexes, and serve `404.html` for unknown addresses. Configure a real 404 status. Keep `_next/` intact. Serve .wasm as application/wasm and .bin as application/octet-stream. Enable compression and immutable caching on fingerprinted static assets. Keep HTML revalidatable. The canonical domain lives in lib/site.ts. A GitHub project subdirectory would require base-path changes. The build assumes a dedicated domain.

## Editing

- Update profile, links, awards and schools in lib/site.ts. Add both translations in lib/projects.ts. Static routes, case navigation and the sitemap follow the project collection.
- The authentic 460 × 460 photo is public/daffa.jpg. To replace it use a higher resolution original from the same shoot or retrace the normalized silhouette in components/Portrait.tsx for another composition.
- Generate the procedural plates and print texture via `node scripts/plates.mjs` and `node scripts/texture.mjs`. Committed assets are ready to use.
- Read [architecture](docs/architecture.md), [credits](docs/credits.md), [engine evidence](docs/engine-evidence.md), and [project evidence](docs/project-evidence.md) before extending the content.

## Vercel

Import the repository at its root and use Node.js 24.x. The checked-in vercel.json selects the Other preset for static hosting, installs the lockfile with npm ci, runs the existing Next.js build, and publishes out/. Keep the root directory at the repository root. No environment variables or custom rewrites are needed. Directory indexes serve both language versions. Keep trailing slashes enabled to match Next.js. Use the preview URL to check /id/work/dappsql/, /work/knight/ and /#chess before attaching a custom domain.
