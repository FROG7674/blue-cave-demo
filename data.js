// ============================================================
// Blue Cave Smokeshop — site data
// Everything client-specific lives in this file. To re-skin the
// site for another shop, edit SHOP, PRODUCTS, and REVIEWS only.
// ============================================================

const SHOP = {
  name: "Blue Cave",
  fullName: "Blue Cave Smokeshop",
  address: "2444 San Ramon Valley Blvd",
  city: "San Ramon, CA 94583",
  phone: "(925) 820-0157",
  phoneHref: "tel:+19258200157",
  yelpUrl: "https://www.yelp.com/biz/blue-cave-smokeshop-san-ramon",
  mapsQuery: "Blue Cave Smokeshop, 2444 San Ramon Valley Blvd, San Ramon, CA 94583",
  // 24h clock, [open, close] per weekday, 0 = Sunday
  hours: [
    [10, 18], // Sun
    [10, 21], // Mon
    [10, 21], // Tue
    [10, 21], // Wed
    [10, 21], // Thu
    [10, 21], // Fri
    [10, 21], // Sat
  ],
};

// stock: "in" | "low" | "order" (available by special order)
const PRODUCTS = [
  // Glass
  { name: "GRAV 12\" Beaker Bong", category: "Glass", price: 89.99, stock: "in", icon: "beaker", featured: true },
  { name: "Diamond Glass 8\" Dab Rig", category: "Glass", price: 119.99, stock: "in", icon: "rig" },
  { name: "Chameleon Hand Pipe", category: "Glass", price: 34.99, stock: "in", icon: "pipe" },
  { name: "Eyce Silicone Beaker", category: "Glass", price: 49.99, stock: "low", icon: "beaker" },
  { name: "Quartz Banger 14mm", category: "Glass", price: 24.99, stock: "in", icon: "banger" },
  { name: "Marley Natural Smoked Glass", category: "Glass", price: 74.99, stock: "order", icon: "pipe" },

  // Vapes
  { name: "Geek Bar Pulse X", category: "Vapes", price: 21.99, stock: "in", icon: "vape", featured: true },
  { name: "Lost Mary MO20000 Pro", category: "Vapes", price: 19.99, stock: "in", icon: "vape" },
  { name: "SMOK Nord 5 Kit", category: "Vapes", price: 44.99, stock: "in", icon: "mod" },
  { name: "Yocan Uni Pro Battery", category: "Vapes", price: 29.99, stock: "low", icon: "battery" },
  { name: "Raz TN9000", category: "Vapes", price: 17.99, stock: "in", icon: "vape" },

  // Tobacco
  { name: "Backwoods Honey Berry 5pk", category: "Tobacco", price: 12.99, stock: "in", icon: "cigar" },
  { name: "American Spirit Blue", category: "Tobacco", price: 12.49, stock: "in", icon: "pack" },
  { name: "Zyn Pouches 6mg", category: "Tobacco", price: 6.99, stock: "in", icon: "tin" },
  { name: "RAW Organic Kingsize + Tips", category: "Tobacco", price: 4.99, stock: "in", icon: "papers" },
  { name: "Swisher Sweets 2pk", category: "Tobacco", price: 2.49, stock: "in", icon: "cigar" },

  // Hookah
  { name: "Khalil Mamoon Classic 32\"", category: "Hookah", price: 129.99, stock: "in", icon: "hookah", featured: true },
  { name: "Al Fakher Mint 250g", category: "Hookah", price: 19.99, stock: "in", icon: "shisha" },
  { name: "Fumari Blueberry Muffin 100g", category: "Hookah", price: 11.99, stock: "low", icon: "shisha" },
  { name: "CocoNara Coals 72ct", category: "Hookah", price: 14.99, stock: "in", icon: "coals" },

  // Accessories
  { name: "Santa Cruz Shredder 4pc", category: "Accessories", price: 59.99, stock: "in", icon: "grinder", featured: true },
  { name: "Smell-Proof Stash Bag", category: "Accessories", price: 24.99, stock: "in", icon: "bag" },
  { name: "Special Blue Butane Torch", category: "Accessories", price: 19.99, stock: "in", icon: "torch" },
  { name: "Bamboo Rolling Tray", category: "Accessories", price: 14.99, stock: "low", icon: "tray" },
  { name: "Clipper Lighter", category: "Accessories", price: 1.99, stock: "in", icon: "lighter" },
];

// Sample reviews for the demo — paraphrased from public review themes.
// The production site replaces these with the Yelp Fusion API feed.
const REVIEWS = [
  { name: "Marcus D.", stars: 5, when: "2 weeks ago", text: "The guys behind the counter actually know their glass. Walked me through three options instead of pushing the most expensive one." },
  { name: "Priya S.", stars: 5, when: "1 month ago", text: "Best selection in the Tri-Valley, easy. And if they don't carry something, they'll order it for you." },
  { name: "Dana K.", stars: 5, when: "1 month ago", text: "Asked about a piece they didn't have in stock — they special-ordered it and texted me the day it arrived." },
  { name: "Jake R.", stars: 5, when: "2 months ago", text: "Fair prices, and somehow they always have the new drops everyone else is sold out of." },
  { name: "Alyssa M.", stars: 5, when: "3 months ago", text: "Clean and organized — feels more like a boutique than a smoke shop. My go-to in San Ramon." },
  { name: "Tony V.", stars: 4, when: "3 months ago", text: "Quick in and out. They remembered what I picked up last time and had a rec ready." },
];
