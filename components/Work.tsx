import { projects, type Project } from "@/lib/projects";
import { home, type Locale } from "@/lib/site";
import Preview from "./Preview";
export function Artwork({ p, eager = false }: { p: Project; eager?: boolean }) {
  return (
    <div className={"art " + p.slug}>
      {p.slug === "bahasa" ? (
        <pre lang="id">
          <b>fungsi</b>
          {" sapa(nama):\n    "}
          <b>tulis</b>
          {'("Halo", nama)\n\nsapa("Daffa")'}
        </pre>
      ) : p.slug === "nola" ? (
        <div role="img" aria-label={p.alt}>
          {["ng", "th"].map((s, i) => (
            <div key={s}>
              <img
                loading={eager ? "eager" : "lazy"}
                src={"/art/nola-" + s + ".svg"}
                alt=""
              />
              <span>{i ? "/θ/" : "/ŋ/"}</span>
            </div>
          ))}
        </div>
      ) : (
        <img
          src={"/art/" + p.slug + (p.slug === "locus" ? ".png" : ".webp")}
          alt={p.alt}
          loading={eager ? "eager" : "lazy"}
          width="1600"
          height="1000"
        />
      )}
    </div>
  );
}
export default function Work({ id }: Locale) {
  const list = projects(id);
  return (
    <section className="work paper" id="project">
      <h2 data-title>{id ? "Karya pilihan" : "Selected work"}</h2>
      <div className="feature">
        <a href={home(id) + "work/dappsql/"}>
          <div className="spread">
            <Artwork p={list[0]} />
          </div>
          <div className="caption">
            <h3>DappsQL</h3>
            <span>{list[0].type} · Rust</span>
          </div>
        </a>
      </div>
      <div className="duo">
        {list.slice(1, 3).map((p) => (
          <a key={p.slug} href={home(id) + "work/" + p.slug + "/"}>
            <div className="spread">
              <Artwork p={p} />
            </div>
            <div className="caption">
              <h3>{p.name}</h3>
              <span>{p.type}</span>
            </div>
          </a>
        ))}
      </div>
      <div className="index">
        <p className="mono">{id ? "Indeks proyek" : "Project index"}</p>
        <Preview>
          {list.map((p) => (
            <a
              className="row"
              href={home(id) + "work/" + p.slug + "/"}
              key={p.slug}
            >
              <span>{p.name}</span>
              <div className="preview" aria-hidden="true">
                <Artwork p={p} />
              </div>
              <span>{p.type}</span>
            </a>
          ))}
        </Preview>
      </div>
      <details className="archive">
        <summary>{id ? "Arsip karya terdahulu" : "Earlier work"}</summary>
        <div>
          {[
            [
              "Ligazone II",
              "ligazone2.jpg",
              "https://ligazone109.wordpress.com/",
            ],
            [
              "Ligazone III",
              "ligazone3.jpg",
              "https://github.com/daffa-aditya-p/ligazone",
            ],
            ["OSIS & MPK", "ospk.jpg", "/art/ospk.jpg"],
          ].map(([title, image, href]) => (
            <a key={title} href={href}>
              <img src={"/art/" + image} alt={title} loading="lazy" />
              <h4>{title}</h4>
              <p>
                {title === "OSIS & MPK"
                  ? id
                    ? "Platform organisasi siswa · Arsip"
                    : "Student council platform · Archive"
                  : id
                    ? "Situs acara sekolah"
                    : "School event website"}
              </p>
            </a>
          ))}
        </div>
      </details>
    </section>
  );
}
