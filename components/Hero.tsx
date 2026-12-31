import { role, type Locale } from "@/lib/site";
import Portrait from "./Portrait";
import Clock from "./Clock";
export default function Hero({ id }: Locale) {
  return (
    <section id="home" className="hero">
      <div className="aura" />
      <Portrait />
      <div className="grain" />
      <div className="intro">
        <h1>
          <span>Daffa Aditya</span> <span>Pratama</span>
        </h1>
        <p className="role">{role(id)}</p>
        <p className="statement">
          {id
            ? "Saya membangun model bahasa dan meneliti sistem yang menjalankannya."
            : "I build language models and explore the systems that make them run."}
        </p>
        <a href="#project" className="pill">
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            width="15"
            height="15"
            fill="currentColor"
          >
            <path d="M0 0h6v6H0zm10 0h6v6h-6zM0 10h6v6H0zm10 0h6v6h-6z" />
          </svg>
          {id ? "Lihat karya" : "View work"}
        </a>
      </div>
      <div className="baseline mono">
        <a href="#skils">
          <i className="fall" />
          {id ? "Gulir untuk menjelajah" : "Scroll to explore"}
        </a>
        <Clock />
      </div>
    </section>
  );
}
