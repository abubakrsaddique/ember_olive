"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { Check } from "lucide-react";
import { restaurant, type MenuItem } from "@/content/restaurant";
import { useCart } from "@/lib/cart-store";
import { formatPKR } from "@/lib/currency";
import { SectionHeading } from "./SectionHeading";
import { theme } from "@/theme/theme";

export function Menu() {
  const [activeId, setActiveId] = useState(restaurant.menu[0].id);
  const category =
    restaurant.menu.find((c) => c.id === activeId) ?? restaurant.menu[0];

  return (
    <section id="menu" className="scroll-mt-24 bg-surface-alt py-32">
      <div className="mx-auto max-w-300 px-6">
        <SectionHeading
          eyebrow="Our menu"
          title="Crafted with fire & patience"
        />

        <LayoutGroup>
          <div className="mx-auto mt-12 flex w-fit flex-wrap justify-center gap-1 rounded-theme-full bg-surface p-1.5 shadow-soft">
            {restaurant.menu.map((c) => {
              const isActive = c.id === activeId;
              return (
                <button
                  key={c.id}
                  onClick={() => setActiveId(c.id)}
                  className="relative rounded-full px-5 py-2.5 text-sm font-semibold transition"
                >
                  {isActive && (
                    <motion.span
                      layoutId="menu-pill"
                      className="absolute inset-0 rounded-full bg-primary"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      isActive
                        ? "text-primary-foreground"
                        : "text-foreground/70 hover:text-foreground"
                    }`}
                  >
                    {c.label}
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <AnimatePresence mode="wait">
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{
              duration: theme.motion.durations.fast * 1.6,
              ease: theme.motion.easing.smooth,
            }}
            className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {category.items.map((item, i) => (
              <MenuCard key={item.name} item={item} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  const add = useCart((s) => s.add);
  const [added, setAdded] = useState(false);
  const unavailable = item.available === false;

  function handleAdd() {
    if (unavailable) return;
    add(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-theme-lg border border-border bg-surface shadow-soft transition-shadow hover:shadow-glow"
    >
      {/* Image / emoji */}
      <div className="relative aspect-4/3 w-full overflow-hidden bg-background">
        {item.image ? (
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-7xl">
            {item.emoji}
          </div>
        )}

        {item.tag && (
          <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
            {item.tag}
          </span>
        )}

        {unavailable && (
          <div className="absolute inset-0 flex items-center justify-center bg-dark/60 text-sm font-semibold text-dark-foreground">
            Currently unavailable
          </div>
        )}
      </div>

      {/* Text */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl text-foreground">{item.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {item.description}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
          <span className="font-display text-xl text-primary">
            {formatPKR(item.price)}
          </span>

          <motion.button
            onClick={handleAdd}
            disabled={unavailable}
            whileTap={{ scale: 0.94 }}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-widest transition disabled:cursor-not-allowed disabled:opacity-50 ${
              added
                ? "bg-secondary text-secondary-foreground"
                : "bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground"
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {added ? (
                <motion.span
                  key="added"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  className="flex items-center gap-1.5"
                >
                  <Check className="h-3.5 w-3.5" /> Added
                </motion.span>
              ) : (
                <motion.span
                  key="add"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {unavailable ? "Sold out" : "Add to order"}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
