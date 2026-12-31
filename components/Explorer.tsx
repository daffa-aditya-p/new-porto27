"use client";
import { useState } from "react";
import { forward, weights, readout, measure, bias } from "@/lib/network";
import type { Locale } from "@/lib/site";
export default function Explorer({ id }: Locale) {
  const [x, set] = useState([0.8, -0.4, 0.6]),
    [deg, rotate] = useState(12),
    [selected, select] = useState(3);
  const [bench, result] = useState<ReturnType<typeof measure>>();
  const { z, h, out, logit } = forward(x);
  const phi = (deg * Math.PI) / 180;
  const nodes = [...x, ...h, out].map((v, i) => {
    const j = i < 3 ? i : i - 3;
    const [u, y, d] =
      i < 3
        ? [-190, 105 * (i - 1), 0]
        : i === 7
          ? [190, 0, 0]
          : [0, 85 * (j - 1.5), j % 2 ? 64 : -64];
    const depth = u * Math.sin(phi) + d * Math.cos(phi),
      s = 950 / (950 + depth);
    return {
      v,
      i,
      x: 310 + s * (u * Math.cos(phi) - d * Math.sin(phi)),
      y: 205 + s * (y - depth * 0.14),
      r: 22 * s,
      name: i < 3 ? "x" + (i + 1) : i === 7 ? "y" : "h" + (i - 2),
    };
  });
  const edges = weights.flatMap((row, i) => [
    ...row.map((w, j) => ({ a: j, b: i + 3, w })),
    { a: i + 3, b: 7, w: readout[i] },
  ]);
  const title = id ? "Eksplorasi jaringan saraf" : "Neural network explorer";
  return (
    <div className="explorer">
      <div className="network">
        <svg viewBox="0 0 620 410" aria-label={title}>
          {edges.map(({ a, b, w }) => (
            <line
              key={a + "-" + b}
              x1={nodes[a].x}
              y1={nodes[a].y}
              x2={nodes[b].x}
              y2={nodes[b].y}
              stroke="#f5f2eb"
              strokeDasharray={w < 0 ? "7 6" : ""}
              strokeWidth={Math.abs(w) * 2.7}
              strokeOpacity={selected === a || selected === b ? 0.95 : 0.21}
            />
          ))}
          {nodes.map(({ x, y, i, v, r, name }) => (
            <g
              key={i}
              role="button"
              tabIndex={0}
              aria-label={name + " " + v.toFixed(2)}
              aria-pressed={selected === i}
              onClick={() => select(i)}
              onKeyDown={(e) => {
                if (["Enter", " "].includes(e.key)) {
                  e.preventDefault();
                  select(i);
                }
              }}
              transform={"translate(" + x + " " + y + ")"}
            >
              <circle
                r={r + 7}
                fill="#111"
                stroke={i === selected ? "#f5f2eb" : "transparent"}
              />
              <circle
                r={r}
                fill={i === selected ? "#f5f2eb" : "#202020"}
                stroke="#aaa"
              />
              <text
                fill={selected === i ? "#080808" : "#f5f2eb"}
                y={6}
                textAnchor="middle"
              >
                {name}
              </text>
              <text
                y={6}
                x={i < 3 ? -r - 12 : r + 12}
                fill="#ddd"
                textAnchor={i < 3 ? "end" : "start"}
              >
                {v.toFixed(2)}
              </text>
            </g>
          ))}
        </svg>
        <label className="orbit">
          {id ? "Rotasi" : "Orbit"}
          <input
            type="range"
            min="-30"
            max="30"
            value={deg}
            onChange={(e) => rotate(+e.target.value)}
          />
          {deg}°
        </label>
      </div>
      <div className="controls">
        <h3>{title}</h3>
        <p>
          {id
            ? "Model edukasi dengan bobot tetap. Geser masukan dan pilih simpul untuk memeriksa aktivasi. Garis putus-putus menandai bobot negatif."
            : "A teaching model with fixed weights. Move an input and select a node to inspect its activation. Dashed lines indicate negative weights."}
        </p>
        {x.map((v, i) => (
          <label key={i}>
            x{i + 1}
            <input
              aria-label={"x" + (i + 1)}
              type="range"
              min="-1"
              max="1"
              step=".05"
              value={v}
              onChange={(e) => {
                set(x.map((n, j) => (i === j ? +e.target.value : n)));
                result(undefined);
              }}
            />
            {v.toFixed(2)}
          </label>
        ))}
        <div className="readout" aria-live="polite">
          <strong>
            {nodes[selected].name} = {nodes[selected].v.toFixed(4)}
          </strong>
          <br />
          {selected < 3 ? (
            id ? (
              "Masukan"
            ) : (
              "Input"
            )
          ) : (
            <>
              w = [
              {(selected === 7 ? readout : weights[selected - 3]).join(", ")}]
              <br />b = {selected === 7 ? -0.2 : bias[selected - 3]} ·{" "}
              {selected === 7
                ? "σ(" + logit.toFixed(3) + ")"
                : "ReLU(" + z[selected - 3].toFixed(3) + ")"}
            </>
          )}
        </div>
        <button className="pill" onClick={() => result(measure(x))}>
          {id ? "Uji inferensi lokal" : "Time local inference"}
        </button>
        <output>
          {"CPU · JavaScript · "}
          {bench
            ? bench.ms.toFixed(2) +
              " ms / " +
              bench.n.toLocaleString(id ? "id" : "en") +
              (id ? " inferensi" : " passes")
            : id
              ? "Belum diukur"
              : "Not timed yet"}
        </output>
      </div>
    </div>
  );
}
