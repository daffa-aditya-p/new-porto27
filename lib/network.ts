// Small deterministic teaching model. Rows are destination neurons.
export const weights = [
  [0.8, -0.4, 0.3],
  [-0.5, 0.9, 0.2],
  [0.3, 0.6, -0.8],
  [0.6, 0.2, 0.5],
];
export const bias = [0.1, -0.15, 0.2, 0];
export const readout = [1.2, -1.1, 0.7, -0.6];
export const dot = (x: number[], w: number[]) =>
  w.reduce((sum, a, i) => sum + a * x[i], 0);
export function forward(x: number[]) {
  const z = weights.map((row, i) => dot(x, row) + bias[i]);
  const h = z.map((v) => Math.max(0, v));
  const logit = dot(h, readout) - 0.2;
  return { z, h, logit, out: 1 / (1 + Math.exp(-logit)) };
}
export function measure(x: number[], n = 10000) {
  const start = performance.now();
  let sum = 0;
  for (let i = 0; i < n; i++) sum += forward(x).out;
  return { n, ms: performance.now() - start, mean: sum / n };
}
