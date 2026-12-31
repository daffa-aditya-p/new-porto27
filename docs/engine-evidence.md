# Portfolio source checks

## DappsQL

[DappsQL](https://github.com/daffa-aditya-p/dappsql) at 37cb136abc815154ec8e2773ee26044459323c9e, v0.3.3. Source inspection, no native build or benchmark. MIT OR Apache-2.0 in Cargo.toml.

- [The Rust entry points](https://github.com/daffa-aditya-p/dappsql/blob/main/src/engine.rs) support embedded Database and Session. [PgWireServer](https://github.com/daffa-aditya-p/dappsql/blob/main/src/protocol/pgwire.rs) implements PostgreSQL wire v3 over TCP. Both use DappsQL's SQL parser, planner, and executor.
- [Planner](https://github.com/daffa-aditya-p/dappsql/blob/main/src/planner.rs#L1343-L1358) compares scan costs when an index fits. A small-table rule can also select an index. [Author’s query trace](https://github.com/daffa-aditya-p/dappsql/blob/main/docs/query-trace.md) illustrates predicate pushdown, projected scans, hash join and TopN.
- [Slotted pages](https://github.com/daffa-aditya-p/dappsql/blob/main/src/storage/page.rs) contain a 40-byte header and 4-byte slots. The directory grows forward, records grow backward. Compaction preserves live slot IDs, keeping page/slot references usable. [Layout](https://github.com/daffa-aditya-p/dappsql/blob/main/docs/page-format.md).
- [MVCC](https://github.com/daffa-aditya-p/dappsql/blob/main/src/mvcc.rs) checks which row versions are visible to a snapshot. [WAL](https://github.com/daffa-aditya-p/dappsql/blob/main/src/wal.rs) covers logging, checkpoints and recovery. [Persistent B+Tree snapshots](https://github.com/daffa-aditya-p/dappsql/blob/main/src/index/persist.rs) are restored or rebuilt if stale. [Documented limits](https://github.com/daffa-aditya-p/dappsql#known-limitations) include serialized writes, memory-resident indexes, single-threaded joins and aggregations, and no native TLS. No complete PostgreSQL parity claim.

## Knight and Rook

[Chess source](https://github.com/daffa-aditya-p/chess-enggine) at c167f33dc88580b083c91e1d0ff2d4c509afb75e. No standalone LICENSE detected. Credit Daffa Aditya Pratama for his own artifacts and retain their original rights. No Rook-NNUE implementation identified in this public snapshot, the listed repositories or the public model profile. Keep Rook as owner-described exploration only. Do not give it Knight's architecture or test results.

- [Native C++20 UCI v4](https://github.com/daffa-aditya-p/chess-enggine/blob/main/knight-nnue/knight_uci_v4.cpp) uses iterative deepening, alpha-beta negamax and quiescence. [Web C++ engine](https://github.com/daffa-aditya-p/chess-enggine/blob/main/web/engine.cpp) implements position state, legal moves, SIMD and incremental NNUE accumulators. Each perspective uses one of eight king buckets, 768 piece-square inputs and 512 hidden values. SCReLU feeds a phase-dependent output selected from eight buckets.
- [Recorded v2 evaluation](https://github.com/daffa-aditya-p/chess-enggine/blob/main/knight-nnue/results/evaluation-v2.json) reports 3,154,440 trainable parameters and 256 binary parity samples with 5.586 centipawns mean absolute difference. This compares evaluator outputs only. No independent playing-strength claim.
- [Web artifacts](https://github.com/daffa-aditya-p/chess-enggine/tree/main/web) independently smoke-tested with Node's WebAssembly runtime. Initialized weights, confirmed both 20 legal opening moves and 20 black replies after e2e4. Five iterative passes led to the legal reply c7c5. No ONNX, CDN or move map needed in Knight-only play.
- engine.wasm, 55,008 bytes, SHA-256 78e93aeb248fd7dc2c2e72b46911af402d9bf69384c15c64e1dda977a4054ae7
- knight-nnue-v2.bin, 6,308,936 bytes, SHA-256 c4304853d566abc69af10488d9f1e7456171bce153c27eed79da7773a7d3619f

## AxonAI

- [MX4 2.0](https://huggingface.co/Daffaadityp/AxonAI-MX4-2.0) and [adapter](https://huggingface.co/Daffaadityp/AxonAI-MX4-2.0-Adapter). The [adapter configuration](https://huggingface.co/Daffaadityp/AxonAI-MX4-2.0-Adapter/blob/main/adapter_config.json) names unsloth/Qwen3-4B-bnb-4bit, Qwen3ForCausalLM, rank 32 and DoRA enabled on attention and feedforward projections. [GGUF](https://huggingface.co/Daffaadityp/AxonAI-MX4-2.0-GGUF) lists Q2_K, Q4_K_M and Q8_0 files and describes llama.cpp/Ollama use. The profile describes a multimodal experiment. These releases document text generation, with no confirmed deployed vision path.
- [AXONAI-7B-VERTEX-GGUF](https://huggingface.co/Daffaadityp/AXONAI-7B-VERTEX-GGUF) explicitly identifies LoRA fine-tuning on Qwen2.5-7B-Instruct and Q4_K_M quantization. Original URL https://huggingface.co/Daffaadityp/AXONAI-7B-VERTEX returned HTTP 401. Use the verified GGUF URL for visitors. No benchmarks reproduced.

## Bahasa Nusantara

- [PyPI](https://pypi.org/project/bahasa-nusantara/) links to [source](https://github.com/daffa-aditya-p/bahasa-nusantara). [Implementation](https://github.com/daffa-aditya-p/bahasa-nusantara/blob/main/src/bahasa_nusantara/indo.py) temporarily separates strings and comments, maps keywords, then runs translated Python. Examples include tulis, fungsi, jika, lainnya and kembali. Use lainnya for else, since selain_itu in the profile example does not match this implementation. A CLI and REPL are present.
