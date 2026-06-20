"use client";

import React, { useState, useEffect } from "react";
import { BROWSE_GAMES, GameData } from "@/lib/dummy-data";
import { useStore } from "@/lib/store-context";
import { ChevronLeft, ChevronRight, Heart, ShoppingCart } from "lucide-react";

export default function BrowsePage() {
  const { cart, addToCart, wishlist, addToWishlist, removeFromWishlist, language, t } = useStore();
  const [activeTab, setActiveTab] = useState<string>("All Items");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  // Sync category filter from URL query parameter
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get("category");
      if (cat) {
        if (cat === "free-to-play") {
          setCategoryFilter("Free-to-Play");
        } else if (cat === "co-op") {
          setCategoryFilter("Co-Op");
        } else {
          setCategoryFilter(cat.charAt(0).toUpperCase() + cat.slice(1));
        }
      }
    }
  }, []);

  // Categories slider items
  const categories = [
    { title: "Action", bg: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg" },
    { title: "RPG", bg: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1086940/header.jpg" },
    { title: "Free-to-Play", bg: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1085660/header.jpg" },
    { title: "Anime", bg: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/976310/header.jpg" },
    { title: "Co-Op", bg: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/552500/header.jpg" },
    { title: "Racing", bg: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/227300/header.jpg" }
  ];

  // Toggle dynamic active tags
  const removeTag = (tag: string) => {
    setSelectedTags((prev) => prev.filter((t) => t !== tag));
  };

  const addTag = (tag: string) => {
    if (!selectedTags.includes(tag)) {
      setSelectedTags((prev) => [...prev, tag]);
    }
  };

  // Filter game list
  const filteredGames = BROWSE_GAMES.filter((game) => {
    // Top category filter
    if (categoryFilter && !game.tags.some(t => {
      const cleanTag = t.toLowerCase().replace(/[\s-_]/g, "");
      const cleanFilter = categoryFilter.toLowerCase().replace(/[\s-_]/g, "");
      return cleanTag === cleanFilter;
    })) {
      return false;
    }

    // Sidebar Active Tags filter (games must match all active selectedTags)
    if (selectedTags.length > 0) {
      const matchAll = selectedTags.every((tag) =>
        game.tags.some((gameTag) => gameTag.toLowerCase().includes(tag.toLowerCase()))
      );
      if (!matchAll) return false;
    }

    // Search query filter
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      const matchSearch =
        game.title.toLowerCase().includes(query) ||
        game.tags.some((t) => t.toLowerCase().includes(query));
      if (!matchSearch) return false;
    }

    // Tab filters
    if (activeTab === "Discounted" && game.discount === 0) return false;
    if (activeTab === "On Wishlist" && !wishlist.includes(game.id)) return false;

    return true;
  });

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-8 text-[#c6d4df]">
      {/* Sub Nav & Search */}
      <div className="flex items-center gap-6 mb-8 text-[13px] text-white/70">
        <div className="relative">
          <input 
            type="text" 
            placeholder={t("search_store")} 
            className="bg-[#316282]/30 text-white pl-10 pr-4 py-1.5 rounded-sm border border-transparent focus:border-[#1a9fff] focus:bg-[#316282]/50 outline-none w-[220px]"
          />
        </div>
        <a href="/" className="hover:text-white">{t("discover")}</a>
        <span className="text-white font-bold pb-0.5 border-b-2 border-[#1a9fff]">{language === "id" ? "Telusuri" : "Browse"}</span>
        <a href="/news" className="hover:text-white">{language === "id" ? "Berita" : "News"}</a>
        <a href="/wishlist" className="hover:text-white">Wishlist</a>
        <a href="/cart" className="hover:text-white">{language === "id" ? "Keranjang" : "Cart"}</a>
        <a href="/download" className="hover:text-white">{t("download")}</a>
      </div>

      {/* Top Categories */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-normal text-white uppercase tracking-wider">{t("top_categories")}</h2>
          <div className="flex gap-2">
            <button className="bg-[#1e2832] hover:bg-[#2d3a48] text-white p-1.5 rounded-sm transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="bg-[#1e2832] hover:bg-[#2d3a48] text-white p-1.5 rounded-sm transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setCategoryFilter(categoryFilter === cat.title ? null : cat.title)}
              className={`group relative h-[90px] rounded overflow-hidden border transition-all text-left w-full ${
                categoryFilter === cat.title ? "border-[#1a9fff] scale-[0.98]" : "border-[#2d3b48]/55 hover:border-white/50"
              }`}
            >
              <img 
                src={cat.bg} 
                alt={cat.title} 
                className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <span className="absolute bottom-3 left-4 text-white font-semibold text-sm drop-shadow-md">
                {cat.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Browse Steam Section */}
      <h2 className="text-xl font-normal text-white uppercase tracking-wider mb-6">{t("browseSteam")}</h2>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-1 border-b border-[#2d3b48]/60 pb-3 mb-8">
        {[
          { key: "all_items", label: "All Items" },
          { key: "new_trending", label: "New and Trending" },
          { key: "top_sellers", label: "Top Sellers" },
          { key: "top_rated", label: "Top Rated" },
          { key: "discounted", label: "Discounted" },
          { key: "popular", label: "Popular" },
          { key: "coming_soon", label: "Coming Soon" },
          { key: "on_wishlist", label: "On Wishlist" },
          { key: "upcoming_events", label: "Upcoming Events" }
        ].map((tabInfo) => (
          <button
            key={tabInfo.label}
            onClick={() => setActiveTab(tabInfo.label)}
            className={`px-4 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider transition-all ${
              activeTab === tabInfo.label 
                ? "bg-[#1a9fff] text-white" 
                : "bg-[#1e2832]/60 text-[#8f98a0] hover:text-white"
            }`}
          >
            {tabInfo.key === "upcoming_events"
              ? (language === "id" ? "Acara Mendatang" : "Upcoming Events")
              : t(tabInfo.key)}
          </button>
        ))}
      </div>

      {/* Main Grid Content */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters (Left) */}
        <div className="w-full lg:w-[260px] flex-shrink-0">
          <div className="bg-[#182029] border border-[#2d3b48]/80 rounded p-5 space-y-6 sticky top-28">
            <h3 className="text-white text-xs font-bold uppercase tracking-wider pb-3 border-b border-[#2d3b48]/40">
              {language === "id" ? "Filter" : "Filters"}
            </h3>

            {/* Input Search Tag */}
            <div>
              <input
                type="text"
                placeholder={language === "id" ? "Cari tag..." : "Search for a tag..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#1e2832] text-white border border-[#2d3b48] rounded px-3 py-1.5 text-xs outline-none focus:border-[#1a9fff]"
              />
            </div>

            {/* Active Tags list */}
            {selectedTags.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[#7b9ab5] text-[10px] uppercase font-bold tracking-wider mb-2">
                  {language === "id" ? "Tag Aktif" : "Active Tags"}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedTags.map((tag) => (
                    <span 
                      key={tag} 
                      className="bg-[#2d3b48] text-white text-[11px] px-2 py-0.5 rounded flex items-center gap-1.5 hover:bg-[#364655]"
                    >
                      {tag}
                      <button 
                        onClick={() => removeTag(tag)}
                        className="text-white/60 hover:text-white font-bold"
                      >
                        &times;
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Top-Level Genres */}
            <div className="space-y-1">
              <div className="text-[#7b9ab5] text-[10px] uppercase font-bold tracking-wider mb-2">
                {language === "id" ? "Genre Terpopuler" : "Top-Level Genres"}
              </div>
              {[
                { name: "Adventure", count: "5,000" },
                { name: "Casual", count: "5,000" },
                { name: "RPG", count: "5,000" },
                { name: "Strategy", count: "5,000" },
                { name: "Simulation", count: "5,000" }
              ].map((g) => (
                <button
                  key={g.name}
                  onClick={() => addTag(g.name)}
                  className="flex items-center justify-between w-full text-left text-xs hover:text-white text-white/70 py-1 transition-colors"
                >
                  <span>{g.name}</span>
                  <span className="text-[#7b9ab5] text-[10px]">{g.count}</span>
                </button>
              ))}
            </div>

            {/* Genres */}
            <div className="space-y-1">
              <div className="text-[#7b9ab5] text-[10px] uppercase font-bold tracking-wider mb-2">Genre</div>
              {[
                { name: "Shooter", count: "5,000" },
                { name: "JRPG", count: "5,000" },
                { name: "Sandbox", count: "5,000" },
                { name: "Rogue-like", count: "5,000" },
                { name: "Platformer", count: "5,000" }
              ].map((g) => (
                <button
                  key={g.name}
                  onClick={() => addTag(g.name)}
                  className="flex items-center justify-between w-full text-left text-xs hover:text-white text-white/70 py-1 transition-colors"
                >
                  <span>{g.name}</span>
                  <span className="text-[#7b9ab5] text-[10px]">{g.count}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Game List (Right) */}
        <div className="flex-1 space-y-4">
          {filteredGames.map((game) => {
            const isWishlisted = wishlist.includes(game.id);
            const finalPrice = (game.price * (1 - game.discount / 100)).toFixed(2);

            return (
              <div 
                key={game.id} 
                className="bg-[#182029] border border-[#2d3b48]/80 hover:border-[#1a9fff]/30 transition-all p-3 rounded flex flex-col sm:flex-row gap-4 items-start sm:items-center relative"
              >
                {/* Image */}
                <img 
                  src={game.image} 
                  alt={game.title} 
                  className="w-full sm:w-[180px] h-[85px] object-cover rounded flex-shrink-0" 
                />

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-white text-base font-bold mb-1 truncate hover:text-[#1a9fff] cursor-pointer">
                    {game.title}
                  </h3>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {game.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className="bg-[#2d3b48] text-[#c6d4df] text-[10px] px-2 py-0.5 rounded-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="text-[11px] text-[#7b9ab5] flex items-center gap-3">
                    <span>Release: {game.releaseDate}</span>
                    <span>{game.rating}</span>
                  </div>
                </div>

                {/* Pricing & Add Actions */}
                <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto self-end sm:self-center border-t sm:border-0 border-[#2d3b48]/40 pt-3 sm:pt-0">
                  <div className="flex items-center gap-2">
                    {/* Wishlist Heart Icon */}
                    <button 
                      onClick={() => isWishlisted ? removeFromWishlist(game.id) : addToWishlist(game.id)}
                      className={`p-2 rounded-sm border transition-colors ${
                        isWishlisted 
                          ? "bg-red-500/10 border-red-500 text-red-500 hover:bg-red-500/20" 
                          : "bg-[#2d3b48]/30 border-[#2d3b48] text-[#8f98a0] hover:text-white"
                      }`}
                    >
                      <Heart className="w-4 h-4" fill={isWishlisted ? "currentColor" : "none"} />
                    </button>

                    {/* Price and Cart */}
                    {game.price === 0 ? (
                      <div className="flex items-center bg-black/40 px-3 py-1 rounded">
                        <span className="text-[#a4d007] text-sm font-semibold uppercase">{t("coming_soon")}</span>
                      </div>
                    ) : (
                      <div className="flex items-center bg-black/40 rounded overflow-hidden">
                        {game.discount > 0 ? (
                           <>
                             <span className="bg-[#4c6b22] text-[#a4d007] px-2 py-1.5 text-sm font-bold">
                               -{game.discount}%
                             </span>
                             <div className="flex flex-col px-3 text-right">
                               <span className="text-[#738895] line-through text-[10px]">${game.price}</span>
                               <span className="text-[#a4d007] text-xs font-bold">${finalPrice}</span>
                             </div>
                           </>
                        ) : (
                          <span className="text-white text-xs font-bold px-3 py-2">${game.price}</span>
                        )}
                        
                        <button 
                          onClick={() => addToCart(game)}
                          className="bg-[#1a9fff] hover:bg-[#33b1ff] text-white px-4 py-2 text-xs font-bold transition-all shadow-md flex items-center gap-1.5"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          {language === "id" ? "Tambah ke Keranjang" : "Add to Cart"}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {filteredGames.length === 0 && (
            <div className="py-16 text-center text-[#7b9ab5] border border-dashed border-[#2d3b48] rounded">
              {language === "id" ? "Tidak ada game yang cocok dengan filter saat ini." : "No games matched the current filters."}
            </div>
          )}

          {/* Pagination */}
          {filteredGames.length > 0 && (
            <div className="flex justify-center items-center gap-2 pt-6">
              <button className="bg-[#1e2832] text-[#8f98a0] hover:text-white px-3 py-1.5 rounded text-xs transition-colors">
                {language === "id" ? "Sebelumnya" : "Prev"}
              </button>
              {[1, 2, 3, 4, 5, "...", 10].map((page, i) => (
                <button
                  key={i}
                  className={`px-3 py-1.5 rounded text-xs transition-colors ${
                    page === 1 
                      ? "bg-[#1a9fff] text-white font-bold" 
                      : "bg-[#1e2832] text-[#8f98a0] hover:text-white"
                  }`}
                >
                  {page}
                </button>
              ))}
              <button className="bg-[#1e2832] text-[#8f98a0] hover:text-white px-3 py-1.5 rounded text-xs transition-colors">
                {language === "id" ? "Berikutnya" : "Next"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
