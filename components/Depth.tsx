"use client";
import { useEffect, useRef } from "react";
import { quality } from "@/lib/renderer";
import type { Locale } from "@/lib/site";
const steps = [
  [
    "Software & interfaces",
    "A query starts as text. A parser gives it a structure the database can reason about.",
    "Perangkat lunak & antarmuka",
    "Kueri bermula dari teks. Parser mengubahnya menjadi struktur yang bisa diolah oleh basis data.",
  ],
  [
    "Systems & data",
    "A row becomes bytes on a page. An index tells the engine where to look.",
    "Sistem & data",
    "Satu baris menjadi kumpulan byte di sebuah halaman. Indeks menunjukkan lokasi yang perlu dibaca.",
  ],
  [
    "Numerical computation",
    "A model stores its weights in matrices. Each multiplication transforms the input vector.",
    "Komputasi numerik",
    "Model menyimpan bobot dalam matriks. Setiap perkalian mengubah vektor masukan.",
  ],
  [
    "Neural networks",
    "An activation decides which signals pass to the next layer. In a chess engine, those signals can become a position score.",
    "Jaringan saraf",
    "Fungsi aktivasi menentukan sinyal yang diteruskan. Mesin catur bisa mengolahnya menjadi skor posisi.",
  ],
];
export default function Depth({ id }: Locale) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const box = ref.current!,
      canvas = box.querySelector("canvas")!,
      track = box.querySelector<HTMLElement>(".rail")!;
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    let scene:
      ReturnType<typeof import("@/lib/sculpture").buildScene> | undefined;
    let active = false,
      unmounted = false,
      loading = false,
      frame = 0,
      p = -1;
    function draw() {
      frame = 0;
      if (!active || document.hidden || mq.matches) return;
      const rect = box.getBoundingClientRect();
      const x = Math.max(
        0,
        Math.min(1, -rect.top / Math.max(1, rect.height - track.offsetHeight)),
      );
      if (p === x) return;
      p = x;
      box.dataset.step = String(Math.round(x * 3));
      box.style.setProperty("--p", String(x));
      scene?.draw(x);
    }
    const schedule = () => {
      if (active && !frame) frame = requestAnimationFrame(draw);
    };
    const resize = () => {
      p = -1;
      scene?.resize();
      schedule();
    };
    async function load() {
      const q = quality();
      if (q === "static" || loading || scene || !active) return;
      loading = true;
      try {
        const { buildScene } = await import("@/lib/sculpture");
        if (unmounted || mq.matches) return;
        scene = buildScene(canvas, q === "high");
        canvas.dataset.quality = q;
        scene.draw(Math.max(0, p));
        box.dataset.ready = "yes";
      } catch {
        box.dataset.ready = "no";
      } finally {
        loading = false;
      }
    }
    function reset() {
      scene?.dispose();
      scene = undefined;
      box.dataset.ready = "no";
    }
    const lost = (e: Event) => {
      e.preventDefault();
      reset();
    };
    const change = () => {
      reset();
      resize();
      void load();
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        active = entry.isIntersecting;
        if (active) {
          resize();
          void load();
        }
      },
      { rootMargin: "-50px 0px" },
    );
    io.observe(box);
    const ro = new ResizeObserver(resize);
    ro.observe(track);
    window.addEventListener("scroll", schedule, { passive: true });
    document.addEventListener("visibilitychange", schedule);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", change);
    mq.addEventListener("change", change);
    return () => {
      unmounted = true;
      reset();
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", schedule);
      document.removeEventListener("visibilitychange", schedule);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", change);
      mq.removeEventListener("change", change);
    };
  }, []);
  return (
    <section className="depth" id="skils" ref={ref} data-step="0">
      <div className="rail">
        <div className="volume" aria-hidden="true">
          <img loading="lazy" src="/art/core.svg" alt="" />
          <canvas />
        </div>
        <h2>
          {id ? (
            <>
              Di balik
              <br />
              abstraksi
            </>
          ) : (
            <>
              Beyond the
              <br />
              abstraction
            </>
          )}
        </h2>
        <ol className="layers">
          {steps.map((row, i) => (
            <li key={i}>
              <h3>{row[id ? 2 : 0]}</h3>
              <p>{row[id ? 3 : 1]}</p>
            </li>
          ))}
        </ol>
        <div className="progress" aria-hidden="true">
          <b />
        </div>
      </div>
    </section>
  );
}
