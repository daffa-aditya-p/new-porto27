"use client";
import { useEffect, useRef } from "react";
export default function Clock() {
  const time = useRef<HTMLTimeElement>(null);
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZone: "Asia/Jakarta",
    });
    const tick = () => {
      if (time.current && !document.hidden)
        time.current.textContent = f.format(new Date());
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="clock">
      <svg
        width="18"
        height="18"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        aria-hidden="true"
      >
        <circle cx="10" cy="10" r="9" />
        <ellipse cx="10" cy="10" rx="4" ry="9" />
        <path d="M1 10h18M3 5q7 3 14 0M3 15q7-3 14 0" />
      </svg>
      Jakarta, ID <time ref={time} /> WIB
    </div>
  );
}
