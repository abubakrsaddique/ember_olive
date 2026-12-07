// export const theme = {
//   name: "Ember & Olive",

//   colors: {
//     background: "#FBF7F0",
//     surface: "#FFFFFF",
//     surfaceAlt: "#F4ECDF",
//     foreground: "#2B1D14",
//     muted: "#7A6A5C",
//     border: "#E7DCCB",

//     primary: "#B4532A",
//     primaryHover: "#943F1C",
//     primaryForeground: "#FFF9F2",

//     secondary: "#4F5E32",
//     secondaryForeground: "#FFF9F2",

//     accent: "#D4A336",
//     accentForeground: "#2B1D14",

//     dark: "#1C130E",
//     darkForeground: "#F5EDE0",
//   },

//   radius: {
//     sm: "0.5rem",
//     md: "1rem",
//     lg: "1.75rem",
//     full: "9999px",
//   },

//   shadows: {
//     soft: "0 12px 40px -14px rgba(43, 29, 20, 0.28)",
//     glow: "0 0 60px -10px rgba(180, 83, 42, 0.55)",
//   },

//   typography: {
//     headingTracking: "-0.02em",
//   },

//   layout: {
//     maxWidth: "1200px",
//   },

//   motion: {
//     durations: { fast: 0.25, base: 0.6, slow: 1.2 },
//     easing: {
//       smooth: [0.22, 1, 0.36, 1] as [number, number, number, number],
//     },
//     gsapEase: "power4.out",
//   },
// };

// export type Theme = typeof theme;

/**
 * ================================================================
 * THEME — Foodie Website
 * Warm, fresh, modern restaurant & food delivery design.
 * ================================================================
 */

// export const theme = {
//   name: "Foodie Fresh",

//   colors: {
//     background: "#FFF8EF",
//     surface: "#FFFFFF",
//     surfaceAlt: "#FFF0E1",
//     foreground: "#2D211A",
//     muted: "#827367",
//     border: "#F0DFCE",

//     primary: "#F97316",
//     primaryHover: "#EA580C",
//     primaryForeground: "#FFFFFF",

//     secondary: "#39804A",
//     secondaryForeground: "#FFFFFF",

//     accent: "#EAB308",
//     accentForeground: "#2D211A",

//     dark: "#211710",
//     darkForeground: "#FFF8EF",
//   },

//   radius: {
//     sm: "0.5rem",
//     md: "1rem",
//     lg: "1.75rem",
//     full: "9999px",
//   },

//   shadows: {
//     soft: "0 12px 40px -14px rgba(45, 33, 26, 0.15)",
//     glow: "0 0 60px -10px rgba(249, 115, 22, 0.35)",
//   },

//   typography: {
//     headingTracking: "-0.02em",
//   },

//   layout: {
//     maxWidth: "1200px",
//   },

//   motion: {
//     durations: {
//       fast: 0.25,
//       base: 0.6,
//       slow: 1.2,
//     },
//     easing: {
//       smooth: [0.22, 1, 0.36, 1] as [number, number, number, number],
//     },
//     gsapEase: "power4.out",
//   },
// };

// export type Theme = typeof theme;

export const theme = {
  name: "Ember & Olive",

  colors: {
    // Dark surfaces & text
    background: "#111111",
    surface: "#1C1C1C",
    surfaceAlt: "#26221F",
    foreground: "#F5EDE3",
    muted: "#A69A8E",
    border: "#38312B",

    // Primary — vibrant food orange
    primary: "#F97316",
    primaryHover: "#EA580C",
    primaryForeground: "#FFFFFF",

    // Secondary — fresh green
    secondary: "#39804A",
    secondaryForeground: "#FFFFFF",

    // Accent — golden yellow
    accent: "#EAB308",
    accentForeground: "#111111",

    // Dark sections
    dark: "#090909",
    darkForeground: "#F5EDE3",
  },

  radius: {
    sm: "0.5rem",
    md: "1rem",
    lg: "1.75rem",
    full: "9999px",
  },

  shadows: {
    soft: "0 12px 40px -14px rgba(0, 0, 0, 0.55)",
    glow: "0 0 60px -10px rgba(249, 115, 22, 0.4)",
  },

  typography: {
    headingTracking: "-0.02em",
  },

  layout: {
    maxWidth: "1200px",
  },

  motion: {
    durations: {
      fast: 0.25,
      base: 0.6,
      slow: 1.2,
    },
    easing: {
      smooth: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
    gsapEase: "power4.out",
  },
};

export type Theme = typeof theme;
