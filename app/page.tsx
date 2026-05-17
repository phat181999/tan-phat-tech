"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  Sun,
  Moon,
  Search,
  ShoppingCart,
  Star,
  Zap,
  Shield,
  Truck,
  ChevronDown,
  Phone,
  Cpu,
  Headphones,
  Tablet,
  Watch,
  Camera,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────
type Theme = "light" | "dark";

interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  badge?: string;
  category: string;
  icon: React.ReactNode;
  specs: string[];
}

// ─── Data ────────────────────────────────────────────────────────────────────
const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "iPhone 15 Pro Max",
    brand: "Apple",
    price: 29990000,
    originalPrice: 34990000,
    rating: 4.9,
    reviews: 1284,
    badge: "HOT",
    category: "smartphone",
    icon: <Phone size={28} />,
    specs: ["Titanium", "A17 Pro", "48MP", "256GB"],
  },
  {
    id: 2,
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    price: 27490000,
    originalPrice: 31990000,
    rating: 4.8,
    reviews: 967,
    badge: "SALE",
    category: "smartphone",
    icon: <Phone size={28} />,
    specs: ["AI Camera", "Snapdragon 8 Gen 3", "200MP", "S Pen"],
  },
  {
    id: 3,
    name: "MacBook Pro 14\" M3 Pro",
    brand: "Apple",
    price: 52990000,
    originalPrice: 57990000,
    rating: 4.9,
    reviews: 534,
    badge: "NEW",
    category: "laptop",
    icon: <Cpu size={28} />,
    specs: ["M3 Pro", "18GB RAM", "512GB SSD", "18hr Battery"],
  },
  {
    id: 4,
    name: "Sony WH-1000XM5",
    brand: "Sony",
    price: 7490000,
    originalPrice: 8990000,
    rating: 4.8,
    reviews: 2341,
    badge: "SALE",
    category: "audio",
    icon: <Headphones size={28} />,
    specs: ["ANC", "30hr Battery", "LDAC", "Multipoint"],
  },
  {
    id: 5,
    name: "iPad Pro 12.9\" M2",
    brand: "Apple",
    price: 24990000,
    originalPrice: 27990000,
    rating: 4.7,
    reviews: 723,
    badge: undefined,
    category: "tablet",
    icon: <Tablet size={28} />,
    specs: ["M2 Chip", "Liquid Retina XDR", "Wi-Fi 6E", "Apple Pencil 2"],
  },
  {
    id: 6,
    name: "Apple Watch Ultra 2",
    brand: "Apple",
    price: 22490000,
    originalPrice: 24990000,
    rating: 4.8,
    reviews: 456,
    badge: "NEW",
    category: "wearable",
    icon: <Watch size={28} />,
    specs: ["Titanium", "60hr Battery", "GPS", "Depth Gauge"],
  },
  {
    id: 7,
    name: "Sony Alpha A7 IV",
    brand: "Sony",
    price: 55990000,
    originalPrice: 62990000,
    rating: 4.9,
    reviews: 312,
    badge: "HOT",
    category: "camera",
    icon: <Camera size={28} />,
    specs: ["33MP", "4K 60fps", "IBIS", "Real-time Tracking"],
  },
  {
    id: 8,
    name: "Dell XPS 15 OLED",
    brand: "Dell",
    price: 45990000,
    originalPrice: 51990000,
    rating: 4.7,
    reviews: 289,
    badge: "SALE",
    category: "laptop",
    icon: <Cpu size={28} />,
    specs: ["i9-13900H", "32GB RAM", "OLED 3.5K", "RTX 4070"],
  },
];

const CATEGORIES = [
  { key: "all", label: "Tất cả" },
  { key: "smartphone", label: "Điện thoại" },
  { key: "laptop", label: "Laptop" },
  { key: "audio", label: "Âm thanh" },
  { key: "tablet", label: "Máy tính bảng" },
  { key: "wearable", label: "Đồng hồ" },
  { key: "camera", label: "Máy ảnh" },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
function formatVND(n: number) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(n);
}

function discount(original: number, price: number) {
  return Math.round(((original - price) / original) * 100);
}

// ─── Star Rating ─────────────────────────────────────────────────────────────
function StarRating({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={12}
          className={s <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "text-gray-300 fill-gray-300"}
        />
      ))}
    </span>
  );
}

// ─── Badge ───────────────────────────────────────────────────────────────────
function Badge({ label }: { label: string }) {
  const colors: Record<string, string> = {
    HOT: "bg-red-500 text-white",
    NEW: "bg-emerald-500 text-white",
    SALE: "bg-amber-500 text-white",
  };
  return (
    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full tracking-wider ${colors[label] ?? "bg-gray-500 text-white"}`}>
      {label}
    </span>
  );
}

// ─── Product Card ─────────────────────────────────────────────────────────────
function ProductCard({ product, theme }: { product: Product; theme: Theme }) {
  const isLight = theme === "light";
  const disc = discount(product.originalPrice, product.price);

  return (
    <div
      className={`group relative rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer
        hover:-translate-y-1 hover:shadow-2xl
        ${isLight
          ? "bg-white border-amber-100 hover:border-amber-300 hover:shadow-amber-100"
          : "bg-zinc-900 border-white/10 hover:border-amber-400/40 hover:shadow-amber-900/20"
        }`}
    >
      {/* Image area */}
      <div
        className={`relative h-44 flex items-center justify-center transition-all duration-300
          ${isLight
            ? "bg-gradient-to-br from-amber-50 to-orange-50 group-hover:from-amber-100 group-hover:to-orange-100"
            : "bg-gradient-to-br from-zinc-800 to-zinc-700 group-hover:from-zinc-700 group-hover:to-zinc-600"
          }`}
      >
        <div className={`p-5 rounded-2xl transition-all duration-300 group-hover:scale-110
          ${isLight ? "bg-white/80 text-amber-600 shadow-md" : "bg-zinc-900/60 text-amber-400 shadow-lg"}`}>
          {product.icon}
        </div>

        {/* Discount badge */}
        <div className="absolute top-3 left-3">
          <span className="bg-amber-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">
            -{disc}%
          </span>
        </div>

        {/* Type badge */}
        {product.badge && (
          <div className="absolute top-3 right-3">
            <Badge label={product.badge} />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <p className={`text-xs font-medium tracking-widest uppercase mb-1 ${isLight ? "text-amber-600" : "text-amber-400"}`}>
          {product.brand}
        </p>
        <h3 className={`font-semibold text-sm mb-2 leading-snug line-clamp-2 ${isLight ? "text-zinc-800" : "text-white"}`}>
          {product.name}
        </h3>

        {/* Specs */}
        <div className="flex flex-wrap gap-1 mb-3">
          {product.specs.slice(0, 3).map((s) => (
            <span
              key={s}
              className={`text-[10px] px-1.5 py-0.5 rounded-md font-medium
                ${isLight ? "bg-amber-50 text-amber-700 border border-amber-200" : "bg-zinc-800 text-zinc-300 border border-white/10"}`}
            >
              {s}
            </span>
          ))}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <StarRating rating={product.rating} />
          <span className={`text-xs ${isLight ? "text-zinc-500" : "text-zinc-400"}`}>
            {product.rating} ({product.reviews.toLocaleString()})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-end justify-between">
          <div>
            <p className={`font-bold text-lg leading-none ${isLight ? "text-zinc-900" : "text-white"}`}>
              {formatVND(product.price)}
            </p>
            <p className={`text-xs line-through mt-0.5 ${isLight ? "text-zinc-400" : "text-zinc-500"}`}>
              {formatVND(product.originalPrice)}
            </p>
          </div>
          <button
            className={`p-2 rounded-xl transition-all duration-200 active:scale-95
              ${isLight
                ? "bg-amber-500 hover:bg-amber-600 text-white shadow-md shadow-amber-200"
                : "bg-amber-500 hover:bg-amber-400 text-zinc-900 shadow-md shadow-amber-900/30"
              }`}
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Home() {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [cartCount, setCartCount] = useState(0);

  // Hydration-safe mount + localStorage read
  useEffect(() => {
    const saved = localStorage.getItem("tan-phat-tech-theme") as Theme | null;
    if (saved === "dark" || saved === "light") {
      setTheme(saved);
    }
    setMounted(true);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === "light" ? "dark" : "light";
      localStorage.setItem("tan-phat-tech-theme", next);
      return next;
    });
  }, []);

  const isLight = theme === "light";

  // Filtered products
  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    const matchSearch =
      search.trim() === "" ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  // Render a skeleton on server to avoid hydration mismatch
  if (!mounted) {
    return (
      <div className="min-h-screen bg-amber-50 animate-pulse" aria-hidden="true" />
    );
  }

  return (
    <div
      className={`min-h-screen font-[var(--font-inter)] transition-colors duration-300
        ${isLight ? "bg-amber-50/60 text-zinc-800" : "bg-zinc-950 text-white"}`}
    >
      {/* ── Sticky Header ─────────────────────────────────────────── */}
      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-300
          ${isLight
            ? "bg-white/90 border-amber-200/60"
            : "bg-zinc-950/90 border-white/10"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center shrink-0">
            <Image
              src="/logo.png"
              alt="Tấn Phát Tech"
              width={120}
              height={48}
              className="h-11 w-auto object-contain"
              priority
            />
          </div>

          {/* Desktop search */}
          <div className="hidden md:flex flex-1 max-w-md relative">
            <Search
              size={15}
              className={`absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none
                ${isLight ? "text-zinc-400" : "text-zinc-500"}`}
            />
            <input
              type="search"
              placeholder="Tìm kiếm sản phẩm..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`w-full pl-9 pr-4 py-2 text-sm rounded-xl border outline-none transition-all
                focus:ring-2 focus:ring-amber-400/40
                ${isLight
                  ? "bg-amber-50 border-amber-200 text-zinc-800 placeholder:text-zinc-400 focus:border-amber-400"
                  : "bg-zinc-900 border-white/10 text-white placeholder:text-zinc-500 focus:border-amber-500/50"
                }`}
            />
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Cart */}
            <button
              onClick={() => setCartCount((c) => c + 1)}
              className={`relative p-2 rounded-xl transition-all hover:scale-105 active:scale-95
                ${isLight ? "hover:bg-amber-50 text-zinc-600" : "hover:bg-zinc-800 text-zinc-300"}`}
              aria-label="Shopping cart"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Theme toggle */}
            <button
              id="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
              className={`p-2 rounded-xl border transition-all duration-200 hover:scale-105 active:scale-95
                ${isLight
                  ? "bg-amber-50 border-amber-200 text-amber-600 hover:bg-amber-100 hover:border-amber-300"
                  : "bg-zinc-800 border-white/10 text-amber-400 hover:bg-zinc-700 hover:border-amber-500/30"
                }`}
            >
              {isLight ? <Moon size={18} /> : <Sun size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* ── Hero Banner ────────────────────────────────────────────── */}
      <section className="relative w-full">
        {/* Banner image */}
        <div className="relative w-full">
          <Image
            src="/hero-banner.png"
            alt="Tấn Phát Tech – Công nghệ chuẩn, giải pháp thật"
            width={1920}
            height={640}
            className={`w-full h-auto object-cover transition-all duration-500
              ${!isLight ? "brightness-75 saturate-50" : ""}`}
            priority
          />
          {/* Dark mode overlay */}
          {!isLight && (
            <div className="absolute inset-0 bg-zinc-950/40 pointer-events-none" />
          )}
        </div>

        {/* Mobile search bar below banner */}
        <div className={`md:hidden px-4 py-3 transition-colors duration-300
          ${isLight ? "bg-amber-50/80" : "bg-zinc-900/80"}`}>
          <div className="relative">
            <Search
              size={15}
              className={`absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none
                ${isLight ? "text-zinc-400" : "text-zinc-500"}`}
            />
            <input
              type="search"
              placeholder="Tìm sản phẩm..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border outline-none transition-all focus:ring-2 focus:ring-amber-400/40
                ${isLight
                  ? "bg-white border-amber-200 text-zinc-800 placeholder:text-zinc-400 focus:border-amber-400"
                  : "bg-zinc-800 border-white/10 text-white placeholder:text-zinc-500 focus:border-amber-500/50"
                }`}
            />
          </div>
        </div>
      </section>

      {/* ── Category Tabs ─────────────────────────────────────────── */}
      <div className={`sticky top-16 z-40 border-b transition-colors duration-300
        ${isLight ? "bg-white/95 border-amber-100 backdrop-blur-sm" : "bg-zinc-950/95 border-white/5 backdrop-blur-sm"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-1 overflow-x-auto py-2 scrollbar-none no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`shrink-0 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap
                  ${activeCategory === cat.key
                    ? "bg-amber-500 text-white shadow-md shadow-amber-200/50"
                    : isLight
                      ? "text-zinc-600 hover:bg-amber-50 hover:text-zinc-800"
                      : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
                  }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Product Grid ──────────────────────────────────────────── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Results header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className={`font-semibold text-base ${isLight ? "text-zinc-800" : "text-white"}`}>
              {activeCategory === "all" ? "Tất cả sản phẩm" : CATEGORIES.find(c => c.key === activeCategory)?.label}
            </h2>
            <p className={`text-xs mt-0.5 ${isLight ? "text-zinc-400" : "text-zinc-500"}`}>
              {filtered.length} sản phẩm
            </p>
          </div>
          <button className={`flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg border transition-all
            ${isLight
              ? "border-amber-200 text-zinc-600 hover:border-amber-400 hover:bg-amber-50"
              : "border-white/10 text-zinc-400 hover:border-white/20 hover:bg-zinc-800"
            }`}>
            Sắp xếp <ChevronDown size={14} />
          </button>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} theme={theme} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24">
            <Search size={40} className={isLight ? "text-zinc-300" : "text-zinc-700"} />
            <p className={`mt-3 font-medium ${isLight ? "text-zinc-400" : "text-zinc-500"}`}>
              Không tìm thấy sản phẩm phù hợp
            </p>
            <button
              onClick={() => { setSearch(""); setActiveCategory("all"); }}
              className="mt-3 text-sm text-amber-500 hover:underline"
            >
              Xem tất cả sản phẩm
            </button>
          </div>
        )}
      </main>

      {/* ── Footer ────────────────────────────────────────────────── */}
      <footer className={`mt-12 border-t py-8 transition-colors duration-300
        ${isLight ? "border-amber-100 bg-white" : "border-white/5 bg-zinc-900"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center">
            <Image
              src="/logo.png"
              alt="Tấn Phát Tech"
              width={90}
              height={36}
              className={`h-9 w-auto object-contain transition-all duration-300
                ${!isLight ? "brightness-90" : ""}`}
            />
          </div>
          <p className={`text-xs ${isLight ? "text-zinc-400" : "text-zinc-500"}`}>
            © 2025 Tấn Phát Tech. Tất cả quyền được bảo lưu.
          </p>
          <div className="flex items-center gap-3">
            {["Về chúng tôi", "Liên hệ", "Chính sách"].map((link) => (
              <a
                key={link}
                href="#"
                className={`text-xs transition-colors hover:text-amber-500
                  ${isLight ? "text-zinc-400" : "text-zinc-500"}`}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
