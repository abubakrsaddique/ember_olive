"use client";

import { motion } from "motion/react";
import { theme } from "@/theme/theme";

type Props = {
  eyebrow: string;
  title: string;
  align?: "center" | "left";
};

export function SectionHeading({ eyebrow, title, align = "center" }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: theme.motion.durations.base,
        ease: theme.motion.easing.smooth,
      }}
      className={align === "center" ? "text-center" : "text-left"}
    >
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-4xl leading-tight text-foreground md:text-5xl">
        {title}
      </h2>
    </motion.div>
  );
}
