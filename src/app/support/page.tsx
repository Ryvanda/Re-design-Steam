"use client";

import React, { useState } from "react";
import { useStore } from "@/lib/store-context";
import { Search, User, CreditCard, Cpu, MessageSquare, ChevronRight, MessageCircle, Mail } from "lucide-react";
import Link from "next/link";

export default function SupportPage() {
  const { language } = useStore();
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    {
      icon: <User className="w-7 h-7 text-[#1a9fff]" />,
      title: language === "id" ? "Masalah Akun" : "Account Issues",
      desc: language === "id"
        ? "Masalah login, pengaturan keamanan, dan autentikasi dua faktor."
        : "Login problems, security settings, and two-factor authentication.",
      href: "/cs?category=account"
    },
    {
      icon: <CreditCard className="w-7 h-7 text-[#1a9fff]" />,
      title: language === "id" ? "Tagihan & Pengembalian Dana" : "Billing & Refunds",
      desc: language === "id"
        ? "Metode pembayaran, saldo dompet, dan permintaan pengembalian dana."
        : "Payment methods, wallet balance, and refund requests.",
      href: "/cs?category=billing"
    },
    {
      icon: <Cpu className="w-7 h-7 text-[#1a9fff]" />,
      title: language === "id" ? "Dukungan Teknis" : "Technical Support",
      desc: language === "id"
        ? "Crash game, kompatibilitas hardware, dan pembaruan driver."
        : "Game crashes, hardware compatibility, and driver updates.",
      href: "/cs?category=technical"
    },
    {
      icon: <MessageSquare className="w-7 h-7 text-[#1a9fff]" />,
      title: language === "id" ? "Masukan Game" : "Game Feedback",
      desc: language === "id"
        ? "Laporkan bug, sarankan fitur, dan diskusi komunitas."
        : "Report bugs, suggest features, and community discussions.",
      href: "/cs?category=feedback"
    }
  ];

  const featuredArticles = [
    {
      id: "art-1",
      tag: language === "id" ? "PANDUAN POPULER" : "POPULAR GUIDE",
      title: language === "id" ? "Cara mengamankan akun STEAM Anda" : "How to secure your STEAM account",
      desc: language === "id"
        ? "Pelajari praktik terbaik untuk melindungi perpustakaan digital Anda menggunakan Steam Guard Mobile Authenticator."
        : "Learn the best practices for protecting your digital library using Steam Guard Mobile Authenticator.",
      image: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=800&q=80",
      isMain: true
    },
    {
      id: "art-2",
      title: language === "id" ? "Pembaruan Kebijakan Pengembalian Dana" : "Refund Policy Update",
      desc: language === "id"
        ? "Tinjau perubahan terbaru pada jendela pengembalian dana 14 hari untuk judul digital."
        : "Review the latest changes to our 14-day refund window for digital titles.",
      isMain: false
    },
    {
      id: "art-3",
      title: language === "id" ? "Survei Hardware 2024" : "Hardware Survey 2024",
      desc: language === "id"
        ? "Wawasan teknis tentang pengoptimalan performa untuk arsitektur GPU terbaru."
        : "Technical insights on optimizing performance for the latest GPU architectures.",
      isMain: false
    }
  ];

  const filteredArticles = featuredArticles.filter((a) =>
    a.title.toLowerCase().includes(searchQuery.toLowerCase()) || !searchQuery
  );

  return (
    <div className="max-w-[1000px] mx-auto px-4 py-12 text-[#c6d4df]">
      {/* Hero Search */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-light text-white mb-8">
          {language === "id" ? "Apa yang bisa kami bantu?" : "What can we help you with?"}
        </h1>
        <div className="relative max-w-xl mx-auto flex gap-0">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-4 top-3 text-[#8f98a0]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === "id"
                ? "Cari game, akun, atau masalah teknis..."
                : "Search for games, accounts, or technical issues..."}
              className="w-full bg-[#32353c] text-white pl-11 pr-4 py-2.5 border border-[#4c5461] outline-none focus:border-[#1a9fff] rounded-l text-sm"
            />
          </div>
          <button className="bg-[#1a9fff] hover:bg-[#33b1ff] text-white px-5 py-2.5 rounded-r font-semibold text-sm transition-colors">
            {language === "id" ? "Cari" : "Search"}
          </button>
        </div>
      </div>

      {/* Browse Categories */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-white">
            {language === "id" ? "Telusuri Kategori" : "Browse Categories"}
          </h2>
          <a href="#" className="text-xs text-[#8f98a0] hover:text-white uppercase tracking-wider transition-colors">
            {language === "id" ? "PERPUSTAKAAN BANTUAN" : "HELP LIBRARY"}
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat, i) => (
            <Link
              href={cat.href}
              key={i}
              className="bg-[#1b2838] border border-[#2d3b48]/60 hover:border-[#4d5d6e] p-5 rounded transition-all hover:bg-[#213347] group"
            >
              <div className="w-10 h-10 bg-[#2d3b48]/50 rounded flex items-center justify-center mb-4 group-hover:bg-[#2d3b48] transition-colors">
                {cat.icon}
              </div>
              <div className="text-white font-semibold text-sm mb-1.5">{cat.title}</div>
              <p className="text-[#8f98a0] text-xs leading-relaxed">{cat.desc}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured Articles */}
      <div className="mb-12">
        <h2 className="text-base font-semibold text-white mb-4">
          {language === "id" ? "Artikel Unggulan" : "Featured Articles"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Big featured article */}
          {filteredArticles.filter((a) => a.isMain).map((art) => (
            <div
              key={art.id}
              className="md:col-span-2 relative overflow-hidden rounded bg-[#1b2838] border border-[#2d3b48]/60 cursor-pointer hover:border-[#4d5d6e] transition-all group"
            >
              {art.image && (
                <img src={art.image} alt={art.title} className="w-full h-[200px] object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                {art.tag && (
                  <span className="text-[10px] text-[#1a9fff] font-bold uppercase tracking-widest bg-[#1a9fff]/10 px-2 py-1 rounded mb-2 inline-block">
                    {art.tag}
                  </span>
                )}
                <h3 className="text-white font-bold text-lg leading-tight mb-1">{art.title}</h3>
                <p className="text-[#c6d4df] text-xs leading-relaxed">{art.desc}</p>
              </div>
            </div>
          ))}

          {/* Smaller side articles */}
          <div className="flex flex-col gap-4">
            {filteredArticles.filter((a) => !a.isMain).map((art) => (
              <div
                key={art.id}
                className="bg-[#1b2838] border border-[#2d3b48]/60 hover:border-[#4d5d6e] rounded p-4 cursor-pointer transition-all flex-1"
              >
                <h3 className="text-[#1a9fff] text-sm font-semibold mb-1.5 hover:underline">{art.title}</h3>
                <p className="text-[#8f98a0] text-xs leading-relaxed">{art.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {filteredArticles.length === 0 && (
          <div className="text-center py-8 text-[#8f98a0] text-sm bg-[#1b2838] rounded border border-[#2d3b48]/60">
            {language === "id" ? "Tidak ada artikel yang cocok ditemukan." : "No matching articles found."}
          </div>
        )}
      </div>

      {/* Still Need Help */}
      <div className="bg-[#1b2838] border border-[#2d3b48]/60 rounded p-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h3 className="text-white text-lg font-semibold mb-1">
            {language === "id" ? "Masih butuh bantuan?" : "Still need help?"}
          </h3>
          <p className="text-[#8f98a0] text-sm leading-relaxed max-w-md">
            {language === "id"
              ? "Agen dukungan kami tersedia sepanjang waktu untuk membantu Anda dengan masalah platform atau pertanyaan akun."
              : "Our dedicated support agents are available around the clock to assist you with any platform issues or account inquiries."}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right mr-2">
            <div className="text-[#8f98a0] text-[10px] uppercase tracking-wider">
              {language === "id" ? "Waktu respons rata-rata" : "Average response time"}
            </div>
            <div className="text-[#a4d007] font-bold text-sm">
              {language === "id" ? "Kurang dari 2 Menit" : "Under 2 Minutes"}
            </div>
          </div>
          <div className="flex gap-3">
            <Link
              href="/cs"
              className="bg-[#1a9fff] hover:bg-[#33b1ff] text-white px-5 py-2.5 rounded text-sm font-semibold transition-colors flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              {language === "id" ? "Chat Langsung" : "Live Chat Now"}
            </Link>
            <Link
              href="/cs"
              className="border border-[#4c5461] hover:border-[#7b8a98] text-[#c6d4df] hover:text-white px-5 py-2.5 rounded text-sm font-semibold transition-colors flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              {language === "id" ? "Kirim Tiket" : "Submit a Ticket"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
