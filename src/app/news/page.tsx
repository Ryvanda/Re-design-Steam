"use client";

import React, { useState } from "react";

interface NewsItem {
  id: string;
  category: "EVENT" | "ANNOUNCEMENT" | "PATCH NOTES" | "COMMUNITY" | "SECURITY";
  dateOrTime: string;
  title: string;
  subtitle: string;
  image?: string;
  views?: string;
  comments?: number;
  linkText?: string;
}

export default function NewsPage() {
  const [activeTab, setActiveTab] = useState<"ALL" | "UPDATES" | "EVENTS" | "COMMUNITY">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const newsFeed: NewsItem[] = [
    {
      id: "news-1",
      category: "EVENT",
      dateOrTime: "2 HOURS AGO",
      title: "World Championship 2023: Group Stages Begin Tomorrow",
      subtitle: "Witness the 16 best teams in the world compete for a record-breaking prize pool. Exclusive in-game drops and digital badges...",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400", // Gaming setup
      views: "12.4k"
    },
    {
      id: "news-2",
      category: "ANNOUNCEMENT",
      dateOrTime: "OCT 22",
      title: "Developer Diary: Reimagining the Support Role",
      subtitle: "Lead combat designer Alex Rivers discusses the upcoming balance changes aimed at making utility play more rewarding for solo...",
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=400", // Gaming keyboard setup
      comments: 402
    },
    {
      id: "news-3",
      category: "PATCH NOTES",
      dateOrTime: "OCT 21",
      title: "Hotfix 1.0.4: Server Stability Improvements",
      subtitle: "Addressed several critical issues regarding cross-platform matchmaking and rare inventory desync errors during peak hours.",
      linkText: "VIEW FULL LIST"
    },
    {
      id: "news-4",
      category: "COMMUNITY",
      dateOrTime: "OCT 20",
      title: "Fan Art Showcase: Spirits of the Nexus",
      subtitle: "Celebrating our incredibly talented community! Check out this month's top 10 community creations curated by the dev team.",
      linkText: "EXPLORE GALLERY"
    },
    {
      id: "news-5",
      category: "SECURITY",
      dateOrTime: "OCT 19",
      title: "Anti-Cheat Update: Wave 12 Complete",
      subtitle: "Our commitment to fair play continues. Over 15,000 accounts have been flagged and removed for 3rd party software violations.",
      linkText: "LEARN MORE"
    }
  ];

  // Filter logic
  const filteredFeed = newsFeed.filter((item) => {
    // Tab filter
    if (activeTab === "UPDATES" && item.category !== "PATCH NOTES" && item.category !== "SECURITY") return false;
    if (activeTab === "EVENTS" && item.category !== "EVENT") return false;
    if (activeTab === "COMMUNITY" && item.category !== "COMMUNITY" && item.category !== "ANNOUNCEMENT") return false;

    // Search filter
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      return (
        item.title.toLowerCase().includes(query) ||
        item.subtitle.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    }
    return true;
  });

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-8 text-[#c6d4df]">
      {/* Sub Nav */}
      <div className="flex items-center gap-6 mb-8 text-[13px] text-white/70">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search Store" 
            className="bg-[#316282]/30 text-white pl-10 pr-4 py-1.5 rounded-sm border border-transparent focus:border-[#1a9fff] focus:bg-[#316282]/50 outline-none w-[220px]"
          />
        </div>
        <a href="/" className="hover:text-white">Discover</a>
        <a href="/browse" className="hover:text-white">Browse</a>
        <span className="text-white font-bold pb-0.5 border-b-2 border-[#1a9fff]">News</span>
        <a href="/wishlist" className="hover:text-white">Wishlist</a>
        <a href="/cart" className="hover:text-white">Cart</a>
        <a href="/download" className="hover:text-white">Download</a>
      </div>

      {/* Hero Banner Section */}
      <div 
        className="relative overflow-hidden rounded-md border border-[#2d3b48] h-[360px] md:h-[400px] mb-8"
        style={{
          background: "linear-gradient(180deg, rgba(23, 29, 37, 0.4) 0%, #0d1218 100%)"
        }}
      >
        {/* Banner image background placeholder */}
        <div className="absolute inset-0 bg-[url('https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1091500/library_hero.jpg')] bg-cover bg-center opacity-30"></div>
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e14] via-[#0b0e14]/70 to-transparent"></div>

        <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="max-w-[70%]">
            <span className="bg-[#1a9fff] text-white text-[10px] font-bold px-2 py-1 uppercase rounded-sm mb-4 inline-block tracking-wider">
              MAJOR UPDATE
            </span>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Neon Protocol: The Zenith expansion is now live
            </h1>
            <p className="text-white/80 text-sm leading-relaxed max-w-2xl hidden md:block">
              Dive into the sprawling undercity of Sector 7. Featuring 12 new narrative missions, a complete rework of the cybernetic enhancement system, and the limited-time 'Circuit' challenges.
            </p>
          </div>
          
          <div className="flex items-center gap-6 self-start md:self-end">
            <button className="bg-[#1a9fff] hover:bg-[#33b1ff] text-white px-6 py-2.5 rounded text-sm font-semibold flex items-center gap-2 transition-colors">
              READ FULL PATCH NOTES &rarr;
            </button>
            <span className="text-[#8f98a0] text-xs uppercase font-medium">OCTOBER 24, 2023</span>
          </div>
        </div>
      </div>

      {/* Tabs and Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2d3b48]/60 pb-4 mb-8">
        <div className="flex items-center gap-2 overflow-x-auto py-1">
          {[
            { id: "ALL", label: "ALL NEWS" },
            { id: "UPDATES", label: "UPDATES" },
            { id: "EVENTS", label: "EVENTS" },
            { id: "COMMUNITY", label: "COMMUNITY" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap ${
                activeTab === tab.id 
                  ? "bg-[#1a9fff] text-white" 
                  : "bg-[#1e2832] text-[#8f98a0] hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="Search news..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-[#182029] text-white border border-[#2d3b48] rounded px-4 py-2 text-xs outline-none focus:border-[#1a9fff] w-full sm:w-[220px]"
          />
        </div>
      </div>

      {/* News Feed Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {filteredFeed.map((item) => (
          <div 
            key={item.id} 
            className="bg-[#182029] border border-[#2d3b48]/80 rounded overflow-hidden flex flex-col justify-between hover:border-[#1a9fff]/30 transition-all"
          >
            {item.image && (
              <div className="h-[200px] overflow-hidden relative">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" 
                />
              </div>
            )}
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[#a4d007] text-[10px] font-bold uppercase tracking-wider border border-[#a4d007]/30 px-2 py-0.5 rounded bg-[#a4d007]/5">
                    {item.category}
                  </span>
                  <span className="text-[#7b9ab5] text-[10px] font-semibold">{item.dateOrTime}</span>
                </div>
                <h3 className="text-white text-lg font-bold mb-2 hover:text-[#1a9fff] cursor-pointer transition-colors">
                  {item.title}
                </h3>
                <p className="text-white/60 text-xs leading-relaxed mb-4">
                  {item.subtitle}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-[#2d3b48]/30 pt-4 mt-auto">
                {item.views && (
                  <span className="text-[#7b9ab5] text-[11px] flex items-center gap-1.5">
                    👁 {item.views} views
                  </span>
                )}
                {item.comments !== undefined && (
                  <span className="text-[#7b9ab5] text-[11px] flex items-center gap-1.5">
                    💬 {item.comments} comments
                  </span>
                )}
                {item.linkText && (
                  <button className="text-[#1a9fff] hover:text-[#33b1ff] text-xs font-semibold transition-colors">
                    {item.linkText} &rarr;
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {filteredFeed.length === 0 && (
          <div className="col-span-full py-16 text-center text-[#7b9ab5]">
            No news matches your search or filters.
          </div>
        )}
      </div>

      {/* Insider Access Section */}
      <div 
        className="bg-gradient-to-r from-[#172535] to-[#0d1218] border border-[#2d3b48] p-8 md:p-10 rounded-md flex flex-col md:flex-row justify-between items-center gap-6"
      >
        <div className="max-w-[70%]">
          <span className="text-[#1a9fff] text-[10px] font-bold uppercase tracking-widest block mb-2">
            INSIDER ACCESS
          </span>
          <h2 className="text-white text-2xl font-bold mb-3">SteamWorks SDK Update 2.5</h2>
          <p className="text-white/60 text-xs leading-relaxed">
            A massive update for developers. We're introducing new tools for localized matchmaking, advanced telemetry pipelines, and improved Steam Deck compatibility verification workflows.
          </p>
        </div>
        <button className="bg-transparent hover:bg-white/5 border border-white/20 hover:border-white/50 text-white px-6 py-3 rounded text-xs font-semibold transition-all whitespace-nowrap self-start md:self-center">
          VISIT DEVELOPER HUB
        </button>
      </div>
    </div>
  );
}
