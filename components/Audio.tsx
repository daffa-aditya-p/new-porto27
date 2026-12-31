"use client";
import { useState, useRef, useEffect } from "react";
import type { Locale } from "@/lib/site";
export default function Sound({ id }: Locale) {
  const player = useRef<HTMLAudioElement>(null);
  const [on, set] = useState(false);
  const [error, fail] = useState(false);
  useEffect(() => {
    const a = player.current!;
    a.volume = 0.38;
    const suspend = () => {
      if (document.hidden) a.pause();
    };
    const resume = () => {
      if (!document.hidden && a.dataset.enabled === "true")
        void a.play().catch(() => set(false));
    };
    const visibility = () => {
      if (document.hidden) suspend();
      else resume();
    };
    function consent() {
      try {
        if (
          localStorage.getItem("sound") === "true" &&
          a.dataset.enabled === undefined
        ) {
          a.dataset.enabled = "true";
          resume();
        }
      } catch {}
    }
    window.addEventListener("click", consent, { once: true });
    window.addEventListener("pagehide", suspend);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      a.pause();
      window.removeEventListener("click", consent);
      window.removeEventListener("pagehide", suspend);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  function toggle() {
    const a = player.current!;
    const enabled = !on;
    a.dataset.enabled = String(enabled);
    fail(false);
    try {
      localStorage.setItem("sound", String(enabled));
    } catch {}
    if (!enabled) {
      a.pause();
      set(false);
    } else
      void a.play().catch(() => {
        set(false);
        fail(true);
      });
  }
  return (
    <>
      <audio
        ref={player}
        loop
        preload="none"
        onPlaying={() => set(true)}
        src="/undertone.mp3"
      />
      <button
        className="sound"
        onClick={toggle}
        aria-pressed={on}
        aria-label={
          id
            ? on
              ? "Suara aktif"
              : "Suara mati"
            : on
              ? "Sound on"
              : "Sound off"
        }
      >
        <span className="wave">
          {[6, 12, 18, 9, 14, 6].map((h, i) => (
            <i key={i} style={{ height: h, animationDelay: i * -0.24 + "s" }} />
          ))}
        </span>
        <span>
          {error
            ? id
              ? "Coba lagi"
              : "Retry"
            : id
              ? on
                ? "Suara aktif"
                : "Suara mati"
              : on
                ? "Sound on"
                : "Sound off"}
        </span>
      </button>
    </>
  );
}
