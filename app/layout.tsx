import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "react-hot-toast";
import SocialNewUserToast from "@/components/SocialNewUserToast";

export const metadata: Metadata = {
  title: "বাজার দর",
  description: "নিত্যপ্রয়োজনীয় পণ্যের দাম এক নজরে",
};

// Navbar-এ session check আছে (runtime data) — তাই route dynamic render হবে
export const instant = false;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bn" data-theme="light">
      <body className="bg-[#f8faf8] text-gray-900 min-h-screen flex flex-col justify-between antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster position="top-center" />
        <SocialNewUserToast />
      </body>
    </html>
  );
}