"use client";

import React from "react";
import Link from "next/link";
import { useStore } from "@/lib/store-context";
import { Trash2, Heart, ShoppingBag } from "lucide-react";
import { FEATURED_GAMES } from "@/lib/dummy-data";

export default function CartPage() {
  const { cart, removeFromCart, addToCart, language, t } = useStore();

  const estimatedTotal = cart.reduce((total, item) => {
    const finalPrice = item.price * (1 - item.discount / 100);
    return total + finalPrice;
  }, 0);

  const dlcGames = FEATURED_GAMES.slice(0, 2);

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-6 text-[#c6d4df]">
      {/* Sub Nav */}
      <div className="flex items-center gap-6 mb-6 text-[13px] text-white/70">
        <div className="relative">
          <input
            type="text"
            placeholder={t("search_store")}
            className="bg-[#316282]/30 text-white pl-9 pr-4 py-1.5 rounded-sm border border-transparent focus:border-[#1a9fff] outline-none w-[200px]"
          />
          <svg className="w-4 h-4 absolute left-2.5 top-2 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <a href="/" className="hover:text-white">{t("discover")}</a>
        <a href="/browse" className="hover:text-white">{language === "id" ? "Telusuri" : "Browse"}</a>
        <a href="/news" className="hover:text-white">{language === "id" ? "Berita" : "News"}</a>
        <a href="/wishlist" className="hover:text-white">Wishlist</a>
        <span className="text-white font-bold pb-0.5 border-b-2 border-[#1a9fff]">{language === "id" ? "Keranjang" : "Cart"}</span>
        <a href="/download" className="hover:text-white">{t("download")}</a>
      </div>

      <h1 className="text-2xl font-normal text-white mb-4">{t("shopping_cart")}</h1>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Main Cart Area */}
        <div className="flex-1">
          {/* Cart Items */}
          <div className="space-y-0 border border-[#2d3b48]/50 rounded overflow-hidden mb-0">
            {cart.map((item) => {
              const finalPrice = (item.price * (1 - item.discount / 100)).toFixed(2);
              return (
                <div
                  key={item.cartId}
                  className="flex items-center gap-4 px-4 py-4 bg-[#1b2838] border-b border-[#2d3b48]/40 last:border-0 hover:bg-[#213347] transition-colors"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-[128px] h-[48px] object-cover rounded flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white text-sm font-semibold">{item.title}</h3>
                    <span className="text-[#8f98a0] text-xs">⊞ Windows</span>
                  </div>
                  <div className="flex items-center gap-4">
                    {item.discount > 0 ? (
                      <div className="text-right">
                        <div className="text-[#738895] line-through text-xs">${item.price}</div>
                        <div className="text-[#a4d007] text-sm font-bold">${finalPrice}</div>
                      </div>
                    ) : (
                      <div className="text-white text-sm font-bold">${item.price}</div>
                    )}
                    <button
                      onClick={() => removeFromCart(item.cartId)}
                      className="text-[#67707b] hover:text-red-500 transition-colors p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}

            {cart.length === 0 && (
              <div className="py-16 text-center text-[#7b9ab5] bg-[#1b2838]">
                <ShoppingBag className="w-10 h-10 text-[#2d3b48] mx-auto mb-3" />
                <p className="text-sm">{language === "id" ? "Keranjang belanja Anda kosong." : "Your shopping cart is empty."}</p>
                <Link href="/" className="text-[#1a9fff] hover:underline text-xs mt-2 inline-block">
                  {language === "id" ? "Beli beberapa game" : "Go shop for games"}
                </Link>
              </div>
            )}
          </div>

          {/* Estimated Total Section */}
          <div className="bg-[#1b2838] border border-[#2d3b48]/50 rounded mt-0">
            <div className="px-6 py-5">
              <div className="flex justify-between items-center mb-6">
                <span className="text-white text-base">
                  {t("estimated_total")} <span className="text-[#8f98a0] text-sm ml-1">{cart.length}</span>
                </span>
                <span className="text-white text-2xl font-bold">${estimatedTotal.toFixed(2)}</span>
              </div>

              <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-4 border-t border-[#2d3b48]/40">
                <Link
                  href="/"
                  className="bg-[#2d3b48] hover:bg-[#3d4d5c] border border-[#4c5461] text-[#c6d4df] px-5 py-2 rounded text-sm font-medium transition-colors"
                >
                  {t("continue_shopping")}
                </Link>
                <div className="flex gap-3">
                  <button
                    disabled={cart.length === 0}
                    className="bg-[#3b5a96] hover:bg-[#4b71b8] disabled:opacity-40 text-white px-5 py-2 rounded text-sm font-medium transition-colors"
                  >
                    {t("purchase_as_gift")}
                  </button>
                  <button
                    disabled={cart.length === 0}
                    className="bg-[#1a9fff] hover:bg-[#33b1ff] disabled:opacity-40 text-white px-5 py-2 rounded text-sm font-medium transition-colors"
                  >
                    {t("purchase_for_myself")}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* DLC Sidebar */}
        <div className="w-full lg:w-[280px] flex-shrink-0">
          <h3 className="text-white text-sm font-semibold mb-3">
            {t("recommended_dlcs")}
          </h3>
          <div className="space-y-4">
            {dlcGames.map((game) => {
              const discount = 34;
              const originalPrice = game.price;
              const finalPrice = (originalPrice * (1 - discount / 100)).toFixed(2);

              return (
                <div key={game.id} className="bg-[#1b2838] border border-[#2d3b48]/60 rounded overflow-hidden hover:border-[#4d5d6e] transition-colors">
                  <div className="relative">
                    <img src={game.image} alt={game.title} className="w-full h-[120px] object-cover" />
                    <button className="absolute top-2 right-2 text-[#8f98a0] hover:text-white bg-black/50 p-1.5 rounded transition-colors">
                      <Heart className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="p-3">
                    <h4 className="text-white text-sm font-semibold mb-3">{game.title}</h4>
                    <div className="flex items-center justify-between">
                      <span className="text-[#8f98a0] text-xs">⊞</span>
                      <div className="flex items-center gap-2">
                        <span className="bg-[#4c6b22] text-[#a4d007] px-2 py-0.5 text-xs font-bold">-{discount}%</span>
                        <div className="text-right">
                          <div className="text-[#738895] line-through text-[10px]">${originalPrice}</div>
                          <div className="text-[#a4d007] text-xs font-bold">${finalPrice}</div>
                        </div>
                        <button
                          onClick={() => addToCart({ ...game, discount })}
                          className="bg-[#1a9fff] hover:bg-[#33b1ff] text-white px-3 py-1.5 rounded text-xs font-semibold transition-colors"
                        >
                          {language === "id" ? "Tambah ke Keranjang" : "Add to Cart"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
