"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Download, Globe, Check } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { usePathname } from "next/navigation";

export function Header() {
  const { cart, profile, language, setLanguage, t } = useStore();
  const pathname = usePathname();
  const [showLangDropdown, setShowLangDropdown] = useState(false);

  return (
    <header className="bg-[#171a21] border-b border-[#2d3b48]/60 sticky top-0 z-50">
      <div className="max-w-[1200px] mx-auto px-4 h-[52px] flex items-center justify-between">
        <div className="flex items-center gap-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 select-none">
            <img src="/steam-logo-icon.png" alt="Steam Icon" className="w-7 h-7 object-contain" />
            <img src="/steam-logo-text.png" alt="STEAM" className="h-4 object-contain" />
          </Link>

          {/* Main Navigation */}
          <nav className="flex items-center gap-1 text-[13px] font-medium text-[#c6d4df]">
            <Link
              href="/"
              className={`px-3 py-1 hover:text-white transition-colors ${
                pathname === "/" ? "text-white border-b-2 border-[#1a9fff] pb-[2px]" : "hover:text-white"
              }`}
            >
              {t("store")}
            </Link>
            <Link
              href="/chat"
              className={`px-3 py-1 hover:text-white transition-colors ${
                pathname === "/chat" ? "text-white border-b-2 border-[#1a9fff] pb-[2px]" : "hover:text-white"
              }`}
            >
              {t("community")}
            </Link>
            <Link
              href="/settings"
              className={`px-3 py-1 hover:text-white transition-colors ${
                pathname.startsWith("/settings") ? "text-white border-b-2 border-[#1a9fff] pb-[2px]" : "hover:text-white"
              }`}
            >
              {t("settings")}
            </Link>
            <Link
              href="/about"
              className={`px-3 py-1 hover:text-white transition-colors ${
                pathname === "/about" ? "text-white border-b-2 border-[#1a9fff] pb-[2px]" : "hover:text-white"
              }`}
            >
              {t("about")}
            </Link>
            <Link
              href="/support"
              className={`px-3 py-1 hover:text-white transition-colors ${
                pathname.startsWith("/support") ? "text-white border-b-2 border-[#1a9fff] pb-[2px]" : "hover:text-white"
              }`}
            >
              {t("support")}
            </Link>
          </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Language Switcher */}
          <div className="relative">
            <button
              onClick={() => setShowLangDropdown(!showLangDropdown)}
              className="text-[#c6d4df] hover:text-white p-1.5 rounded hover:bg-[#2d3b48]/40 transition-all flex items-center gap-1"
              title="Change Language / Ubah Bahasa"
            >
              <Globe className="w-4 h-4" />
            </button>

            {showLangDropdown && (
              <div className="absolute right-0 mt-1 bg-[#171a21] border border-[#3d454e] rounded shadow-2xl z-[999] min-w-[150px] py-1">
                <button
                  onClick={() => { setLanguage("en"); setShowLangDropdown(false); }}
                  className="w-full text-left px-3 py-2 text-xs text-[#c6d4df] hover:text-white hover:bg-white/5 flex items-center justify-between transition-colors"
                >
                  <span>English</span>
                  {language === "en" && <Check className="w-3 h-3 text-[#1a9fff]" />}
                </button>
                <button
                  onClick={() => { setLanguage("id"); setShowLangDropdown(false); }}
                  className="w-full text-left px-3 py-2 text-xs text-[#c6d4df] hover:text-white hover:bg-white/5 flex items-center justify-between transition-colors"
                >
                  <span>Bahasa Indonesia</span>
                  {language === "id" && <Check className="w-3 h-3 text-[#1a9fff]" />}
                </button>
              </div>
            )}
          </div>

          {/* User Profile Link */}
          <Link href="/profile" className="flex items-center gap-2 text-[#c6d4df] hover:text-white text-[13px] transition-colors">
            <img
              src={profile.avatar}
              alt="avatar"
              className="w-6 h-6 rounded bg-[#2e4a63] border border-[#3d4d5c]"
            />
            <span className="hidden sm:block max-w-[90px] truncate text-xs">
              {language === "id" ? "Masuk" : "Sign In"}
            </span>
          </Link>

          {/* Download Button */}
          <Link
            href="/download"
            className="bg-[#1a9fff] hover:bg-[#33b1ff] text-white px-4 py-1.5 rounded flex items-center gap-1.5 text-[12px] font-semibold transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t("download")}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
