import type { Metadata } from "next";
import "./globals.css";
import { fontVariables } from "@/theme/fonts";
import { ThemeStyles } from "@/theme/ThemeStyles";
import { restaurant } from "@/content/restaurant";

export const metadata: Metadata = {
  title: `${restaurant.name} — ${restaurant.tagline}`,
  description: restaurant.description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={fontVariables}>
      <head>
        <ThemeStyles />
      </head>
      <body>{children}</body>
    </html>
  );
}
