# Architecture

Next.js App Router statically renders both language roots and twelve case routes via app/[[...path]]. Language is an explicit part of the URL. The root respects an earlier language choice. Metadata, language alternates, canonical URLs, structured data, robots and sitemap all derive from the same source. First-party anchors preserve the original #home, #skils, #project and #about deep links.

## Rendering and motion

The portrait uses the supplied identity's public GitHub image, an SVG silhouette, layered CSS light and a seeded printed texture. The first viewport is independent of the graphics runtime. GSAP and Lenis load after scroll begins. One GSAP clock drives Lenis and ScrollTrigger. Native document navigation owns hash history and back/forward behavior. Case entry uses CSS clipping. Reduced motion keeps all four layer descriptions visible and bypasses the scroll effects.

The sticky narrative has one on-demand Three.js WebGL 2 canvas. An intersection observer gates code loading and rendering. The shader uses view-space normals, a moving specular strip, edge falloff and high-tier grain. Instanced metal fins, a matrix of bars and linked points share geometry. Camera position and layer transforms derive from scroll progress. Render calls are coalesced into animation frames outside React state. Pixel ratio is capped according to device signals and lowered after repeated slow frames. Camera motion stops when the section leaves view. Static SVG backs the narrative under data saving, very low memory, reduced motion, WebGL failure or context loss. Resize, visibility, graphics and animation callbacks are cleaned up.

## Research lab

The SVG explorer uses perspective projection of a 3D graph and interactive camera rotation. Each input runs an explicit fixed-weight 3 → 4 ReLU → 1 sigmoid forward pass in JavaScript. Timing covers 10,000 passes including allocation overhead. This model illustrates mechanics and has no trained accuracy claim. WebGPU and WebNN add unnecessary dispatch overhead for this tiny model. Their availability does not affect these CPU, WASM and WebGL 2 paths.

Knight loads only after explicit confirmation of the 6.36 MB transfer. Chess.js handles UI legality, repetition, promotion and terminal positions. A dedicated worker passes FEN to the original C++ WebAssembly engine with the original v2 evaluator. The engine chooses a real response via capped iterative search. Restart and unmount terminate the worker. The terminal has a finite command dictionary, plain-text rendering, bounded history and no shell access.

## Client state

Sound is muted initially and the audio element uses preload none. The preference is kept on the device. An opted-in listener can resume on the next interaction after navigation. Hidden tabs suspend playback. The only persistent site preferences are language and audio. Model downloads, trackers and embedded third-party pages are absent on initial load.
