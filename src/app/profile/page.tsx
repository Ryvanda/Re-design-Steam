"use client";

import React, { useState } from "react";
import { useStore } from "@/lib/store-context";
import { ArrowLeft, Menu, Edit2 } from "lucide-react";
import Link from "next/link";

interface WallComment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  date: string;
}

export default function ProfilePage() {
  const { profile, language, t } = useStore();
  const [commentInput, setCommentInput] = useState("");
  const [wallComments, setWallComments] = useState<WallComment[]>([
    {
      id: "comment-1",
      author: "Nick*2345",
      avatar: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=80&q=80",
      text: "Nice clutch in the tournament yesterday! Let's duo again soon.",
      date: "Jun 18, 2026"
    },
    {
      id: "comment-2",
      author: "Nick*3456",
      avatar: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=80&q=80",
      text: "Did you buy the new Elden Ring expansion yet? The final boss is brutal.",
      date: "Jun 16, 2026"
    }
  ]);

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    const newComment: WallComment = {
      id: `comment-${Date.now()}`,
      author: profile.nickname,
      avatar: profile.avatar,
      text: commentInput,
      date: "Just now"
    };
    setWallComments((prev) => [newComment, ...prev]);
    setCommentInput("");
  };

  return (
    <div className="min-h-screen bg-[#0a0d13] text-[#c6d4df] font-mono pb-12">
      {/* Header bar - matching Profile(3).png */}
      <div className="max-w-[1240px] mx-auto px-4 pt-6 pb-2">
        <div className="flex items-center justify-between pb-4">
          <Link href="/" className="flex items-center gap-3 text-white hover:text-[#1a9fff] transition-colors">
            <ArrowLeft className="w-6 h-6 stroke-[2.5]" />
            <span className="text-xl font-bold tracking-widest uppercase">PROFILE</span>
          </Link>
          <button className="text-white hover:text-[#1a9fff] transition-colors">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-4">
        {/* Banner Section — Glitchy violet cyberpunk bg */}
        <div
          className="relative overflow-hidden border border-[#2d3b48]/60 rounded-sm mb-6 flex flex-col md:flex-row gap-6 items-center md:items-start p-6"
          style={{
            background: "linear-gradient(135deg, #1b0a3a 0%, #080312 50%, #1e053a 100%)",
            minHeight: "260px"
          }}
        >
          {/* Cyberpunk glitchy background art overlay */}
          <div
            className="absolute inset-0 opacity-40 mix-blend-screen pointer-events-none"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1400&q=80')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "hue-rotate(240deg) saturate(1.5)"
            }}
          />

          {/* Left Column: Avatar & Level Capsule */}
          <div className="relative flex flex-col items-center flex-shrink-0 z-10">
            <div className="w-[150px] h-[150px] bg-black border border-[#2d3b48]/60 flex items-center justify-center relative">
              {/* Sleeping Cat Pixel Art SVG */}
              <svg viewBox="0 0 64 64" className="w-32 h-32 text-white/80 fill-none stroke-current" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                {/* Body and head outline */}
                <path d="M 16 36 L 20 36 M 20 32 L 28 32 M 28 28 L 44 28 M 44 32 L 48 32 M 48 36 L 52 36" />
                <path d="M 16 36 L 16 44 M 52 36 L 52 44" />
                <path d="M 16 44 L 52 44" />
                {/* Ears */}
                <path d="M 20 32 L 20 26 L 24 26 L 24 28" />
                <path d="M 28 28 L 28 24 L 32 24 L 32 28" />
                {/* Sleeping eyes */}
                <path d="M 22 30 L 23 30 M 26 30 L 27 30" />
                {/* Zzz's */}
                <path d="M 38 18 L 42 18 L 38 22 L 42 22" />
                <path d="M 44 10 L 48 10 L 44 14 L 48 14" />
                <path d="M 50 3 L 54 3 L 50 7 L 54 7" />
              </svg>
            </div>
            {/* Level capsule */}
            <div className="mt-3 bg-black/80 border border-[#2d3b48] text-white font-bold px-8 py-1 text-xs rounded-full uppercase tracking-wider text-center">
              LEVEL 10
            </div>
          </div>

          {/* Right Column: Identity details */}
          <div className="relative z-10 flex-1 space-y-3 w-full max-w-2xl">
            {/* Nickname Row */}
            <div className="flex items-center justify-between bg-black/80 border border-[#2d3b48] px-4 py-2 text-white text-base font-bold tracking-wide">
              <span>{profile.nickname || "Nickname*1234"}</span>
              <button className="text-white/60 hover:text-white">
                <Edit2 className="w-4 h-4" />
              </button>
            </div>

            {/* Bio Box */}
            <div className="bg-black/80 border border-[#2d3b48] p-4 text-white text-xs leading-relaxed min-h-[90px]">
              {profile.bio || "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."}
            </div>

            {/* Currently Online Bar */}
            <div className="bg-black/80 border border-green-500 text-green-500 font-bold py-1.5 text-xs tracking-widest uppercase text-center rounded-full">
              CURRENTLY ONLINE
            </div>
          </div>

          {/* Edit icon in bottom right */}
          <button className="absolute bottom-4 right-4 bg-black/60 border border-[#2d3b48] p-2 hover:bg-black/80 text-white rounded">
            <Edit2 className="w-4 h-4" />
          </button>
        </div>

        {/* 3-Column main content layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Left/Center Columns: Recent Activity & Comments (col-span-2) */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Recent Activity */}
            <div className="bg-transparent space-y-3">
              {/* Activity Header */}
              <div className="flex justify-between items-center bg-[#0d121b] border border-[#2d3b48]/60 px-4 py-2.5 rounded-sm">
                <span className="text-white text-xs font-bold uppercase tracking-wider">RECENT ACTIVITY</span>
                <span className="bg-black border border-[#2d3b48] text-white text-[10px] px-3 py-1 rounded-full">
                  15.6 hours past 2 weeks
                </span>
              </div>

              {/* Activity Items */}
              <div className="space-y-3">
                {[
                  { title: "Five Nights At Freddy's", img: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/319510/header.jpg" },
                  { title: "Five Nights At Freddy's 2", img: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/319510/header.jpg" },
                  { title: "Five Nights At Freddy's 3", img: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/319510/header.jpg" }
                ].map((game, idx) => (
                  <div key={idx} className="bg-black/40 border border-[#2d3b48]/40 p-3 rounded flex flex-col sm:flex-row items-center gap-4">
                    {/* Game banner/thumbnail */}
                    <div className="w-[120px] h-[55px] flex-shrink-0 relative overflow-hidden border border-[#2d3b48]">
                      <img src={game.img} alt={game.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/10 flex items-center justify-center text-[8px] font-bold text-center text-white p-1">
                        Five Nights at Freddy's
                      </div>
                    </div>

                    {/* Game play statistics */}
                    <div className="flex-1 w-full min-w-0">
                      <div className="flex justify-between items-start mb-2 gap-2">
                        <h4 className="text-white text-xs font-bold truncate">{game.title}</h4>
                        <span className="bg-[#2a303b] text-white text-[9px] px-2 py-0.5 rounded-full whitespace-nowrap">
                          7.3 hrs on record / last played on 10 Apr
                        </span>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-[9px] text-[#8f98a0]">
                          <span>Achievement Progress 0 of 10</span>
                          <span>0%</span>
                        </div>
                        <div className="h-1.5 bg-[#1e2330] rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-500" style={{ width: "0%" }} />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Comments Widget */}
            <div className="bg-transparent space-y-3">
              <div className="flex justify-between items-center bg-[#0d121b] border border-[#2d3b48]/60 px-4 py-2.5 rounded-sm">
                <span className="text-white text-xs font-bold uppercase tracking-wider">Comments</span>
                <a href="#" className="text-[#1a9fff] hover:underline text-[10px]">Subscribe to thread</a>
              </div>

              {/* Comment submission form */}
              <form onSubmit={handlePostComment} className="flex gap-3 items-center bg-[#0d121b] border border-[#2d3b48]/60 p-3 rounded">
                <div className="w-8 h-8 bg-black border border-[#2d3b48]/80 flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 64 64" className="w-6 h-6 text-white/60 fill-none stroke-current" strokeWidth="1.5">
                    <path d="M 16 36 L 20 36 M 20 32 L 28 32 M 28 28 L 44 28 M 44 32 L 48 32 M 48 36 L 52 36" />
                    <path d="M 16 44 L 52 44" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Add a comment"
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  className="flex-1 bg-[#1a2333]/60 text-white text-xs outline-none px-3 py-2 border border-[#2d3b48]/60 rounded focus:border-[#1a9fff] font-mono"
                />
              </form>

              {/* Comments display */}
              <div className="space-y-2">
                {wallComments.map((com) => (
                  <div key={com.id} className="flex gap-3 p-3 bg-black/20 border border-[#2d3b48]/30 rounded">
                    <img src={com.avatar} alt={com.author} className="w-8 h-8 rounded-full object-cover border border-[#2d3b48]/60" />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[#1a9fff] text-xs font-semibold">{com.author}</span>
                        <span className="text-[#8f98a0] text-[9px]">{com.date}</span>
                      </div>
                      <p className="text-[#c6d4df] text-xs leading-relaxed font-sans">{com.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Badges & Section Buttons */}
          <div className="lg:col-span-1 space-y-4">
            
            {/* Badges Box */}
            <div className="bg-[#0c1017] border border-[#2d3b48]/60 p-4 rounded">
              <h3 className="text-white text-xs font-bold uppercase tracking-wider mb-4 pb-2 border-b border-[#2d3b48]/40">
                Badges
              </h3>
              <div className="flex gap-3 justify-center">
                {/* Red/pink steam badge */}
                <div className="w-12 h-12 rounded flex items-center justify-center text-xl bg-[#631e38] border border-pink-500/30" title="Steam 2025">
                  🌸
                </div>
                {/* Teal steam badge */}
                <div className="w-12 h-12 rounded flex items-center justify-center text-xl bg-[#1e5863] border border-teal-500/30" title="Steam 2024">
                  🍀
                </div>
                {/* Dark 50+ badge */}
                <div className="w-12 h-12 rounded flex items-center justify-center text-xs font-black bg-[#2d3b48] border border-[#3d4d5c] text-white">
                  50+
                </div>
              </div>
            </div>

            {/* Navigation pills */}
            <div className="flex flex-col gap-2">
              {[
                "Games",
                "Inventory",
                "Screenshots",
                "Videos",
                "Workshop Items",
                "Reviews",
                "Guides",
                "Artwork"
              ].map((label) => (
                <a
                  key={label}
                  href="#"
                  className="bg-[#0c1017] hover:bg-[#1a2333] border border-[#2d3b48]/60 hover:border-purple-500/40 py-2.5 px-4 rounded text-[#c6d4df] hover:text-white transition-all text-xs font-bold tracking-wide"
                >
                  {label}
                </a>
              ))}
            </div>

          </div>

          {/* Friends Widget */}
          <div className="lg:col-span-1">
            <div className="bg-[#0c1017] border border-[#2d3b48]/60 p-4 rounded">
              <h3 className="text-white text-xs font-bold uppercase tracking-wider mb-4 pb-2 border-b border-[#2d3b48]/40">
                Friends
              </h3>
              <div className="space-y-4">
                {[
                  { name: "Nick*2345", status: "Online", avatar: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=80&q=80", color: "text-[#4ade80]" },
                  { name: "Nick*3456", status: "Online", avatar: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=80&q=80", color: "text-[#4ade80]" },
                  { name: "Nick*4567", status: "Last Online 1d ago", avatar: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=80&q=80", color: "text-[#8f98a0]" }
                ].map((friend, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <img
                      src={friend.avatar}
                      alt={friend.name}
                      className="w-10 h-10 rounded object-cover border border-[#2d3b48]/60"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="text-white text-xs font-semibold block truncate">{friend.name}</span>
                      <span className={`text-[10px] block ${friend.color}`}>
                        {friend.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
