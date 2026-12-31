# Project sources & asset notes

Reviewed public source and documentation. No app authentication, engine login or device tests of these upstream projects. Original images are credited below. Tests of this portfolio are separate from the projects below.

## NoLa

[NoLa](https://github.com/RamJabbar/NoLa) is a **team project** for Indonesian, English and German classroom whiteboards and independent pronunciation practice. The owner-provided [app](https://nola-study.vercel.app/) matches the repository README. A command-line request received HTTP 403 Vercel Security Checkpoint, so app availability is unverified. Source reference 18b04b275fbb0acbc92d406568b7af52a3999b6b.

Daffa's authored commits verify his work on the [pronunciation practice and DSP](https://github.com/RamJabbar/NoLa/commit/2745dc21e0610e4d11dd693d02180e7330d1aa42), [Prana integration](https://github.com/RamJabbar/NoLa/commit/37f8ce357ca3964a5a8df1ac52b59eb278456c3b), [offline PWA & WebRTC](https://github.com/RamJabbar/NoLa/commit/8967eec104e9ea3950e6c60b0fd5b238afac771b), [local inference worker](https://github.com/RamJabbar/NoLa/commit/c74b6d9ff791f7ddad8a2c843e2c730d2cde8694) and [ADK whiteboard agent](https://github.com/RamJabbar/NoLa/commit/d62034c8bc81de464bb782cc197a6ce1b09a7021).

- [Rust DSP](https://github.com/RamJabbar/NoLa/blob/main/crates/nola-dsp/src/lib.rs) compiled to WASM tracks pitch with YIN and estimates vowel formants with linear prediction. [Pronunciation studio](https://github.com/RamJabbar/NoLa/blob/main/src/components/pronunciation/LivePronunciationStudio.tsx) supports vowel feedback and target articulation visuals.
- [The acoustic engine](https://github.com/RamJabbar/NoLa/blob/main/src/lib/pronunciation/acoustic-engine.ts) defaults to encrypted Prana requests for phoneme inference. Audio is processed on the remote service in this mode. Local offline phoneme inference requires opting into a model download. No claim that all audio stays on-device by default. No validated real-world accuracy claim.
- [Local LLM worker](https://github.com/RamJabbar/NoLa/blob/main/public/workers/on-device-llm-worker.js) offers Qwen3-0.6B via WebGPU when shader-f16 is present, otherwise WASM. The optional Gemma 4 E2B path requires WebGPU. [Board agent](https://github.com/RamJabbar/NoLa/blob/main/src/lib/ai/board/harness.ts) uses Google ADK plus a local preview fallback. [WebRTC hub](https://github.com/RamJabbar/NoLa/blob/main/src/lib/offline/webrtc-hub.ts) connects the teacher to each student on a shared network. Isolation between Wi-Fi clients may prevent offline pairing.

**Media:** [NoLa team logo](https://github.com/RamJabbar/NoLa/blob/main/public/nola-logo.png) is nola-logo.png. nola-{ng,th,a,oo,ee,i}.svg are real static frames rendered from the project's [ArticulationViewer](https://github.com/RamJabbar/NoLa/blob/main/src/components/pronunciation/ArticulationViewer.tsx) and [calculated target poses](https://github.com/RamJabbar/NoLa/blob/main/src/lib/pronunciation/articulation-data.ts) for /ŋ/, /θ/, /a/, /uː/, /iː/, /ɪ/. The SVG element was extracted with its initial React render, adding an XML namespace to stand alone. Native reference drawings show intended tongue and lip positions, never live subject measurements. Credit NoLa contributors. Do not suggest the portfolio license covers the team's branding or visuals.

## Locus

[Repository](https://github.com/daffa-aditya-p/locus), reviewed at cde49396e241dea7fa07b182ebb05fc094f6425a. Personal Rust harness around the Herdr workspace and terminal runtime. A developer can record tasks, review assignments, authorize a worker and check evidence before accepting the result.

- [Coordinator code](https://github.com/daffa-aditya-p/locus/blob/main/crates/locus-cli/src/coord.rs) routes dependency-ready tasks to idle workers by matching skills to task keywords. This deterministic pass records assignments without launching an engine. The queue [limits concurrent work](https://github.com/daffa-aditya-p/locus/blob/main/crates/locus-core/src/task.rs) to two workers in the documented configuration.
- [Memory](https://github.com/daffa-aditya-p/locus/blob/main/crates/locus-memory/src/lib.rs) persists scoped records in SQLite with FTS5 text search and Markdown export. [Engine launch](https://github.com/daffa-aditya-p/locus/blob/main/crates/locus-engine/src/process.rs) requires approval. [Verification](https://github.com/daffa-aditya-p/locus/blob/main/crates/locus-cli/src/verify.rs) can check files or re-run tests with separate permission. Evidence alone cannot establish semantic correctness.
- [Production qualification](https://github.com/daffa-aditya-p/locus/blob/main/docs/qa/PRODUCTION-QUALIFICATION.md) labels this a partial release candidate. Authenticated external-provider end-to-end operation remains unverified. [Newer UI notes](https://github.com/daffa-aditya-p/locus/blob/main/docs/research/herdr-native-ui.md) establish real native Herdr window captures despite the older README's stale UI caveat.

**Media:** Only native-*.png in [docs/terminal/images](https://github.com/daffa-aditya-p/locus/tree/main/docs/terminal/images) are real window captures using seeded demo tasks. Recommended native-summary-1920x1200.png and native-kanban-1920x1200.png. [Gallery notes and method](https://github.com/daffa-aditya-p/locus/blob/main/docs/terminal/INDEX.md). Non-native coordinate.png, board.png, agents-assigned.png are rendered CLI transcripts. Include LOCUS-LICENSE.txt, a copy of [MIT and third-party notices](https://github.com/daffa-aditya-p/locus/blob/main/LICENSE), copyright 2026 Dapzmichie. Herdr is a separate runtime. The screenshots do not establish authenticated live model runs.

## Bahasa Nusantara

[PyPI package](https://pypi.org/project/bahasa-nusantara/) and [source](https://github.com/daffa-aditya-p/bahasa-nusantara), reviewed at 528bfd2472bd71e26fe40242750ccace6f7cd856. An early Python-based interpreter for learners writing Indonesian-language syntax. [The translator](https://github.com/daffa-aditya-p/bahasa-nusantara/blob/main/src/bahasa_nusantara/indo.py) saves string literals and comments before applying regular-expression replacements, restores those fragments and passes the translated text to Python compile and exec. It includes .nus file handling and a simple REPL. It depends on Python and is not an execution sandbox. Example from verified mappings:

    fungsi sapa(nama):
        tulis("Halo", nama)
    sapa("Daffa")

    def sapa(nama):
        print("Halo", nama)
    sapa("Daffa")

Use lainnya for else if needed. The profile's selain_itu differs from current source. Install with pip install bahasa-nusantara.

## Early work

[Profile](https://github.com/daffa-aditya-p) and [legacy website](https://daffadev.my.id/) confirm school work. Prefer profile labels and actual screenshots over outdated iframe numbering. [Ligazone II](https://ligazone109.wordpress.com/) is the WordPress event site (HTTP 200). [Ligazone III source](https://github.com/daffa-aditya-p/ligazone) confirms the event theme. Its older domain and the OSIS & MPK student platform domain were inaccessible to this client (HTTP 403), so show archived imagery in place of those live links. Original page also links the game described as Tetris, with [Tetris repository](https://github.com/daffa-aditya-p/tetris-react) as another earlier experiment. Preserve #home, #about, #skils and #project anchors where practical.

**Media:** Daffa's earlier [portfolio assets](https://github.com/daffa-aditya-p/portfolio3d/tree/main/public/textures), commit e19f15b08ae6854afb8bc89d0bce9a513f031922. The original files ligazone2.png, ligazone3.png, ospk.png contain JPEG bytes. Local copies ligazone2.jpg, ligazone3.jpg, ospk.jpg use matching extensions and unchanged content.
