export type CurrencyCode = "PKR" | "USD" | "GBP" | "AED";

export const CURRENCIES: Record<
  CurrencyCode,
  { symbol: string; rateFromPkr: number; label: string }
> = {
  PKR: { symbol: "PKR ", rateFromPkr: 1, label: "PKR · Pakistan" },
  USD: { symbol: "$", rateFromPkr: 1 / 280, label: "USD · United States" },
  GBP: { symbol: "£", rateFromPkr: 1 / 355, label: "GBP · United Kingdom" },
  AED: { symbol: "AED ", rateFromPkr: 1 / 76, label: "AED · UAE" },
};

export function formatMoney(pkr: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency];
  const converted = pkr * cfg.rateFromPkr;
  if (currency === "PKR") {
    return `PKR ${Math.round(converted).toLocaleString("en-PK")}`;
  }
  return `${cfg.symbol}${Math.round(converted).toLocaleString("en-US")}`;
}

export type CoutureCategory =
  | "All"
  | "Sherwanis"
  | "Prince Coats"
  | "Tuxedos & Suits"
  | "Waistcoats & Kurta"
  | "Women's Couture"
  | "Footwear";

export interface CouturePiece {
  id: string;
  sku: string;
  name: string;
  category: Exclude<CoutureCategory, "All">;
  pricePkr: number;
  tag: string;
  leadTime: string;
  fabric: string;
  craftDetail: string;
  includes: string;
  description: string;
  image: string;
  colors: { name: string; hex: string }[];
  sizes: string[];
  bespokeAvailable: boolean;
  featured: boolean;
}

export const COUTURE_CATALOG: CouturePiece[] = [
  {
    id: "royal-obsidian-zardozi-sherwani",
    sku: "HA-SH-01",
    name: "Shahjahan Obsidian Velvet Zardozi Sherwani",
    category: "Sherwanis",
    pricePkr: 245000,
    tag: "GROOM COUTURE",
    leadTime: "4–5 Weeks Bespoke",
    fabric: "Pure Korean Micro-Velvet · Silk Satin Lining",
    craftDetail: "140+ hours of hand-worked antique gold zardozi, dabka & nakshi along collar, placket & cuffs",
    includes: "Sherwani, Raw Silk Inner Kurta, Tailored Churidar & Silk Stole",
    description:
      "Cut on our signature structured Barat block from jet-black plush velvet, finished with hand-crafted antique-gold zardozi along the band collar and cuffs. Engineered for commanding royal entrance at grand weddings.",
    image: "/images/ha-sherwani-obsidian.jpg",
    colors: [
      { name: "Jet Obsidian", hex: "#111111" },
      { name: "Midnight Navy", hex: "#162033" },
    ],
    sizes: ["S", "M", "L", "XL", "Bespoke"],
    bespokeAvailable: true,
    featured: true,
  },
  {
    id: "ivory-raw-silk-nikkah-sherwani",
    sku: "HA-SH-02",
    name: "Noor Ivory Raw-Silk Nikkah Sherwani",
    category: "Sherwanis",
    pricePkr: 185000,
    tag: "NIKKAH EDITION",
    leadTime: "3–4 Weeks Bespoke",
    fabric: "100% Pure Katan Raw Silk · Breathable Cupro Lining",
    craftDetail: "Tone-on-tone ivory & champagne resham, French knots & subtle antique pearl handwork",
    includes: "Sherwani, Matching Raw Silk Inner Kurta, Fitted Trouser & Draped Stole",
    description:
      "Luminous warm ivory raw-silk sherwani adorned with whisper-fine tonal resham handwork and sculptural antique buttons. Tailored for refined daytime Nikkah ceremonies across Karachi, Lahore, and London.",
    image: "/images/ha-sherwani-ivory.jpg",
    colors: [
      { name: "Warm Ivory", hex: "#EFEAE0" },
      { name: "Oyster Pearl", hex: "#E4DDD2" },
    ],
    sizes: ["S", "M", "L", "XL", "Bespoke"],
    bespokeAvailable: true,
    featured: true,
  },
  {
    id: "emerald-heritage-jamawar-sherwani",
    sku: "HA-SH-03",
    name: "Zamarud Emerald Jacquard-Velvet Sherwani",
    category: "Sherwanis",
    pricePkr: 295000,
    tag: "ATELIER RUNWAY",
    leadTime: "4–6 Weeks Bespoke",
    fabric: "Deep Emerald Silk-Velvet Jacquard · Hand-Burnished Brass Buttons",
    craftDetail: "Antique bronze-gold dabka crest detailing along collar & concealed placket",
    includes: "Sherwani, Silk Inner Kurta, Churidar & Coordinating Shawl",
    description:
      "Rich bottle-emerald silk-velvet sherwani tailored with structured shoulders and subtle bronze dabka artistry — a regal statement piece for winter Barat & royal reception evenings.",
    image: "/images/ha-sherwani-emerald.jpg",
    colors: [{ name: "Bottle Emerald", hex: "#16382B" }],
    sizes: ["S", "M", "L", "XL", "Bespoke"],
    bespokeAvailable: true,
    featured: true,
  },
  {
    id: "midnight-velvet-dabka-prince-coat",
    sku: "HA-PC-01",
    name: "Midnight Velvet Zardozi-Collar Prince Coat",
    category: "Prince Coats",
    pricePkr: 115000,
    tag: "SIGNATURE ICON",
    leadTime: "2–3 Weeks Made-to-Order",
    fabric: "Midnight Navy Plush Velvet · Satin Jacquard Lining",
    craftDetail: "Hand-embroidered antique gold zardozi Mandarin collar & sleeve cuffs",
    includes: "Structured Prince Coat, Black Raw Silk Kurta & Tailored Trouser",
    description:
      "Humayun Alamgir's celebrated red-carpet Prince Coat silhouette — sculpted chest canvas, razor-sharp waist suppression, and intricate gold zardozi framing the collar.",
    image: "/images/ha-prince-midnight.jpg",
    colors: [
      { name: "Midnight Navy", hex: "#141D2E" },
      { name: "Noir Velvet", hex: "#121212" },
    ],
    sizes: ["S", "M", "L", "XL", "Bespoke"],
    bespokeAvailable: true,
    featured: true,
  },
  {
    id: "sandstone-silk-jacquard-prince-coat",
    sku: "HA-PC-02",
    name: "Sandstone Raw-Silk Jacquard Prince Coat",
    category: "Prince Coats",
    pricePkr: 95000,
    tag: "MEHNDI & WALIMA",
    leadTime: "10–14 Days Atelier",
    fabric: "Textured Sandstone Raw-Silk Jacquard · Custom Brass Hardware",
    craftDetail: "Hand-stitched welt pockets, pick-stitched lapel edges & custom crest buttons",
    includes: "Prince Coat & Tailored Off-White Raw Silk Trousers",
    description:
      "Architectural sandstone silk-jacquard Prince Coat offering effortless daytime polish for Mehndi, Nikkah, and upscale garden receptions.",
    image: "/images/ha-prince-sandstone.jpg",
    colors: [{ name: "Warm Sandstone", hex: "#CBB99F" }],
    sizes: ["S", "M", "L", "XL", "Bespoke"],
    bespokeAvailable: true,
    featured: true,
  },
  {
    id: "savile-peak-lapel-barat-tuxedo",
    sku: "HA-TX-01",
    name: "Savile Peak-Lapel Satin Barat Tuxedo",
    category: "Tuxedos & Suits",
    pricePkr: 135000,
    tag: "BLACK-TIE WALIMA",
    leadTime: "2–3 Weeks Bespoke",
    fabric: "Super 150s Italian Merino Wool · Pure Duchesse Silk Satin Lapels",
    craftDetail: "Full-canvas floating chest construction, hand-basted shoulders & silk-covered buttons",
    includes: "Tuxedo Jacket, Satin-Stripe Evening Trousers & Silk Bowtie",
    description:
      "Precision black-tie Walima & red-carpet tuxedo crafted with full horsehair canvas construction and luminous silk duchesse peak lapels for unmistakable international polish.",
    image: "/images/ha-tuxedo-black.jpg",
    colors: [{ name: "Jet Black", hex: "#0F0F0F" }],
    sizes: ["S", "M", "L", "XL", "Bespoke"],
    bespokeAvailable: true,
    featured: true,
  },
  {
    id: "charcoal-merino-3-piece-suit",
    sku: "HA-TX-02",
    name: "Zamzama Charcoal Merino 3-Piece Bespoke Suit",
    category: "Tuxedos & Suits",
    pricePkr: 110000,
    tag: "BESPOKE SUITING",
    leadTime: "2–3 Weeks Bespoke",
    fabric: "Super 140s Fine Charcoal Merino Wool · Bemberg Lining",
    craftDetail: "Hand-finished Milanese lapel buttonhole, functional surgeon cuffs & sculpted waistcoat",
    includes: "Single-Breasted Jacket, 5-Button Tailored Vest & Pleated Trousers",
    description:
      "Sharp three-piece Walima and executive suit cut in timeless charcoal merino wool — balanced proportions engineered to hold razor-crisp structure through long evening galas.",
    image: "/images/ha-suit-charcoal.jpg",
    colors: [
      { name: "Slate Charcoal", hex: "#313336" },
      { name: "Oxford Navy", hex: "#1B2433" },
    ],
    sizes: ["S", "M", "L", "XL", "Bespoke"],
    bespokeAvailable: true,
    featured: false,
  },
  {
    id: "champagne-silk-waistcoat-set",
    sku: "HA-WK-01",
    name: "Champagne Quilted Raw-Silk Waistcoat Ensemble",
    category: "Waistcoats & Kurta",
    pricePkr: 48500,
    tag: "FESTIVE FORMAL",
    leadTime: "Ready-to-Wear · 5–7 Days",
    fabric: "Textured Champagne Raw Silk · Pure Egyptian Cotton-Silk Kurta",
    craftDetail: "Micro-quilted heritage geometric stitch & hand-wrapped silk buttons",
    includes: "Tailored Waistcoat, Ivory Festive Kurta & Straight Shalwar",
    description:
      "Refined champagne raw-silk waistcoat tailored over a luminous ivory kurta shalwar — effortlessly elevated for Eid, Dholki, and intimate family celebrations.",
    image: "/images/ha-waistcoat-champagne.jpg",
    colors: [{ name: "Champagne Gold", hex: "#D6C4A6" }],
    sizes: ["S", "M", "L", "XL"],
    bespokeAvailable: true,
    featured: true,
  },
  {
    id: "ivory-self-jacquard-kurta",
    sku: "HA-WK-02",
    name: "Ivory Self-Jacquard Festive Kurta Shalwar",
    category: "Waistcoats & Kurta",
    pricePkr: 34500,
    tag: "READY-TO-WEAR",
    leadTime: "Ready-to-Wear · 4–6 Days",
    fabric: "Woven Self-Jacquard Cotton-Silk · Mother-of-Pearl Buttons",
    craftDetail: "Subtle tonal silk threadwork along the band collar and hidden placket",
    includes: "Ivory Self-Jacquard Kurta & Matching Tailored Shalwar",
    description:
      "Crisp, breathable ivory self-weave jacquard kurta set tailored with clean shoulders and refined placket embroidery for timeless festive elegance.",
    image: "/images/ha-kurta-ivory.jpg",
    colors: [
      { name: "Natural Ivory", hex: "#F2EDE4" },
      { name: "Obsidian Black", hex: "#161616" },
    ],
    sizes: ["S", "M", "L", "XL"],
    bespokeAvailable: false,
    featured: false,
  },
  {
    id: "crimson-heritage-zardozi-bridal",
    sku: "HA-WC-01",
    name: "Mehrunissa Crimson Zardozi Bridal Couture",
    category: "Women's Couture",
    pricePkr: 320000,
    tag: "WOMEN'S BRIDAL",
    leadTime: "6–8 Weeks Couture",
    fabric: "Pure Crimson Raw Silk & Velvet · Sheer Silk Organza Dupatta",
    craftDetail: "260+ hours of heirloom antique-gold zardozi, kora, dabka & hand-knotted resham",
    includes: "Embroidered Couture Ensemble, Lehnga / Farshi & Scalloped Organza Dupatta",
    description:
      "An heirloom deep-crimson bridal silhouette celebrating subcontinental royal craft — balanced antique gold handwork framed by an airy hand-finished organza dupatta.",
    image: "/images/ha-women-crimson.jpg",
    colors: [{ name: "Royal Crimson", hex: "#6B1722" }],
    sizes: ["XS", "S", "M", "L", "Bespoke"],
    bespokeAvailable: true,
    featured: true,
  },
  {
    id: "champagne-organza-festive-formal",
    sku: "HA-WC-02",
    name: "Noor-e-Sahar Champagne Organza Formal",
    category: "Women's Couture",
    pricePkr: 145000,
    tag: "WOMEN'S FORMAL",
    leadTime: "3–4 Weeks Couture",
    fabric: "Pure Champagne Silk Organza · Raw Silk Slip & Trouser",
    craftDetail: "Hand-sewn freshwater pearl accents, fine silver-gold tilla & delicate resham motifs",
    includes: "Embroidered Organza Shirt, Raw Silk Under-Slip, Trouser & Draped Dupatta",
    description:
      "Ethereal champagne-oyster organza couture crafted for Walima and high-society evening soirées — weightless drape illuminated by luminous pearl and pale-gold threadwork.",
    image: "/images/ha-women-champagne.jpg",
    colors: [{ name: "Champagne Oyster", hex: "#E5DAC8" }],
    sizes: ["XS", "S", "M", "L", "Bespoke"],
    bespokeAvailable: true,
    featured: false,
  },
  {
    id: "obsidian-velvet-zardozi-loafers",
    sku: "HA-FW-01",
    name: "Obsidian Velvet Bullion-Crest Groom Loafers",
    category: "Footwear",
    pricePkr: 28500,
    tag: "HANDCRAFTED FOOTWEAR",
    leadTime: "7–10 Days Bench-Made",
    fabric: "Plush Obsidian Velvet Upper · Full Calfskin Lining & Leather Sole",
    craftDetail: "Hand-embroidered antique gold bullion crest on vamps with cushioned heel bed",
    includes: "Pair of Velvet Loafers, Cotton Dustbags, Shoe Horn & Rigid Keepsake Box",
    description:
      "Bench-made formal velvet groom loafers engineered to complete every Humayun Alamgir sherwani, Prince Coat, and black-tie tuxedo with effortless comfort through 12-hour celebrations.",
    image: "/images/ha-loafers-velvet.jpg",
    colors: [
      { name: "Obsidian & Gold", hex: "#141414" },
      { name: "Emerald & Gold", hex: "#16382B" },
    ],
    sizes: ["EU 40", "EU 41", "EU 42", "EU 43", "EU 44"],
    bespokeAvailable: false,
    featured: false,
  },
];

export interface BoutiqueLocation {
  city: string;
  label: string;
  address: string;
  hours: string;
  specialty: string;
}

export const FLAGSHIP_BOUTIQUES: BoutiqueLocation[] = [
  {
    city: "Karachi",
    label: "Zamzama Flagship Atelier",
    address: "Plot 8-C, 4th Zamzama Lane, Zamzama Commercial Area, DHA Phase V, Karachi",
    hours: "Mon – Sat · 10:00 AM – 9:00 PM",
    specialty: "Private Groom Lounge, Bespoke Sherwanis & Women's Couture",
  },
  {
    city: "Lahore",
    label: "M.M. Alam Road Flagship",
    address: "Plot 20, C-1, Shop 1-A, M.M. Alam Road, Gulberg III, Lahore",
    hours: "Mon – Sat · 10:00 AM – 9:00 PM",
    specialty: "Full Menswear Couture, Tuxedos, Prince Coats & Bridal Consultations",
  },
  {
    city: "Karachi",
    label: "Tariq Road Boutique",
    address: "Shop A3, Plot 680/68, Block-2, Main Allama Iqbal Road, Tariq Road, Karachi",
    hours: "Mon – Sat · 11:00 AM – 9:30 PM",
    specialty: "Wedding Formals, Sherwanis & Festive Kurta Collections",
  },
  {
    city: "Karachi",
    label: "Square One Mall Studio",
    address: "Square One Mall, Plot 118-G, Main National Stadium Road, Gulshan-e-Iqbal, Karachi",
    hours: "Mon – Sun · 12:00 PM – 10:00 PM",
    specialty: "Ready-to-Wear Prince Coats, Waistcoats & Formal Footwear",
  },
  {
    city: "Karachi",
    label: "Bahria Town Gallery",
    address: "Ground Floor, Hallmark Tower-2, Midway Commercial B, Bahria Town, Karachi",
    hours: "Mon – Sat · 11:00 AM – 9:00 PM",
    specialty: "Festive Formals, Custom Fittings & Occasion Wear",
  },
  {
    city: "Faisalabad",
    label: "ChenOne Road Studio",
    address: "Rafaqat Plaza, 1358/B, Shop 4, Adjacent to ChenOne Road, Faisalabad",
    hours: "Mon – Sat · 11:00 AM – 9:00 PM",
    specialty: "Groom Couture, Prince Coats & Made-to-Measure Suiting",
  },
];

export const SIZE_GUIDE_INCHES = [
  ["S (38)", '38–39"', '17.2"', '24.5"', '39–41" (Sherwani)'],
  ["M (40)", '40–41"', '18.0"', '25.0"', '41–43" (Sherwani)'],
  ["L (42)", '42–43"', '18.8"', '25.5"', '42–44" (Sherwani)'],
  ["XL (44)", '44–46"', '19.6"', '26.0"', '43–45" (Sherwani)'],
];

export const SIZE_GUIDE_CM = [
  ["S (38)", "97–99 cm", "43.7 cm", "62.2 cm", "99–104 cm"],
  ["M (40)", "102–104 cm", "45.7 cm", "63.5 cm", "104–109 cm"],
  ["L (42)", "107–109 cm", "47.8 cm", "64.8 cm", "107–112 cm"],
  ["XL (44)", "112–117 cm", "49.8 cm", "66.0 cm", "109–114 cm"],
];
