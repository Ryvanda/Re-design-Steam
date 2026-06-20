"use client";

import React, { useState, useEffect } from "react";
import { useStore } from "@/lib/store-context";
import { Play, Pause, Settings, Trash2, ArrowUpDown } from "lucide-react";

export default function DownloadPage() {
  const { downloads, toggleDownloadStatus, clearCompletedDownloads, language, t } = useStore();
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Handle Play click
  const handlePlayGame = (gameTitle: string) => {
    setToastMessage(language === "id" ? `Menjalankan ${gameTitle}...` : `Launching ${gameTitle}...`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-6 text-[#c6d4df]">
      {/* Dynamic Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#4c7a2b] text-white px-6 py-3 rounded shadow-2xl z-[999] font-semibold flex items-center gap-2 text-sm">
          <span>🎮</span> {toastMessage}
        </div>
      )}

      {/* Sub Nav */}
      <div className="flex items-center gap-6 mb-8 text-[13px] text-white/70">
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
        <a href="/cart" className="hover:text-white">{language === "id" ? "Keranjang" : "Cart"}</a>
        <span className="text-white font-bold pb-0.5 border-b-2 border-[#1a9fff]">{t("download")}</span>
      </div>

      {/* Header Row */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-normal text-white">
            {language === "id" ? "Pengelola Unduhan" : "Download Manager"}
          </h1>
          <button className="text-[#8f98a0] hover:text-white transition-colors">
            <Settings className="w-4 h-4" />
          </button>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 bg-[#1a9fff] hover:bg-[#33b1ff] text-white px-4 py-2 rounded text-xs font-semibold transition-colors">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
            {language === "id" ? "Unduh Pilihan" : "Download Selected"}
          </button>
          <button className="flex items-center gap-2 bg-[#2d3b48] hover:bg-[#3d4d5c] border border-[#4c5461] text-[#c6d4df] px-4 py-2 rounded text-xs font-semibold transition-colors">
            <Pause className="w-3.5 h-3.5" />
            {language === "id" ? "Jeda Pilihan" : "Pause Selected"}
          </button>
          <button
            onClick={clearCompletedDownloads}
            className="flex items-center gap-2 bg-[#2d3b48] hover:bg-[#3d4d5c] border border-[#4c5461] text-[#c6d4df] px-4 py-2 rounded text-xs font-semibold transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            {language === "id" ? "Hapus Selesai" : "Clear Completed"}
          </button>
        </div>
      </div>

      {/* Download List Table */}
      <div className="space-y-0 border border-[#2d3b48]/60 rounded overflow-hidden">
        {downloads.map((item, idx) => {
          const isDownloading = item.status === "downloading";
          const isPaused = item.status === "paused";
          const isCompleted = item.status === "completed";
          const isAwaiting = item.status === "awaiting";

          let statusLabel = item.status.toUpperCase();
          let statusColor = "text-[#8f98a0]";
          if (language === "id") {
            if (isDownloading) { statusLabel = `MEMPERBARUI ${item.progress}%`; statusColor = "text-white"; }
            else if (isPaused) { statusLabel = "DITANGGUHKAN"; statusColor = "text-[#8f98a0]"; }
            else if (isCompleted) { statusLabel = "SELESAI"; statusColor = "text-[#8f98a0]"; }
            else if (isAwaiting) { statusLabel = "MENUNGGU UNDUHAN"; statusColor = "text-[#8f98a0]"; }
          } else {
            if (isDownloading) { statusLabel = `UPDATING ${item.progress}%`; statusColor = "text-white"; }
            else if (isPaused) { statusLabel = "PAUSED"; }
            else if (isCompleted) { statusLabel = "COMPLETED"; }
            else if (isAwaiting) { statusLabel = "AWAITING DOWNLOAD"; }
          }

          return (
            <div
              key={item.id}
              className={`flex items-center gap-4 p-4 ${idx % 2 === 0 ? "bg-[#171d25]" : "bg-[#1b2838]"} border-b border-[#2d3b48]/40 last:border-0 hover:bg-[#213347] transition-colors`}
            >
              {/* Drag Handle & Priority */}
              <div className="flex flex-col items-center gap-0.5 text-[#4d5d6e] w-8 flex-shrink-0">
                <ArrowUpDown className="w-3.5 h-3.5" />
                <span className="text-[10px]">{idx + 1}</span>
              </div>

              {/* Game Thumbnail */}
              <img
                src={item.image}
                alt={item.title}
                className="w-[140px] h-[65px] object-cover rounded flex-shrink-0"
              />

              {/* Game Title & Chart placeholder */}
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-bold text-sm mb-1">{item.title}</h3>
                {/* Mini chart bars for active downloads */}
                {isDownloading && (
                  <div className="flex items-end gap-0.5 h-6">
                    {[4, 7, 5, 9, 6, 8, 5, 7, 9, 6].map((h, i) => (
                      <div
                        key={i}
                        className="w-1.5 bg-[#1a9fff] rounded-sm opacity-70"
                        style={{ height: `${h * 2.5}px` }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Stats Columns */}
              <div className="flex gap-8 flex-shrink-0">
                <div className="text-center">
                  <div className="text-[10px] text-[#8f98a0] uppercase font-semibold">CURRENT</div>
                  <div className="text-white text-sm font-bold">{isDownloading ? item.currentSpeed : "0 MBps"}</div>
                </div>
                <div className="text-center">
                  <div className="text-[10px] text-[#8f98a0] uppercase font-semibold">PEAK</div>
                  <div className="text-white text-sm font-bold">{isDownloading ? "48 MBps" : "48 MBps"}</div>
                </div>
                <div className="text-center">
                  <div className="text-[10px] text-[#8f98a0] uppercase font-semibold">DISK</div>
                  <div className="text-white text-sm font-bold">{isDownloading ? item.diskSpeed : "64 MBps"}</div>
                </div>
              </div>

              {/* Progress Info */}
              <div className="w-[180px] flex-shrink-0">
                {!isCompleted ? (
                  <>
                    <div className="flex justify-between items-center mb-1">
                      <span className={`text-[10px] font-semibold ${statusColor}`}>{statusLabel}</span>
                      {isDownloading && <span className="text-[10px] text-[#8f98a0]">{item.eta}</span>}
                    </div>
                    <div className="h-1.5 bg-[#2d3b48] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ${isDownloading ? "bg-[#1a9fff]" : "bg-[#4d5d6e]"}`}
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-[#8f98a0] mt-1">
                      <span>↓ {item.downloadedSize} / {item.totalSize}</span>
                      <span>≡ {item.downloadedSize} / {item.totalSize}</span>
                    </div>
                  </>
                ) : (
                  <span className={`text-[10px] font-semibold ${statusColor}`}>{statusLabel}</span>
                )}
              </div>

              {/* Action Button */}
              <div className="flex-shrink-0 w-[100px]">
                {isCompleted ? (
                  <button
                    onClick={() => handlePlayGame(item.title)}
                    className="bg-[#4c7a2b] hover:bg-[#5a8f33] text-white font-bold px-5 py-2 rounded text-xs transition-colors flex items-center gap-1.5 w-full justify-center"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    {language === "id" ? "Mainkan" : "Play"}
                  </button>
                ) : isDownloading ? (
                  <button
                    onClick={() => toggleDownloadStatus(item.id)}
                    className="bg-[#2d3b48] hover:bg-[#3d4d5c] border border-[#4c5461] text-white font-bold px-4 py-2 rounded text-xs transition-colors flex items-center gap-1.5 w-full justify-center"
                  >
                    <Pause className="w-3.5 h-3.5" />
                    {language === "id" ? "Jeda" : "Pause"}
                  </button>
                ) : isPaused ? (
                  <button
                    onClick={() => toggleDownloadStatus(item.id)}
                    className="bg-[#1a9fff] hover:bg-[#33b1ff] text-white font-bold px-4 py-2 rounded text-xs transition-colors flex items-center gap-1.5 w-full justify-center"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    {language === "id" ? "Lanjutkan" : "Resume"}
                  </button>
                ) : (
                  <button
                    onClick={() => toggleDownloadStatus(item.id)}
                    className="bg-[#1a9fff] hover:bg-[#33b1ff] text-white font-bold px-4 py-2 rounded text-xs transition-colors flex items-center gap-1.5 w-full justify-center"
                  >
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
                    {language === "id" ? "Unduh" : "Download"}
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {downloads.length === 0 && (
          <div className="p-12 text-center text-[#8f98a0] bg-[#171d25]">
            <div className="text-3xl mb-3">📥</div>
            <p className="text-sm">{language === "id" ? "Tidak ada unduhan aktif." : "No active downloads."}</p>
          </div>
        )}
      </div>
    </div>
  );
}
