"use client";
import { useEffect, useRef, useState } from "react";
import {
  awards,
  bio,
  contact,
  email,
  home,
  major,
  schools,
  type Locale,
} from "@/lib/site";
const keys = [
  "help",
  "about",
  "projects",
  "research",
  "education",
  "awards",
  "contact",
  "clear",
];
export default function Terminal({ id }: Locale) {
  const [line, write] = useState(""),
    [entries, log] = useState(["help"]);
  const index = useRef(1),
    el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (el.current) el.current.scrollTop = el.current.scrollHeight;
  }, [entries]);
  const actions: Record<string, React.ReactNode> = {
    help: keys.join("   "),
    about: bio(id),
    projects: (
      <a href={home(id) + "#project"}>
        DappsQL · AxonAI · NoLa · Knight-NNUE · Locus · Bahasa Nusantara
      </a>
    ),
    research: (
      <a href={contact["Hugging Face"]}>
        {id
          ? "Riset model bahasa, kuantisasi dan inferensi lokal di Hugging Face"
          : "Language model research, quantization and local inference on Hugging Face"}
      </a>
    ),
    education:
      schools(id)
        .map((r) => r.join("   "))
        .join("\n") +
      "\n" +
      major(id),
    awards: awards(id)
      .map((r) => r.join(" · "))
      .join("\n"),
    contact: <a href={"mailto:" + email}>{email}</a>,
  };
  function submit(cmd: string) {
    const c = cmd.toLowerCase().trim();
    if (!c) return;
    const next = c === "clear" ? [] : [...entries.slice(-39), c];
    log(next);
    write("");
    index.current = next.length;
  }
  return (
    <div className="terminal">
      <h3>Terminal</h3>
      <div ref={el} data-lenis-prevent="" role="log" tabIndex={0}>
        {entries.map((cmd, i) => (
          <p key={i}>
            <span>› {cmd}</span>
            {Object.hasOwn(actions, cmd)
              ? actions[cmd]
              : id
                ? "Perintah tidak dikenal. Ketik help."
                : "Unknown command. Type help."}
          </p>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(line);
        }}
      >
        <label>
          ›{" "}
          <input
            aria-label={id ? "Perintah" : "Command"}
            placeholder={id ? "Ketik perintah" : "Enter command"}
            maxLength={100}
            autoComplete="off"
            value={line}
            onChange={(e) => write(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                e.preventDefault();
                index.current = Math.max(
                  0,
                  Math.min(
                    entries.length,
                    index.current + (e.key === "ArrowDown" ? 1 : -1),
                  ),
                );
                write(entries[index.current] || "");
              }
            }}
          />
        </label>
        <button>{id ? "Jalankan" : "Run"}</button>
      </form>
      <div>
        {keys.map((k) => (
          <button key={k} onClick={() => submit(k)}>
            {k}
          </button>
        ))}
      </div>
    </div>
  );
}
