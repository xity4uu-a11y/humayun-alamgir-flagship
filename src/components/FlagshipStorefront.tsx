"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Calendar,
  Check,
  Globe,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Plus,
  Ruler,
  Scissors,
  Search,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  Video,
  X,
} from "lucide-react";
import {
  COUTURE_CATALOG,
  CURRENCIES,
  FLAGSHIP_BOUTIQUES,
  SIZE_GUIDE_CM,
  SIZE_GUIDE_INCHES,
  formatMoney,
  type CoutureCategory,
  type CouturePiece,
  type CurrencyCode,
} from "@/lib/catalog";

interface BagItem {
  piece: CouturePiece;
  size: string;
  color: string;
  qty: number;
  bespokeNotes?: string;
}

const CATEGORIES: CoutureCategory[] = [
  "All",
  "Sherwanis",
  "Prince Coats",
  "Tuxedos & Suits",
  "Waistcoats & Kurta",
  "Women's Couture",
  "Footwear",
];

function HouseMonogram({ light = false }: { light?: boolean }) {
  return (
    <div className="inline-flex items-center gap-3">
      <span
        className={`flex h-9 w-9 items-center justify-center border font-serif text-sm font-semibold tracking-[0.14em] ${
          light
            ? "border-[#C4A265]/70 bg-[#161513] text-[#E4C992]"
            : "border-[#0E0E0D] bg-[#0E0E0D] text-[#E4C992]"
        }`}
      >
        HA
      </span>
      <div className="flex flex-col leading-none">
        <span
          className={`whitespace-nowrap font-serif text-base font-semibold uppercase tracking-[0.2em] sm:text-lg ${
            light ? "text-white" : "text-[#0E0E0D]"
          }`}
        >
          HUMAYUN ALAMGIR
        </span>
        <span
          className={`mt-1 whitespace-nowrap text-[8px] font-medium uppercase tracking-[0.3em] ${
            light ? "text-[#C4A265]" : "text-[#8C6D3B]"
          }`}
        >
          Couture &amp; Bespoke House
        </span>
      </div>
    </div>
  );
}

export function FlagshipStorefront() {
  const [currency, setCurrency] = useState<CurrencyCode>("PKR");
  const [activeCategory, setActiveCategory] = useState<CoutureCategory>("All");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price_asc" | "price_desc">("featured");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Product Detail Modal
  const [selectedPiece, setSelectedPiece] = useState<CouturePiece | null>(null);
  const [detailColor, setDetailColor] = useState("");
  const [detailSize, setDetailSize] = useState("");
  const [sizeChartOpen, setSizeChartOpen] = useState(false);
  const [sizeUnit, setSizeUnit] = useState<"in" | "cm">("in");
  const [bespokeChest, setBespokeChest] = useState("");
  const [bespokeShoulder, setBespokeShoulder] = useState("");
  const [bespokeSleeve, setBespokeSleeve] = useState("");
  const [bespokeHeight, setBespokeHeight] = useState("");
  const [justAdded, setJustAdded] = useState(false);

  // Shopping Bag & Checkout
  const [bagOpen, setBagOpen] = useState(false);
  const [bag, setBag] = useState<BagItem[]>([]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutName, setCheckoutName] = useState("");
  const [checkoutContact, setCheckoutContact] = useState("");
  const [checkoutCity, setCheckoutCity] = useState("Karachi (DHA / Clifton)");
  const [checkoutAddress, setCheckoutAddress] = useState("");
  const [checkoutPayment, setCheckoutPayment] = useState<"ibft" | "card" | "studio_deposit">("ibft");
  const [orderConfirmation, setOrderConfirmation] = useState<string | null>(null);

  // Private Studio Appointment Modal
  const [aptOpen, setAptOpen] = useState(false);
  const [aptBoutique, setAptBoutique] = useState("Karachi — Zamzama Flagship Atelier (DHA Phase V)");
  const [aptOccasion, setAptOccasion] = useState("Barat Groom Sherwani");
  const [aptDate, setAptDate] = useState("2026-12-20");
  const [aptName, setAptName] = useState("");
  const [aptPhone, setAptPhone] = useState("");
  const [aptNotes, setAptNotes] = useState("");
  const [aptCode, setAptCode] = useState<string | null>(null);

  // On-Site Couture Concierge Chat
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<
    { id: string; sender: "house" | "client"; text: string }[]
  >([
    {
      id: "init",
      sender: "house",
      text: "Welcome to The House of Humayun Alamgir. Ask our Couture Advisor about Groom Sherwanis, Prince Coats, worldwide DHL delivery to UK/US/UAE, or private Zamzama & M.M. Alam Road fittings.",
    },
  ]);

  const filteredCatalog = useMemo(() => {
    let list = [...COUTURE_CATALOG];
    if (activeCategory !== "All") {
      list = list.filter((item) => item.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.fabric.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
      );
    }
    if (sortBy === "price_asc") list.sort((a, b) => a.pricePkr - b.pricePkr);
    if (sortBy === "price_desc") list.sort((a, b) => b.pricePkr - a.pricePkr);
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  const bagCount = bag.reduce((sum, item) => sum + item.qty, 0);
  const bagSubtotalPkr = bag.reduce((sum, item) => sum + item.piece.pricePkr * item.qty, 0);

  const openPieceDetail = (piece: CouturePiece) => {
    setSelectedPiece(piece);
    setDetailColor(piece.colors[0]?.name || "Signature");
    setDetailSize(piece.sizes.includes("L") ? "L" : piece.sizes[0]);
    setSizeChartOpen(false);
    setBespokeChest("");
    setBespokeShoulder("");
    setBespokeSleeve("");
    setBespokeHeight("");
    setJustAdded(false);
  };

  const addSelectedToBag = () => {
    if (!selectedPiece) return;
    const bespokeSummary =
      detailSize === "Bespoke" && (bespokeChest || bespokeShoulder || bespokeHeight)
        ? `Chest ${bespokeChest || "TBD"}, Shoulder ${bespokeShoulder || "TBD"}, Sleeve ${bespokeSleeve || "TBD"}, Height ${bespokeHeight || "TBD"}`
        : detailSize === "Bespoke"
        ? "Custom Salon / Video Measurement"
        : undefined;

    setBag((prev) => {
      const existing = prev.find(
        (i) =>
          i.piece.id === selectedPiece.id &&
          i.size === detailSize &&
          i.color === detailColor
      );
      if (existing) {
        return prev.map((i) => (i === existing ? { ...i, qty: i.qty + 1 } : i));
      }
      return [
        ...prev,
        {
          piece: selectedPiece,
          size: detailSize,
          color: detailColor,
          qty: 1,
          bespokeNotes: bespokeSummary,
        },
      ];
    });
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
      setSelectedPiece(null);
      setBagOpen(true);
    }, 650);
  };

  const updateBagQty = (idx: number, delta: number) => {
    setBag((prev) =>
      prev
        .map((item, i) => (i === idx ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const scrollToCollection = (cat: CoutureCategory) => {
    setActiveCategory(cat);
    setMobileNavOpen(false);
    const el = document.getElementById("couture-collection");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const openFittingFor = (boutiqueLabel?: string, note?: string) => {
    if (boutiqueLabel) setAptBoutique(boutiqueLabel);
    if (note) setAptNotes(note);
    setAptCode(null);
    setAptOpen(true);
  };

  const handleAptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `HA-APT-${Math.floor(1000 + Math.random() * 9000)}`;
    setAptCode(code);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const orderNo = `HA-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderConfirmation(orderNo);
    setBag([]);
  };

  const sendChatMessage = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const q = clean.toLowerCase();
    let reply =
      "Thank you for contacting The House of Humayun Alamgir. Our master tailors craft every bespoke sherwani and Prince Coat to your exact measurements across our Zamzama Karachi, M.M. Alam Road Lahore, and Faisalabad ateliers — or via private video consultation worldwide.";

    if (/(uk|us|uae|dubai|london|overseas|international|ship|dhl)/i.test(q)) {
      reply =
        "We ship worldwide via insured DHL Express to the UK, USA, UAE, Canada & Europe in 5–7 business days after atelier completion. Switch the top-right currency selector to USD, GBP, or AED, or book a Private Overseas Video Fitting for exact measurements.";
    } else if (/(sherwani|barat|nikkah|groom|wedding)/i.test(q)) {
      reply =
        "Our Bespoke Groom Sherwanis range from PKR 185,000 (Ivory Raw-Silk Nikkah) to PKR 295,000+ (Hand-Worked Zardozi Velvet & Emerald Jacquard), crafted in 3–6 weeks with complimentary studio fittings at Zamzama DHA V and M.M. Alam Road Lahore.";
    } else if (/(prince|coat|tuxedo|walima|suit)/i.test(q)) {
      reply =
        "Our signature Midnight Velvet Zardozi Prince Coat (PKR 115,000), Sandstone Raw-Silk Prince Coat (PKR 95,000), and Savile Peak-Lapel Barat Tuxedo (PKR 135,000) are available in standard sizes or full made-to-measure bespoke.";
    } else if (/(store|boutique|karachi|lahore|zamzama|alam|faisalabad|visit|appointment)/i.test(q)) {
      reply =
        "We welcome private fittings at 6 flagship boutiques: Zamzama DHA Phase V Karachi, M.M. Alam Road Gulberg III Lahore, Tariq Road, Square One Mall, Bahria Town Karachi, and ChenOne Road Faisalabad. Click 'Book Fitting' in the header to reserve your slot.";
    }

    setChatMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "client", text: clean },
      { id: `h-${Date.now() + 1}`, sender: "house", text: reply },
    ]);
    setChatInput("");
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F4] text-[#0E0E0D]">
      {/* Sovereign Top Announcement Bar */}
      <div className="bg-[#0B0B0A] px-4 py-2 text-center text-[10px] font-medium uppercase tracking-[0.22em] text-[#E6DFD1]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-1">
          <span className="text-[#D4B47B]">Bespoke Groom Couture &amp; Formal House</span>
          <span className="hidden text-[#4E4A42] sm:inline">·</span>
          <span>Zamzama Karachi · M.M. Alam Lahore · Worldwide DHL Express</span>
          <span className="hidden text-[#4E4A42] md:inline">·</span>
          <button
            type="button"
            onClick={() => openFittingFor("Private Video Consultation — UK / US / UAE / Canada")}
            className="hidden underline decoration-[#C4A265] underline-offset-4 hover:text-white md:inline"
          >
            Book Overseas Video Fitting
          </button>
        </div>
      </div>

      {/* Main Sticky Couture Header — Full Desktop Nav, Currency Switcher, Book Fitting, Search & Bag */}
      <header className="sticky top-0 z-40 border-b border-[#E5DFD3] bg-[#FAF8F4]/95 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open menu"
              className="p-1 text-[#0E0E0D] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <a href="#top" aria-label="Humayun Alamgir Home">
              <HouseMonogram />
            </a>

            <nav className="ml-2 hidden items-center gap-4 xl:gap-6 lg:flex">
              {(
                [
                  ["Couture", "All"],
                  ["Sherwanis", "Sherwanis"],
                  ["Prince Coats", "Prince Coats"],
                  ["Tuxedos", "Tuxedos & Suits"],
                  ["Women", "Women's Couture"],
                ] as [string, CoutureCategory][]
              ).map(([label, cat]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => scrollToCollection(cat)}
                  className={`whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                    activeCategory === cat
                      ? "text-[#0E0E0D] underline decoration-[#C4A265] underline-offset-8"
                      : "text-[#5C5952] hover:text-[#0E0E0D]"
                  }`}
                >
                  {label}
                </button>
              ))}
              <a
                href="#boutiques"
                className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.16em] text-[#5C5952] hover:text-[#0E0E0D]"
              >
                Boutiques
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3.5">
            {/* Global Diaspora 4-Currency Switcher */}
            <div className="hidden items-center gap-1 border border-[#DDD6C7] bg-white px-2.5 py-1.5 sm:inline-flex">
              <Globe className="h-3.5 w-3.5 text-[#8C6D3B]" />
              <select
                aria-label="Select currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="bg-transparent font-mono text-[11px] font-medium text-[#0E0E0D] outline-none"
              >
                {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                  <option key={code} value={code}>
                    {code}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => openFittingFor()}
              className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap border border-[#0E0E0D] bg-[#0E0E0D] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF8F4] transition-colors hover:border-[#8C6D3B] hover:bg-[#8C6D3B] md:inline-flex"
            >
              <Calendar className="h-3.5 w-3.5 text-[#E4C992]" />
              Book Fitting
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen((s) => !s)}
              aria-label="Search collection"
              className="p-1.5 text-[#0E0E0D] hover:opacity-65"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            <button
              type="button"
              onClick={() => setBagOpen(true)}
              aria-label="Open atelier bag"
              className="flex items-center gap-1.5 p-1.5 text-[#0E0E0D] hover:opacity-65"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              <span className="font-mono text-xs font-medium tabular-nums">({bagCount})</span>
            </button>
          </div>
        </div>

        {/* Inline Search Drawer */}
        {searchOpen && (
          <div className="border-t border-[#E5DFD3] bg-white px-4 py-3.5">
            <div className="mx-auto flex max-w-2xl items-center gap-3">
              <Search className="h-4 w-4 text-[#8C6D3B]" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  const el = document.getElementById("couture-collection");
                  if (el && e.target.value.length === 1) el.scrollIntoView({ behavior: "smooth" });
                }}
                placeholder="Search velvet sherwani, zardozi prince coat, tuxedo, bridal, velvet loafers..."
                className="flex-1 bg-transparent text-sm text-[#0E0E0D] outline-none placeholder:text-[#9A9488]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="text-xs text-[#6E6A61] underline"
                >
                  Clear
                </button>
              )}
              <button type="button" onClick={() => setSearchOpen(false)} className="p-1 text-[#5C5952]">
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/55" onClick={() => setMobileNavOpen(false)} />
          <div className="relative z-10 flex w-76 flex-col bg-[#FAF8F4] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E5DFD3] pb-4">
              <span className="font-serif text-lg font-semibold tracking-[0.2em]">HUMAYUN ALAMGIR</span>
              <button type="button" onClick={() => setMobileNavOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-5 flex items-center gap-2 border border-[#DDD6C7] bg-white px-3 py-2">
              <Globe className="h-4 w-4 text-[#8C6D3B]" />
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="flex-1 bg-transparent font-mono text-xs font-medium outline-none"
              >
                {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                  <option key={code} value={code}>
                    {CURRENCIES[code].label}
                  </option>
                ))}
              </select>
            </div>
            <nav className="mt-6 flex flex-col gap-4">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => scrollToCollection(cat)}
                  className="text-left text-xs font-medium uppercase tracking-[0.2em] text-[#0E0E0D]"
                >
                  {cat}
                </button>
              ))}
              <a
                href="#boutiques"
                onClick={() => setMobileNavOpen(false)}
                className="text-xs font-medium uppercase tracking-[0.2em] text-[#0E0E0D]"
              >
                6 Flagship Boutiques
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileNavOpen(false);
                  openFittingFor();
                }}
                className="mt-3 bg-[#0E0E0D] px-4 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAF8F4]"
              >
                Book Private Fitting
              </button>
            </nav>
          </div>
        </div>
      )}

      {/* MONUMENTAL COUTURE HERO */}
      <section id="top" className="relative overflow-hidden border-b border-[#24211D] bg-[#0B0B0A]">
        <div className="relative mx-auto max-w-[1680px]">
          <div className="relative min-h-[78vh] w-full lg:min-h-[86vh]">
            <img
              src="/images/ha-hero-banner.jpg"
              alt="The House of Humayun Alamgir — Bespoke Sherwanis and Couture 2026"
              className="absolute inset-0 h-full w-full object-cover object-[center_18%]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#090908]/88 via-[#090908]/48 to-transparent" />

            <div className="relative z-10 mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6 lg:min-h-[86vh] lg:justify-center lg:pb-0 lg:px-8">
              <div className="max-w-xl text-white">
                <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#DFC088]">
                  The House of Humayun Alamgir · Couture 2026
                </p>
                <h1 className="mt-4 font-serif text-5xl font-medium leading-[1.02] tracking-tight sm:text-6xl lg:text-[74px]">
                  Sovereign Tailoring.
                  <br />
                  Timeless Heritage.
                </h1>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-[#E3DDD2]">
                  Hand-embroidered royal velvet sherwanis, signature red-carpet Prince Coats, Savile-cut Barat tuxedos, and heirloom bridal couture — tailored to measure in Karachi, Lahore &amp; delivered worldwide.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => scrollToCollection("All")}
                    className="inline-flex items-center gap-2.5 bg-[#FAF8F4] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0E0E0D] transition-opacity hover:opacity-90"
                  >
                    Explore Couture Collection
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openFittingFor()}
                    className="inline-flex items-center gap-2 border border-[#DFC088]/70 bg-black/35 px-6 py-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF8F4] backdrop-blur-sm transition-colors hover:bg-[#C4A265] hover:border-[#C4A265] hover:text-[#0B0B0A]"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    Book Private Fitting
                  </button>
                </div>

                <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/20 pt-5 text-[10px] uppercase tracking-[0.2em] text-[#D8D0C3]">
                  <span>Groom Sherwanis</span>
                  <span>Signature Prince Coats</span>
                  <span>Black-Tie Tuxedos</span>
                  <span>Women&apos;s Couture</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOUSE HERITAGE PILLARS */}
      <section className="border-b border-[#E5DFD3] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#E5DFD3] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {[
            {
              icon: Scissors,
              title: "Made-to-Measure Bespoke",
              desc: "Individual paper patterns drafted per client for flawless shoulder, chest, and regal collar structure.",
            },
            {
              icon: Sparkles,
              title: "Master Zardozi & Dabka",
              desc: "140 to 260+ hours of hand-worked antique gold zardozi, kora, and resham crafted in-house.",
            },
            {
              icon: Truck,
              title: "Worldwide DHL Express",
              desc: "Insured global delivery to UK, USA, UAE, Canada & nationwide Pakistan in keepsake garment boxes.",
            },
            {
              icon: Video,
              title: "6 Boutiques + Video Salon",
              desc: "Private grooming lounges in Zamzama Karachi, M.M. Alam Lahore, Faisalabad & live overseas fittings.",
            },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3.5 px-6 py-7">
              <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6D3B]" />
              <div>
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0E0E0D]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5C5952]">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SHOPPABLE COUTURE COLLECTION */}
      <section id="couture-collection" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="border-b border-[#E5DFD3] pb-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#8C6D3B]">
                Atelier Collection 2026 · Showing Prices in {currency}
              </p>
              <h2 className="mt-2 font-serif text-4xl font-medium tracking-tight text-[#0E0E0D] sm:text-5xl">
                {activeCategory === "All" ? "Signature Couture Archive" : activeCategory}
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <select
                aria-label="Sort collection"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "featured" | "price_asc" | "price_desc")}
                className="border border-[#DDD6C7] bg-white px-3.5 py-2 text-xs font-medium text-[#0E0E0D] outline-none"
              >
                <option value="featured">Sort: House Curated</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
              <span className="font-mono text-xs text-[#6E6A61]">
                {filteredCatalog.length} {filteredCatalog.length === 1 ? "piece" : "pieces"}
              </span>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-7 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const count =
                cat === "All"
                  ? COUTURE_CATALOG.length
                  : COUTURE_CATALOG.filter((p) => p.category === cat).length;
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`border px-4 py-2 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? "border-[#0E0E0D] bg-[#0E0E0D] text-[#FAF8F4]"
                      : "border-[#DDD6C7] bg-white text-[#5C5952] hover:border-[#0E0E0D] hover:text-[#0E0E0D]"
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {filteredCatalog.map((piece) => (
            <article key={piece.id} className="group flex flex-col">
              <div
                onClick={() => openPieceDetail(piece)}
                className="relative aspect-[3/4] w-full cursor-pointer overflow-hidden bg-[#ECE6DB]"
              >
                <img
                  src={piece.image}
                  alt={piece.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute left-3 top-3">
                  <span className="inline-block bg-[#0B0B0A]/85 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.2em] text-[#E8D5AE] backdrop-blur-sm">
                    {piece.tag}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 translate-y-full bg-[#0B0B0A]/92 px-4 py-3 text-center text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FAF8F4] backdrop-blur-sm transition-transform duration-300 group-hover:translate-y-0">
                  Inspect Craft &amp; Order Bespoke →
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-1">
                <div className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => openPieceDetail(piece)}
                    className="text-left text-[13px] font-medium leading-snug text-[#0E0E0D] hover:text-[#8C6D3B]"
                  >
                    {piece.name}
                  </button>
                  <span className="shrink-0 font-mono text-[13px] font-semibold tabular-nums text-[#0E0E0D]">
                    {formatMoney(piece.pricePkr, currency)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#7A7469]">
                  <span>{piece.category}</span>
                  <span>{piece.leadTime}</span>
                </div>
                <div className="mt-1.5 flex items-center gap-1.5">
                  {piece.colors.map((c) => (
                    <span
                      key={c.name}
                      title={c.name}
                      className="h-2.5 w-2.5 rounded-full border border-black/20"
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CURATED DEPARTMENT SHOWCASE */}
      <section className="border-y border-[#E5DFD3] bg-[#F2EDE4] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#8C6D3B]">
              Signature Worlds
            </p>
            <h2 className="mt-2 font-serif text-4xl font-medium text-[#0E0E0D]">
              Tailored For Every Ceremony
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {(
              [
                {
                  title: "Royal Groom Sherwanis",
                  sub: "Barat · Nikkah · Velvet & Raw Silk",
                  cat: "Sherwanis" as CoutureCategory,
                  image: "/images/ha-sherwani-ivory.jpg",
                },
                {
                  title: "Prince Coats & Tuxedos",
                  sub: "Walima · Red Carpet · Black-Tie",
                  cat: "Prince Coats" as CoutureCategory,
                  image: "/images/ha-tuxedo-black.jpg",
                },
                {
                  title: "Women's Bridal & Couture",
                  sub: "Heirloom Zardozi · Silk Organza",
                  cat: "Women's Couture" as CoutureCategory,
                  image: "/images/ha-women-crimson.jpg",
                },
              ]
            ).map((card) => (
              <button
                key={card.title}
                type="button"
                onClick={() => scrollToCollection(card.cat)}
                className="group relative aspect-[3/4] overflow-hidden bg-[#181614] text-left"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#DFC088]">
                    {card.sub}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between">
                    <h3 className="font-serif text-3xl font-medium">{card.title}</h3>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* BESPOKE ATELIER & CELEBRITY PROVENANCE */}
      <section className="bg-[#0B0B0A] py-20 text-[#F4EFE6]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C4A265]">
              The Zamzama Bespoke Standard
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium leading-tight text-white sm:text-5xl">
              Dressing Pakistan&apos;s Icons Across Cinema, Cricket &amp; Royal Weddings.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#B6AFA4]">
              From star-studded award nights and international cricket galas to three-day destination weddings in Karachi, Lahore, Dubai, and London — every Humayun Alamgir ensemble begins with an individual client consultation, hand-selected Korean velvet or pure raw silk, and master karigar zardozi finishing.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-white/15 py-6">
              <div>
                <p className="font-mono text-2xl font-semibold text-[#DFC088]">140+</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-[#9E978B]">
                  Karigar Hours
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold text-white">6</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-[#9E978B]">
                  Flagship Studios
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold text-[#DFC088]">40+</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-[#9E978B]">
                  Countries Shipped
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openFittingFor("Karachi — Zamzama Flagship Atelier (DHA Phase V)")}
              className="mt-8 inline-flex items-center gap-2.5 bg-[#DFC088] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0B0B0A] transition-opacity hover:opacity-90"
            >
              Reserve Private Groom Lounge
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden border border-white/15 bg-[#161513]">
              <img
                src="/images/ha-atelier-craft.jpg"
                alt="Humayun Alamgir Master Zardozi and Bespoke Tailoring Atelier"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ALL 6 REAL FLAGSHIP BOUTIQUES DIRECTORY */}
      <section id="boutiques" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5DFD3] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#8C6D3B]">
              In-Person &amp; Global Video Consultations
            </p>
            <h2 className="mt-2 font-serif text-4xl font-medium text-[#0E0E0D]">
              Our 6 Flagship Boutiques
            </h2>
          </div>
          <button
            type="button"
            onClick={() => openFittingFor("Private Video Consultation — UK / US / UAE / Canada")}
            className="inline-flex items-center gap-2 border border-[#0E0E0D] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0E0E0D] transition-colors hover:bg-[#0E0E0D] hover:text-white"
          >
            <Video className="h-3.5 w-3.5 text-[#8C6D3B]" />
            Overseas Video Consultation
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FLAGSHIP_BOUTIQUES.map((b) => (
            <div
              key={b.label}
              className="flex flex-col justify-between border border-[#E5DFD3] bg-white p-6 transition-colors hover:border-[#C4A265]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8C6D3B]">
                    {b.city}
                  </span>
                  <MapPin className="h-4 w-4 text-[#C4A265]" />
                </div>
                <h3 className="mt-2 font-serif text-2xl font-medium text-[#0E0E0D]">
                  {b.label}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5C5952]">{b.address}</p>
                <p className="mt-3 text-[11px] font-medium text-[#0E0E0D]">{b.specialty}</p>
                <p className="mt-1 font-mono text-[10px] text-[#7A7469]">{b.hours}</p>
              </div>
              <button
                type="button"
                onClick={() => openFittingFor(`${b.city} — ${b.label}`)}
                className="mt-5 inline-flex items-center justify-between border-t border-[#EFECE5] pt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0E0E0D] hover:text-[#8C6D3B]"
              >
                <span>Book Fitting Here</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* LUXURY FOOTER */}
      <footer className="border-t border-[#22201C] bg-[#0B0B0A] text-[#E6DFD1]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div>
            <HouseMonogram light />
            <p className="mt-4 text-xs leading-relaxed text-[#A39C90]">
              Pakistan&apos;s premier bespoke menswear &amp; formal couture house — crafting heirloom wedding sherwanis, signature Prince Coats, tuxedos, and bridal ensembles across Karachi, Lahore, Faisalabad &amp; worldwide.
            </p>
          </div>
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DFC088]">
              Couture Departments
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[#A39C90]">
              {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => scrollToCollection(cat)}
                    className="hover:text-white"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DFC088]">
              Private Client Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[#A39C90]">
              <li>
                <button type="button" onClick={() => openFittingFor()} className="hover:text-white">
                  Book Zamzama / M.M. Alam Fitting
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    openFittingFor("Private Video Consultation — UK / US / UAE / Canada")
                  }
                  className="hover:text-white"
                >
                  UK / US / UAE Video Consultation
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setChatOpen(true)} className="hover:text-white">
                  Live Couture Advisor Chat
                </button>
              </li>
              <li>Worldwide Insured DHL Express</li>
            </ul>
          </div>
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DFC088]">
              Flagship Salons
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-[#A39C90]">
              <strong className="text-white">Karachi:</strong> 4th Zamzama Lane, DHA Phase V
              <br />
              <strong className="text-white">Lahore:</strong> M.M. Alam Road, Gulberg III
              <br />
              <strong className="text-white">Faisalabad:</strong> ChenOne Road
            </p>
            <p className="mt-4 font-mono text-[11px] text-[#7D776C]">
              @humayunalamgir · info@humayunalamgir.com
            </p>
          </div>
        </div>
        <div className="border-t border-white/10 px-4 py-5 text-center text-[11px] text-[#7D776C]">
          © {new Date().getFullYear()} THE HOUSE OF HUMAYUN ALAMGIR. All Rights Reserved.
        </div>
      </footer>

      {/* PRODUCT DETAIL & BESPOKE MEASUREMENT MODAL */}
      {selectedPiece && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-[2px]">
          <div className="relative grid max-h-[92vh] w-full max-w-5xl grid-cols-1 overflow-y-auto border border-[#2B2823] bg-[#FAF8F4] shadow-2xl lg:grid-cols-12">
            <button
              type="button"
              onClick={() => setSelectedPiece(null)}
              aria-label="Close detail view"
              className="absolute right-4 top-4 z-10 border border-[#DDD6C7] bg-white/95 p-2 text-[#0E0E0D] hover:bg-[#0E0E0D] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="bg-[#ECE6DB] lg:col-span-6">
              <img
                src={selectedPiece.image}
                alt={selectedPiece.name}
                className="h-full max-h-[540px] w-full object-cover object-top lg:max-h-full"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C6D3B]">
                  {selectedPiece.sku} · {selectedPiece.category} · {selectedPiece.leadTime}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium text-[#0E0E0D] sm:text-4xl">
                  {selectedPiece.name}
                </h2>
                <p className="mt-3 font-mono text-2xl font-semibold text-[#0E0E0D]">
                  {formatMoney(selectedPiece.pricePkr, currency)}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#4C4942]">
                  {selectedPiece.description}
                </p>

                <div className="mt-4 space-y-1.5 border-y border-[#E5DFD3] py-3.5 text-xs">
                  <p>
                    <strong className="text-[#0E0E0D]">Fabric:</strong>{" "}
                    <span className="text-[#5C5952]">{selectedPiece.fabric}</span>
                  </p>
                  <p>
                    <strong className="text-[#0E0E0D]">Artisanship:</strong>{" "}
                    <span className="text-[#5C5952]">{selectedPiece.craftDetail}</span>
                  </p>
                  <p>
                    <strong className="text-[#0E0E0D]">Includes:</strong>{" "}
                    <span className="text-[#5C5952]">{selectedPiece.includes}</span>
                  </p>
                </div>

                {/* Color Selection */}
                <div className="mt-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5C5952]">
                    Color: <span className="text-[#0E0E0D]">{detailColor}</span>
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedPiece.colors.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setDetailColor(c.name)}
                        className={`inline-flex items-center gap-2 border px-3 py-1.5 text-xs ${
                          detailColor === c.name
                            ? "border-[#0E0E0D] bg-white font-medium"
                            : "border-[#DDD6C7] text-[#5C5952]"
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-black/20"
                          style={{ backgroundColor: c.hex }}
                        />
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size / Bespoke Selector */}
                <div className="mt-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5C5952]">
                      Select Size or Made-to-Measure
                    </span>
                    <button
                      type="button"
                      onClick={() => setSizeChartOpen((s) => !s)}
                      className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8C6D3B] underline"
                    >
                      <Ruler className="h-3 w-3" />
                      Size Chart ({sizeUnit.toUpperCase()})
                    </button>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedPiece.sizes.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setDetailSize(sz)}
                        className={`min-w-[54px] flex-1 border py-2.5 font-mono text-xs font-medium transition-colors ${
                          detailSize === sz
                            ? "border-[#0E0E0D] bg-[#0E0E0D] text-[#FAF8F4]"
                            : "border-[#DDD6C7] bg-white text-[#0E0E0D] hover:border-[#0E0E0D]"
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Optional Bespoke Measurements Input */}
                {detailSize === "Bespoke" && (
                  <div className="mt-4 border border-[#C4A265]/50 bg-[#F4EFE4] p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7A5D2E]">
                      Custom Bespoke Measurements (Optional — or finalize at Salon / Video Fitting)
                    </p>
                    <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        value={bespokeChest}
                        onChange={(e) => setBespokeChest(e.target.value)}
                        placeholder='Chest (e.g. 41")'
                        className="border border-[#DDD6C7] bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#0E0E0D]"
                      />
                      <input
                        type="text"
                        value={bespokeShoulder}
                        onChange={(e) => setBespokeShoulder(e.target.value)}
                        placeholder='Shoulder (e.g. 18.2")'
                        className="border border-[#DDD6C7] bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#0E0E0D]"
                      />
                      <input
                        type="text"
                        value={bespokeSleeve}
                        onChange={(e) => setBespokeSleeve(e.target.value)}
                        placeholder='Sleeve (e.g. 25")'
                        className="border border-[#DDD6C7] bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#0E0E0D]"
                      />
                      <input
                        type="text"
                        value={bespokeHeight}
                        onChange={(e) => setBespokeHeight(e.target.value)}
                        placeholder="Height (e.g. 5'11&quot;)"
                        className="border border-[#DDD6C7] bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#0E0E0D]"
                      />
                    </div>
                  </div>
                )}

                {/* Collapsible Dual Inches / CM Size Chart */}
                {sizeChartOpen && (
                  <div className="mt-4 border border-[#E5DFD3] bg-white p-3.5 text-xs">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-semibold uppercase tracking-[0.14em] text-[#0E0E0D]">
                        Couture Measurement Chart
                      </span>
                      <div className="inline-flex border border-[#DDD6C7]">
                        {(["in", "cm"] as const).map((u) => (
                          <button
                            key={u}
                            type="button"
                            onClick={() => setSizeUnit(u)}
                            className={`px-2 py-0.5 font-mono text-[10px] uppercase ${
                              sizeUnit === u ? "bg-[#0E0E0D] text-white" : "text-[#5C5952]"
                            }`}
                          >
                            {u}
                          </button>
                        ))}
                      </div>
                    </div>
                    <table className="w-full text-left font-mono text-[11px]">
                      <thead>
                        <tr className="border-b border-[#E5DFD3] text-[#7A7469]">
                          <th className="py-1">Size</th>
                          <th>Chest</th>
                          <th>Shoulder</th>
                          <th>Sleeve</th>
                          <th>Length</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F2EDE4]">
                        {(sizeUnit === "in" ? SIZE_GUIDE_INCHES : SIZE_GUIDE_CM).map((row) => (
                          <tr key={row[0]}>
                            {row.map((cell, i) => (
                              <td key={i} className="py-1.5 pr-2">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={addSelectedToBag}
                  className="flex w-full items-center justify-center gap-2 bg-[#0E0E0D] py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#FAF8F4] transition-opacity hover:opacity-90"
                >
                  {justAdded ? (
                    <>
                      <Check className="h-4 w-4 text-[#DFC088]" />
                      Added to Atelier Bag
                    </>
                  ) : (
                    <>Reserve Piece — {formatMoney(selectedPiece.pricePkr, currency)}</>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const name = selectedPiece.name;
                    setSelectedPiece(null);
                    openFittingFor(
                      "Karachi — Zamzama Flagship Atelier (DHA Phase V)",
                      `Interested in trying / customizing: ${name} (${detailColor}, ${detailSize})`
                    );
                  }}
                  className="flex w-full items-center justify-center gap-2 border border-[#0E0E0D] bg-white py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0E0E0D] hover:bg-[#F2EDE4]"
                >
                  <Calendar className="h-3.5 w-3.5 text-[#8C6D3B]" />
                  Book Private Salon Fitting for This Piece
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PRIVATE STUDIO & OVERSEAS VIDEO FITTING APPOINTMENT MODAL */}
      {aptOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-[2px]">
          <div className="relative w-full max-w-lg border border-[#2B2823] bg-[#FAF8F4] p-7 shadow-2xl">
            <button
              type="button"
              onClick={() => setAptOpen(false)}
              className="absolute right-4 top-4 p-1 text-[#5C5952] hover:text-[#0E0E0D]"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#8C6D3B]">
              Private Groom &amp; Couture Salon
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-medium text-[#0E0E0D]">
              Book Your Private Fitting
            </h2>

            {aptCode ? (
              <div className="mt-6 border border-[#C4A265] bg-white p-6 text-center">
                <ShieldCheck className="mx-auto h-8 w-8 text-[#8C6D3B]" />
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6D3B]">
                  Appointment Reserved
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-[#0E0E0D]">{aptCode}</p>
                <p className="mt-3 text-xs leading-relaxed text-[#5C5952]">
                  Thank you, <strong className="text-[#0E0E0D]">{aptName}</strong>. Your private slot at{" "}
                  <strong className="text-[#0E0E0D]">{aptBoutique}</strong> for{" "}
                  <strong className="text-[#0E0E0D]">{aptOccasion}</strong> on{" "}
                  <strong className="text-[#0E0E0D]">{aptDate}</strong> is logged. Our salon director will confirm shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setAptOpen(false)}
                  className="mt-5 bg-[#0E0E0D] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white"
                >
                  Return to Collection
                </button>
              </div>
            ) : (
              <form onSubmit={handleAptSubmit} className="mt-5 space-y-3.5 text-xs">
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5C5952]">
                    Select Flagship Boutique or Video Salon
                  </label>
                  <select
                    value={aptBoutique}
                    onChange={(e) => setAptBoutique(e.target.value)}
                    className="mt-1.5 w-full border border-[#DDD6C7] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#0E0E0D]"
                  >
                    {FLAGSHIP_BOUTIQUES.map((b) => (
                      <option key={b.label} value={`${b.city} — ${b.label}`}>
                        {b.city} — {b.label}
                      </option>
                    ))}
                    <option value="Private Video Consultation — UK / US / UAE / Canada">
                      Private Video Consultation — Overseas (UK / US / UAE / Canada)
                    </option>
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5C5952]">
                      Occasion
                    </label>
                    <select
                      value={aptOccasion}
                      onChange={(e) => setAptOccasion(e.target.value)}
                      className="mt-1.5 w-full border border-[#DDD6C7] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#0E0E0D]"
                    >
                      <option>Barat Groom Sherwani</option>
                      <option>Walima Tuxedo / Prince Coat</option>
                      <option>Nikkah Ivory Ensemble</option>
                      <option>Women&apos;s Bridal / Formal Couture</option>
                      <option>Red Carpet / Formal Bespoke</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5C5952]">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      required
                      value={aptDate}
                      onChange={(e) => setAptDate(e.target.value)}
                      className="mt-1.5 w-full border border-[#DDD6C7] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#0E0E0D]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={aptName}
                    onChange={(e) => setAptName(e.target.value)}
                    placeholder="Full Name"
                    className="border border-[#DDD6C7] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#0E0E0D]"
                  />
                  <input
                    type="text"
                    required
                    value={aptPhone}
                    onChange={(e) => setAptPhone(e.target.value)}
                    placeholder="Phone / WhatsApp or Email"
                    className="border border-[#DDD6C7] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#0E0E0D]"
                  />
                </div>

                <textarea
                  rows={2}
                  value={aptNotes}
                  onChange={(e) => setAptNotes(e.target.value)}
                  placeholder="Wedding date, preferred silhouettes, or custom color requests..."
                  className="w-full border border-[#DDD6C7] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#0E0E0D]"
                />

                <button
                  type="submit"
                  className="w-full bg-[#0E0E0D] py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FAF8F4] hover:opacity-90"
                >
                  Confirm Private Fitting Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* SLIDE-OVER ATELIER BAG DRAWER */}
      {bagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/55 backdrop-blur-[2px]" onClick={() => setBagOpen(false)} />
          <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF8F4] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E5DFD3] px-6 py-5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.22em]">
                Atelier Bag ({bagCount})
              </h2>
              <button type="button" onClick={() => setBagOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="border-b border-[#E5DFD3] bg-[#F2EDE4] px-6 py-3 text-[11px] text-[#0E0E0D]">
              ✓ Complimentary Garment Keepsake Box &amp; Insured DHL / White-Glove Delivery
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {bag.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-8 w-8 text-[#BDB5A6]" />
                  <p className="mt-4 font-serif text-2xl">Your atelier bag is empty</p>
                  <p className="mt-1 text-xs text-[#6E6A61]">
                    Explore Groom Sherwanis, signature Prince Coats, Barat Tuxedos, and Women&apos;s Couture.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[#E5DFD3]">
                  {bag.map((item, idx) => (
                    <li key={`${item.piece.id}-${item.size}-${item.color}`} className="flex gap-4 py-4 first:pt-0">
                      <img
                        src={item.piece.image}
                        alt={item.piece.name}
                        className="h-24 w-20 shrink-0 object-cover object-top"
                      />
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-xs font-medium text-[#0E0E0D]">{item.piece.name}</p>
                            <p className="mt-0.5 text-[11px] text-[#6E6A61]">
                              {item.color} · {item.size}
                            </p>
                            {item.bespokeNotes && (
                              <p className="mt-0.5 text-[10px] text-[#8C6D3B]">{item.bespokeNotes}</p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => updateBagQty(idx, -item.qty)}
                            className="text-[#8E887D] hover:text-[#0E0E0D]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#DDD6C7] bg-white">
                            <button type="button" onClick={() => updateBagQty(idx, -1)} className="px-2 py-1">
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-2.5 font-mono text-xs">{item.qty}</span>
                            <button type="button" onClick={() => updateBagQty(idx, 1)} className="px-2 py-1">
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="font-mono text-xs font-semibold">
                            {formatMoney(item.piece.pricePkr * item.qty, currency)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {bag.length > 0 && (
              <div className="border-t border-[#E5DFD3] bg-white p-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#5C5952]">Estimated Total ({currency})</span>
                  <span className="font-mono font-semibold text-[#0E0E0D]">
                    {formatMoney(bagSubtotalPkr, currency)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setBagOpen(false);
                    setOrderConfirmation(null);
                    setCheckoutOpen(true);
                  }}
                  className="mt-4 flex w-full items-center justify-center gap-2 bg-[#0E0E0D] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white hover:opacity-90"
                >
                  Proceed to Couture Checkout
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* PRIVATE COUTURE CHECKOUT MODAL */}
      {checkoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-[2px]">
          <div className="relative w-full max-w-lg border border-[#2B2823] bg-[#FAF8F4] p-7 shadow-2xl">
            <button
              type="button"
              onClick={() => setCheckoutOpen(false)}
              className="absolute right-4 top-4 p-1 text-[#5C5952] hover:text-[#0E0E0D]"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#8C6D3B]">
              The House of Humayun Alamgir
            </p>
            <h2 className="mt-1 font-serif text-3xl font-medium">Private Order Reservation</h2>

            {orderConfirmation ? (
              <div className="mt-6 border border-[#C4A265] bg-white p-6 text-center">
                <Check className="mx-auto h-8 w-8 text-[#8C6D3B]" />
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6D3B]">
                  Couture Order Confirmed
                </p>
                <p className="mt-1 font-mono text-2xl font-bold">{orderConfirmation}</p>
                <p className="mt-3 text-xs leading-relaxed text-[#5C5952]">
                  Thank you, <strong className="text-[#0E0E0D]">{checkoutName}</strong>. Our Zamzama / Lahore client advisor will coordinate your final measurement sign-off and insured delivery to{" "}
                  <strong className="text-[#0E0E0D]">{checkoutCity}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setCheckoutOpen(false)}
                  className="mt-5 bg-[#0E0E0D] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white"
                >
                  Continue Browsing
                </button>
              </div>
            ) : (
              <form onSubmit={handleCheckoutSubmit} className="mt-5 space-y-3.5 text-xs">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={checkoutName}
                    onChange={(e) => setCheckoutName(e.target.value)}
                    placeholder="Client Full Name"
                    className="border border-[#DDD6C7] bg-white px-3 py-2.5 outline-none focus:border-[#0E0E0D]"
                  />
                  <input
                    type="text"
                    required
                    value={checkoutContact}
                    onChange={(e) => setCheckoutContact(e.target.value)}
                    placeholder="Phone / WhatsApp or Email"
                    className="border border-[#DDD6C7] bg-white px-3 py-2.5 outline-none focus:border-[#0E0E0D]"
                  />
                </div>
                <select
                  value={checkoutCity}
                  onChange={(e) => setCheckoutCity(e.target.value)}
                  className="w-full border border-[#DDD6C7] bg-white px-3 py-2.5 outline-none focus:border-[#0E0E0D]"
                >
                  <option>Karachi (DHA / Clifton)</option>
                  <option>Lahore (Gulberg / DHA)</option>
                  <option>Islamabad (F-6 / F-7 / E-7)</option>
                  <option>Faisalabad / Nationwide Pakistan</option>
                  <option>United Kingdom — DHL Express</option>
                  <option>United States / Canada — DHL Express</option>
                  <option>UAE / Gulf — DHL Express</option>
                </select>
                <input
                  type="text"
                  required
                  value={checkoutAddress}
                  onChange={(e) => setCheckoutAddress(e.target.value)}
                  placeholder="Full Street Address & Postal Code"
                  className="w-full border border-[#DDD6C7] bg-white px-3 py-2.5 outline-none focus:border-[#0E0E0D]"
                />
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      ["ibft", "Bank IBFT / Wire"],
                      ["card", "Visa / Mastercard"],
                      ["studio_deposit", "50% Atelier Deposit"],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setCheckoutPayment(id)}
                      className={`border py-2.5 text-[10px] font-semibold uppercase tracking-[0.1em] ${
                        checkoutPayment === id
                          ? "border-[#0E0E0D] bg-[#0E0E0D] text-white"
                          : "border-[#DDD6C7] bg-white text-[#5C5952]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#0E0E0D] py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-white hover:opacity-90"
                >
                  Complete Couture Reservation — {formatMoney(bagSubtotalPkr, currency)}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ON-SITE COUTURE ADVISOR CHAT DRAWER */}
      <button
        type="button"
        onClick={() => setChatOpen((o) => !o)}
        aria-label="Open Couture Advisor Chat"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 border border-[#C4A265]/55 bg-[#0B0B0A] px-4 py-2.5 text-xs font-medium tracking-[0.08em] text-[#FAF8F4] shadow-2xl transition-transform hover:-translate-y-0.5"
      >
        <span className="h-2 w-2 rounded-full bg-[#DFC088]" />
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">Couture Advisor</span>
      </button>

      {chatOpen && (
        <div className="fixed bottom-20 right-4 z-50 flex max-h-[calc(100vh-6rem)] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden border border-[#2B2823] bg-[#FAF8F4] shadow-2xl sm:right-5">
          <div className="flex shrink-0 items-center justify-between bg-[#0B0B0A] px-5 py-4 text-white">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DFC088]">
                Couture Advisor
              </p>
              <p className="mt-0.5 text-[10px] text-[#A39C90]">
                The House of Humayun Alamgir · Bespoke Concierge
              </p>
            </div>
            <button type="button" onClick={() => setChatOpen(false)} className="text-[#A39C90] hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex max-h-[260px] min-h-[190px] flex-col gap-3 overflow-y-auto bg-[#F4EFE6] p-4">
            {chatMessages.map((m) => (
              <div
                key={m.id}
                className={`max-w-[86%] px-3.5 py-2.5 text-xs leading-relaxed ${
                  m.sender === "client"
                    ? "self-end bg-[#0E0E0D] text-white"
                    : "self-start border border-[#E5DFD3] bg-white text-[#0E0E0D]"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-[#E5DFD3] bg-[#FAF8F4] px-3.5 py-2">
            {[
              "Groom Sherwani prices",
              "UK / US / UAE shipping",
              "Zamzama & Lahore studios",
            ].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendChatMessage(q)}
                className="border border-[#DDD6C7] bg-white px-2.5 py-1 text-[10px] text-[#3E3B35] hover:border-[#0E0E0D]"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendChatMessage(chatInput);
            }}
            className="flex items-center gap-2 border-t border-[#E5DFD3] bg-white px-3.5 py-2.5"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask about bespoke sherwanis, fittings, shipping..."
              className="flex-1 bg-transparent text-xs outline-none placeholder:text-[#9A9488]"
            />
            <button type="submit" className="bg-[#0E0E0D] p-2 text-white">
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
