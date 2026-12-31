// Knight's C++ web ABI. Square IDs are little-endian rank-file. Promote code
// occupies bits 12–14. Only the evaluator and search are hosted in this worker.
let e;
async function start() {
  const [wasm, weights] = await Promise.all(
    ["engine.wasm", "knight-nnue-v2.bin"].map(async (name) => {
      const r = await fetch(name);
      if (!r.ok) throw Error();
      return r.arrayBuffer();
    }),
  );
  e = (await WebAssembly.instantiate(wasm, {})).instance.exports;
  if (weights.byteLength !== 6308936 || weights.byteLength > e.nnue_max_bytes())
    throw Error();
  new Uint8Array(e.memory.buffer, e.nnue_ptr(), weights.byteLength).set(
    new Uint8Array(weights),
  );
  if (e.nnue_load(weights.byteLength) !== 1) throw Error();
  e.new_game();
  postMessage({ type: "ready" });
}
const square = (m) => "abcdefgh"[m & 7] + (1 + ((m >> 3) & 7));
self.onmessage = async ({ data }) => {
  try {
    if (data === "init") return await start();
    const buf = new Uint8Array(e.memory.buffer, e.fen_ptr(), 256);
    buf.fill(0);
    buf.set(new TextEncoder().encode(data));
    if (!e.set_fen()) throw Error();
    const startTime = performance.now();
    e.knight_prepare();
    if (!e.forced_distance())
      for (let d = 1; d <= 5; d++) {
        if (
          !e.knight_iter_depth(d, 20000) ||
          performance.now() - startTime > 500
        )
          break;
      }
    const m = e.knight_pick_best();
    if (!m) throw Error();
    postMessage({
      type: "move",
      from: square(m),
      to: square(m >> 6),
      promotion: " nbrq"[(m >> 12) & 7]?.trim() || undefined,
      ms: performance.now() - startTime,
      depth: e.knight_depth_done(),
    });
  } catch {
    postMessage({ type: "error" });
  }
};
