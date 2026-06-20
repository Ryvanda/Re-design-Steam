"use client";

import React, { useState } from "react";
import { useStore } from "@/lib/store-context";
import { Check, Search } from "lucide-react";
import Link from "next/link";

type SettingSection =
  | "account"
  | "friends_chat"
  | "family"
  | "security"
  | "privacy"
  | "wallet"
  | "store_preferences"
  | "language"
  | "notifications"
  | "interface"
  | "library"
  | "downloads"
  | "storage"
  | "cloud"
  | "in_game"
  | "browsing_data"
  | "controller"
  | "voice"
  | "remote_play"
  | "broadcast"
  | "music";

const SIDEBAR_ITEMS: { id: SettingSection; label: string }[] = [
  { id: "account", label: "Account" },
  { id: "friends_chat", label: "Friends & Chat" },
  { id: "family", label: "Family" },
  { id: "security", label: "Security" },
  { id: "privacy", label: "Privacy" },
  { id: "wallet", label: "Wallet & Purchases" },
  { id: "store_preferences", label: "Store Preferences" },
  { id: "language", label: "Language" },
  { id: "notifications", label: "Notifications" },
  { id: "interface", label: "Interface" },
  { id: "library", label: "Library" },
  { id: "downloads", label: "Downloads" },
  { id: "storage", label: "Storage" },
  { id: "cloud", label: "Cloud" },
  { id: "in_game", label: "In Game" },
  { id: "browsing_data", label: "Browsing Data" },
  { id: "controller", label: "Controller" },
  { id: "voice", label: "Voice" },
  { id: "remote_play", label: "Remote Play" },
  { id: "broadcast", label: "Broadcast" },
  { id: "music", label: "Music" },
];

export default function SettingsPage() {
  const { profile, updateProfile, language, setLanguage, t } = useStore();
  const [activeSection, setActiveSection] = useState<SettingSection>("account");
  const [sidebarSearch, setSidebarSearch] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Profile form state
  const [nickname, setNickname] = useState(profile.nickname || "Juxtopposed");
  const [realName, setRealName] = useState(profile.realName || "");
  const [bio, setBio] = useState(profile.bio || "");
  const [country, setCountry] = useState(profile.country || "Indonesia");

  // Privacy state
  const [profileVisibility, setProfileVisibility] = useState("Public");
  const [gameDetailsVisibility, setGameDetailsVisibility] = useState("Public");
  const [friendsListVisibility, setFriendsListVisibility] = useState("Public");
  const [inventoryVisibility, setInventoryVisibility] = useState("Public");

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ nickname, realName, bio, country });
    showToast(language === "id" ? "Profil berhasil disimpan!" : "Profile saved successfully!");
  };

  const filteredSidebar = SIDEBAR_ITEMS.filter((item) =>
    item.label.toLowerCase().includes(sidebarSearch.toLowerCase())
  );

  const inputCls = "w-full bg-[#32353c] text-white border border-[#4c5461] px-3 py-1.5 rounded text-sm outline-none focus:border-[#1a9fff] transition-colors";
  const btnCls = "px-3 py-1.5 rounded text-xs font-medium border border-[#4c5461] bg-[#2a2d35] hover:bg-[#3a3d46] text-[#c6d4df] hover:text-white transition-colors";
  const sectionTitle = "text-[#c6d4df] text-base font-semibold mb-4";
  const fieldLabel = "text-[#8f98a0] text-sm font-medium min-w-[160px]";
  const fieldRow = "flex items-start gap-4 py-3 border-b border-[#2d3b48]/40 last:border-0";

  return (
    <div className="max-w-[1100px] mx-auto px-4 py-8 text-[#c6d4df]">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-[#4c7a2b] text-white px-5 py-3 rounded shadow-2xl z-[999] font-semibold flex items-center gap-2 text-sm">
          <Check className="w-4 h-4" />
          {toastMessage}
        </div>
      )}

      <h1 className="text-2xl font-light text-white mb-6">{t("settings")}</h1>

      <div className="flex gap-0">
        {/* Sidebar */}
        <div className="w-[220px] flex-shrink-0 bg-[#1b2838] border border-[#2d3b48]/60 rounded-l overflow-hidden">
          {/* Sidebar Search */}
          <div className="p-3 border-b border-[#2d3b48]/50">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-2 text-[#67707b]" />
              <input
                type="text"
                placeholder={language === "id" ? "Cari pengaturan..." : "Search settings..."}
                value={sidebarSearch}
                onChange={(e) => setSidebarSearch(e.target.value)}
                className="w-full bg-[#2a3547] text-[#c6d4df] pl-8 pr-3 py-1.5 rounded text-xs outline-none focus:bg-[#32435a] border border-[#3d4d5c]/50 focus:border-[#1a9fff] transition-colors"
              />
            </div>
          </div>

          {/* Sidebar Links */}
          <div className="py-1 max-h-[70vh] overflow-y-auto">
            {filteredSidebar.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full text-left px-4 py-2 text-[13px] transition-colors ${
                  activeSection === item.id
                    ? "bg-[#2a3547] text-white font-medium"
                    : "text-[#8f98a0] hover:text-white hover:bg-[#232d3b]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-[#1b2838] border border-l-0 border-[#2d3b48]/60 rounded-r p-6">
          {/* ACCOUNT */}
          {activeSection === "account" && (
            <div className="space-y-6">
              {/* Profile Section */}
              <div className="bg-[#213347] border border-[#2d3b48]/60 rounded p-5">
                <h2 className={sectionTitle}>Profile</h2>
                <div className="space-y-0">
                  <div className={fieldRow}>
                    <span className={fieldLabel}>Account name <span className="text-[#67707b]">ⓘ</span></span>
                    <div className="flex-1 flex items-center justify-between">
                      <span className="text-[#8f98a0] text-sm">············</span>
                      <span className="text-[#67707b] text-xs">You can't change your account name.</span>
                    </div>
                  </div>
                  <div className={fieldRow}>
                    <span className={fieldLabel}>Profile name <span className="text-[#67707b]">ⓘ</span></span>
                    <div className="flex-1 flex items-center justify-between">
                      <span className="text-[#1a9fff] text-sm">{nickname}</span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setActiveSection("account")}
                          className={btnCls}
                        >
                          Edit Profile
                        </button>
                        <Link href="/profile">
                          <button className={btnCls}>Visit Profile</button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Edit Profile Form */}
              <div className="bg-[#213347] border border-[#2d3b48]/60 rounded p-5">
                <h2 className={sectionTitle}>Edit Profile</h2>
                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-[#8f98a0] uppercase font-semibold tracking-wider block mb-1.5">
                        Profile Name *
                      </label>
                      <input
                        type="text"
                        value={nickname}
                        onChange={(e) => setNickname(e.target.value)}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="text-xs text-[#8f98a0] uppercase font-semibold tracking-wider block mb-1.5">
                        Real Name
                      </label>
                      <input
                        type="text"
                        value={realName}
                        onChange={(e) => setRealName(e.target.value)}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="text-xs text-[#8f98a0] uppercase font-semibold tracking-wider block mb-1.5">
                        Country
                      </label>
                      <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className={inputCls}
                      >
                        <option>Indonesia</option>
                        <option>United States</option>
                        <option>Japan</option>
                        <option>Germany</option>
                        <option>United Kingdom</option>
                        <option>Singapore</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-[#8f98a0] uppercase font-semibold tracking-wider block mb-1.5">
                      Bio / Summary
                    </label>
                    <textarea
                      rows={4}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className={`${inputCls} resize-none`}
                      placeholder="Tell others about yourself..."
                    />
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button type="submit" className="bg-[#4c7a2b] hover:bg-[#5a8f33] text-white px-5 py-2 rounded text-sm font-medium transition-colors">
                      Save Changes
                    </button>
                    <button type="button" onClick={() => { setNickname(profile.nickname || "Juxtopposed"); setRealName(profile.realName || ""); setBio(profile.bio || ""); }} className="bg-[#2a2d35] hover:bg-[#3a3d46] border border-[#4c5461] text-[#c6d4df] px-5 py-2 rounded text-sm font-medium transition-colors">
                      Cancel
                    </button>
                  </div>
                </form>
              </div>

              {/* Contact Info */}
              <div className="bg-[#213347] border border-[#2d3b48]/60 rounded p-5">
                <h2 className={sectionTitle}>Contact Info</h2>
                <div className="space-y-0">
                  <div className={fieldRow}>
                    <span className={fieldLabel}>Email <span className="text-[#67707b]">ⓘ</span></span>
                    <div className="flex-1 flex items-center justify-between">
                      <span className="text-[#1a9fff] text-sm">{profile.email || "·····@gmail.com"} ✓</span>
                      <div className="flex gap-2">
                        <button className={btnCls}>Change Email</button>
                        <button className={btnCls}>Email Preferences</button>
                      </div>
                    </div>
                  </div>
                  <div className={fieldRow}>
                    <span className={fieldLabel}>Phone Number <span className="text-[#67707b]">ⓘ</span></span>
                    <div className="flex-1 flex items-center justify-between">
                      <span className="text-[#1a9fff] text-sm">Ends in **78</span>
                      <div className="flex gap-2">
                        <button className={btnCls}>Change Number</button>
                        <button className={btnCls}>Verify Number</button>
                        <button className={btnCls}>Remove Number</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* VAC Section */}
              <div className="bg-[#213347] border border-[#2d3b48]/60 rounded p-5">
                <h2 className={sectionTitle}>VAC</h2>
                <div className={fieldRow}>
                  <span className={fieldLabel}>Status <span className="text-[#67707b]">ⓘ</span></span>
                  <div className="flex-1 flex items-center justify-between">
                    <span className="text-[#8f98a0] text-sm">No VAC Bans on this account</span>
                    <button className={btnCls}>Learn more</button>
                  </div>
                </div>
              </div>

              {/* Danger Zone */}
              <div className="bg-[#213347] border border-[#2d3b48]/60 rounded p-5">
                <h2 className="text-red-400 text-base font-semibold mb-4">Danger Zone</h2>
                <div className={fieldRow}>
                  <span className={fieldLabel}>Permanently Delete Your Account <span className="text-[#67707b]">ⓘ</span></span>
                  <div className="flex-1 flex items-center justify-end gap-2">
                    <button className={btnCls}>Learn more</button>
                    <button className="px-3 py-1.5 rounded text-xs font-medium bg-red-600 hover:bg-red-700 text-white transition-colors">
                      Delete Account
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* LANGUAGE */}
          {activeSection === "language" && (
            <div className="bg-[#213347] border border-[#2d3b48]/60 rounded p-5">
              <h2 className={sectionTitle}>Language</h2>
              <p className="text-[#8f98a0] text-sm mb-6">
                Select the language you want Steam to use. (Pilih bahasa yang ingin digunakan Steam.)
              </p>
              <div className="space-y-2">
                {[{ code: "en", label: "English" }, { code: "id", label: "Bahasa Indonesia" }].map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => { setLanguage(lang.code as "en" | "id"); showToast(`Language changed to ${lang.label}`); }}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded border transition-colors text-left text-sm ${
                      language === lang.code
                        ? "bg-[#1a9fff]/10 border-[#1a9fff]/40 text-white"
                        : "bg-[#2a3547] border-[#3d4d5c]/40 text-[#8f98a0] hover:text-white hover:border-[#4d5d6e]"
                    }`}
                  >
                    <span>{lang.label}</span>
                    {language === lang.code && <Check className="w-4 h-4 text-[#1a9fff]" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* PRIVACY */}
          {activeSection === "privacy" && (
            <div className="bg-[#213347] border border-[#2d3b48]/60 rounded p-5">
              <h2 className={sectionTitle}>Privacy Settings</h2>
              <p className="text-[#8f98a0] text-sm mb-6">
                Control who can see your Steam profile information.
              </p>
              <div className="space-y-0">
                {[
                  { label: "My Profile", value: profileVisibility, onChange: setProfileVisibility },
                  { label: "Game Details", value: gameDetailsVisibility, onChange: setGameDetailsVisibility },
                  { label: "Friends List", value: friendsListVisibility, onChange: setFriendsListVisibility },
                  { label: "Inventory", value: inventoryVisibility, onChange: setInventoryVisibility },
                ].map((field) => (
                  <div key={field.label} className={fieldRow}>
                    <span className={fieldLabel}>{field.label}</span>
                    <select
                      value={field.value}
                      onChange={(e) => field.onChange(e.target.value)}
                      className="bg-[#32353c] text-white border border-[#4c5461] px-3 py-1.5 rounded text-sm outline-none focus:border-[#1a9fff] transition-colors"
                    >
                      <option>Public</option>
                      <option>Friends Only</option>
                      <option>Private</option>
                    </select>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4">
                <button
                  onClick={() => showToast("Privacy settings saved!")}
                  className="bg-[#4c7a2b] hover:bg-[#5a8f33] text-white px-5 py-2 rounded text-sm font-medium transition-colors"
                >
                  Save Settings
                </button>
              </div>
            </div>
          )}

          {/* DEFAULT: Stub for other sections */}
          {!["account", "language", "privacy"].includes(activeSection) && (
            <div className="bg-[#213347] border border-[#2d3b48]/60 rounded p-8 text-center">
              <div className="text-[#4d5d6e] text-4xl mb-4">⚙️</div>
              <h2 className="text-white text-lg font-semibold mb-2 capitalize">
                {SIDEBAR_ITEMS.find((i) => i.id === activeSection)?.label}
              </h2>
              <p className="text-[#8f98a0] text-sm">
                {language === "id"
                  ? "Pengaturan untuk bagian ini akan segera tersedia."
                  : "Settings for this section will be available soon."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
