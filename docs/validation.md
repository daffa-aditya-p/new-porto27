# Browser and build verification · 1 January 2027

The site exports two homepages and twelve case-study pages. The automated suite uses Chromium 158, Playwright and the production files from out/. Run the commands in README.md using Node 24. Use node tests/verify-links.mjs for local URLs and fragment IDs. Set EXTERNAL=true to list outgoing links.

The layout matrix covers 1920×1080, 1440×900, 1366×768, 768×1024, 390×844 and 360×800. Browser checks include language switching, mobile menu, archive, board moves, restart, sound playback and pause, terminal history, input vectors and node inspection, fallback and navigation. The deployment archive contains the same application as the source. Test code and these notes are excluded from the static export.

## Performance

Lighthouse 13.9.1 used simulated throttling on headless Chromium. A local fixture intercepted requests to serve the exported files. These readings exclude origin and CDN behavior. The desktop profile simulated 40 ms RTT and 10,240 Kbps. Mobile simulated 150 ms, 1,638 Kbps and 4× CPU slowdown. Shared CPU load caused substantial variation.

| Measurement | Desktop | Mobile |
| --- | ---: | ---: |
| Optimized pre-release performance | 98 | 74 |
| Release performance | 79 | 93 |
| Release LCP | 468 ms | 1,560 ms |
| Release CLS | 0 | 0 |
| Release TBT | 472 ms | 294.5 ms |
| Accessibility | 100 | 100 |
| SEO | 92 | 92 |

The desktop score on the release run was below the 90 goal. Main-thread blocking remains variable. Lighthouse also flagged robots.txt in the intercepted environment, along with accessible-name and caching diagnostics. The actual export includes robots.txt and sitemap.xml. Recheck them over the intended public origin. No field INP, sustained device FPS or physical Android results are claimed.

## Content and service checks

The static verifier checked 432 internal references. Of 22 distinct external destinations checked by HTTP, 20 returned 200. The NoLa application returned a Vercel checkpoint (403) and LinkedIn returned 999. The NoLa case also links to source and contribution history. The supplied VERTEX model address required access, so the public GGUF release is linked. Rook-NNUE has no public implementation verified here. Knight is the playable engine. Browser capture uses software graphics. The WebGPU adapter request returned no adapter.

## Final checks

All 10 Playwright tests passed on the release export, including all six viewport sizes. All three Node tests passed. TypeScript, ESLint and the production build succeeded. A forced WebGL context loss restored the static artwork. A second Lighthouse pass on that same release returned 88 desktop and 72 mobile. LCP was 414 ms and 1,560 ms respectively, with CLS of zero. The performance thresholds were not consistently met. The test fixtures exercise local files, so validate public hosting independently.

The checked-in vercel.json was parsed with @vercel/routing-utils. The slash redirects, WASM type and weight-file headers matched the intended paths. The generated HTML, 404 page and engine assets were present. No Vercel deployment was run.
