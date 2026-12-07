"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { restaurant } from "@/content/restaurant";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function About() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Parallax on the decorative plate as the section scrolls past
      gsap.to(".about-parallax", {
        yPercent: -14,
        ease: "none",
        scrollTrigger: {
          trigger: scope.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Staggered text reveal
      gsap.from(".about-reveal", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".about-copy", start: "top 80%" },
      });

      gsap.from(".about-stat", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "back.out(1.4)",
        scrollTrigger: { trigger: ".about-stats", start: "top 90%" },
      });
    },
    { scope },
  );

  return (
    <section
      ref={scope}
      id="story"
      className="scroll-mt-24 overflow-hidden bg-background py-32"
    >
      <div className="mx-auto grid max-w-300 items-center gap-16 px-6 md:grid-cols-2">
        <div className="relative">
          <div className="about-parallax relative mx-auto w-full max-w-lg">
            <img
              src="/menu/ourstory.webp"
              alt="Our Story - a journey of passion, great food and happy customers"
              className="h-auto w-full object-contain drop-shadow-2xl"
            />
            {/* <div className="absolute inset-x-6 bottom-6 rounded-theme-md bg-background/90 p-5 backdrop-blur">
              <p className="font-display text-xl text-foreground">
                Cooked over open flame
              </p>
              <p className="text-sm text-muted">Since day one</p>
            </div> */}
          </div>
          <div className="pointer-events-none absolute -bottom-10 -right-6 h-48 w-48 rounded-full bg-accent/30 blur-3xl" />
        </div>

        <div className="about-copy">
          <p className="about-reveal text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            {restaurant.about.eyebrow}
          </p>
          <h2 className="about-reveal mt-4 font-display text-4xl leading-tight text-foreground md:text-5xl">
            {restaurant.about.title}
          </h2>
          {restaurant.about.paragraphs.map((p, i) => (
            <p
              key={i}
              className="about-reveal mt-6 text-lg leading-relaxed text-muted"
            >
              {p}
            </p>
          ))}

          <div className="about-stats mt-10 grid grid-cols-3 gap-4">
            {restaurant.stats.map((s) => (
              <div
                key={s.label}
                className="about-stat rounded-theme-md border border-border bg-surface p-5 text-center shadow-soft"
              >
                <p className="font-display text-3xl text-primary">{s.value}</p>
                <p className="mt-1 text-xs text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
