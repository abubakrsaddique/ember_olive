"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import { restaurant } from "@/content/restaurant";
import { theme } from "@/theme/theme";

gsap.registerPlugin(useGSAP);

const chips = [
  {
    cls: "-left-6 top-16",
    icon: "⭐",
    title: "4.9 rating",
    sub: "2,300+ reviews",
  },
  {
    cls: "-right-4 bottom-20",
    icon: "🔥",
    title: "Wood-fired",
    sub: "Baked daily",
  },
];

export function Hero() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: theme.motion.gsapEase } });

      tl.from(".hero-word", { yPercent: 110, duration: 1.1, stagger: 0.08 })
        .from(
          ".hero-fade",
          { y: 30, opacity: 0, duration: 0.9, stagger: 0.12 },
          "-=0.7",
        )
        .from(
          ".hero-image",
          { scale: 0.85, opacity: 0, duration: 1.4, ease: "expo.out" },
          0,
        )
        .from(
          ".hero-chip",
          {
            x: 60,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            ease: "back.out(1.6)",
          },
          0.9,
        );

      gsap.to(".hero-chip", {
        y: -12,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.5,
        delay: 2.5,
      });
    },
    { scope },
  );

  const words = restaurant.tagline.split(" ");

  return (
    <section
      ref={scope}
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-20"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-120 w-120 rounded-full bg-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-104 w-104 rounded-full bg-accent/20 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-300 items-center gap-16 px-6 md:grid-cols-2">
        <div>
          <p className="hero-fade mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Open for dinner tonight
          </p>

          <h1 className="font-display text-5xl leading-[1.05] text-foreground md:text-7xl">
            {words.map((w, i) => (
              <span
                key={i}
                className="mr-[0.25em] inline-block overflow-hidden pb-[0.1em] align-bottom"
              >
                <span className="hero-word inline-block">{w}</span>
              </span>
            ))}
          </h1>

          <p className="hero-fade mt-6 max-w-lg text-lg leading-relaxed text-muted">
            {restaurant.description}
          </p>

          <div className="hero-fade mt-10 flex flex-wrap gap-4">
            <motion.a
              href="#reserve"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground shadow-glow transition hover:bg-primary-hover"
            >
              Reserve a table
            </motion.a>
            <motion.a
              href="#menu"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full border border-foreground/20 px-8 py-4 font-semibold text-foreground transition hover:bg-surface"
            >
              View menu
            </motion.a>
          </div>

          <div className="hero-fade mt-12 flex gap-10">
            {restaurant.stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl text-foreground">
                  {s.value}
                </p>
                <p className="text-sm text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Hero image (plate ki jagah) */}
        <div className="relative mx-auto aspect-square w-full max-w-130">
          <div className="hero-image relative h-full w-full overflow-hidden rounded-full">
            <img
              src="/menu/bannerimage.webp"
              alt="Ember & Olive signature dish"
              className="h-full w-full object-cover"
            />
          </div>

          {chips.map((chip) => (
            <div
              key={chip.title}
              className={`hero-chip absolute ${chip.cls} flex items-center gap-3 rounded-theme-md bg-surface px-5 py-4 shadow-soft`}
            >
              <span className="text-2xl">{chip.icon}</span>
              <div>
                <p className="font-semibold text-foreground">{chip.title}</p>
                <p className="text-xs text-muted">{chip.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
