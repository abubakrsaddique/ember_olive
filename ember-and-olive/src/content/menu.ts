export type MenuItem = {
  name: string; // unique hona chahiye
  description: string;
  price: number; // PKR
  emoji: string; // image na ho to fallback
  image?: string; // e.g. "/menu/burrata.jpg"
  tag?: string; // e.g. "Bestseller"
  available?: boolean; // default true
};

export type MenuCategory = {
  id: string;
  label: string;
  items: MenuItem[];
};

export const menu = [
  {
    id: "starters",
    label: "Starters",
    items: [
      {
        name: "Burrata & Blistered Tomato",
        description:
          "Creamy burrata, charred heirloom tomatoes, basil oil, grilled sourdough.",
        price: 1200,
        emoji: "🍅",
        image: "/menu/Burrata & Blistered Tomato.jpg",
        tag: "Vegetarian",
      },
      {
        name: "Ember Wings",
        description: "Applewood smoked, honey chili glaze, charred lime.",
        price: 1100,
        emoji: "🍗",
        image: "/menu/Ember Wings.jpg",
        tag: "Bestseller",
      },
      {
        name: "Roasted Beet Salad",
        description: "Goat cheese mousse, candied walnuts, aged balsamic.",
        price: 950,
        emoji: "🥗",
        tag: "Vegetarian",
        image: "/menu/Roasted Beet Salad.jpg",
      },
    ],
  },
  {
    id: "mains",
    label: "Mains",
    items: [
      {
        name: "Wood-Fired Margherita",
        description:
          "San Marzano, fior di latte, basil, extra virgin olive oil.",
        price: 1600,
        emoji: "🍕",
        image: "/menu/Wood-Fired Margherita.jpg",
        tag: "Chef's pick",
      },
      {
        name: "Slow-Braised Short Rib",
        description: "Red wine jus, parmesan polenta, gremolata.",
        price: 2800,
        image: "/menu/Slow-Braised Short Rib.jpg",
        tag: "Chef's pick",
      },
      {
        name: "Saffron Risotto",
        description: "Arborio rice, saffron, roasted mushrooms, aged parmesan.",
        price: 1900,
        image: "/menu/Saffron Risotto.jpg",
        tag: "Vegetarian",
      },
      {
        name: "Charcoal Salmon",
        description: "Citrus glaze, fennel slaw, herbed yogurt.",
        price: 2500,
        image: "/menu/Charcoal Salmon.jpg",
        tag: "Chef's pick",
      },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    items: [
      {
        name: "Dark Chocolate Lava",
        description: "Molten centre, sea salt, vanilla bean ice cream.",
        price: 950,
        image: "/menu/Dark Chocolate Lava.jpg",
        tag: "Bestseller",
      },
      {
        name: "Olive Oil Cake",
        description: "Lemon zest, Chantilly cream, seasonal berries.",
        price: 800,
        image: "/menu/Olive Oil Cake.jpg",
      },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    items: [
      {
        name: "Ember Old Fashioned",
        description: "Smoked bourbon, orange bitters, charred cedar.",
        price: 1400,
        image: "/menu/Ember Old Fashioned.jpg",
        tag: "Signature",
      },
      {
        name: "Olive Tonic",
        description: "Citrus, sparkling tonic, a touch of olive oil.",
        price: 650,
        image: "/menu/Olive Tonic.jpg",
      },
    ],
  },
] as MenuCategory[];
