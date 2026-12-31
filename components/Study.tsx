import { Artwork } from "./Work";
import { Query, Phonemes } from "./Details";
import { projects, type Project } from "@/lib/projects";
import { home } from "@/lib/site";
export default function Study({ id, p }: { id: boolean; p: Project }) {
  const list = projects(id),
    next = list[(list.findIndex((q) => p.slug === q.slug) + 1) % list.length];
  const t = (en: string, indo: string) => (id ? indo : en);
  return (
    <article className="study">
      <div className="lead">
        <a className="mono textlink" href={home(id) + "#project"}>
          {t("All work", "Semua karya")}
        </a>
        <h1>{p.name}</h1>
        <p>{p.intro}</p>
      </div>
      <div className="paper">
        <div className="hero-art">
          <Artwork p={p} eager />
        </div>
        <div className="story">
          <aside>
            <div>
              <p className="mono">{t("My role", "Peran saya")}</p>
              <p>{p.role}</p>
            </div>
            <div className="links">
              {p.links.map(([label, url]) => (
                <a key={url} href={url}>
                  {label}
                </a>
              ))}
            </div>
          </aside>
          <div>
            <div className="chapter">
              <h2>{t("Motivation", "Motivasi")}</h2>
              <p>{p.why}</p>
            </div>
            <div className="chapter">
              <h2>{t("Architecture", "Arsitektur")}</h2>
              <p>{p.design}</p>
            </div>
          </div>
        </div>
        {p.slug === "dappsql" ? (
          <Query id={id} />
        ) : p.slug === "nola" ? (
          <Phonemes id={id} />
        ) : p.slug === "locus" ? (
          <figure>
            <img
              loading="lazy"
              src="/art/summary.png"
              width="1920"
              height="1200"
              alt={t("Locus summary in Herdr", "Ringkasan Locus di Herdr")}
            />
            <figcaption>
              {t(
                "Native Herdr window with sample tasks.",
                "Jendela asli Herdr dengan tugas contoh.",
              )}
            </figcaption>
          </figure>
        ) : p.slug === "bahasa" ? (
          <div className="translation">
            <Artwork p={p} />
            <pre>
              <b>def</b>
              {" sapa(nama):\n    "}
              <b>print</b>
              {'("Halo", nama)\n\nsapa("Daffa")'}
            </pre>
          </div>
        ) : p.slug === "axonai" ? (
          <div className="compare">
            {[
              ["MX4 2.0", "Qwen3-4B", "DoRA · r = 32", "Q2_K / Q4_K_M / Q8_0"],
              ["7B VERTEX", "Qwen2.5-7B-Instruct", "LoRA", "Q4_K_M"],
            ].map((r) => (
              <div key={r[0]}>
                {r.map((v) => (
                  <span key={v}>{v}</span>
                ))}
              </div>
            ))}
          </div>
        ) : (
          <a className="play-study" href={home(id) + "#chess"}>
            {t("Play Knight-NNUE", "Main melawan Knight-NNUE")}
            <small>WASM · 6.36 MB</small>
          </a>
        )}
        <div className="story end">
          <div>
            <h2>{t("Engineering decisions", "Keputusan teknis")}</h2>
            <p>{p.choice}</p>
          </div>
          <div>
            <h2>{t("Current limits", "Batasan saat ini")}</h2>
            <p>{p.limits}</p>
          </div>
        </div>
      </div>
      <a className="next" href={home(id) + "work/" + next.slug + "/"}>
        <span className="mono">{t("Next project", "Proyek berikutnya")}</span>
        <span>{next.name}</span>
      </a>
    </article>
  );
}
