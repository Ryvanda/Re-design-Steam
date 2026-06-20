"use client";

import React, { useState, use } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store-context";
import { FEATURED_GAMES, SPECIAL_OFFERS, BROWSE_GAMES, GameData } from "@/lib/dummy-data";
import { Heart, ShoppingCart, ThumbsUp, ThumbsDown, Laptop, Cpu, Check, HelpCircle } from "lucide-react";

export default function DetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const { cart, addToCart, wishlist, addToWishlist, removeFromWishlist } = useStore();

  const allGames = [...FEATURED_GAMES, ...SPECIAL_OFFERS, ...BROWSE_GAMES];
  
  // Find game
  const game = allGames.find((g) => g.id === resolvedParams.id) || FEATURED_GAMES[0];
  const isWishlisted = wishlist.includes(game.id);

  // States
  const [activeImage, setActiveImage] = useState(game.image);
  const [activeReqTab, setActiveReqTab] = useState<"minimum" | "recommended">("minimum");

  // Mock list of thumbnails for gallery
  const thumbnails = [
    game.image,
    "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?auto=format&fit=crop&q=80&w=400"
  ];

  // Similar games (take first 3 games from allGames that are not this game)
  const similarGames = allGames.filter((g) => g.id !== game.id).slice(0, 3);

  // Add to cart helper
  const handleAddToCart = (item: any) => {
    addToCart(item);
  };

  const finalPrice = (game.price * (1 - game.discount / 100)).toFixed(2);

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-8 text-[#c6d4df]">
      {/* Breadcrumb */}
      <div className="text-[13px] text-white/50 mb-4 flex gap-2">
        <Link href="/" className="hover:text-white transition-colors">All Games</Link>
        <span>&gt;</span>
        <span className="hover:text-white transition-colors uppercase">{game.tags[0] || "RPG"}</span>
        <span>&gt;</span>
        <span className="text-white">{game.title}</span>
      </div>

      <h1 className="text-3xl font-bold text-white mb-6 tracking-wide">{game.title}</h1>

      {/* Main Grid: Media & Info */}
      <div className="flex flex-col lg:flex-row gap-8 mb-12">
        {/* Left Column: Gallery */}
        <div className="flex-[2] space-y-3 min-w-0">
          <div className="h-[280px] sm:h-[400px] bg-black rounded overflow-hidden relative border border-[#2d3b48]/40 shadow-inner">
            <img 
              src={activeImage} 
              alt={game.title} 
              className="w-full h-full object-cover animate-fade-in" 
            />
          </div>
          
          {/* Thumbnails grid */}
          <div className="flex gap-2.5 overflow-x-auto py-1">
            {thumbnails.map((thumb, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(thumb)}
                className={`w-[110px] h-[65px] rounded overflow-hidden border-2 flex-shrink-0 transition-all ${
                  activeImage === thumb 
                    ? "border-[#1a9fff] scale-[0.97]" 
                    : "border-[#2d3b48]/60 opacity-60 hover:opacity-100"
                }`}
              >
                <img src={thumb} alt="thumbnail" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Info & Specs */}
        <div className="flex-1 bg-[#182029] border border-[#2d3b48]/80 p-6 rounded flex flex-col justify-between shadow-xl">
          <div>
            <img src={game.image} alt={game.title} className="w-full h-[150px] object-cover rounded mb-4 border border-[#2d3b48]/30" />
            <p className="text-white/80 text-xs leading-relaxed mb-6 font-medium">
              {game.longDescription || "Experience this critically acclaimed action-packed title. Explore stunning landscapes, build your ultimate configuration, and battle fierce bosses in an immersive open world experience."}
            </p>

            <div className="text-[11px] space-y-2.5 border-t border-[#2d3b48]/30 pt-4 text-[#7b9ab5]">
              <div className="flex">
                <span className="w-28 uppercase font-bold tracking-wider">Recent Reviews:</span>
                <span className="text-[#66c0f4] font-semibold">{game.rating}</span>
              </div>
              <div className="flex">
                <span className="w-28 uppercase font-bold tracking-wider">All Reviews:</span>
                <span className="text-[#66c0f4] font-semibold">Very Positive (12,402 reviews)</span>
              </div>
              <div className="flex">
                <span className="w-28 uppercase font-bold tracking-wider">Release Date:</span>
                <span className="text-white/80 font-medium">{game.releaseDate}</span>
              </div>
              <div className="flex">
                <span className="w-28 uppercase font-bold tracking-wider">Developer:</span>
                <span className="text-[#66c0f4] font-semibold">FromSoftware / Sector9</span>
              </div>
              <div className="flex">
                <span className="w-28 uppercase font-bold tracking-wider">Publisher:</span>
                <span className="text-[#66c0f4] font-semibold">Nexus Publishing</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-[#2d3b48]/30">
            <span className="text-[10px] text-[#7b9ab5] uppercase font-bold tracking-wider block mb-2">Popular Tags:</span>
            <div className="flex flex-wrap gap-1.5">
              {game.tags.map((tag) => (
                <span key={tag} className="bg-[#2d3b48] text-[#c6d4df] hover:bg-[#1a9fff] hover:text-white text-[10px] px-2 py-0.5 rounded-sm transition-colors cursor-pointer">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid Bottom: Buying Actions & Specs Tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left columns: Buy Options & DLC */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Buying Card 1: Standard Edition */}
          <div className="bg-gradient-to-r from-[#1b2838] to-[#141b24] border border-[#2d3b48] p-6 rounded flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#1a9fff]/10 text-[#1a9fff] text-[9px] font-bold px-3 py-1 uppercase tracking-wider rounded-bl border-b border-l border-[#1a9fff]/20">
              Standard Edition
            </div>
            <div>
              <h2 className="text-lg text-white font-bold mb-1.5">Buy {game.title}</h2>
              <div className="flex gap-2">
                {game.os.map((os) => (
                  <span key={os} className="text-[#7b9ab5] text-[10px] uppercase font-bold border border-[#2d3b48] px-2 py-0.5 rounded bg-black/10">
                    {os}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 self-end sm:self-center bg-black/30 p-1.5 rounded overflow-hidden border border-[#2d3b48]/20">
              {game.discount > 0 ? (
                <>
                  <span className="bg-[#4c6b22] text-[#a4d007] px-2.5 py-1.5 text-xs font-bold">
                    -{game.discount}%
                  </span>
                  <div className="flex flex-col text-right px-2.5">
                    <span className="text-[#738895] line-through text-[10px]">${game.price}</span>
                    <span className="text-[#a4d007] text-xs font-bold">${finalPrice}</span>
                  </div>
                </>
              ) : (
                <span className="text-white text-xs font-bold px-4 py-2">${game.price}</span>
              )}
              <button 
                onClick={() => handleAddToCart(game)}
                className="bg-[#1a9fff] hover:bg-[#33b1ff] text-white px-5 py-2.5 rounded text-xs font-bold uppercase transition-colors"
              >
                Add to Cart
              </button>
            </div>
          </div>

          {/* Buying Card 2: Deluxe Edition */}
          <div className="bg-gradient-to-r from-[#201533] to-[#151221] border border-purple-500/20 p-6 rounded flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-purple-500/20 text-purple-400 text-[9px] font-bold px-3 py-1 uppercase tracking-wider rounded-bl border-b border-l border-purple-500/30 animate-pulse">
              Deluxe Edition
            </div>
            <div>
              <h2 className="text-lg text-white font-bold mb-1.5">{game.title} Deluxe Edition</h2>
              <p className="text-[10px] text-purple-300/80 mb-2">Includes original Digital Artbook, Soundtrack & expansion pass!</p>
              <div className="flex gap-2">
                {game.os.map((os) => (
                  <span key={os} className="text-[#7b9ab5] text-[10px] uppercase font-bold border border-[#2d3b48] px-2 py-0.5 rounded bg-black/10">
                    {os}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 self-end sm:self-center bg-black/30 p-1.5 rounded overflow-hidden border border-purple-500/20">
              <div className="flex flex-col text-right px-4 py-1">
                <span className="text-purple-300 text-xs font-bold">${(game.price * 1.3).toFixed(2)}</span>
              </div>
              <button 
                onClick={() => handleAddToCart({
                  ...game,
                  id: `${game.id}-deluxe`,
                  title: `${game.title} Deluxe Edition`,
                  price: parseFloat((game.price * 1.3).toFixed(2)),
                  discount: 0
                })}
                className="bg-purple-600 hover:bg-purple-500 text-white px-5 py-2.5 rounded text-xs font-bold uppercase transition-colors"
              >
                Add to Cart
              </button>
            </div>
          </div>

          {/* DLC Expansion content section */}
          {game.dlcs && game.dlcs.length > 0 && (
            <div className="bg-[#182029] border border-[#2d3b48]/80 rounded p-5 shadow-md">
              <h3 className="text-white text-xs font-bold uppercase tracking-wider mb-4 pb-2 border-b border-[#2d3b48]/40">
                DLC Expansion content for this game
              </h3>
              <div className="divide-y divide-[#2d3b48]/30 space-y-3">
                {game.dlcs.map((dlc) => (
                  <div key={dlc.id} className="flex justify-between items-center py-2.5 first:pt-0 last:pb-0">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-[#1a9fff]/10 border border-[#1a9fff]/30 rounded flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 text-[#1a9fff]" />
                      </div>
                      <span className="text-[#c6d4df] text-xs font-semibold">{dlc.title}</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      {dlc.discount && dlc.discount > 0 ? (
                        <div className="flex items-center gap-1.5">
                          <span className="bg-[#4c6b22] text-[#a4d007] px-1 text-[9px] font-bold">-{dlc.discount}%</span>
                          <span className="text-white font-bold">${(dlc.price * (1 - dlc.discount / 100)).toFixed(2)}</span>
                        </div>
                      ) : (
                        <span className="text-white font-bold">${dlc.price}</span>
                      )}
                      
                      <button 
                        onClick={() => handleAddToCart({
                          id: dlc.id,
                          title: dlc.title,
                          price: dlc.price,
                          discount: dlc.discount || 0,
                          image: game.image,
                          tags: [],
                          os: ["windows"]
                        })}
                        className="bg-[#2d3b48] hover:bg-[#364655] text-white px-3 py-1 rounded text-[10px] font-bold transition-all"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* User Reviews Section */}
          <div className="bg-[#182029] border border-[#2d3b48]/80 rounded p-6 shadow-md">
            <h3 className="text-white text-xs font-bold uppercase tracking-wider mb-6 pb-2 border-b border-[#2d3b48]/40">
              Customer Reviews
            </h3>
            
            <div className="space-y-4">
              {[
                { author: "TarnishedOne", recommended: true, date: "October 22", text: "Masterpiece. The exploration is second to none, bosses are challenging but epic. Highly recommended!" },
                { author: "HardcoreGamerX", recommended: true, date: "October 18", text: "FromSoftware does it again. Absolutely blew me away. 150 hours in and still finding secrets." },
                { author: "CasualGuy", recommended: false, date: "October 15", text: "Visually beautiful but the difficulty spikes are just frustrating for casual play. Couldn't get past first major boss." }
              ].map((rev, idx) => (
                <div key={idx} className="bg-[#1e2832] border border-[#2d3b48]/50 p-4 rounded flex gap-4">
                  <div className="flex-shrink-0 text-center w-12 border-r border-[#2d3b48]/30 pr-4">
                    {rev.recommended ? (
                      <ThumbsUp className="w-6 h-6 text-[#a4d007] mx-auto" />
                    ) : (
                      <ThumbsDown className="w-6 h-6 text-red-500 mx-auto" />
                    )}
                    <span className="text-[9px] text-[#7b9ab5] block mt-1.5 uppercase font-bold">
                      {rev.recommended ? "Yes" : "No"}
                    </span>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-white text-xs font-bold">{rev.author}</span>
                      <span className="text-[#7b9ab5] text-[10px]">{rev.date}</span>
                    </div>
                    <p className="text-white/70 text-xs leading-relaxed">
                      {rev.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Specs Tabs & Similar games */}
        <div className="space-y-6">
          {/* Wishlist management quick button */}
          <button 
            onClick={() => isWishlisted ? removeFromWishlist(game.id) : addToWishlist(game.id)}
            className={`w-full py-3 px-4 rounded text-xs font-bold flex items-center justify-center gap-2 border transition-all ${
              isWishlisted 
                ? "bg-red-500/10 border-red-500 text-red-500 hover:bg-red-500/20" 
                : "bg-[#182029] border-[#2d3b48] hover:border-white text-white"
            }`}
          >
            <Heart className="w-4 h-4" fill={isWishlisted ? "currentColor" : "none"} />
            {isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
          </button>

          {/* System Requirements Tabs */}
          <div className="bg-[#182029] border border-[#2d3b48]/80 rounded p-5 shadow-md">
            <h3 className="text-white text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <Laptop className="w-4 h-4 text-[#1a9fff]" />
              System Requirements
            </h3>
            
            {/* Tabs header */}
            <div className="flex border-b border-[#2d3b48]/30 mb-4">
              <button
                onClick={() => setActiveReqTab("minimum")}
                className={`flex-1 py-1.5 text-xs font-bold uppercase border-b-2 transition-all ${
                  activeReqTab === "minimum" 
                    ? "border-[#1a9fff] text-white" 
                    : "border-transparent text-[#7b9ab5] hover:text-white"
                }`}
              >
                Minimum
              </button>
              <button
                onClick={() => setActiveReqTab("recommended")}
                className={`flex-1 py-1.5 text-xs font-bold uppercase border-b-2 transition-all ${
                  activeReqTab === "recommended" 
                    ? "border-[#1a9fff] text-white" 
                    : "border-transparent text-[#7b9ab5] hover:text-white"
                }`}
              >
                Recommended
              </button>
            </div>

            {/* Spec details */}
            <div className="space-y-3.5 text-xs leading-relaxed text-white/80">
              {activeReqTab === "minimum" ? (
                <>
                  <div>
                    <span className="text-[10px] text-[#7b9ab5] uppercase font-bold tracking-wider block mb-0.5">OS</span>
                    <span>Windows 10 (64-bit)</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#7b9ab5] uppercase font-bold tracking-wider block mb-0.5">Processor</span>
                    <span>Intel Core i5-8400 or AMD Ryzen 3 3300X</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#7b9ab5] uppercase font-bold tracking-wider block mb-0.5">Memory</span>
                    <span>12 GB RAM</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#7b9ab5] uppercase font-bold tracking-wider block mb-0.5">Graphics</span>
                    <span>NVIDIA GTX 1060 3GB or AMD Radeon RX 580 4GB</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#7b9ab5] uppercase font-bold tracking-wider block mb-0.5">Storage</span>
                    <span>60 GB available space</span>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <span className="text-[10px] text-[#7b9ab5] uppercase font-bold tracking-wider block mb-0.5">OS</span>
                    <span>Windows 11 (64-bit)</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#7b9ab5] uppercase font-bold tracking-wider block mb-0.5">Processor</span>
                    <span>Intel Core i7-8700K or AMD Ryzen 5 3600X</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#7b9ab5] uppercase font-bold tracking-wider block mb-0.5">Memory</span>
                    <span>16 GB RAM</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#7b9ab5] uppercase font-bold tracking-wider block mb-0.5">Graphics</span>
                    <span>NVIDIA GTX 1070 8GB or AMD Radeon RX Vega 56 8GB</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#7b9ab5] uppercase font-bold tracking-wider block mb-0.5">Storage</span>
                    <span>60 GB SSD storage</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Similar Games widget */}
          <div className="bg-[#182029] border border-[#2d3b48]/80 rounded p-5 shadow-md">
            <h3 className="text-white text-xs font-bold uppercase tracking-wider mb-4">
              More Like This
            </h3>
            <div className="space-y-3">
              {similarGames.map((sim) => (
                <Link 
                  key={sim.id} 
                  href={`/detail/${sim.id}`}
                  className="flex gap-3 hover:bg-[#202935] p-1.5 rounded transition-all group"
                >
                  <img src={sim.image} alt={sim.title} className="w-[80px] h-[40px] object-cover rounded-sm" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white text-xs font-bold truncate group-hover:text-[#1a9fff]">{sim.title}</h4>
                    <div className="flex items-center gap-1.5 mt-0.5 text-[10px]">
                      {sim.discount > 0 ? (
                        <>
                          <span className="bg-[#4c6b22] text-[#a4d007] px-1 rounded-sm">-{sim.discount}%</span>
                          <span className="text-[#a4d007] font-semibold">${(sim.price * (1 - sim.discount / 100)).toFixed(2)}</span>
                        </>
                      ) : (
                        <span className="text-white">${sim.price}</span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

