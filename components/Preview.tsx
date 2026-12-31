"use client";
import type { ReactNode } from "react";
export default function Preview({ children }: { children: ReactNode }) {
  return (
    <div
      className="listing"
      onPointerMove={(e) => {
        if (e.pointerType === "touch") return;
        const el = e.currentTarget;
        el.style.setProperty(
          "--px",
          Math.min(innerWidth * 0.83, Math.max(innerWidth * 0.44, e.clientX)) +
            "px",
        );
        el.style.setProperty(
          "--py",
          Math.min(
            innerHeight * 0.77,
            Math.max(innerHeight * 0.23, e.clientY),
          ) + "px",
        );
      }}
    >
      {children}
    </div>
  );
}
