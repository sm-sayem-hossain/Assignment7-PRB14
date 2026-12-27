"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavCategory = {
  id: string;
  nameBn: string;
  icon: string;
};

export default function CategoryNav({ categories }: { categories: NavCategory[] }) {
  const pathname = usePathname();

  return (
    <nav className="max-w-6xl mx-auto px-4 py-2 flex flex-wrap gap-3 sm:gap-5 items-center justify-start">
      {categories.map((cat) => {
        const href = `/category/${cat.id}`;
        const isActive = pathname === href;

        return (
          <Link
            key={cat.id}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`text-xs sm:text-sm font-medium transition-colors flex items-center gap-1.5 px-3 py-1 rounded-full ${
              isActive
                ? "bg-[#0f8a44] text-white"
                : "text-gray-600 hover:text-emerald-700"
            }`}
          >
            <span>{cat.icon}</span>
            <span>{cat.nameBn}</span>
          </Link>
        );
      })}
    </nav>
  );
}
