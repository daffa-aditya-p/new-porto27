import fs from "node:fs";
import sharp from "sharp";
const write = (name, body, w = 1600, h = 1000) => {
  const s =
    '<svg xmlns="http://www.w3.org/2000/svg" width="' +
    w +
    '" height="' +
    h +
    '" viewBox="0 0 ' +
    w +
    " " +
    h +
    '">' +
    body +
    "</svg>";
  if (name === "core") return fs.writeFileSync("public/art/core.svg", s);
  return sharp(Buffer.from(s))
    .webp({ quality: 92 })
    .toFile("public/art/" + name + ".webp");
};
const gradient =
  '<defs><linearGradient id="a" x2=".95" y2=".2"><stop stop-color="#edece6"/><stop offset=".28" stop-color="#767676"/><stop offset=".52" stop-color="#262626"/><stop offset=".9" stop-color="#080808"/><stop offset="1" stop-color="#666"/></linearGradient><radialGradient id="b"><stop stop-color="#353535"/><stop offset="1" stop-color="#101010"/></radialGradient><linearGradient id="c" x2=".95" y2=".2"><stop stop-color="#0f0f0f"/><stop offset=".3" stop-color="#595958"/><stop offset=".7" stop-color="#181817"/><stop offset="1" stop-color="#111"/></linearGradient></defs>';
const range = (n) => Array.from({ length: n }, (_, i) => i);
function sheet(y, w, d, depth, top) {
  return (
    '<g transform="translate(800 ' +
    y +
    ')"><path d="M-' +
    w +
    " 0 0 " +
    d +
    " " +
    w +
    " 0v" +
    depth +
    "L0 " +
    (d + depth) +
    " -" +
    w +
    " " +
    depth +
    'Z" fill="url(#a)" stroke="#999" stroke-width=".8"/><path d="M-' +
    w +
    " 0 0 -" +
    d +
    " " +
    w +
    " 0 0 " +
    d +
    'Z" fill="' +
    top +
    '" stroke="#ddd" stroke-width="1.5"/></g>'
  );
}
let core = gradient;
for (let i = 3; i >= 0; i--) {
  const y = 245 + i * 162;
  core +=
    sheet(y, 413, 185, 32, "url(#c)") + sheet(y - 22, 410, 184, 6, "url(#a)");
  core += '<g transform="matrix(1 .45 -1 .45 800 ' + (y - 194) + ')">';
  for (const j of range(34)) {
    core +=
      '<path d="M0 ' + j * 11.6 + 'h394" stroke="#191919" stroke-width="6"/>';
    if (i !== 1)
      core +=
        '<path d="M' + j * 11.6 + ' 0v394" stroke="#111" stroke-width="4"/>';
  }
  if (!i)
    core +=
      '<rect x="105" y="105" width="184" height="184" fill="url(#c)" stroke="white"/>';
  core += "</g>";
}
write("core", '<g transform="translate(-300 0)">' + core + "</g>", 1000, 1000);
let s = gradient + '<rect width="1600" height="1000" fill="url(#b)"/>';
for (let i = 0; i < 23; i++)
  s += sheet(
    684 - 11 * i - (i > 15 ? 74 : 0) - (i > 21 ? 97 : 0),
    498,
    224,
    7,
    "url(#c)",
  );
s +=
  '<g transform="matrix(1 .45 -1 .45 800 66)"><rect width="456" height="456" fill="#191919" stroke="#98988f"/>';
for (const j of range(38)) {
  let a = 14 * Math.sin(j * 0.2);
  s +=
    '<path stroke="#8e8e89" stroke-width="5" d="M14 ' +
    (12 + j * 11.6) +
    "h" +
    (62 + a) +
    "m18 0h" +
    (120 - a) +
    'm54 0h180"/>';
}
s += "</g>";
for (let x of [302, 800, 1298])
  s +=
    '<path d="M' +
    x +
    ' 74V929" stroke="#c8c8ba" stroke-dasharray="5 6" opacity=".65"/>';
await write("dappsql", s);
s = gradient + '<rect width="1600" height="1000" fill="#0c0c0c"/>';
for (const z of range(124))
  for (const j of range(192)) {
    let u = j / 191,
      v = z / 123,
      x = u * 1800 - 99 + 55 * Math.sin(v * 6 + u * 5),
      y =
        510 +
        (v - 0.5) * 410 +
        157 * Math.sin(6 * u + 2 * v + 1) +
        95 * Math.sin(10 * u - 4 * v) +
        24 * Math.cos(18 * u - v);
    s +=
      '<circle cx="' +
      x.toFixed(1) +
      '" cy="' +
      y.toFixed(1) +
      '" r="' +
      (1.1 + 1.3 * v).toFixed(1) +
      '" fill="#f5f2eb" opacity="' +
      (0.22 + 0.73 * v).toFixed(2) +
      '"/>';
  }
await write("axonai", s);
s = gradient + '<rect width="1600" height="1000" fill="#171717"/>';
const head =
  "M-268 308Q-266 202 -145 137L-18 34Q-2 13 -12 -35L-126 -3L-194 72Q-228 113 -263 81L-301 35Q-318 9 -288 -26L-186 -196 -169 -293 -96 -247 -41 -319 -10 -250Q217 -191 242 64L272 308Z";
for (let i = 44; i >= 0; i--)
  s +=
    '<g transform="translate(' +
    (783 + i * 4) +
    " " +
    (482 - i * 2) +
    ')"><path d="' +
    head +
    '" fill="' +
    (i === 0 ? "url(#a)" : "#161616") +
    '" stroke="#aaa" stroke-width="1.3"/>' +
    (i === 0
      ? '<path d="M-140-151l56-24-40 45z" fill="black"/><path d="M-293 336h601v55h-601z" fill="url(#a)"/>'
      : "") +
    "</g>";
await write("knight", s);
