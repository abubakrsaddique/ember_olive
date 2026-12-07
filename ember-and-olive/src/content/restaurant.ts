import { menu } from "./menu";

export type { MenuItem, MenuCategory } from "./menu";

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: number;
};

export const restaurant = {
  name: "Ember & Olive",
  tagline: "Flavors that tell a story",
  description:
    "Wood-fired dishes, slow-simmered sauces and seasonal ingredients from local growers — served in a space that feels like coming home.",
  phone: "+92 300 1234567",
  email: "hello@emberandolive.com",
  address: "123 Culinary Street, Lahore",

  nav: [
    { label: "Story", href: "#story" },
    { label: "Menu", href: "#menu" },
    { label: "Reviews", href: "#reviews" },
  ],

  stats: [
    { value: "12+", label: "Years of craft" },
    { value: "40+", label: "Signature dishes" },
    { value: "4.9", label: "Guest rating" },
  ],

  hours: [
    { day: "Monday – Thursday", time: "12:00 – 23:00" },
    { day: "Friday – Saturday", time: "12:00 – 00:30" },
    { day: "Sunday", time: "11:00 – 22:00" },
  ],

  about: {
    eyebrow: "Our story",
    title: "Born from a wood-fired oven and a family recipe",
    paragraphs: [
      "Ember & Olive started in a small kitchen with one oven and a grandmother's recipe book. Twelve years later, we still cook the same way: patiently, honestly, and with fire.",
      "Every sauce is made in-house, every loaf is baked each morning, and our produce comes from farms we visit ourselves.",
    ],
  },

  menu,

  testimonials: [
    {
      name: "Amara Lewis",
      role: "Food blogger",
      quote:
        "Every plate feels like it was made just for me. The short rib alone is worth the trip.",
      rating: 5,
    },
    {
      name: "Daniel Ortiz",
      role: "Regular guest",
      quote:
        "The atmosphere is warm, the staff is incredibly attentive, and the wood-fired pizza is perfection.",
      rating: 5,
    },
    {
      name: "Sofia Chen",
      role: "Anniversary dinner",
      quote:
        "We came for one night and now it's our place. The dessert alone deserves its own review.",
      rating: 5,
    },
  ] satisfies Testimonial[],
};
