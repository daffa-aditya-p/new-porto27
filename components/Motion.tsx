"use client";
import { useEffect } from "react";
export default function Motion() {
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let closed = false,
      dispose = () => {};
    async function prepare() {
      dispose();
      if (media.matches) return;
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] =
        await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
          import("lenis"),
        ]);
      if (closed || media.matches) return;
      gsap.registerPlugin(ScrollTrigger);
      const smooth = new Lenis({
        lerp: 0.14,
        anchors: false,
        smoothWheel: true,
        syncTouch: false,
        autoRaf: false,
        prevent: (el) => !!el.closest("dialog"),
      });
      const tick = (t: number) => smooth.raf(t * 1000);
      smooth.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      const ctx = gsap.context(() => {
        if (document.querySelector(".hero")) {
          const hero = {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          };
          gsap.to(".portrait", {
            y: "16vh",
            ease: "none",
            scrollTrigger: hero,
          });
          gsap.to(".intro", { y: "-7vh", ease: "none", scrollTrigger: hero });
          gsap.to(".echo", { xPercent: 7, ease: "none", scrollTrigger: hero });
        }
        document
          .querySelectorAll(".spread")
          .forEach((el) =>
            gsap.fromTo(
              el,
              { clipPath: "inset(6% 6% 6% 6%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top 98%",
                  end: "center 62%",
                  scrub: true,
                },
              },
            ),
          );
        document
          .querySelectorAll("[data-title]")
          .forEach((el) =>
            gsap.fromTo(
              el,
              { clipPath: "inset(0 0 46% 0)", y: 16 },
              {
                clipPath: "inset(0 0 -10% 0)",
                y: 0,
                scrollTrigger: {
                  trigger: el,
                  start: "top 100%",
                  end: "top 79%",
                  scrub: true,
                },
              },
            ),
          );
      });
      dispose = () => {
        ctx.revert();
        gsap.ticker.remove(tick);
        smooth.destroy();
      };
    }
    const start = () => {
      void prepare().catch(() => {});
    };
    const userScroll = () => {
      if (window.scrollY > 0) {
        window.removeEventListener("scroll", userScroll);
        start();
      }
    };
    window.addEventListener("scroll", userScroll, { passive: true });
    userScroll();
    media.addEventListener("change", start);
    return () => {
      closed = true;
      window.removeEventListener("scroll", userScroll);
      media.removeEventListener("change", start);
      dispose();
    };
  }, []);
  return null;
}
