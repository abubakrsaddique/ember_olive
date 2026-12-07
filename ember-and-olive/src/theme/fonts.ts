import { Playfair_Display, Inter } from "next/font/google";

// Change fonts here. The variable names are referenced in globals.css.
export const displayFont = Playfair_Display({
  subsets: ["latin"],
  variable: "--next-font-display",
  display: "swap",
});

export const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--next-font-body",
  display: "swap",
});

export const fontVariables = `${displayFont.variable} ${bodyFont.variable}`;
