"use client";
import { useState, useEffect, useRef } from "react";
import { home, nav } from "@/lib/site";
import Sound from "./Audio";
export default function Header({ id, slug }: { id: boolean; slug: string }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const top = document.querySelector("header")!;
    const white = Array.from(document.querySelectorAll(".paper"));
    function update() {
      const surface = white.some((item) => {
        const r = item.getBoundingClientRect();
        const y = item.closest(".study") ? innerWidth * 0.18 : 0;
        return r.top + y < 42 && r.bottom > 42;
      });
      const next = scrollY < 90 ? "clear" : surface ? "paper" : "ink";
      if (top.dataset.bg !== next) top.dataset.bg = next;
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const to = home(id);
  const href = home(!id) + (slug ? "work/" + slug + "/" : "");
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    const close = () => setOpen(false);
    if (open) {
      window.addEventListener("keydown", onKey);
      window.addEventListener("hashchange", close);
    }
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("hashchange", close);
    };
  }, [open]);
  function switchLang(e: React.MouseEvent<HTMLAnchorElement>) {
    try {
      localStorage.setItem("language", id ? "en" : "id");
    } catch {}
    e.currentTarget.href = href + location.hash;
  }
  const en = <span lang="en">EN</span>,
    indo = <span lang="id">ID</span>;
  return (
    <>
      <a className="skip" href="#main">
        {id ? "Langsung ke konten" : "Skip to content"}
      </a>
      <header className={open ? "opened" : ""}>
        <a
          href={to + "#home"}
          onClick={() => setOpen(false)}
          className="brand"
          aria-label={id ? "DAP, beranda Daffa" : "DAP, Daffa home"}
        >
          <img width="80" height="32" src="/mark.svg" alt="DAP" />
        </a>
        <nav aria-label={id ? "Utama" : "Main"} id="mainmenu">
          {nav(id).map(([hash, text]) => (
            <a key={hash} onClick={() => setOpen(false)} href={to + "#" + hash}>
              {text}
            </a>
          ))}
        </nav>
        <div className="utils">
          <Sound id={id} />
          <div className="langs">
            {id ? (
              <a
                onClick={switchLang}
                href={href}
                hrefLang="en"
                aria-label="EN · English"
              >
                {en}
              </a>
            ) : (
              en
            )}
            <i>/</i>
            {id ? (
              indo
            ) : (
              <a
                onClick={switchLang}
                href={href}
                hrefLang="id"
                aria-label="ID · Bahasa Indonesia"
              >
                {indo}
              </a>
            )}
          </div>
          <button
            className="menu"
            onClick={() => setOpen(!open)}
            aria-controls="mainmenu"
            aria-expanded={open}
            ref={btn}
            aria-label={open ? (id ? "Tutup" : "Close") : "Menu"}
          >
            <i />
            <i />
          </button>
        </div>
      </header>
    </>
  );
}
