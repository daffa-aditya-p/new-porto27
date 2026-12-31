"use client";
import { useState } from "react";
import type { Locale } from "@/lib/site";
export function Query({ id }: Locale) {
  const [s, pick] = useState(0);
  const steps = id
    ? ["Parser", "Rencana", "Indeks", "Halaman"]
    : ["Parse", "Plan", "Index", "Page"];
  const rows = id
    ? [
        "Akun dicari berdasarkan id. Parser memisahkan nama tabel, kolom yang diminta, dan kondisi pencarian.",
        "Dalam contoh ini, indeks cocok dengan kunci pencarian. Perencana dapat membandingkan biaya pembacaan indeks dengan pemindaian tabel.",
        "Pencarian B+Tree menghasilkan acuan baris berupa nomor halaman dan slot. MVCC menentukan versi yang terlihat.",
        "Header berukuran 40 byte. Setiap slot 4 byte menunjuk ke rekaman di sisi lain halaman. Direktori dan data tumbuh saling mendekat.",
      ]
    : [
        "The parser separates the table name, the requested column and the condition on id.",
        "Here the key has a matching index. The planner can compare a sequential scan with the cost of an index lookup.",
        "A B+Tree lookup leads to a row reference with a page number and slot. MVCC determines which version is visible.",
        "A 40-byte header precedes the directory. Each 4-byte slot points to a record at the far end. The directory and records grow toward each other.",
      ];
  return (
    <section className="query">
      <h3>{id ? "Menelusuri satu baris" : "Tracing one row"}</h3>
      <p>
        {id ? "Ilustrasi kueri dengan indeks" : "Illustrative indexed query"}
      </p>
      <code>SELECT name FROM users WHERE id = 7</code>
      <div className="options">
        {steps.map((v, i) => (
          <button key={v} aria-pressed={s === i} onClick={() => pick(i)}>
            {v}
          </button>
        ))}
      </div>
      <div className="diagram" aria-live="polite">
        {s === 0 ? (
          <div className="tree">
            <b>SELECT</b>
            <div>
              <span>name</span>
              <span>users</span>
              <span>id = 7</span>
            </div>
          </div>
        ) : s === 1 ? (
          <div className="tree">
            <b>users</b>
            <div>
              <span>SeqScan</span>
              <strong>IndexScan</strong>
            </div>
          </div>
        ) : s === 2 ? (
          <div className="tree">
            <b>7 | 13</b>
            <div>
              <span>2 · 4</span>
              <strong>7 · 10</strong>
              <span>13 · 16</span>
            </div>
          </div>
        ) : (
          <div className="slots">
            <span>40 B</span>
            <i />
            <i />
            <i />
            <div>{id ? "Ruang kosong" : "Free space"}</div>
            <b />
            <b />
            <b />
          </div>
        )}
      </div>
      <p>{rows[s]}</p>
    </section>
  );
}
export function Phonemes({ id }: Locale) {
  const [i, set] = useState(0);
  const a = [
    ["ng", "ŋ", "sing"],
    ["th", "θ", "thin"],
    ["ee", "iː", "see"],
    ["i", "ɪ", "sit"],
    ["oo", "uː", "moon"],
  ];
  return (
    <div className="phonemes">
      <img
        src={"/art/nola-" + a[i][0] + ".svg"}
        loading="lazy"
        alt={(id ? "Artikulasi untuk " : "Articulation for ") + a[i][1]}
      />
      <div>
        <h3>{id ? "Posisi artikulasi" : "Articulation targets"}</h3>
        <p>
          {id
            ? "Pilih bunyi bahasa Inggris untuk melihat acuan posisi lidah di NoLa."
            : "Choose an English sound to inspect its tongue position in NoLa."}
        </p>
        <div className="options">
          {a.map(([src, sym, word], j) => (
            <button key={src} aria-pressed={j === i} onClick={() => set(j)}>
              /{sym}/ <span lang="en">{word}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
