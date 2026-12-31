import "../global.css";
import "lenis/dist/lenis.css";
import "../editorial.css";
import "../lab.css";
import Header from "@/components/Header";
import type { ReactNode } from "react";
export type Params = { params: Promise<{ path?: string[] }> };
export default async function Layout({
  children,
  params,
}: Params & { children: ReactNode }) {
  const { path = [] } = await params,
    id = path[0] === "id",
    slug = path.includes("work") ? path.at(-1)! : "";
  return (
    <html lang={id ? "id" : "en"}>
      <head>
        {!slug && (
          <link
            rel="preload"
            href="/daffa.jpg"
            as="image"
            fetchPriority="high"
          />
        )}
        <link rel="icon" href="/mark.svg" />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/fonts/inter.woff2"
          crossOrigin="anonymous"
        />
        {!id && !slug && (
          <script
            dangerouslySetInnerHTML={{
              __html:
                "try{if(localStorage.getItem('language')==='id'&&!location.hash)location.replace('/id/'+location.search)}catch{}",
            }}
          />
        )}
      </head>
      <body>
        <Header id={id} slug={slug} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
      </body>
    </html>
  );
}
