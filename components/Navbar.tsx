import Link from "next/link";
import NavAuth from "@/components/NavAuth";
import BanglaDate from "@/components/BanglaDate";
import CategoryNav, { type NavCategory } from "@/components/CategoryNav";
import { type Product } from "@/components/ProductCard";
import { shortUnitBn, toBn } from "@/lib/format";

const API = "https://openapi.programming-hero.com/api/bazardor";

async function getCategories(): Promise<NavCategory[]> {
  try {
    const res = await fetch(`${API}/categories`, { cache: "force-cache" });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

async function getTickerProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${API}/products`);
    if (!res.ok) return [];
    const products: Product[] = await res.json();
    return products.slice(0, 10);
  } catch {
    return [];
  }
}

// <marquee> পুরনো HTML tag — TypeScript-এর JSX টাইপে নেই, তাই alias
const Marquee = "marquee" as unknown as React.ElementType;

export default async function Navbar() {
  const [categories, tickerProducts] = await Promise.all([
    getCategories(),
    getTickerProducts(),
  ]);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* Row 1: Logo + Auth */}
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-700 flex items-center justify-center text-white text-lg shadow-sm">
            🛒
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-lg font-bold text-gray-900 tracking-tight">বাজার দর</span>
            <span className="text-xs text-gray-500"><BanglaDate /></span>
          </div>
        </Link>

        <NavAuth />
      </div>

      {/* Row 2: Categories */}
      <div className="border-t border-gray-100/80">
        <CategoryNav categories={categories} />
      </div>

      {/* Row 3: Price Ticker */}
      {tickerProducts.length > 0 && (
        <div className="bg-gray-50 border-y border-gray-200 text-gray-700 text-xs py-2 overflow-hidden">
          <Marquee className="flex items-center">
            {tickerProducts.map((p, i) => {
              const isFlat = p.change.dir === "flat";
              const isUp = p.change.dir === "up";
              return (
                <span key={p.id} className="inline-flex items-center">
                  <span className="inline-flex items-center gap-1.5 px-3">
                    {p.image} {p.nameBn} {toBn(p.today)} টাকা/{shortUnitBn(p.unit)}{" "}
                    <span
                      className={`font-bold ${
                        isFlat
                          ? "text-gray-500"
                          : isUp
                            ? "text-red-500"
                            : "text-emerald-600"
                      }`}
                    >
                      {isFlat ? "—" : isUp ? "▲" : "▼"}{" "}
                      {toBn(Math.abs(p.change.pct).toFixed(1))}%
                    </span>
                  </span>
                  {i < tickerProducts.length - 1 && (
                    <span className="text-gray-300">|</span>
                  )}
                </span>
              );
            })}
          </Marquee>
        </div>
      )}
    </header>
  );
}
