"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState<"google" | "github" | null>(null);
  const protectedToastShown = useRef(false);

  // Protected route থেকে redirect হয়ে এলে toast দেখাও
  useEffect(() => {
    if (protectedToastShown.current) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("protected") === "1") {
      protectedToastShown.current = true;
      const from = params.get("from") ?? "";
      toast.error(
        from.startsWith("/profile")
          ? "প্রোফাইল দেখতে প্রথমে সাইন ইন করুন"
          : "পণ্যের বিস্তারিত দেখতে প্রথমে সাইন ইন করুন"
      );
    }
  }, []);

  function getReturnTo(): string {
    if (typeof window === "undefined") return "/";
    const from = new URLSearchParams(window.location.search).get("from");
    return from && from.startsWith("/") && !from.startsWith("//") ? from : "/";
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    const { error } = await authClient.signIn.email({
      email,
      password,
    });

    if (error) {
      toast.error(error.message ?? "সাইন ইন ব্যর্থ হয়েছে");
    } else {
      toast.success("সাইন ইন সফল! স্বাগতম 🎉");
      router.push(getReturnTo());
      router.refresh();
    }

    setLoading(false);
  }

  async function handleSocialSignIn(provider: "google" | "github") {
    setSocialLoading(provider);
    const returnTo = getReturnTo();
    const url = new URL(returnTo, window.location.origin);
    url.searchParams.set("newUser", provider);
    const newUserCallbackURL = `${url.pathname}${url.search}`;

    const { error } = await authClient.signIn.social({
      provider,
      callbackURL: returnTo,
      newUserCallbackURL,
    });
    if (error) {
      toast.error(error.message ?? "সোশ্যাল সাইন ইন ব্যর্থ হয়েছে");
      setSocialLoading(null);
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-12 space-y-6">
      {/* Title — card-এর বাইরে */}
      <div className="text-center space-y-1">
        <h1 className="text-3xl font-extrabold text-gray-900">সাইন ইন</h1>
        <p className="text-sm text-gray-500">
          অ্যাকাউন্টে লগ ইন করে আজকের বাজারদর দেখুন
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 space-y-5">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">ইমেইল</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">পাসওয়ার্ড</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="কমপক্ষে ৮ অক্ষর"
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0f8a44] hover:bg-[#0b6e35] disabled:opacity-60 text-white py-2.5 rounded-lg text-sm font-semibold transition-colors"
          >
            {loading ? "চেক করা হচ্ছে..." : "সাইন ইন"}
          </button>
        </form>

        {/* Social login */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400">অথবা</span>
            <span className="flex-1 h-px bg-gray-200" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              disabled={socialLoading !== null || loading}
              onClick={() => handleSocialSignIn("google")}
              className="flex items-center justify-center gap-1.5 border border-gray-200 rounded-lg px-2.5 py-2.5 text-xs font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-60 transition-colors"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              {socialLoading === "google" ? "অপেক্ষা করুন..." : "Google দিয়ে চালিয়ে যান"}
            </button>
            <button
              type="button"
              disabled={socialLoading !== null || loading}
              onClick={() => handleSocialSignIn("github")}
              className="flex items-center justify-center gap-1.5 border border-gray-200 rounded-lg px-2.5 py-2.5 text-xs font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-60 transition-colors"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18.92-.26 1.91-.39 2.89-.39.98 0 1.97.13 2.89.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.67.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
              </svg>
              {socialLoading === "github" ? "অপেক্ষা করুন..." : "GitHub দিয়ে চালিয়ে যান"}
            </button>
          </div>
        </div>

        <p className="text-center text-sm text-gray-500">
          অ্যাকাউন্ট নেই?{" "}
          <Link
            href="/signup"
            className="text-[#0f8a44] font-semibold hover:underline"
          >
            সাইন আপ করুন
          </Link>
        </p>
      </div>
    </div>
  );
}
