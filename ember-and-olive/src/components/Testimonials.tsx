"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Star } from "lucide-react";
import { restaurant } from "@/content/restaurant";
import { SectionHeading } from "./SectionHeading";

const items = restaurant.testimonials;

export function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % items.length), 6000);
    return () => clearInterval(id);
  }, []);

  const t = items[index];

  return (
    <section
      id="reviews"
      className="scroll-mt-24 relative overflow-hidden bg-dark py-32 text-dark-foreground"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/25 blur-3xl" />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <SectionHeading eyebrow="Guest stories" title="Loved by our guests" />

        <div className="mt-14 min-h-65">
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-6 flex justify-center gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>
              <blockquote className="font-display text-2xl italic leading-relaxed md:text-3xl">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-8">
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm opacity-60">{t.role}</p>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex justify-center gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Show review ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-500 ${i === index ? "w-8 bg-accent" : "w-2 bg-dark-foreground/30"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
