import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Study from "@/components/Study";
import Depth from "@/components/Depth";
import Lab from "@/components/Lab";
import Motion from "@/components/Motion";
import { Contact, Profile } from "@/components/Profile";
import { projects } from "@/lib/projects";
import { origin, contact, home, name, role } from "@/lib/site";
import type { Params } from "./layout";
import { notFound } from "next/navigation";
export const dynamicParams = false;
export function generateStaticParams() {
  return [[], ["id"]].flatMap((prefix) => [
    { path: prefix },
    ...projects(false).map((p) => ({ path: [...prefix, "work", p.slug] })),
  ]);
}
async function match(params: Params["params"]) {
  const { path = [] } = await params,
    id = path[0] === "id",
    slug = path.includes("work") ? path.at(-1) : undefined;
  const p = projects(id).find((p) => p.slug === slug);
  if (slug && !p) notFound();
  const suffix = p ? "work/" + p.slug + "/" : "";
  return { id, p, suffix, url: origin + home(id) + suffix };
}
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id, p, url, suffix } = await match(params);
  const title = p ? p.name + " — " + name : name + " — " + role(id);
  const description =
    p?.intro ??
    (id
      ? "Portofolio riset AI dan rekayasa sistem Daffa Aditya Pratama di Jakarta. Jelajahi mesin basis data, model bahasa dan eksperimen catur."
      : "An independent AI research and systems engineering portfolio from Jakarta. Explore Daffa’s database engine, language models and chess experiments.");
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: origin + "/" + suffix,
        id: origin + "/id/" + suffix,
        "x-default": origin + "/" + suffix,
      },
    },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      locale: id ? "id_ID" : "en_US",
      images: [
        origin +
          "/art/" +
          (p && ["dappsql", "axonai", "knight"].includes(p.slug)
            ? p.slug
            : "axonai") +
          ".webp",
      ],
    },
  };
}
export default async function Page({ params }: Params) {
  const { id, p, url } = await match(params);
  const person = {
    "@type": "Person",
    name,
    url: origin,
    jobTitle: role(id),
    sameAs: Object.values(contact),
  };
  const json = {
    "@context": "https://schema.org",
    ...(p
      ? {
          "@type": "CreativeWork",
          name: p.name,
          description: p.intro,
          author: p.slug === "nola" ? undefined : person,
          contributor: p.slug === "nola" ? person : undefined,
          url,
          inLanguage: id ? "id" : "en",
          citation: p.links.map((l) => l[1]),
        }
      : { "@type": "ProfilePage", url, mainEntity: person }),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(json).replace(/</g, "\\u003c"),
        }}
      />
      {p ? (
        <Study id={id} p={p} />
      ) : (
        <>
          <Hero id={id} />
          <Depth id={id} />
          <Work id={id} />
          <Lab id={id} />
          <Profile id={id} />
        </>
      )}
      <Contact id={id} />
      <Motion />
    </>
  );
}
