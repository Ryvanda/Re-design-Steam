"use client";

import React, { useState } from "react";
import { useStore } from "@/lib/store-context";
import { WISHLIST_GAMES } from "@/lib/dummy-data";
import { Heart, ShoppingCart, Trash2, List, LayoutGrid, ChevronDown } from "lucide-react";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, addToCart, language, t } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [discountOnly, setDiscountOnly] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState<string>("all");
  const [priceCap, setPriceCap] = useState<string>("any");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");

  const wishlistItemsData = WISHLIST_GAMES.filter((game) => wishlist.includes(game.id));

  const processedItems = wishlistItemsData
    .filter((game) => {
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        const match = game.title.toLowerCase().includes(query) || game.tags.some((t) => t.toLowerCase().includes(query));
        if (!match) return false;
      }
      if (discountOnly && game.discount === 0) return false;
      if (selectedPlatform !== "all" && !game.os.includes(selectedPlatform)) return false;
      if (priceCap !== "any") {
        const finalPrice = game.price * (1 - game.discount / 100);
        if (priceCap === "5" && finalPrice > 5) return false;
        if (priceCap === "10" && finalPrice > 10) return false;
        if (priceCap === "20" && finalPrice > 20) return false;
      }
      return true;
    })
    .sort((a, b) => {
      const aPrice = a.price * (1 - a.discount / 100);
      const bPrice = b.price * (1 - b.discount / 100);
      if (sortBy === "price-low") return aPrice - bPrice;
      if (sortBy === "price-high") return bPrice - aPrice;
      if (sortBy === "discount") return b.discount - a.discount;
      if (sortBy === "name") return a.title.localeCompare(b.title);
      return 0;
    });

  const SortOption = ({ value, label }: { value: string; label: string }) => (
    <button
      onClick={() => setSortBy(value)}
      className={`flex items-center gap-1 px-3 py-2 text-xs transition-colors whitespace-nowrap ${
        sortBy === value
          ? "bg-[#2d3b48] text-white font-bold"
          : "text-[#8f98a0] hover:text-white"
      }`}
    >
      {label}
      {sortBy === value && <ChevronDown className="w-3 h-3" />}
    </button>
  );

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-6 text-[#c6d4df]">
      {/* Sub Nav */}
      <div className="flex items-center gap-6 mb-6 text-[13px] text-white/70">
        <div className="relative">
          <input
            type="text"
            placeholder={t("search_store")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-[#316282]/30 text-white pl-9 pr-4 py-1.5 rounded-sm border border-transparent focus:border-[#1a9fff] outline-none w-[200px]"
          />
          <svg className="w-4 h-4 absolute left-2.5 top-2 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <a href="/" className="hover:text-white">{t("discover")}</a>
        <a href="/browse" className="hover:text-white">{language === "id" ? "Telusuri" : "Browse"}</a>
        <a href="/news" className="hover:text-white">{language === "id" ? "Berita" : "News"}</a>
        <span className="text-white font-bold pb-0.5 border-b-2 border-[#1a9fff]">Wishlist</span>
        <a href="/cart" className="hover:text-white">{language === "id" ? "Keranjang" : "Cart"}</a>
        <a href="/download" className="hover:text-white">{t("download")}</a>
      </div>

      <h1 className="text-2xl font-normal text-white mb-4">
        {language === "id" ? "Wishlist" : "Wishlist"}
      </h1>

      {/* Sort Bar */}
      <div className="flex items-center gap-0 bg-[#1b2838] border border-[#2d3b48]/60 rounded mb-4 overflow-hidden">
        {/* View Toggle */}
        <div className="flex border-r border-[#2d3b48]/60 px-2 gap-1 py-1.5">
          <button
            onClick={() => setViewMode("list")}
            className={`p-1.5 rounded transition-colors ${viewMode === "list" ? "bg-[#2d3b48] text-white" : "text-[#8f98a0] hover:text-white"}`}
          >
            <List className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode("grid")}
            className={`p-1.5 rounded transition-colors ${viewMode === "grid" ? "bg-[#2d3b48] text-white" : "text-[#8f98a0] hover:text-white"}`}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
        </div>

        <div className="text-[10px] text-[#8f98a0] uppercase font-semibold tracking-wider px-4">
          {language === "id" ? "Urutkan" : "Sort by"}
        </div>
        <SortOption value="date" label={language === "id" ? "Tanggal ditambahkan ↓" : "Date added ↓"} />
        <SortOption value="name" label={language === "id" ? "Nama" : "Name"} />
        <SortOption value="price-low" label={language === "id" ? "Harga" : "Price"} />
        <SortOption value="discount" label={language === "id" ? "Diskon" : "Discount"} />
        <SortOption value="top_sellers" label={language === "id" ? "Terlaris" : "Top Selling"} />
      </div>

      <div className="flex gap-6">
        {/* Sidebar Filters */}
        <div className="w-[200px] flex-shrink-0">
          <div className="bg-[#1b2838] border border-[#2d3b48]/60 rounded overflow-hidden">
            {/* Filters Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#2d3b48]/40">
              <span className="text-white text-xs font-bold uppercase tracking-wider">
                {language === "id" ? "FILTER" : "FILTERS"}
              </span>
              <button
                onClick={() => { setSearchQuery(""); setSelectedPlatform("all"); setPriceCap("any"); setDiscountOnly(false); }}
                className="text-[#1a9fff] text-[10px] hover:underline"
              >
                ✕
              </button>
            </div>

            {/* Search by name */}
            <div className="px-3 py-3 border-b border-[#2d3b48]/40">
              <div className="relative">
                <input
                  type="text"
                  placeholder={language === "id" ? "Cari berdasarkan nama..." : "Search by name or tag"}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#2a3547] text-white pl-7 pr-2 py-1.5 rounded text-xs outline-none focus:bg-[#32435a] border border-[#3d4d5c]/50 focus:border-[#1a9fff]"
                />
                <svg className="w-3 h-3 absolute left-2 top-2 text-[#8f98a0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {/* Type */}
            <div className="px-3 py-3 border-b border-[#2d3b48]/40">
              <button className="w-full flex justify-between items-center text-xs text-[#8f98a0] hover:text-white mb-2">
                <span className="font-semibold text-white">Type</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {[{ label: "All Types", count: 30 }, { label: "Games", count: 15 }, { label: "Software", count: 10 }, { label: "DLC", count: 8 }, { label: "Videos", count: 2 }].map((opt) => (
                <div key={opt.label} className="flex justify-between items-center py-0.5 text-xs text-[#8f98a0] hover:text-white cursor-pointer">
                  <span>{opt.label}</span>
                  <span>{opt.count}</span>
                </div>
              ))}
            </div>

            {/* Platform */}
            <div className="px-3 py-3 border-b border-[#2d3b48]/40">
              <button className="w-full flex justify-between items-center text-xs text-white font-semibold mb-2">
                <span>Platform</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {[
                { value: "all", label: "Any OS", count: 20 },
                { value: "mac", label: "macOS", count: 5 },
                { value: "linux", label: "SteamOS + Linux", count: 5 }
              ].map((opt) => (
                <div
                  key={opt.value}
                  onClick={() => setSelectedPlatform(opt.value)}
                  className={`flex justify-between items-center py-0.5 text-xs cursor-pointer transition-colors ${selectedPlatform === opt.value ? "text-white" : "text-[#8f98a0] hover:text-white"}`}
                >
                  <span>{opt.label}</span>
                  <span>{opt.count}</span>
                </div>
              ))}
            </div>

            {/* Price */}
            <div className="px-3 py-3 border-b border-[#2d3b48]/40">
              <button className="w-full flex justify-between items-center text-xs text-white font-semibold mb-2">
                <span>Price</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {[
                { value: "any", label: "Less than $5", count: 10 },
                { value: "10", label: "Less than $10", count: 5 },
                { value: "wallet", label: "Less than Steam Wallet Balance", count: 2 }
              ].map((opt) => (
                <div key={opt.value} className="flex justify-between items-center py-0.5 text-xs text-[#8f98a0] hover:text-white cursor-pointer">
                  <span>{opt.label}</span>
                  <span>{opt.count}</span>
                </div>
              ))}
            </div>

            {/* Discount */}
            <div className="px-3 py-3 border-b border-[#2d3b48]/40">
              <button className="w-full flex justify-between items-center text-xs text-white font-semibold mb-2">
                <span>Discount</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {[{ label: "On Sale", count: 5 }, { label: "50% or more", count: 3 }, { label: "70% or more", count: 1 }].map((opt) => (
                <div key={opt.label} className="flex justify-between items-center py-0.5 text-xs text-[#8f98a0] hover:text-white cursor-pointer">
                  <span>{opt.label}</span>
                  <span>{opt.count}</span>
                </div>
              ))}
            </div>

            {/* Deck Compatibility */}
            <div className="px-3 py-3">
              <button className="w-full flex justify-between items-center text-xs text-white font-semibold mb-2">
                <span>Deck Compatibility</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {[{ label: "Verified", count: 5 }, { label: "Playable", count: 3 }].map((opt) => (
                <div key={opt.label} className="flex justify-between items-center py-0.5 text-xs text-[#8f98a0] hover:text-white cursor-pointer">
                  <span>{opt.label}</span>
                  <span>{opt.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Wishlist Items */}
        <div className="flex-1 space-y-0">
          {processedItems.map((game, idx) => {
            const finalPrice = (game.price * (1 - game.discount / 100)).toFixed(2);
            return (
              <div
                key={game.id}
                className="flex items-center gap-0 bg-[#1b2838] border border-[#2d3b48]/50 hover:bg-[#213347] transition-colors"
              >
                {/* Drag handle area */}
                <div className="w-8 flex-shrink-0 h-full flex items-center justify-center text-[#4d5d6e] border-r border-[#2d3b48]/40 self-stretch">
                  <span className="text-xs">≡</span>
                </div>
                {/* Priority number */}
                <div className="w-8 flex-shrink-0 flex items-center justify-center text-[#8f98a0] text-xs border-r border-[#2d3b48]/40 self-stretch">
                  {idx + 1}
                </div>

                {/* Game Image */}
                <img src={game.image} alt={game.title} className="w-[232px] h-[87px] object-cover flex-shrink-0" />

                {/* Game Details */}
                <div className="flex-1 px-4 py-3 min-w-0">
                  <h3 className="text-white font-semibold text-sm mb-1 hover:text-[#1a9fff] cursor-pointer">
                    {game.title}
                  </h3>
                  <div className="flex flex-wrap gap-1 mb-2">
                    {game.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className="bg-[#2d3b48]/70 text-[#c6d4df] text-[10px] px-2 py-0.5 rounded-sm">
                        {tag}
                      </span>
                    ))}
                    <span className="text-[#8f98a0] text-[10px]">+</span>
                  </div>
                  {/* Platform icons */}
                  <div className="flex items-center gap-3 text-[#8f98a0] text-[10px]">
                    <span>⊞</span>
                    <span>🍎</span>
                    <span>{game.releaseDate}</span>
                  </div>
                  {/* Review bar */}
                  <div className="flex items-center gap-2 mt-1.5">
                    <div className="flex items-center gap-1">
                      <div className="h-1.5 w-14 bg-[#2d3b48] rounded-full overflow-hidden flex">
                        <div className="h-full bg-[#1a9fff] rounded-l-full" style={{ width: "90%" }} />
                        <div className="h-full bg-red-500 rounded-r-full flex-1" />
                      </div>
                      <span className="text-[#a3cf06] text-[10px]">90%</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="h-1.5 w-8 bg-[#2d3b48] rounded-full overflow-hidden">
                        <div className="h-full bg-red-500 rounded-full" style={{ width: "10%" }} />
                      </div>
                      <span className="text-red-400 text-[10px]">10%</span>
                    </div>
                    <span className="text-[#8f98a0] text-[10px]">
                      {language === "id" ? "Ulasan Pengguna" : "User Reviews"}
                    </span>
                  </div>
                </div>

                {/* Price & Add to Cart */}
                <div className="flex-shrink-0 flex items-center gap-3 pr-4">
                  <div className="text-right">
                    {/* Added on date */}
                    <div className="text-[10px] text-[#8f98a0] mb-2">
                      {language === "id" ? "Ditambahkan" : "Added on July 5"}
                    </div>
                    <div className="flex items-center gap-2">
                      {game.discount > 0 && (
                        <div className="flex flex-col text-right">
                          <span className="bg-[#4c6b22] text-[#a4d007] px-2 py-0.5 text-[11px] font-bold text-center">
                            -{game.discount}%
                          </span>
                          <span className="text-[#738895] line-through text-[10px] text-right">${game.price}</span>
                          <span className="text-[#a4d007] text-sm font-bold">${finalPrice}</span>
                        </div>
                      )}
                      {game.discount === 0 && (
                        <span className="text-white text-sm font-bold">${game.price}</span>
                      )}
                    </div>
                  </div>

                  {/* Wishlist heart */}
                  <button
                    onClick={() => removeFromWishlist(game.id)}
                    className="text-[#8f98a0] hover:text-red-400 transition-colors"
                  >
                    <Heart className="w-5 h-5 fill-[#4d5d6e]" />
                  </button>

                  <button
                    onClick={() => addToCart(game)}
                    className="bg-[#1a9fff] hover:bg-[#33b1ff] text-white px-4 py-2 rounded text-xs font-bold transition-colors whitespace-nowrap"
                  >
                    {t("add_to_cart")}
                  </button>
                </div>
              </div>
            );
          })}

          {processedItems.length === 0 && (
            <div className="py-20 text-center text-[#8f98a0] bg-[#1b2838] border border-[#2d3b48]/50 rounded">
              <Heart className="w-10 h-10 text-[#2d3b48] mx-auto mb-3" />
              <p className="text-sm">{language === "id" ? "Wishlist kosong atau tidak ada yang cocok." : "Your wishlist is empty or nothing matches the filters."}</p>
              <a href="/browse" className="text-[#1a9fff] hover:underline text-xs mt-2 inline-block">
                {language === "id" ? "Telusuri game" : "Browse games"}
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
