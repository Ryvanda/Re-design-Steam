"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { GameData, FEATURED_GAMES, WISHLIST_GAMES, DOWNLOAD_GAMES } from "./dummy-data";

export interface ProfileState {
  nickname: string;
  realName: string;
  username: string;
  email: string;
  customStatus: string;
  bio: string;
  country: string;
  level: number;
  avatar: string;
  hideAwards: boolean;
  status: "ONLINE" | "OFFLINE" | "AWAY";
}

export interface CartItem {
  cartId: string;
  id: string;
  title: string;
  price: number;
  discount: number;
  image: string;
}

export interface DownloadItem {
  id: string;
  title: string;
  image: string;
  status: "downloading" | "paused" | "awaiting" | "completed";
  currentSpeed: string;
  peakSpeed: string;
  diskSpeed: string;
  progress: number;
  downloadedSize: string;
  totalSize: string;
  totalSizeArchive: string;
  eta?: string;
}

export interface ChatMessage {
  id: string;
  sender: "abby" | "tunamayo";
  text: string;
  time: string;
  isGameInvite?: boolean;
}

interface StoreContextType {
  profile: ProfileState;
  updateProfile: (updated: Partial<ProfileState>) => void;
  cart: CartItem[];
  addToCart: (game: GameData, customPrice?: number, customDiscount?: number) => void;
  removeFromCart: (cartId: string) => void;
  wishlist: string[]; // game ids
  addToWishlist: (id: string) => void;
  removeFromWishlist: (id: string) => void;
  downloads: DownloadItem[];
  toggleDownloadStatus: (id: string) => void;
  clearCompletedDownloads: () => void;
  chatMessages: ChatMessage[];
  sendChatMessage: (text: string) => void;
  isVoiceActive: boolean;
  setVoiceActive: (active: boolean) => void;
  voiceSeconds: number;
  setVoiceSeconds: React.Dispatch<React.SetStateAction<number>>;
  micOn: boolean;
  setMicOn: (on: boolean) => void;
  speakerOn: boolean;
  setSpeakerOn: (on: boolean) => void;
  deafOn: boolean;
  setDeafOn: (on: boolean) => void;
  volume: number;
  setVolume: (vol: number) => void;
  language: "en" | "id";
  setLanguage: (lang: "en" | "id") => void;
  t: (key: string) => string;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  // Initial Profile state matching screenshots (Nickname*1234, level 10, online)
  const [profile, setProfile] = useState<ProfileState>({
    nickname: "Nickname*1234",
    realName: "Abby Smith",
    username: "Username*1234",
    email: "user@example.com",
    customStatus: "Currently grinding Elden Ring DLC...",
    bio: "SAYA AKAN LAWAN!!",
    country: "Indonesia",
    level: 10,
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=abby",
    hideAwards: false,
    status: "ONLINE",
  });

  const updateProfile = (updated: Partial<ProfileState>) => {
    setProfile((prev) => ({ ...prev, ...updated }));
  };

  // Initial Cart matching cart screenshot (three Elden Rings with custom prices)
  const [cart, setCart] = useState<CartItem[]>([
    {
      cartId: "cart-1",
      id: "elden-ring",
      title: "Elden Ring",
      price: 34.99,
      discount: 34, // $23.09
      image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg",
    },
    {
      cartId: "cart-2",
      id: "elden-ring",
      title: "Elden Ring",
      price: 34.99,
      discount: 0, // $34.99
      image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg",
    },
    {
      cartId: "cart-3",
      id: "elden-ring",
      title: "Elden Ring",
      price: 34.99,
      discount: 54, // $15.99
      image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg",
    },
  ]);

  const addToCart = (game: GameData, customPrice?: number, customDiscount?: number) => {
    const newItem: CartItem = {
      cartId: `cart-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
      id: game.id,
      title: game.title,
      price: customPrice !== undefined ? customPrice : game.price,
      discount: customDiscount !== undefined ? customDiscount : game.discount,
      image: game.image,
    };
    setCart((prev) => [...prev, newItem]);
  };

  const removeFromCart = (cartId: string) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  // Initial Wishlist matching wishlist screenshot
  const [wishlist, setWishlist] = useState<string[]>([
    "terraria",
    "grim-dawn",
    "dmc",
    "elden-ring-wish",
  ]);

  const addToWishlist = (id: string) => {
    if (!wishlist.includes(id)) {
      setWishlist((prev) => [...prev, id]);
    }
  };

  const removeFromWishlist = (id: string) => {
    setWishlist((prev) => prev.filter((gameId) => gameId !== id));
  };

  // Initial downloads
  const [downloads, setDownloads] = useState<DownloadItem[]>(DOWNLOAD_GAMES as DownloadItem[]);

  const toggleDownloadStatus = (id: string) => {
    setDownloads((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          if (item.status === "downloading") {
            return { ...item, status: "paused", currentSpeed: "0 MBps" };
          } else if (item.status === "paused" || item.status === "awaiting") {
            return {
              ...item,
              status: "downloading",
              currentSpeed: "12 MBps",
              diskSpeed: "64 MBps",
            };
          }
        }
        return item;
      })
    );
  };

  const clearCompletedDownloads = () => {
    setDownloads((prev) => prev.filter((item) => item.status !== "completed"));
  };

  // Chat implementation
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "m1",
      sender: "tunamayo",
      text: "tuna mayo mengundangmu untuk bermain PEAK",
      time: "Selasa, 31/3/2026, 14.39 WIB",
      isGameInvite: true,
    },
    { id: "m2", sender: "abby", text: "p", time: "9.33 WIB" },
    { id: "m3", sender: "tunamayo", text: "apa", time: "9.34 WIB" },
    { id: "m4", sender: "abby", text: "gpp", time: "9.34 WIB" },
  ]);

  const sendChatMessage = (text: string) => {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, "0")}.${String(
      now.getMinutes()
    ).padStart(2, "0")} WIB`;
    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: "abby",
      text,
      time: timeStr,
    };
    setChatMessages((prev) => [...prev, newMessage]);
  };

  // Voice room states
  const [isVoiceActive, setVoiceActive] = useState<boolean>(false);
  const [voiceSeconds, setVoiceSeconds] = useState<number>(0);
  const [micOn, setMicOn] = useState<boolean>(true);
  const [speakerOn, setSpeakerOn] = useState<boolean>(true);
  const [deafOn, setDeafOn] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(80);

  // Sync mic/speaker when deaf is toggled
  useEffect(() => {
    if (deafOn) {
      setMicOn(false);
      setSpeakerOn(false);
    }
  }, [deafOn]);

  const [language, setLanguageState] = useState<"en" | "id">("en");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("steam_lang");
      if (stored === "id" || stored === "en") {
        setLanguageState(stored);
      }
    }
  }, []);

  const setLanguage = (lang: "en" | "id") => {
    setLanguageState(lang);
    if (typeof window !== "undefined") {
      localStorage.setItem("steam_lang", lang);
    }
  };

  const t = (key: string): string => {
    const dict = translations[language] || translations["en"];
    return dict[key] || key;
  };

  return (
    <StoreContext.Provider
      value={{
        profile,
        updateProfile,
        cart,
        addToCart,
        removeFromCart,
        wishlist,
        addToWishlist,
        removeFromWishlist,
        downloads,
        toggleDownloadStatus,
        clearCompletedDownloads,
        chatMessages,
        sendChatMessage,
        isVoiceActive,
        setVoiceActive,
        voiceSeconds,
        setVoiceSeconds,
        micOn,
        setMicOn,
        speakerOn,
        setSpeakerOn,
        deafOn,
        setDeafOn,
        volume,
        setVolume,
        language,
        setLanguage,
        t,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

const translations: Record<string, Record<string, string>> = {
  en: {
    // Header
    store: "STORE",
    community: "COMMUNITY",
    settings: "SETTINGS",
    about: "ABOUT",
    support: "SUPPORT",
    download: "Download",
    
    // Browse page
    browseSteam: "Browse Steam",
    all_items: "All Items",
    new_trending: "New and Trending",
    top_sellers: "Top Sellers",
    top_rated: "Top Rated",
    discounted: "Discounted",
    popular: "Popular",
    coming_soon: "Coming Soon",
    on_wishlist: "On Wishlist",
    
    // Settings page
    edit_profile: "Edit Profile",
    account_details: "Account Details",
    privacy_settings: "Privacy Settings",
    save_changes: "Save Changes",
    nickname: "Nickname",
    custom_status: "Custom Status",
    bio: "Bio / Summary",
    level: "Level",
    avatar_preset: "Choose Avatar Preset",
    account_name: "Profile Name *",
    real_name: "Real Name",
    username_label: "Username",
    location: "Location",
    hide_awards: "Hide Community Awards on my profile",
    cancel: "Cancel",
    save: "Save",
    back_to_profile: "Back to Profile",
    general_details: "General Details",
    store_preferences: "Store Preferences",
    vac_status: "VAC Status",
    in_good_standing: "In good standing",
    danger_zone: "Danger Zone",
    delete_account: "Delete Steam Account",
    delete_warning: "Warning: This action is permanent and cannot be undone.",
    
    // Chat page
    friends: "Friends",
    active_friends: "Active",
    inactive_friends: "Offline",
    voice_call: "Voice Call Active",
    call_duration: "Duration",
    end_call: "End Call",
    mute_mic: "Mute Mic",
    mute_speaker: "Mute Speaker",
    deafen: "Deafen",
    volume: "Volume",
    friend_profile: "Friend Profile",
    joined_since: "Joined Since",
    country: "Country",
    recent_games: "Recent Games",
    mutual_friends: "Mutual Friends",

    // Home page
    search_store: "Search Store",
    discover: "Discover",
    featured_recommended: "Featured & Recommended",
    top_categories: "Top Categories",
    special_offers: "Special Offers",
    under_10_deals: "Under $10 Deals",
    free_to_play_games: "Free to Play Games",
    streaming_now: "Streaming Now",
    play: "Play",
    watch: "Watch",

    // Profile page
    profile_title: "PROFILE",
    recent_activity: "Recent Activity",
    hours_past_2_weeks: "hours past 2 weeks",
    hours_on_record: "hours on record",
    last_played: "last played on",
    achievement_progress: "Achievement Progress",
    comments: "Comments",
    subscribe_thread: "Subscribe to thread",
    add_comment: "Add a comment",
    post_comment: "Post Comment",
    badges: "Badges",
    friends_count: "Friends",
    games_link: "Games",
    inventory_link: "Inventory",
    screenshots_link: "Screenshots",
    videos_link: "Videos",
    workshop_link: "Workshop Items",
    reviews_link: "Reviews",
    guides_link: "Guides",
    artwork_link: "Artwork",

    // Wishlist page
    wishlist_title: "Wishlist",
    wishlist_subtitle: "Manage and purchase games saved from the store",
    filter_wishlist: "Filter Wishlist",
    add_to_cart: "Add to Cart",
    remove: "Remove",
    added_on: "Added on",
    price: "Price",
    discount: "Discount",
    type: "Type",
    platform: "Platform",
    all_types: "All Types",
    games: "Games",
    software: "Software",
    dlc: "DLC",
    any_os: "Any OS",
    less_than: "Less than",
    on_sale: "On Sale",
    exclude: "Exclude",
    early_access: "Early Access",
    pre_order: "Pre-order",
    vr_only: "VR-only",
    deck_compat: "Deck Compatibility",
    verified: "Verified",
    playable: "Playable",

    // Cart page
    shopping_cart: "Your Shopping Cart",
    cart_subtitle: "Review your items and proceed to checkout",
    estimated_total: "Estimated Total",
    continue_shopping: "Continue Shopping",
    remove_item: "Remove Item",
    purchase_for_myself: "Purchase for myself",
    purchase_as_gift: "Purchase as a gift",
    recommended_dlcs: "Recommended DLCs for your games",

    // Download page
    download_manager: "Download Manager",
    network_usage: "Network Usage",
    current_rate: "Current Rate",
    peak_rate: "Peak Rate",
    total_downloaded: "Total Downloaded",
    disk_usage: "Disk Usage",
    active_download: "Active Download",
    queue: "Queue",
    completed: "Completed",
    pause: "Pause",
    resume: "Resume",
    launch: "Launch",

    // Support page
    steam_support: "Steam Support",
    search_help: "What do you need help with?",
    support_categories: "Browse Support Categories",
    games_software: "Games and Software",
    purchases_billing: "Purchases and Billing",
    my_account: "My Account",
    steam_hardware: "Steam Hardware",
    community_profile: "Community & Profile",
    featured_articles: "Featured Articles",
    need_more_help: "Still need help?",
    contact_support: "Contact Steam Support",
    submit_ticket: "Submit a support ticket",
    cs_page_title: "Customer Service Helpdesk"
  },
  id: {
    // Header
    store: "TOKO",
    community: "KOMUNITAS",
    settings: "PENGATURAN",
    about: "TENTANG",
    support: "DUKUNGAN",
    download: "Unduh",
    
    // Browse page
    browseSteam: "Telusuri Steam",
    all_items: "Semua Produk",
    new_trending: "Baru & Tren",
    top_sellers: "Terlaris",
    top_rated: "Peringkat Terbaik",
    discounted: "Diskon",
    popular: "Populer",
    coming_soon: "Segera Hadir",
    on_wishlist: "Di Wishlist",
    
    // Settings page
    edit_profile: "Ubah Profil",
    account_details: "Detail Akun",
    privacy_settings: "Pengaturan Privasi",
    save_changes: "Simpan Perubahan",
    nickname: "Nama Panggilan",
    custom_status: "Status Kustom",
    bio: "Bio / Ringkasan",
    level: "Tingkat (Level)",
    avatar_preset: "Pilih Preset Avatar",
    account_name: "Nama Profil *",
    real_name: "Nama Asli",
    username_label: "Nama Pengguna",
    location: "Lokasi",
    hide_awards: "Sembunyikan Penghargaan Komunitas di profil saya",
    cancel: "Batal",
    save: "Simpan",
    back_to_profile: "Kembali ke Profil",
    general_details: "Detail Umum",
    store_preferences: "Preferensi Toko",
    vac_status: "Status VAC",
    in_good_standing: "Bersih (Tidak Ada Pelanggaran)",
    danger_zone: "Zona Bahaya",
    delete_account: "Hapus Akun Steam",
    delete_warning: "Peringatan: Tindakan ini permanen dan tidak dapat dibatalkan.",
    
    // Chat page
    friends: "Teman",
    active_friends: "Aktif",
    inactive_friends: "Offline",
    voice_call: "Panggilan Suara Aktif",
    call_duration: "Durasi",
    end_call: "Akhiri Panggilan",
    mute_mic: "Bisukan Mikrofon",
    mute_speaker: "Bisukan Speaker",
    deafen: "Tuli (Deafen)",
    volume: "Volume",
    friend_profile: "Profil Teman",
    joined_since: "Bergabung Sejak",
    country: "Negara",
    recent_games: "Game Terkini",
    mutual_friends: "Teman Bersama",

    // Home page
    search_store: "Cari Toko",
    discover: "Temukan",
    featured_recommended: "Unggulan & Direkomendasikan",
    top_categories: "Kategori Teratas",
    special_offers: "Penawaran Spesial",
    under_10_deals: "Di Bawah $10",
    free_to_play_games: "Game Gratis Dimainkan",
    streaming_now: "Sedang Siaran",
    play: "Mainkan",
    watch: "Tonton",

    // Profile page
    profile_title: "PROFIL",
    recent_activity: "Aktivitas Terkini",
    hours_past_2_weeks: "jam dalam 2 minggu terakhir",
    hours_on_record: "jam tercatat",
    last_played: "terakhir dimainkan pada",
    achievement_progress: "Kemajuan Pencapaian",
    comments: "Komentar",
    subscribe_thread: "Berlangganan utas",
    add_comment: "Tambahkan komentar",
    post_comment: "Kirim Komentar",
    badges: "Lencana",
    friends_count: "Teman",
    games_link: "Game",
    inventory_link: "Inventaris",
    screenshots_link: "Tangkapan Layar",
    videos_link: "Video",
    workshop_link: "Item Workshop",
    reviews_link: "Ulasan",
    guides_link: "Panduan",
    artwork_link: "Karya Seni",

    // Wishlist page
    wishlist_title: "Wishlist",
    wishlist_subtitle: "Kelola dan beli game yang disimpan dari toko",
    filter_wishlist: "Saring Wishlist",
    add_to_cart: "Tambah ke Keranjang",
    remove: "Hapus",
    added_on: "Ditambahkan pada",
    price: "Harga",
    discount: "Diskon",
    type: "Tipe",
    platform: "Platform",
    all_types: "Semua Tipe",
    games: "Game",
    software: "Perangkat Lunak",
    dlc: "DLC",
    any_os: "Semua OS",
    less_than: "Kurang dari",
    on_sale: "Sedang Diskon",
    exclude: "Kecualikan",
    early_access: "Akses Awal",
    pre_order: "Pre-order",
    vr_only: "Hanya VR",
    deck_compat: "Kesesuaian Steam Deck",
    verified: "Terverifikasi",
    playable: "Dapat Dimainkan",

    // Cart page
    shopping_cart: "Keranjang Belanja Anda",
    cart_subtitle: "Tinjau produk Anda dan lanjutkan ke pembayaran",
    estimated_total: "Total Perkiraan",
    continue_shopping: "Lanjutkan Belanja",
    remove_item: "Hapus Item",
    purchase_for_myself: "Beli untuk saya sendiri",
    purchase_as_gift: "Beli sebagai hadiah",
    recommended_dlcs: "Rekomendasi DLC untuk game Anda",

    // Download page
    download_manager: "Pengelola Unduhan",
    network_usage: "Penggunaan Jaringan",
    current_rate: "Kecepatan Saat Ini",
    peak_rate: "Kecepatan Puncak",
    total_downloaded: "Total Diunduh",
    disk_usage: "Penggunaan Disk",
    active_download: "Unduhan Aktif",
    queue: "Antrean",
    completed: "Selesai",
    pause: "Jeda",
    resume: "Lanjutkan",
    launch: "Jalankan",

    // Support page
    steam_support: "Dukungan Steam",
    search_help: "Ada yang bisa kami bantu?",
    support_categories: "Telusuri Kategori Dukungan",
    games_software: "Game dan Perangkat Lunak",
    purchases_billing: "Pembelian dan Penagihan",
    my_account: "Akun Saya",
    steam_hardware: "Perangkat Keras Steam",
    community_profile: "Komunitas & Profil",
    featured_articles: "Artikel Unggulan",
    need_more_help: "Masih butuh bantuan?",
    contact_support: "Hubungi Dukungan Steam",
    submit_ticket: "Kirim tiket dukungan",
    cs_page_title: "Pusat Bantuan Layanan Pelanggan"
  }
};

export function useStore() {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
}
