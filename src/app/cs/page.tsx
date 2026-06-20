"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store-context";
import { Send, User, MessageSquare, AlertCircle } from "lucide-react";

export default function CsPage() {
  const { profile, language, t } = useStore();
  const [category, setCategory] = useState("games");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [email, setEmail] = useState("");
  
  // Ticket States
  const [submittedTicket, setSubmittedTicket] = useState<any | null>(null);
  const [agentMessages, setAgentMessages] = useState<Array<{ sender: "user" | "agent"; text: string; time: string }>>([
    { 
      sender: "agent", 
      text: language === "id" 
        ? "Halo! Nama saya Alex dari Dukungan Steam. Saya sedang meninjau detail tiket Anda sekarang. Ada yang bisa saya bantu hari ini?" 
        : "Hello! My name is Alex from Steam Support. I am reviewing your ticket details now. How can I help you today?", 
      time: "Just now" 
    }
  ]);
  const [chatInput, setChatInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !description.trim()) return;

    // Generate a random ticket reference number
    const refNum = "HT-" + Math.floor(100000 + Math.random() * 900000);
    setSubmittedTicket({
      ref: refNum,
      category,
      subject,
      description,
      status: "OPEN",
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    });
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setAgentMessages((prev) => [...prev, { sender: "user", text: userMsg, time: "Just now" }]);
    setChatInput("");

    // Simulate Agent Reply after 2 seconds
    setTimeout(() => {
      let replyText = language === "id"
        ? "Terima kasih atas pembaruannya. Saya telah mencatat hal ini untuk insinyur kami. Mari kita lihat apa yang bisa kami lakukan."
        : "Thank you for the update. I have logged this to our engineers. Let me see what we can do about this.";
        
      if (userMsg.toLowerCase().includes("refund")) {
        replyText = language === "id"
          ? "Saya melihat permintaan pengembalian dana Anda. Saya sedang memeriksa kelayakan berdasarkan tanggal pembelian dan batas waktu bermain. Mohon tunggu sebentar."
          : "I see your refund request. I am checking the eligibility based on purchase date and playtime limits. One moment, please.";
      } else if (category === "hardware" || userMsg.toLowerCase().includes("deck")) {
        replyText = language === "id"
          ? "Untuk pemecahan masalah perangkat keras, dapatkah Anda mengonfirmasi jika Anda telah menahan tombol Daya selama 12 detik untuk memaksa reset?"
          : "For hardware troubleshooting, could you confirm if you've tried holding down the Power button for 12 seconds to force a reset?";
      }

      setAgentMessages((prev) => [...prev, { sender: "agent", text: replyText, time: "Just now" }]);
    }, 1800);
  };

  return (
    <div className="max-w-[940px] mx-auto px-4 py-8 text-[#c6d4df]">
      {/* Sub Nav crumbs */}
      <div className="text-[13px] text-white/50 mb-6 flex gap-2">
        <Link href="/" className="hover:text-white transition-colors">{language === "id" ? "Beranda" : "Home"}</Link>
        <span>&gt;</span>
        <Link href="/support" className="hover:text-white transition-colors">{t("steam_support")}</Link>
        <span>&gt;</span>
        <span className="text-white">{language === "id" ? "Formulir Dukungan Pelanggan" : "Customer Support Form"}</span>
      </div>

      {!submittedTicket ? (
        <div className="bg-[#182029] border border-[#2d3b48] rounded p-6 md:p-8">
          <h1 className="text-2xl text-white font-bold mb-2">{t("submit_ticket")}</h1>
          <p className="text-xs text-[#7b9ab5] mb-6">
            {language === "id" 
              ? "Berikan detail tentang pertanyaan Anda. Perwakilan Steam akan membalas langsung." 
              : "Provide details about your query. A Steam representative will reply directly."}
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white/80 text-xs font-bold uppercase tracking-wider mb-2">
                  {language === "id" ? "Alamat Email" : "Email Address"}
                </label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={profile.email || "user@example.com"}
                  className="w-full bg-[#1e2832] text-white border border-[#2d3b48] px-3 py-2 rounded text-sm outline-none focus:border-[#1a9fff] transition-colors"
                />
              </div>

              <div>
                <label className="block text-white/80 text-xs font-bold uppercase tracking-wider mb-2">
                  {language === "id" ? "Kategori Dukungan" : "Support Category"}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-[#1e2832] text-white border border-[#2d3b48] px-3 py-2 rounded text-sm outline-none focus:border-[#1a9fff] transition-colors"
                >
                  <option value="games">
                    {language === "id" ? "Game, Perangkat Lunak, & Masalah Aplikasi" : "Games, Software & App Issues"}
                  </option>
                  <option value="purchases">
                    {language === "id" ? "Pembelian, Tagihan, & Pengembalian Dana" : "Purchases, Bills & Refunds"}
                  </option>
                  <option value="account">
                    {language === "id" ? "Keamanan Akun & Kredensial" : "Account Security & Credentials"}
                  </option>
                  <option value="hardware">
                    {language === "id" ? "Perangkat Keras & Perbaikan Steam Deck" : "Hardware & Steam Deck Repairs"}
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-white/80 text-xs font-bold uppercase tracking-wider mb-2">
                {language === "id" ? "Subjek / Judul Masalah" : "Subject / Problem Title"}
              </label>
              <input 
                type="text" 
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={language === "id" ? "misal: Transaksi gagal, kontroler tidak terdeteksi..." : "e.g. Failed transaction, controller not recognized..."}
                required
                className="w-full bg-[#1e2832] text-white border border-[#2d3b48] px-3 py-2 rounded text-sm outline-none focus:border-[#1a9fff] transition-colors"
              />
            </div>

            <div>
              <label className="block text-white/80 text-xs font-bold uppercase tracking-wider mb-2">
                {language === "id" ? "Deskripsi Detail" : "Detailed Description"}
              </label>
              <textarea 
                rows={6} 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={language === "id" ? "Jelaskan masalah Anda sedetail mungkin..." : "Describe your issue with as many details as possible..."}
                required
                className="w-full bg-[#1e2832] text-white border border-[#2d3b48] px-3 py-2 rounded text-sm outline-none focus:border-[#1a9fff] transition-colors resize-none"
              ></textarea>
            </div>

            <div className="flex items-center justify-between border-t border-[#2d3b48]/30 pt-4 mt-6">
              <span className="text-[11px] text-[#7b9ab5] flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-[#1a9fff]" />
                {language === "id" ? "Waktu respons: sekitar 2 jam" : "Response time: approx. 2 hours"}
              </span>
              <button 
                type="submit" 
                className="bg-[#1a9fff] hover:bg-[#33b1ff] text-white px-6 py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
              >
                {t("submit_ticket")}
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Ticket Information */}
          <div className="bg-[#182029] border border-[#2d3b48] rounded p-6 h-fit space-y-6">
            <div>
              <span className="bg-[#1a9fff]/10 border border-[#1a9fff]/30 text-[#1a9fff] text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                {submittedTicket.status}
              </span>
              <h2 className="text-xl text-white font-bold mt-2 mb-1">{submittedTicket.subject}</h2>
              <span className="text-xs text-[#7b9ab5]">Ref: {submittedTicket.ref} | {language === "id" ? "Dikirim" : "Submitted"}: {submittedTicket.date}</span>
            </div>

            <div className="border-t border-[#2d3b48]/30 pt-4">
              <span className="text-[10px] text-[#7b9ab5] uppercase font-bold tracking-wider block mb-1">
                {language === "id" ? "Kategori" : "Category"}
              </span>
              <span className="text-white text-sm capitalize">{submittedTicket.category}</span>
            </div>

            <div className="border-t border-[#2d3b48]/30 pt-4">
              <span className="text-[10px] text-[#7b9ab5] uppercase font-bold tracking-wider block mb-1.5">
                {language === "id" ? "Deskripsi Masalah" : "Issue Description"}
              </span>
              <p className="text-white/80 text-xs leading-relaxed bg-[#1e2832] p-3 rounded border border-[#2d3b48]/40 whitespace-pre-wrap">
                {submittedTicket.description}
              </p>
            </div>

            <div className="pt-4">
              <button 
                onClick={() => setSubmittedTicket(null)}
                className="w-full text-center text-xs text-[#7b9ab5] hover:text-white transition-colors border border-[#2d3b48] py-2 rounded"
              >
                {language === "id" ? "Kembali ke formulir pengiriman" : "Go back to submission form"}
              </button>
            </div>
          </div>

          {/* Simulated Ticket Agent Live Chat Dialog */}
          <div className="lg:col-span-2 bg-[#182029] border border-[#2d3b48] rounded flex flex-col h-[520px] overflow-hidden">
            {/* Header */}
            <div className="bg-[#1a2533] p-4 border-b border-[#2d3b48] flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-[#1a9fff] flex items-center justify-center text-white font-bold">
                  S
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#1a2533]"></span>
              </div>
              <div>
                <h3 className="text-white text-sm font-bold flex items-center gap-1.5">
                  Alex
                  <span className="text-[9px] bg-green-500/10 text-green-400 border border-green-500/20 px-1.5 rounded uppercase font-semibold">Online</span>
                </h3>
                <span className="text-[10px] text-[#7b9ab5] block">
                  {language === "id" ? "Agen Dukungan Steam" : "Steam Support Agent"}
                </span>
              </div>
            </div>

            {/* Message Queue */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-black/10">
              {agentMessages.map((msg, idx) => {
                const isUser = msg.sender === "user";
                return (
                  <div key={idx} className={`flex items-start gap-2.5 ${isUser ? "flex-row-reverse" : ""}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${
                      isUser ? "bg-[#2e4a63] text-white" : "bg-[#1a9fff] text-white"
                    }`}>
                      {isUser ? "U" : "A"}
                    </div>
                    <div className={`max-w-[75%] rounded p-3 text-xs leading-relaxed border ${
                      isUser 
                        ? "bg-[#2c3d52] border-[#384c63] text-white" 
                        : "bg-[#1f2c3b] border-[#2d3b48] text-white/90"
                    }`}>
                      <p>{msg.text}</p>
                      <span className="text-[9px] text-[#7b9ab5] mt-1.5 block text-right">
                        {msg.time}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Input Footer */}
            <form onSubmit={handleSendChat} className="p-3 border-t border-[#2d3b48] bg-[#1a2533] flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={language === "id" ? "Ketik pesan untuk agen..." : "Type a message to the agent..."}
                className="flex-1 bg-[#1e2832] text-white px-4 py-2 text-xs rounded border border-[#2d3b48] outline-none focus:border-[#1a9fff] transition-colors"
              />
              <button 
                type="submit" 
                className="bg-[#1a9fff] hover:bg-[#33b1ff] text-white p-2.5 rounded transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

