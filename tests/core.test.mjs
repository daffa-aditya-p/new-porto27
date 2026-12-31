import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { forward, measure } from "../lib/network.ts";
test("ReLU/bias and sigmoid at zero", () => {
  const y = forward([0, 0, 0]);
  assert.deepEqual(y.h, [0.1, 0, 0.2, 0]);
  assert.ok(Math.abs(y.out - 1 / (1 + Math.exp(-0.06))) < 1e-12);
});
test("nonzero vector and timing loop preserve output", () => {
  const x = [1, -1, 0.5],
    a = forward(x);
  assert.deepEqual(
    a.h.map((v) => +v.toFixed(2)),
    [1.45, 0, 0, 0.65],
  );
  assert.ok(Math.abs(measure(x, 100).mean - a.out) < 1e-10);
});
test("authentic Knight v2 loads, can reply to e4 and reset", async () => {
  const wasm = fs.readFileSync("public/knight/engine.wasm"),
    b = fs.readFileSync("public/knight/knight-nnue-v2.bin");
  const e = (await WebAssembly.instantiate(wasm, {})).instance.exports;
  new Uint8Array(e.memory.buffer).set(b, e.nnue_ptr());
  assert.equal(e.nnue_load(b.byteLength), 1);
  e.new_game();
  assert.equal(e.legal_moves(), 20);
  assert.ok(e.make_move(12 | (28 << 6)));
  e.knight_prepare();
  e.knight_iter_depth(2, 20000);
  assert.ok(e.make_move(e.knight_pick_best()));
  e.new_game();
  assert.equal(e.legal_moves(), 20);
});
