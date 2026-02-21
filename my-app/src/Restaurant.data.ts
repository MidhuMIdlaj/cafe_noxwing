// ============================================================
//  src/data/restaurant.data.ts
//  ✅ SINGLE SOURCE OF TRUTH — edit this file to customise
//     the entire website for any client.
// ============================================================

// ── Brand ─────────────────────────────────────────────────────
export const brand = {
  name:             "Koizen",
  nameHighlight:    "zen",          // Italicised / gold portion of the name
  tagline:          "Taste the Art of True Sushi",
  taglineHighlight: "True Sushi",   // Rendered in italic gold in the hero
  subTagline:
    "Where tradition meets perfection. Each piece crafted with the finest ingredients, guided by generations of Japanese mastery.",
  logoSrc:          "",             // Set to "/logo.svg" when client provides asset
  cuisineType:      "Authentic Japanese Cuisine",
  foundedYear:      2009,
  chef:             "Master Chef Hiroshi Tanaka",
};

// ── Contact ───────────────────────────────────────────────────
export const contact = {
  address:           "127 Sakura Lane, Midtown\nNew York, NY 10036",
  phone:             "+1 (555) 012-3456",
  phoneReservations: "+1 (555) 012-3457",
  email:             "hello@koizen.com",
  emailReservations: "reservations@koizen.com",
  mapEmbedUrl:       "",            // Paste Google Maps embed URL here
};

// ── Opening Hours ─────────────────────────────────────────────
export const hours = [
  { days: "Mon – Fri", time: "12pm – 11pm" },
  { days: "Saturday",  time: "11am – 12am" },
  { days: "Sunday",    time: "11am – 10pm" },
];

// ── Scrolling Ticker ──────────────────────────────────────────
export const tickerItems = [
  "Mon–Fri: 12pm – 11pm",
  "Saturday: 11am – 12am",
  "Sunday: 11am – 10pm",
  `Reservations: ${contact.phone}`,
  "Now Serving Omakase Experiences",
  "Fresh Catch Daily from Tsukiji",
];

// ── Social Links ──────────────────────────────────────────────
export const socialLinks = [
  { label: "Twitter",   icon: "🐦", href: "#" },
  { label: "Instagram", icon: "📸", href: "#" },
  { label: "Facebook",  icon: "👥", href: "#" },
  { label: "YouTube",   icon: "▶️", href: "#" },
];

// ── Navigation ────────────────────────────────────────────────
export const navLinks = [
  { label: "Home",         href: "#home" },
  { label: "About",        href: "#about" },
  { label: "Menu",         href: "#menu" },
  { label: "Gallery",      href: "#gallery" },
  { label: "Reservations", href: "#reservations", cta: true },
  { label: "Contact",      href: "#contact" },
];

// ── Stats Bar ─────────────────────────────────────────────────
export const stats = [
  { num: 15,    suffix: "+", label: "Years of Mastery" },
  { num: 200,   suffix: "+", label: "Menu Items" },
  { num: 50000, suffix: "+", label: "Guests Served" },
  { num: 98,    suffix: "%", label: "5-Star Reviews" },
];

// ── About ─────────────────────────────────────────────────────
export const about = {
  sectionTag:       "Our Story",
  title:            "Where Tradition Meets",
  titleHighlight:   "Passion",
  paragraphs: [
    `Founded by ${brand.chef} in ${brand.foundedYear}, ${brand.name} was born from a single belief — that sushi is not merely food, but a form of silent poetry. After training for a decade in Tokyo's most revered kitchens, Chef Tanaka brought his mastery to life in a space where every detail tells a story.`,
    `We source our fish daily from trusted suppliers with ties to the Tsukiji tradition. Our rice is seasoned with aged red vinegar. Our wasabi is freshly grated. Nothing is rushed, nothing is compromised.`,
  ],
  highlights: [
    "Seasonal omakase curated by Chef Hiroshi",
    "Daily sourced fish flown from Japan & the Pacific",
    "Certified sake sommelier on staff",
    "Private dining and corporate experiences available",
  ],
  mainImageEmoji:  "🍱",
  mainImageLabel:  "Omakase Excellence",
  accentImageEmoji:"🍶",
  accentImageLabel:"Sake Selection",
  badgeYears: brand.foundedYear ? new Date().getFullYear() - brand.foundedYear : 15,
};

// ── Menu ──────────────────────────────────────────────────────
export type MenuItem = {
  name: string; desc: string; price: string;
  emoji: string; tag?: string; stars?: number;
};
export type MenuCategory = { label: string; items: MenuItem[] };

export const menu: MenuCategory[] = [
  {
    label: "Sushi",
    items: [
      { name: "Dragon Roll",    desc: "Avocado, shrimp tempura, cucumber, topped with thinly sliced avocado and eel sauce",    price: "$22", emoji: "🐉", tag: "Chef's Pick", stars: 5 },
      { name: "Tuna Sashimi",   desc: "Premium bluefin tuna, hand-sliced to perfection with aged soy and fresh wasabi",         price: "$28", emoji: "🐟", stars: 5 },
      { name: "Salmon Nigiri",  desc: "Wild-caught Atlantic salmon on seasoned sushi rice, lightly torched for depth",          price: "$18", emoji: "🍣", stars: 5 },
      { name: "Spider Roll",    desc: "Soft-shell crab, cucumber, avocado, tobiko in black sesame rice",                        price: "$24", emoji: "🦀", tag: "Popular", stars: 5 },
      { name: "Rainbow Roll",   desc: "California roll topped with tuna, salmon, yellowtail, shrimp, and avocado",              price: "$26", emoji: "🌈", stars: 5 },
      { name: "Omakase Set",    desc: "Chef's daily selection of 12 premium pieces — a journey through the finest cuts",        price: "$65", emoji: "⭐", tag: "Premium", stars: 5 },
    ],
  },
  {
    label: "Starters",
    items: [
      { name: "Edamame",         desc: "Steamed soybeans with Maldon salt and yuzu zest",                                       price: "$8",  emoji: "🫛", stars: 5 },
      { name: "Miso Soup",       desc: "Traditional white miso, silken tofu, wakame, spring onion",                             price: "$6",  emoji: "🍜", stars: 5 },
      { name: "Gyoza (6 pcs)",   desc: "Pan-fried pork and cabbage dumplings with ponzu dipping sauce",                         price: "$14", emoji: "🥟", tag: "Popular", stars: 5 },
      { name: "Agedashi Tofu",   desc: "Silken tofu in dashi broth, bonito flakes, grated daikon",                             price: "$12", emoji: "🟨", stars: 5 },
      { name: "Wakame Salad",    desc: "Seaweed salad with sesame dressing and toasted sesame seeds",                           price: "$10", emoji: "🥗", stars: 5 },
      { name: "Takoyaki (6 pcs)",desc: "Octopus balls topped with bonito, mayo, and okonomiyaki sauce",                        price: "$13", emoji: "🐙", stars: 5 },
    ],
  },
  {
    label: "Drinks",
    items: [
      { name: "Sake Flight",     desc: "Three premium sake varieties — Junmai, Ginjo, and Daiginjo — with tasting notes",       price: "$24", emoji: "🍶", tag: "Signature", stars: 5 },
      { name: "Japanese Whisky", desc: "Yamazaki 12yr single malt, served neat or on a hand-carved ice sphere",                 price: "$28", emoji: "🥃", stars: 5 },
      { name: "Yuzu Lemonade",   desc: "Fresh yuzu juice, honey syrup, sparkling water with a salt rim",                        price: "$9",  emoji: "🍋", stars: 5 },
      { name: "Matcha Latte",    desc: "Ceremonial-grade matcha from Uji, steamed oat milk, light sweetener",                   price: "$7",  emoji: "🍵", tag: "Popular", stars: 5 },
      { name: "Plum Wine",       desc: "Sweet Ume plum wine served chilled or over crushed ice with fresh mint",                price: "$11", emoji: "🍷", stars: 5 },
      { name: "Ramune Soda",     desc: "Traditional Japanese marble soda in original or strawberry flavour",                    price: "$5",  emoji: "🫧", stars: 5 },
    ],
  },
  {
    label: "Desserts",
    items: [
      { name: "Mochi Ice Cream",   desc: "Handmade mochi filled with matcha, ube, or black sesame ice cream (3 pcs)",          price: "$12", emoji: "🍡", tag: "Popular", stars: 5 },
      { name: "Dorayaki",          desc: "Fluffy Japanese pancake sandwich filled with sweet red bean paste",                   price: "$9",  emoji: "🥞", stars: 5 },
      { name: "Yuzu Cheesecake",   desc: "Light Japanese-style cheesecake with yuzu curd and almond crumble",                  price: "$11", emoji: "🍰", tag: "Chef's Pick", stars: 5 },
      { name: "Tempura Ice Cream", desc: "Vanilla ice cream in crispy tempura batter, served with chocolate sauce",            price: "$13", emoji: "🍦", stars: 5 },
      { name: "Anmitsu",           desc: "Agar jelly, red beans, mochi, seasonal fruit with black sugar syrup",                price: "$10", emoji: "🍮", stars: 5 },
      { name: "Matcha Parfait",    desc: "Layered ceremonial matcha ice cream, cornflakes, red bean, and whipped cream",       price: "$14", emoji: "🍧", stars: 5 },
    ],
  },
];

// ── Special Offer ─────────────────────────────────────────────
export const special = {
  sectionTag:     "Tonight's Feature",
  title:          "The",
  titleHighlight: "Omakase",
  titleSuffix:    "Experience",
  description:
    "Surrender to the chef's vision. Our Omakase is a seasonal tasting journey — 12 to 16 courses of the finest cuts, each chosen to complement the last. Available nightly for groups of 2–8.",
  priceFrom:  "$95",
  priceLabel: "per person",
  emoji:      "🍣",
  items: [
    { icon: "🐟", label: "Daily Selection", desc: "Cuts chosen each morning from the freshest available" },
    { icon: "🍶", label: "Sake Pairing",    desc: "Optional curated sake flight with every omakase course" },
    { icon: "🕯️", label: "Private Dining", desc: "Reserve the chef's counter for an intimate experience" },
  ],
  ctaText: "Reserve Omakase →",
  ctaHref: "#reservations",
};

// ── Gallery ───────────────────────────────────────────────────
export const gallery = {
  sectionTag:     "Visual Journey",
  title:          "A Feast",
  titleHighlight: "For The Eyes",
  items: [
    { emoji: "🍣", label: "Sashimi Platter" },
    { emoji: "🥢", label: "Chef's Counter"  },
    { emoji: "🍶", label: "Sake Selection"  },
    { emoji: "🐟", label: "Fresh Catch"     },
    { emoji: "🎋", label: "Ambiance"        },
    { emoji: "🥟", label: "Gyoza"           },
    { emoji: "🍱", label: "Bento Box"       },
  ],
};

// ── Testimonials ──────────────────────────────────────────────
export const testimonials = {
  sectionTag:     "What Guests Say",
  title:          "Words of",
  titleHighlight: "Praise",
  googleRating:   "4.9",
  yelpRating:     "4.8",
  items: [
    { name: "Amelia Hartwell", role: "Food Critic",   initial: "A", stars: 5,
      text: "An extraordinary symphony of flavors. Each piece of sushi is a work of art — the quality of fish rivals the finest establishments in Tokyo. The Dragon Roll alone is worth traveling for." },
    { name: "Marcus Chen",     role: "Regular Guest", initial: "M", stars: 5,
      text: "I've dined here over 40 times in the past two years and the consistency is remarkable. The omakase experience is transformative. This is not just a restaurant — it's a ritual." },
    { name: "Sophia Reeves",   role: "Food Blogger",  initial: "S", stars: 5,
      text: "Visually stunning, impeccably presented, and the flavors are bold yet refined. The sake pairing suggestions from the staff elevate the entire experience to a new level." },
  ],
};

// ── Reservation ───────────────────────────────────────────────
export const reservationSection = {
  sectionTag:     "Reserve Your Table",
  title:          "Make a",
  titleHighlight: "Reservation",
  description:
    "Secure your seat at Koizen. We recommend booking at least 48 hours in advance, especially for weekend omakase.",
  timeSlots: [
    "12:00 PM","12:30 PM","1:00 PM",
    "6:00 PM","6:30 PM","7:00 PM",
    "7:30 PM","8:00 PM","8:30 PM","9:00 PM",
  ],
  maxGuests: 8,
  ctaText: "Confirm Reservation →",
};

// ── Footer ────────────────────────────────────────────────────
export const footer = {
  about: `A temple of Japanese culinary art, where every meal is a meditation and every guest is an honored presence. Founded ${brand.foundedYear}, New York City.`,
  quickLinks: ["Home","About Us","Menu","Gallery","Reservations","Contact"],
  infoLinks:  ["Privacy Policy","Terms of Service","Allergy Info","Gift Cards","Careers","Press"],
  copyright:  `© ${new Date().getFullYear()} ${brand.name} Japanese Restaurant. All rights reserved.`,
  bottomTagline: "CRAFTED WITH INTENTION",
};