"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Explorer from "./Explorer";
import type { Locale } from "@/lib/site";
import Terminal from "./Terminal";
const Board = dynamic(() => import("./Chess"));
export default function Lab({ id }: Locale) {
  const [tab, change] = useState("network");
  const options = [
    ["network", id ? "Jaringan saraf" : "Neural network"],
    ["chess", id ? "Mesin catur" : "Chess engine"],
    ["terminal", "Terminal"],
  ];
  useEffect(() => {
    const update = () =>
      change(
        ["#chess", "#terminal"].includes(location.hash)
          ? location.hash.slice(1)
          : "network",
      );
    const frame = requestAnimationFrame(update);
    window.addEventListener("hashchange", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", update);
    };
  }, []);
  return (
    <section id="lab" className="lab">
      <h2 data-title>{id ? "Lab riset" : "Research lab"}</h2>
      <div className="tabs">
        {options.map(([key, name]) => (
          <button
            key={key}
            id={key}
            aria-pressed={tab === key}
            onClick={() => {
              if (tab !== key) {
                change(key);
                history.replaceState(history.state, "", "#" + key);
              }
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="demo">
        {tab === "network" ? (
          <Explorer id={id} />
        ) : tab === "chess" ? (
          <Board id={id} />
        ) : (
          <Terminal id={id} />
        )}
      </div>
    </section>
  );
}
