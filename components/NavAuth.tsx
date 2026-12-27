"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import UserMenu from "@/components/UserMenu";

export default function NavAuth() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return (
      <div className="flex items-center gap-2 shrink-0">
        <div className="h-9 w-20 rounded-lg bg-gray-100 animate-pulse" />
        <div className="h-9 w-20 rounded-lg bg-gray-100 animate-pulse" />
      </div>
    );
  }

  if (session?.user) {
    return (
      <UserMenu
        name={session.user.name ?? ""}
        email={session.user.email ?? ""}
      />
    );
  }

  return (
    <div className="flex items-center gap-2 shrink-0">
      <Link
        href="/signin"
        className="border border-[#0f8a44] text-[#0f8a44] hover:bg-[#eaf5ed] px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors"
      >
        সাইন ইন
      </Link>
      <Link
        href="/signup"
        className="bg-[#0f8a44] hover:bg-[#0b6e35] text-white px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors shadow-sm"
      >
        সাইন আপ
      </Link>
    </div>
  );
}
