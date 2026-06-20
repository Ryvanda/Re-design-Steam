"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FEATURED_GAMES, SPECIAL_OFFERS, UNDER_10_GAMES, FREE_TO_PLAY_GAMES, STREAM_GAMES } from "@/lib/dummy-data";
import { ChevronLeft, ChevronRight, Play, Eye, ShoppingCart, Tv, Heart } from "lucide-react";
import { useStore } from "@/lib/store-context";

export default function Home() {
  const { addToCart, language, t } = useStore();
  const [heroIndex, setHeroIndex] = useState(0);
  const [activeStreamId, setActiveStreamId] = useState<string | null>(null);

  // Auto-scroll hero slider every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % FEATURED_GAMES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const currentHero = FEATURED_GAMES[heroIndex];

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-8 text-[#c6d4df]">
      {/* Secondary Nav & Search */}
      <div className="flex items-center gap-6 mb-8 text-[13px] text-white/70">
        <div className="relative">
          <input 
            type="text" 
            placeholder={t("search_store")} 
            className="bg-[#316282]/30 text-white pl-10 pr-4 py-1.5 rounded-sm border border-transparent focus:border-[#1a9fff] focus:bg-[#316282]/50 outline-none w-[220px]"
          />
          <svg className="w-4 h-4 absolute left-3 top-2.5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </div>
        <span className="text-white font-bold pb-0.5 border-b-2 border-[#1a9fff]">{t("discover")}</span>
        <Link href="/browse" className="hover:text-white transition-colors">{language === "id" ? "Telusuri" : "Browse"}</Link>
        <Link href="/news" className="hover:text-white transition-colors">{language === "id" ? "Berita" : "News"}</Link>
        <Link href="/wishlist" className="hover:text-white transition-colors">Wishlist</Link>
        <Link href="/cart" className="hover:text-white transition-colors">{language === "id" ? "Keranjang" : "Cart"}</Link>
        <Link href="/download" className="hover:text-white transition-colors">{t("download")}</Link>
      </div>

      {/* Featured & Recommended Hero Slider */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white text-lg font-normal uppercase tracking-wider">{t("featured_recommended")}</h2>
          <div className="flex gap-2">
            <button 
              onClick={() => setHeroIndex((prev) => (prev - 1 + FEATURED_GAMES.length) % FEATURED_GAMES.length)}
              className="bg-[#1e2832]/60 hover:bg-[#2d3a48] text-white p-1.5 rounded-sm transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setHeroIndex((prev) => (prev + 1) % FEATURED_GAMES.length)}
              className="bg-[#1e2832]/60 hover:bg-[#2d3a48] text-white p-1.5 rounded-sm transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Hero Slider Box */}
        <div className="bg-[#0a141d] shadow-[0_0_15px_rgba(0,0,0,0.55)] rounded overflow-hidden border border-[#2d3b48]/30 flex flex-col md:flex-row h-[320px] md:h-[380px]">
          <Link href={`/detail/${currentHero.id}`} className="relative w-full md:w-[65%] h-full overflow-hidden block group">
            <img 
              src={currentHero.image} 
              alt={currentHero.title} 
              className="w-full h-full object-cover transition-transform duration-[6000ms] group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0a141d]/10 to-[#0a141d] pointer-events-none"></div>
          </Link>

          {/* Slide info panel */}
          <div className="flex-1 p-6 bg-[#0a141d] flex flex-col justify-between">
            <div>
              <h3 className="text-2xl text-white font-bold mb-4">{currentHero.title}</h3>
              <p className="text-xs text-white/60 mb-4 line-clamp-3 leading-relaxed">
                {currentHero.longDescription}
              </p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {currentHero.tags.map(tag => (
                  <span key={tag} className="bg-[#1e2832] text-[#8f98a0] text-[10px] px-2 py-0.5 rounded-sm border border-[#2d3b48]/30">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="flex items-center justify-between border-t border-[#2d3b48]/20 pt-4">
              <div className="flex gap-2">
                {currentHero.os.map(os => (
                  <span key={os} className="text-[#c6d4df] text-[10px] uppercase bg-[#1e2832] px-2 py-0.5 rounded-sm border border-[#2d3b48]/30">
                    {os}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center bg-black/40 rounded overflow-hidden border border-[#2d3b48]/30">
                {currentHero.discount > 0 ? (
                  <>
                    <span className="bg-[#4c6b22] text-[#a4d007] px-2.5 py-1.5 text-xs font-bold">
                      -{currentHero.discount}%
                    </span>
                    <span className="text-[#a4d007] text-xs font-bold px-3 py-1.5">
                      ${(currentHero.price * (1 - currentHero.discount / 100)).toFixed(2)}
                    </span>
                  </>
                ) : (
                  <span className="text-white text-xs font-bold px-3 py-2">${currentHero.price}</span>
                )}
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    addToCart(currentHero);
                  }}
                  className="bg-[#1a9fff] hover:bg-[#33b1ff] text-white px-3 py-2 text-xs font-bold transition-all flex items-center gap-1"
                >
                  <ShoppingCart className="w-3 h-3" />
                  +Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Categories Caps */}
      <div className="mb-12">
        <h2 className="text-white text-lg font-normal uppercase tracking-wider mb-4">{t("top_categories")}</h2>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {[
            { name: "Action", href: "/browse?category=action", img: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg" },
            { name: "RPG", href: "/browse?category=rpg", img: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1086940/header.jpg" },
            { name: "Free-to-Play", href: "/browse?category=free-to-play", img: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1085660/header.jpg" },
            { name: "Anime", href: "/browse?category=anime", img: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/976310/header.jpg" },
            { name: "Co-Op", href: "/browse?category=co-op", img: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/552500/header.jpg" },
            { name: "Racing", href: "/browse?category=racing", img: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/227300/header.jpg" }
          ].map((cat, i) => (
            <Link
              key={i}
              href={cat.href}
              className="relative block overflow-hidden rounded border border-[#2d3b48]/30 hover:border-white/40 transition-all group"
              style={{ height: "90px" }}
            >
              <img src={cat.img} alt={cat.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <span className="absolute bottom-2 left-2 text-white font-bold text-sm">{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Special Offers Section */}
      <div className="mb-12">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-white text-lg font-normal uppercase tracking-wider">{t("special_offers")}</h2>
          <Link href="/browse?tab=Discounted" className="text-xs text-[#8f98a0] hover:text-white transition-colors uppercase tracking-wider">See more</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SPECIAL_OFFERS.slice(0, 3).map(game => {
            const finalPrice = (game.price * (1 - game.discount / 100)).toFixed(2);
            return (
              <div key={game.id} className="group relative block overflow-hidden bg-[#1b2838] border border-[#2d3b48]/50 rounded hover:border-[#4d5d6e] transition-all">
                <Link href={`/detail/${game.id}`} className="block">
                  <div className="h-[140px] overflow-hidden">
                    <img src={game.image} alt={game.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                </Link>
                <div className="p-3">
                  <h4 className="text-white font-semibold text-sm mb-1">{game.title}</h4>
                  <div className="text-[#8f98a0] text-[10px] mb-2">⊞ macOS</div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="bg-[#4c6b22] text-[#a4d007] px-2 py-0.5 text-xs font-bold">-{game.discount}%</span>
                      <div>
                        <div className="text-[#738895] line-through text-[10px]">${game.price}</div>
                        <div className="text-[#a4d007] text-sm font-bold">${finalPrice}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="text-[#8f98a0] hover:text-red-400 transition-colors p-1">
                        <Heart className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => addToCart(game)}
                        className="bg-[#1a9fff] hover:bg-[#33b1ff] text-white px-3 py-1.5 rounded text-xs font-bold transition-colors"
                      >
                        {language === "id" ? "Beli Sekarang" : "Buy Now"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Under $10, Free to Play & Streams GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Under $10 Deals */}
        <div>
          <h3 className="text-white text-base font-normal uppercase tracking-wider mb-4 pb-2 border-b border-[#2d3b48]/40">
            {t("under_10_deals")}
          </h3>
          <div className="space-y-3">
            {UNDER_10_GAMES.map((game) => {
              const finalPrice = (game.price * (1 - game.discount / 100)).toFixed(2);
              return (
                <div key={game.id} className="bg-[#182029] border border-[#2d3b48]/30 hover:border-[#1a9fff]/30 transition-all p-2 rounded flex gap-3 items-center">
                  <img src={game.image} alt={game.title} className="w-[100px] h-[45px] object-cover rounded-sm flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white text-xs font-bold truncate">{game.title}</h4>
                    <span className="text-[#7b9ab5] text-[10px] block">Special Promotion</span>
                  </div>
                  <div className="flex items-center bg-black/30 rounded overflow-hidden">
                    <span className="bg-[#4c6b22] text-[#a4d007] px-1.5 py-1 text-[10px] font-bold">-{game.discount}%</span>
                    <span className="text-[#a4d007] text-xs font-bold px-2 py-1">${finalPrice}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Free to Play Games */}
        <div>
          <h3 className="text-white text-base font-normal uppercase tracking-wider mb-4 pb-2 border-b border-[#2d3b48]/40">
            {t("free_to_play_games")}
          </h3>
          <div className="space-y-3">
            {FREE_TO_PLAY_GAMES.map((game) => (
              <div key={game.id} className="bg-[#182029] border border-[#2d3b48]/30 hover:border-[#1a9fff]/30 transition-all p-2 rounded flex gap-3 items-center">
                <img src={game.image} alt={game.title} className="w-[100px] h-[45px] object-cover rounded-sm flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-white text-xs font-bold truncate">{game.title}</h4>
                  <span className="text-[#7b9ab5] text-[10px] block">Free to Play</span>
                </div>
                <button 
                  onClick={() => addToCart(game)}
                  className="bg-[#a4d007] hover:bg-[#bbf00a] text-black text-[10px] font-bold px-3 py-1.5 rounded-sm transition-colors uppercase flex items-center gap-1"
                >
                  <Play className="w-2.5 h-2.5 fill-black" />
                  {t("play")}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Game Streaming Now (Broadcasts) */}
        <div>
          <h3 className="text-white text-base font-normal uppercase tracking-wider mb-4 pb-2 border-b border-[#2d3b48]/40 flex items-center gap-2">
            <Tv className="w-4 h-4 text-[#57cbde]" />
            {t("streaming_now")}
          </h3>
          <div className="space-y-3">
            {STREAM_GAMES.map((stream) => (
              <div 
                key={stream.id} 
                onClick={() => setActiveStreamId(activeStreamId === stream.id ? null : stream.id)}
                className={`bg-[#182029] border hover:border-[#57cbde]/40 p-2 rounded flex gap-3 items-center cursor-pointer transition-all ${
                  activeStreamId === stream.id ? "border-[#57cbde] shadow-lg shadow-[#57cbde]/5" : "border-[#2d3b48]/30"
                }`}
              >
                <div className="relative flex-shrink-0 w-[100px] h-[45px] rounded-sm overflow-hidden bg-black">
                  <img src={stream.image} alt={stream.title} className="w-full h-full object-cover opacity-60" />
                  <span className="absolute top-1 left-1 bg-red-600 text-white text-[8px] font-bold px-1 rounded-sm flex items-center gap-0.5">
                    <span className="w-1 h-1 bg-white rounded-full animate-ping"></span>
                    LIVE
                  </span>
                </div>
                
                <div className="flex-1 min-w-0">
                  <h4 className="text-white text-xs font-bold truncate">{stream.title}</h4>
                  <span className="text-[#7b9ab5] text-[10px] flex items-center gap-1">
                    <Eye className="w-3 h-3 text-[#57cbde]" />
                    {stream.viewers} {language === "id" ? "Penonton" : "Viewers"}
                  </span>
                </div>

                <span className="text-[#57cbde] text-xs font-bold border border-[#57cbde]/30 px-2 py-1 rounded bg-[#57cbde]/5 group-hover:bg-[#57cbde]/20 transition-all">
                  {t("watch")}
                </span>
              </div>
            ))}
          </div>

          {/* Interactive Live Stream Modal Simulator */}
          {activeStreamId && (
            <div className="mt-4 bg-black/60 border border-[#57cbde]/30 p-3 rounded relative overflow-hidden animate-fade-in">
              <button 
                onClick={() => setActiveStreamId(null)}
                className="absolute top-2 right-2 text-white/60 hover:text-white text-sm"
              >
                &times;
              </button>
              <div className="w-full h-[150px] bg-[#16202d] rounded flex items-center justify-center relative overflow-hidden">
                {/* Simulated active stream visualizer bars */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(87,203,222,0.15)_0%,transparent_100%)]"></div>
                <div className="text-center relative z-10 p-4">
                  <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-2 animate-pulse">
                    <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                  </div>
                  <span className="text-[10px] text-[#57cbde] uppercase font-bold tracking-widest">
                    Simulating Stream Broadcast...
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
