"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import toast from "react-hot-toast";

export default function SocialNewUserToast() {
  const pathname = usePathname();
  const lastShownRef = useRef<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const provider = params.get("newUser");
    if (provider !== "google" && provider !== "github") return;

    const key = `${pathname}?${window.location.search}`;
    if (lastShownRef.current === key) return;
    lastShownRef.current = key;

    const providerLabel = provider === "google" ? "Google" : "GitHub";
    toast.success(
      `আপনার অ্যাকাউন্ট ছিল না, তাই ${providerLabel} দিয়ে নতুন অ্যাকাউন্ট তৈরি করে সাইন ইন করা হয়েছে।`,
      { duration: 5000 }
    );

    params.delete("newUser");
    const nextSearch = params.toString();
    const cleanUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ""}${window.location.hash}`;
    window.history.replaceState(null, "", cleanUrl);
  }, [pathname]);

  return null;
}
