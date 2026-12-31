import {
  altEmail,
  awards,
  bio,
  contact,
  email,
  home,
  major,
  schools,
  type Locale,
} from "@/lib/site";
export function Profile({ id }: Locale) {
  return (
    <section className="profile paper" id="about">
      <div className="about">
        <h2>{id ? "Tentang saya" : "About me"}</h2>
        <p>{bio(id)}</p>
      </div>
      <div className="history">
        <h3>{id ? "Pendidikan" : "Education"}</h3>
        <div>
          {schools(id).map(([year, school], i) => (
            <div className="school" key={school}>
              <span className="mono">{year}</span>
              <div>
                <h4>{school}</h4>
                {i === 2 && <p>{major(id)}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="awards">
        <h3>{id ? "Penghargaan" : "Recognition"}</h3>
        {awards(id).map(([year, title, field, prize]) => (
          <div className="award" key={title}>
            <span className="mono">{year}</span>
            <div>
              <h4>{title}</h4>
              <p>{field}</p>
            </div>
            <span>{prize}</span>
          </div>
        ))}
      </div>
      <div className="oss">
        <span className="mono">{id ? "Sumber terbuka" : "Open source"}</span>
        <p>
          {id
            ? "Saya berbagi eksperimen dan berkontribusi ke proyek sumber terbuka di "
            : "I share experiments and contribute to open-source projects on "}
          <a href={contact.GitHub}>GitHub</a>.
        </p>
      </div>
    </section>
  );
}
export function Contact({ id }: Locale) {
  return (
    <footer id="contact">
      <h2>{id ? "Hubungi saya" : "Get in touch"}</h2>
      <a className="textlink" href={"mailto:" + email}>
        {email}
      </a>
      <a className="textlink" href={"mailto:" + altEmail}>
        {altEmail}
      </a>
      <div className="social">
        {Object.entries(contact).map(([label, url]) => (
          <a className="textlink" key={label} href={url}>
            {label}
          </a>
        ))}
      </div>
      <div className="sign">
        <span>Everything in time.</span>
        <a href={home(id) + "#home"}>{id ? "Ke awal" : "Back to top"}</a>
      </div>
    </footer>
  );
}
