import sharp from "sharp";

let seed = 61;
const rand = () =>
  (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 2 ** 32;
const pixels = Buffer.from(
  Array.from({ length: 200 * 200 }, () => rand() * 255),
);
await sharp(pixels, { raw: { width: 200, height: 200, channels: 1 } })
  .toColourspace("b-w")
  .png()
  .toFile("public/art/grain.png");
let mask = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">';
for (let i = 0; i < 2400; i++) {
  const x = 520 + Math.floor(rand() * 270),
    y = 296 + Math.floor(rand() * 480);
  mask +=
    '<path opacity="' +
    rand().toFixed(2) +
    '" d="M' +
    x +
    " " +
    y +
    "h" +
    Math.floor(rand() * 87 + 1) +
    "v" +
    (rand() < 0.95 ? 1 : 4) +
    "H" +
    x +
    'Z"/>';
}
await sharp(Buffer.from(mask + "</svg>"))
  .extract({ left: 500, top: 280, width: 450, height: 510 })
  .png()
  .toFile("public/art/slice.png");
