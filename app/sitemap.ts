import type { MetadataRoute } from "next";
import { origin, home } from "@/lib/site";
import { projects } from "@/lib/projects";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...projects(false).map((p) => "work/" + p.slug + "/")].flatMap(
    (s) =>
      [false, true].map((id) => ({
        url: origin + home(id) + s,
        alternates: {
          languages: { en: origin + "/" + s, id: origin + "/id/" + s },
        },
      })),
  );
}
export const dynamic = "force-static";
