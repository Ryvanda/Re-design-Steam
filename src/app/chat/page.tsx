"use client";

import React, { useState, useEffect, useRef } from "react";
import { useStore } from "@/lib/store-context";
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Headphones,
  PhoneOff,
  MessageSquare,
  Mountain,
  Sword,
  Globe,
  Send,
  Smile,
  Paperclip,
  ArrowLeft,
  X
} from "lucide-react";

interface MessageGroup {
  id: string;
  sender: "abby" | "tunamayo";
  time: string;
  bubbles: string[];
  isGameInvite?: boolean;
}

export default function ChatPage() {
  const { language, t } = useStore();

  // Overlay states
  const [profileVisible, setProfileVisible] = useState(false);
  const [voiceVisible, setVoiceVisible] = useState(false);

  // Popup menu state
  const [popup, setPopup] = useState<{ visible: boolean; x: number; y: number; friendId: string } | null>(null);

  // Toast state
  const [toast, setToast] = useState<{ message: string; visible: boolean }>({ message: "", visible: false });

  // Chat input and messages state
  const [chatInput, setChatInput] = useState("");
  const [messageGroups, setMessageGroups] = useState<MessageGroup[]>([
    {
      id: "g1",
      sender: "tunamayo",
      time: "Selasa, 31/3/2026, 14.39 WIB",
      bubbles: [],
      isGameInvite: true
    },
    {
      id: "g2",
      sender: "abby",
      time: "9.33 WIB",
      bubbles: ["p"]
    },
    {
      id: "g3",
      sender: "tunamayo",
      time: "9.34 WIB",
      bubbles: ["apa"]
    },
    {
      id: "g4",
      sender: "abby",
      time: "9.34 WIB",
      bubbles: ["gpp"]
    }
  ]);

  // Voice Chat States
  const [voiceSeconds, setVoiceSeconds] = useState(0);
  const [micOn, setMicOn] = useState(true);
  const [speakerOn, setSpeakerOn] = useState(true);
  const [deafOn, setDeafOn] = useState(false);
  const [volume, setVolume] = useState(80);

  // Voice simulation speaking indicators
  const [tunaSpeaking, setTunaSpeaking] = useState(false);
  const [abbySpeaking, setAbbySpeaking] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messageGroups]);

  // Timer for Voice Chat
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (voiceVisible) {
      setVoiceSeconds(0);
      timer = setInterval(() => {
        setVoiceSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [voiceVisible]);

  // Simulate participants speaking
  useEffect(() => {
    let tunaTimer: NodeJS.Timeout;
    let abbyTimer: NodeJS.Timeout;

    if (voiceVisible) {
      const speakTuna = () => {
        setTunaSpeaking(true);
        const dur = 1000 + Math.random() * 2500;
        tunaTimer = setTimeout(() => {
          setTunaSpeaking(false);
          tunaTimer = setTimeout(speakTuna, 800 + Math.random() * 3000);
        }, dur);
      };

      const speakAbby = () => {
        if (micOn && !deafOn) {
          setAbbySpeaking(true);
          const dur = 600 + Math.random() * 1500;
          abbyTimer = setTimeout(() => {
            setAbbySpeaking(false);
            abbyTimer = setTimeout(speakAbby, 3000 + Math.random() * 6000);
          }, dur);
        } else {
          setAbbySpeaking(false);
        }
      };

      tunaTimer = setTimeout(speakTuna, 1200);
      abbyTimer = setTimeout(speakAbby, 4000);
    }

    return () => {
      clearTimeout(tunaTimer);
      clearTimeout(abbyTimer);
    };
  }, [voiceVisible, micOn, deafOn]);

  const showToastMsg = (msg: string) => {
    setToast({ message: msg, visible: true });
    setTimeout(() => setToast((prev) => ({ ...prev, visible: false })), 2400);
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim()) return;

    const now = new Date();
    const timeStr = now.getHours().toString().padStart(2, "0") + "." + now.getMinutes().toString().padStart(2, "0") + " WIB";

    // Add message bubble
    setMessageGroups((prev) => {
      const lastGroup = prev[prev.length - 1];
      if (lastGroup && lastGroup.sender === "abby") {
        return [
          ...prev.slice(0, -1),
          { ...lastGroup, bubbles: [...lastGroup.bubbles, chatInput], time: timeStr }
        ];
      } else {
        return [
          ...prev,
          {
            id: `g-${Date.now()}`,
            sender: "abby",
            time: timeStr,
            bubbles: [chatInput]
          }
        ];
      }
    });

    setChatInput("");
  };

  const handleFriendClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    setPopup({
      visible: true,
      x: rect.right + 4,
      y: rect.top,
      friendId: id
    });
  };

  const closePopup = () => {
    setPopup(null);
  };

  const handleAction = (action: "profile" | "voice") => {
    setPopup(null);
    if (action === "profile") {
      setProfileVisible(true);
    } else if (action === "voice") {
      setVoiceVisible(true);
    }
  };

  const formatDuration = (sec: number) => {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="chat-page-container select-none overflow-hidden relative w-full h-[calc(100vh-52px)] text-[#c6d4df] bg-[#1b2838]">
      
      {/* SCOPED CSS STYLES DIRECTLY PORTED FROM MOCKUP'S style.css */}
      <style dangerouslySetInnerHTML={{ __html: `
        .chat-page-container {
          display: flex;
          font-family: 'Arial', sans-serif;
        }
        .chat-page-container .sidebar {
          width: 260px;
          min-width: 260px;
          background: linear-gradient(180deg, #2a3f55 0%, #1e3047 40%, #1a2c40 100%);
          border-right: 1px solid #3d4d5c;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
          overflow-x: hidden;
        }
        .chat-page-container .sidebar::-webkit-scrollbar { width: 4px; }
        .chat-page-container .sidebar::-webkit-scrollbar-thumb { background: #3d4d5c; border-radius: 2px; }
        
        .chat-page-container .current-user {
          display: flex; align-items: center; gap: 10px;
          padding: 14px 16px;
          background: linear-gradient(135deg, #2e4a63 0%, #1e3a52 100%);
          border-bottom: 1px solid #3d4d5c;
        }
        .chat-page-container .section-label {
          padding: 12px 16px 4px;
          font-size: 10px; font-weight: 700;
          color: #8ba3b5; letter-spacing: .08em; text-transform: uppercase;
        }
        .chat-page-container .group-label { margin-top: 8px; border-top: 1px solid #3d4d5c; padding-top: 14px; }
        .chat-page-container .friend-group-label { padding: 6px 16px 2px; font-size: 10px; color: #7b9ab5; letter-spacing: .04em; }
        
        .chat-page-container .friend-item {
          display: flex; align-items: center; gap: 10px;
          padding: 8px 16px; cursor: pointer;
          transition: background .12s;
        }
        .chat-page-container .friend-item:hover, .chat-page-container .friend-item.active-friend { background: rgba(102,192,244,.08); }
        .chat-page-container .group-chat-empty { padding: 10px 16px; font-size: 11px; color: #6a8a9f; line-height: 1.5; }
        .chat-page-container .group-chat-empty p + p { margin-top: 8px; }
        
        .chat-page-container .avatar-wrapper { position: relative; flex-shrink: 0; }
        .chat-page-container .avatar { width: 34px; height: 34px; border-radius: 3px; background: #2e4a63; display: block; }
        .chat-page-container .avatar.small { width: 26px; height: 26px; }
        .chat-page-container .avatar.msg-avatar { width: 32px; height: 32px; flex-shrink: 0; margin-top: 2px; }
        .chat-page-container .status-dot {
          position: absolute; bottom: -1px; right: -1px;
          width: 9px; height: 9px; border-radius: 50%; border: 2px solid #1e3047;
        }
        .chat-page-container .status-dot.online { background: #57cbde; }
        .chat-page-container .status-dot.offline { background: #6a8a9f; }
        
        .chat-page-container .user-info { display: flex; flex-direction: column; min-width: 0; }
        .chat-page-container .username { font-size: 13px; font-weight: 600; color: #c6d4df; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .chat-page-container .status-text { font-size: 10px; color: #7b9ab5; margin-top: 1px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        
        .chat-page-container .chat-area { flex: 1; display: flex; flex-direction: column; background: linear-gradient(180deg, #1f3247 0%, #1a2c40 100%); min-width: 0; }
        .chat-page-container .chat-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 16px; height: 48px;
          background: linear-gradient(135deg, #2e4a63 0%, #243d55 100%);
          border-bottom: 1px solid #3d4d5c; flex-shrink: 0;
        }
        .chat-page-container .chat-header-user {
          display: flex; align-items: center; gap: 9px;
          cursor: pointer; padding: 4px 8px; border-radius: 3px; transition: background .12s;
        }
        .chat-page-container .chat-header-user:hover { background: rgba(102,192,244,.1); }
        .chat-page-container .chat-header-name { font-size: 14px; font-weight: 600; color: #c6d4df; }
        .chat-page-container .close-btn {
          background: none; border: none; color: #7b9ab5;
          font-size: 14px; cursor: pointer; padding: 4px 8px; border-radius: 3px; transition: color .12s, background .12s;
        }
        .chat-page-container .close-btn:hover { color: #c6d4df; background: rgba(255,255,255,.05); }
        
        .chat-page-container .messages { flex: 1; overflow-y: auto; padding: 16px 20px; display: flex; flex-direction: column; gap: 4px; }
        .chat-page-container .messages::-webkit-scrollbar { width: 4px; }
        .chat-page-container .messages::-webkit-scrollbar-thumb { background: #3d4d5c; border-radius: 2px; }
        
        .chat-page-container .date-divider {
          text-align: center; font-size: 10px; color: #6a8a9f;
          margin: 12px 0 8px; position: relative;
        }
        .chat-page-container .date-divider::before, .chat-page-container .date-divider::after {
          content: ''; position: absolute; top: 50%; width: 35%; height: 1px; background: #3d4d5c;
        }
        .chat-page-container .date-divider::before { left: 0; }
        .chat-page-container .date-divider::after { right: 0; }
        
        .chat-page-container .message-group { display: flex; align-items: flex-start; gap: 10px; margin: 4px 0; }
        .chat-page-container .message-content { display: flex; flex-direction: column; gap: 2px; min-width: 0; max-width: 600px; }
        .chat-page-container .message-meta { display: flex; align-items: baseline; gap: 8px; margin-bottom: 2px; }
        .chat-page-container .msg-username { font-size: 12px; font-weight: 600; color: #66c0f4; }
        .chat-page-container .msg-username.self-name { color: #c6d4df; }
        .chat-page-container .msg-time { font-size: 10px; color: #6a8a9f; }
        .chat-page-container .msg-bubble { font-size: 13px; color: #c6d4df; line-height: 1.5; padding: 1px 0; display: flex; align-items: center; flex-wrap: wrap; gap: 4px; }
        .chat-page-container .game-badge {
          display: inline-flex; align-items: center; gap: 4px;
          background: #2e4a63; border: 1px solid #3d5a72; border-radius: 3px;
          padding: 1px 8px; font-size: 11px; color: #a3c4e0; font-weight: 600;
        }
        .chat-page-container .game-icon { font-size: 12px; }
        
        .chat-page-container .chat-input-bar {
          display: flex; align-items: center;
          background: linear-gradient(135deg, #1a2c40 0%, #16263a 100%);
          border-top: 1px solid #3d4d5c; padding: 8px 12px; gap: 6px; flex-shrink: 0;
        }
        .chat-page-container .chat-input {
          flex: 1; background: #2a3f55; border: 1px solid #3d4d5c; border-radius: 3px;
          color: #c6d4df; font-size: 13px; padding: 8px 12px; outline: none; transition: border-color .15s;
        }
        .chat-page-container .chat-input:focus { border-color: #66c0f4; }
        .chat-page-container .input-actions { display: flex; gap: 2px; }
        .chat-page-container .input-btn {
          background: none; border: none; color: #7b9ab5; font-size: 17px;
          cursor: pointer; padding: 5px 8px; border-radius: 3px; transition: color .12s, background .12s; line-height: 1;
        }
        .chat-page-container .input-btn:hover { color: #c6d4df; background: rgba(255,255,255,.06); }
        .chat-page-container .send-btn { font-size: 15px; color: #66c0f4; }
        .chat-page-container .send-btn:hover { color: #a0d7f7; background: rgba(102,192,244,.1); }
        
        .chat-page-container .popup-menu {
          position: fixed; z-index: 9999; min-width: 175px;
          background: linear-gradient(160deg, #2e4a63 0%, #233950 100%);
          border: 1px solid #4a6a80; border-radius: 3px;
          box-shadow: 0 6px 20px rgba(0,0,0,.55);
          display: none;
        }
        .chat-page-container .popup-menu.visible { display: block; }
        .chat-page-container .popup-item { padding: 10px 16px; font-size: 13px; color: #c6d4df; cursor: pointer; white-space: nowrap; transition: background .1s; text-align: left; }
        .chat-page-container .popup-item:hover { background: rgba(102,192,244,.15); color: #fff; }
        .chat-page-container .popup-divider { height: 1px; background: #3d5a72; margin: 0 8px; }
        
        .chat-page-container .toast {
          position: fixed; bottom: 30px; left: 50%;
          transform: translateX(-50%) translateY(10px);
          background: #2e4a63; border: 1px solid #4a6a80;
          color: #c6d4df; font-size: 12px; padding: 8px 20px; border-radius: 4px;
          box-shadow: 0 4px 16px rgba(0,0,0,.4);
          opacity: 0; pointer-events: none;
          transition: opacity .2s ease, transform .2s ease;
          z-index: 9998; white-space: nowrap;
        }
        .chat-page-container .toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }
        
        .chat-page-container .page-overlay {
          position: fixed; inset: 0; z-index: 200;
          background: linear-gradient(160deg, #1a2c40 0%, #14212f 100%);
          display: flex; align-items: flex-start; justify-content: center;
          overflow-y: auto;
        }
        .chat-page-container .page-overlay.hidden { display: none; }
        
        .chat-page-container .page-back-btn {
          position: absolute; top: 18px; left: 20px;
          background: rgba(255,255,255,.07); border: 1px solid #3d4d5c;
          color: #c6d4df; font-size: 13px; padding: 7px 14px; border-radius: 4px;
          cursor: pointer; transition: background .15s;
          z-index: 10;
        }
        .chat-page-container .page-back-btn:hover { background: rgba(102,192,244,.15); }
        
        .chat-page-container .profile-page {
          width: 100%; max-width: 860px;
          min-height: 100vh;
          position: relative;
          padding-bottom: 60px;
        }
        .chat-page-container .profile-banner {
          width: 100%; height: 200px;
          background: linear-gradient(135deg, #1a4a6e 0%, #0f3350 40%, #1a2c40 100%);
          position: relative;
        }
        .chat-page-container .profile-body { padding: 0 40px; text-align: left; }
        .chat-page-container .profile-avatar-wrap {
          position: relative; display: inline-block;
          margin-top: -52px; margin-bottom: 14px;
        }
        .chat-page-container .profile-avatar {
          width: 104px; height: 104px; border-radius: 6px;
          border: 4px solid #1a2c40; background: #2e4a63; display: block;
        }
        .chat-page-container .profile-status-dot {
          position: absolute; bottom: 4px; right: 4px;
          width: 18px; height: 18px; border-radius: 50%; border: 3px solid #1a2c40;
        }
        .chat-page-container .profile-status-dot.online { background: #57cbde; }
        .chat-page-container .profile-info { margin-bottom: 20px; }
        .chat-page-container .profile-name { font-size: 28px; font-weight: 700; color: #e8f4fd; margin-bottom: 6px; }
        .chat-page-container .profile-status-label { font-size: 12px; }
        .chat-page-container .profile-status-label.online-label { color: #57cbde; }
        
        .chat-page-container .profile-actions { display: flex; gap: 10px; margin-bottom: 32px; }
        .chat-page-container .profile-btn {
          padding: 10px 22px; border-radius: 4px; font-size: 13px; font-weight: 600;
          cursor: pointer; border: none; transition: all .15s;
        }
        .chat-page-container .profile-btn.primary { background: linear-gradient(135deg, #1a82c4 0%, #156fa8 100%); color: #fff; }
        .chat-page-container .profile-btn.primary:hover { background: linear-gradient(135deg, #2296dc 0%, #1a82c4 100%); }
        .chat-page-container .profile-btn.secondary { background: rgba(255,255,255,.07); border: 1px solid #3d5a72; color: #c6d4df; }
        .chat-page-container .profile-btn.secondary:hover { background: rgba(255,255,255,.12); }
        
        .chat-page-container .profile-sections { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
        .chat-page-container .profile-card {
          background: rgba(255,255,255,.04); border: 1px solid #2e4a63;
          border-radius: 6px; padding: 18px;
        }
        .chat-page-container .profile-card-title { font-size: 10px; font-weight: 700; color: #8ba3b5; letter-spacing: .08em; text-transform: uppercase; margin-bottom: 14px; }
        .chat-page-container .profile-stat-row { display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px solid #2e4a63; }
        .chat-page-container .profile-stat-row:last-child { border-bottom: none; }
        .chat-page-container .stat-label { font-size: 12px; color: #7b9ab5; }
        .chat-page-container .stat-value { font-size: 12px; color: #c6d4df; font-weight: 600; }
        
        .chat-page-container .profile-game-item { display: flex; align-items: center; gap: 12px; padding: 8px 0; border-bottom: 1px solid #2e4a63; }
        .chat-page-container .profile-game-item:last-child { border-bottom: none; }
        .chat-page-container .game-icon-lg { font-size: 26px; }
        .chat-page-container .profile-game-info { display: flex; flex-direction: column; }
        .chat-page-container .profile-game-name { font-size: 13px; color: #c6d4df; font-weight: 600; }
        .chat-page-container .profile-game-hours { font-size: 11px; color: #7b9ab5; margin-top: 2px; }
        
        .chat-page-container .mutual-friend { display: flex; align-items: center; gap: 10px; padding: 8px 0; font-size: 13px; color: #c6d4df; border-bottom: 1px solid #2e4a63; }
        .chat-page-container .mutual-friend:last-child { border-bottom: none; }
        .chat-page-container .mutual-avatar { width: 30px; height: 30px; border-radius: 3px; }
        
        .chat-page-container .voice-page {
          width: 100%; max-width: 640px;
          min-height: 100vh;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          padding: 80px 40px 60px;
          position: relative;
        }
        .chat-page-container .voice-back { left: 50%; transform: translateX(-50%); top: 20px; position: fixed; }
        .chat-page-container .voice-room-header { text-align: center; margin-bottom: 48px; }
        .chat-page-container .voice-room-title { font-size: 22px; font-weight: 700; color: #e8f4fd; margin-bottom: 6px; }
        .chat-page-container .voice-room-sub { font-size: 13px; color: #7b9ab5; }
        
        .chat-page-container .voice-participants {
          display: flex; align-items: center; justify-content: center; gap: 0;
          margin-bottom: 24px; width: 100%;
        }
        .chat-page-container .participant { display: flex; flex-direction: column; align-items: center; gap: 10px; }
        .chat-page-container .participant-avatar-wrap { position: relative; }
        .chat-page-container .participant-avatar { width: 90px; height: 90px; border-radius: 8px; background: #2e4a63; display: block; }
        .chat-page-container .speaking-ring {
          position: absolute; inset: -5px; border-radius: 10px;
          border: 3px solid transparent; transition: border-color .2s;
        }
        .chat-page-container .speaking-ring.speaking-active { border-color: #57cbde; animation: pulse-ring 1.4s ease-in-out infinite; }
        @keyframes pulse-ring {
          0%, 100% { box-shadow: 0 0 0 0 rgba(87,203,222,.4); }
          50% { box-shadow: 0 0 0 8px rgba(87,203,222,0); }
        }
        .chat-page-container .participant-name { font-size: 14px; font-weight: 600; color: #c6d4df; }
        .chat-page-container .participant-mic-status { font-size: 16px; }
        
        .chat-page-container .voice-connector {
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          flex: 1; max-width: 120px; padding: 0 8px; margin-bottom: 36px;
        }
        .chat-page-container .connector-line { width: 100%; height: 2px; background: linear-gradient(90deg, #2e4a63, #57cbde, #2e4a63); }
        .chat-page-container .signal-dots { display: flex; gap: 6px; margin-top: 8px; }
        .chat-page-container .dot {
          width: 6px; height: 6px; border-radius: 50%; background: #57cbde;
          animation: signal-blink 1.2s ease-in-out infinite;
        }
        .chat-page-container .dot.d1 { animation-delay: 0s; }
        .chat-page-container .dot.d2 { animation-delay: .3s; }
        .chat-page-container .dot.d3 { animation-delay: .6s; }
        @keyframes signal-blink {
          0%, 100% { opacity: .25; transform: scale(.8); }
          50% { opacity: 1; transform: scale(1.1); }
        }
        .chat-page-container .voice-duration { font-size: 36px; font-weight: 200; color: #c6d4df; letter-spacing: .08em; margin-bottom: 36px; }
        .chat-page-container .voice-controls { width: 100%; max-width: 440px; }
        .chat-page-container .volume-row {
          display: flex; align-items: center; gap: 12px;
          background: rgba(255,255,255,.04); border: 1px solid #2e4a63;
          border-radius: 8px; padding: 14px 18px; margin-bottom: 20px;
        }
        .chat-page-container .vol-label { font-size: 13px; color: #8ba3b5; white-space: nowrap; }
        .chat-page-container .vol-slider {
          flex: 1; height: 4px; border-radius: 2px; outline: none; border: none;
          cursor: pointer; appearance: none;
        }
        .chat-page-container .vol-slider::-webkit-slider-thumb { appearance: none; width: 14px; height: 14px; border-radius: 50%; background: #66c0f4; cursor: pointer; }
        .chat-page-container .vol-value { font-size: 12px; color: #66c0f4; font-weight: 600; min-width: 32px; text-align: right; }
        
        .chat-page-container .control-btns { display: flex; gap: 12px; justify-content: center; }
        .chat-page-container .ctrl-btn {
          display: flex; flex-direction: column; align-items: center; gap: 6px;
          background: rgba(255,255,255,.06); border: 1px solid #3d4d5c;
          border-radius: 10px; padding: 16px 24px;
          cursor: pointer; transition: all .15s; min-width: 78px;
        }
        .chat-page-container .ctrl-btn:hover { background: rgba(102,192,244,.12); border-color: #66c0f4; }
        .chat-page-container .ctrl-btn.active { background: rgba(87,203,222,.15); border-color: #57cbde; }
        .chat-page-container .ctrl-btn.muted { background: rgba(200,80,80,.12); border-color: #c85050; }
        .chat-page-container .ctrl-btn.hangup-btn { background: rgba(200,60,60,.18); border-color: #c83c3c; }
        .chat-page-container .ctrl-btn.hangup-btn:hover { background: rgba(220,60,60,.32); }
        .chat-page-container .ctrl-icon { font-size: 22px; }
        .chat-page-container .ctrl-label { font-size: 10px; color: #8ba3b5; text-transform: uppercase; letter-spacing: .05em; }
        
        .chat-page-container .voice-quality { display: flex; align-items: center; gap: 8px; margin-top: 28px; }
        .chat-page-container .quality-dot { width: 8px; height: 8px; border-radius: 50%; }
        .chat-page-container .quality-dot.good { background: #57cbde; box-shadow: 0 0 6px #57cbde; }
        .chat-page-container .quality-label { font-size: 12px; color: #7b9ab5; }
      ` }} />

      {/* LEFT SIDEBAR */}
      <div className="sidebar">
        <div className="current-user">
          <div className="avatar-wrapper">
            <img src="https://api.dicebear.com/7.x/bottts/svg?seed=abby" alt="abby" className="avatar" />
            <span className="status-dot online"></span>
          </div>
          <div className="user-info">
            <span className="username">abby</span>
            <span className="status-text">Aktif</span>
          </div>
        </div>

        <div className="section-label">TEMAN</div>
        <div className="friend-group-label">Teman Aktif (1)</div>

        <div className="friend-item active-friend" onClick={(e) => handleFriendClick(e, "tunamayo")}>
          <div className="avatar-wrapper">
            <img src="https://api.dicebear.com/7.x/bottts/svg?seed=tunamayo" alt="tuna mayo" className="avatar" />
            <span className="status-dot online"></span>
          </div>
          <div className="user-info">
            <span className="username">tuna mayo</span>
            <span className="status-text">Aktif</span>
          </div>
        </div>

        <div className="friend-group-label">Teman Tidak Aktif (1)</div>

        <div className="friend-item" onClick={(e) => handleFriendClick(e, "xelec")}>
          <div className="avatar-wrapper">
            <img src="https://api.dicebear.com/7.x/bottts/svg?seed=xelec" alt="Xelec Bau" className="avatar" />
            <span className="status-dot offline"></span>
          </div>
          <div className="user-info">
            <span className="username">Xelec Bau</span>
            <span className="status-text">Terakhir aktif 13 jam yang lalu</span>
          </div>
        </div>

        <div className="section-label group-label">GRUP OBROLAN</div>
        <div className="group-chat-empty">
          <p>Semua grup chat yang kamu ikuti akan muncul di sini.</p>
          <p>Kamu bisa memulai obrolan dengan teman atau bergabung ke grup chat Steam.</p>
        </div>
      </div>

      {/* MAIN CHAT AREA */}
      <div className="chat-area">
        <div className="chat-header">
          <div className="chat-header-user" onClick={(e) => handleFriendClick(e, "header")}>
            <img src="https://api.dicebear.com/7.x/bottts/svg?seed=tunamayo" alt="tuna mayo" className="avatar small" />
            <span className="chat-header-name">tuna mayo</span>
          </div>
          <button className="close-btn flex items-center justify-center"><X className="w-3.5 h-3.5" /></button>
        </div>

        <div className="messages" id="messagesContainer">
          <div className="date-divider">Selasa, 31 Maret 2026</div>

          {messageGroups.map((group) => (
            <React.Fragment key={group.id}>
              {group.isGameInvite ? (
                <div className="message-group">
                  <img src="https://api.dicebear.com/7.x/bottts/svg?seed=tunamayo" alt="tuna mayo" className="avatar msg-avatar" />
                  <div className="message-content">
                    <div className="message-meta">
                      <span className="msg-username">tuna mayo</span>
                      <span className="msg-time">{group.time}</span>
                    </div>
                    <div className="msg-bubble">
                      tuna mayo &nbsp;mengundangmu untuk bermain &nbsp;
                      <span className="game-badge">
                        <Mountain className="w-3 h-3 inline mr-1 text-[#66c0f4]" /> PEAK
                      </span>
                    </div>
                    <div className="msg-bubble">
                      tuna mayo &nbsp;mengundangmu untuk bermain &nbsp;
                      <span className="game-badge">
                        <Mountain className="w-3 h-3 inline mr-1 text-[#66c0f4]" /> PEAK
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className={`message-group ${group.sender === "abby" ? "self" : ""}`}>
                  <img
                    src={`https://api.dicebear.com/7.x/bottts/svg?seed=${group.sender}`}
                    alt={group.sender}
                    className="avatar msg-avatar"
                  />
                  <div className="message-content">
                    <div className="message-meta">
                      <span className={`msg-username ${group.sender === "abby" ? "self-name" : ""}`}>{group.sender}</span>
                      <span className="msg-time">{group.time}</span>
                    </div>
                    {group.bubbles.map((bubble, bIdx) => (
                      <div key={bIdx} className="msg-bubble">{bubble}</div>
                    ))}
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Chat Input Bar */}
        <form onSubmit={handleSendMessage} className="chat-input-bar">
          <input
            type="text"
            className="chat-input"
            placeholder=""
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
          />
          <div className="input-actions flex items-center gap-1">
            <button type="submit" className="input-btn send-btn flex items-center justify-center p-2"><Send className="w-4 h-4" /></button>
            <button type="button" className="input-btn flex items-center justify-center p-2"><Smile className="w-4 h-4" /></button>
            <button type="button" className="input-btn flex items-center justify-center p-2"><Paperclip className="w-4 h-4" /></button>
            <button type="button" className="input-btn flex items-center justify-center p-2"><Mic className="w-4 h-4" /></button>
          </div>
        </form>
      </div>

      {/* POPUP MENU */}
      {popup && popup.visible && (
        <>
          <div className="fixed inset-0 z-[9998]" onClick={closePopup} />
          <div
            className="popup-menu visible"
            style={{ left: `${popup.x}px`, top: `${popup.y}px` }}
          >
            <div className="popup-item" onClick={() => handleAction("voice")}>Mulai Obrolan Suara</div>
            <div className="popup-divider"></div>
            <div className="popup-item" onClick={() => handleAction("profile")}>Lihat Profil</div>
          </div>
        </>
      )}

      {/* PROFILE PAGE OVERLAY */}
      <div className={`page-overlay ${profileVisible ? "" : "hidden"}`}>
        <div className="profile-page">
          <button className="page-back-btn flex items-center gap-1.5" onClick={() => setProfileVisible(false)}>
            <ArrowLeft className="w-4 h-4" /> Kembali
          </button>

          <div className="profile-banner"></div>

          <div className="profile-body">
            <div className="profile-avatar-wrap">
              <img src="https://api.dicebear.com/7.x/bottts/svg?seed=tunamayo" alt="tuna mayo" className="profile-avatar" />
              <span className="profile-status-dot online"></span>
            </div>

            <div className="profile-info">
              <h1 className="profile-name">tuna mayo</h1>
              <span className="profile-status-label online-label flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#57cbde] shadow-[0_0_6px_#57cbde]"></span> Aktif Sekarang
              </span>
            </div>

            <div className="profile-actions flex gap-3">
              <button
                className="profile-btn primary flex items-center justify-center gap-2"
                onClick={() => {
                  setProfileVisible(false);
                  setVoiceVisible(true);
                }}
              >
                <Mic className="w-4 h-4" /> Mulai Obrolan Suara
              </button>
              <button className="profile-btn secondary flex items-center justify-center gap-2" onClick={() => setProfileVisible(false)}>
                <MessageSquare className="w-4 h-4" /> Kirim Pesan
              </button>
            </div>

            <div className="profile-sections">
              <div className="profile-card">
                <div className="profile-card-title">INFORMASI</div>
                <div className="profile-stat-row">
                  <span className="stat-label">Bergabung sejak</span>
                  <span className="stat-value">14 Februari 2019</span>
                </div>
                <div className="profile-stat-row">
                  <span className="stat-label">Lokasi</span>
                  <span className="stat-value">Indonesia</span>
                </div>
                <div className="profile-stat-row">
                  <span className="stat-label">Level</span>
                  <span className="stat-value">42</span>
                </div>
              </div>

              <div className="profile-card">
                <div className="profile-card-title">GAME TERKINI</div>
                <div className="profile-game-item flex items-center gap-3">
                  <span className="game-icon-lg p-2 bg-[#2e4a63]/50 border border-[#3d5a72]/30 rounded"><Mountain className="w-6 h-6 text-[#57cbde]" /></span>
                  <div className="profile-game-info">
                    <span className="profile-game-name">PEAK</span>
                    <span className="profile-game-hours">127 jam dimainkan</span>
                  </div>
                </div>
                <div className="profile-game-item flex items-center gap-3">
                  <span className="game-icon-lg p-2 bg-[#2e4a63]/50 border border-[#3d5a72]/30 rounded"><Sword className="w-6 h-6 text-[#c85050]" /></span>
                  <div className="profile-game-info">
                    <span className="profile-game-name">Elden Ring</span>
                    <span className="profile-game-hours">84 jam dimainkan</span>
                  </div>
                </div>
                <div className="profile-game-item flex items-center gap-3">
                  <span className="game-icon-lg p-2 bg-[#2e4a63]/50 border border-[#3d5a72]/30 rounded"><Globe className="w-6 h-6 text-[#a4d007]" /></span>
                  <div className="profile-game-info">
                    <span className="profile-game-name">Terraria</span>
                    <span className="profile-game-hours">312 jam dimainkan</span>
                  </div>
                </div>
              </div>

              <div className="profile-card">
                <div className="profile-card-title">TEMAN BERSAMA</div>
                <div className="mutual-friend">
                  <img src="https://api.dicebear.com/7.x/bottts/svg?seed=abby" className="mutual-avatar" alt="abby" />
                  <span>abby</span>
                </div>
                <div className="mutual-friend">
                  <img src="https://api.dicebear.com/7.x/bottts/svg?seed=xelec" className="mutual-avatar" alt="xelec" />
                  <span>Xelec Bau</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* VOICE ROOM OVERLAY */}
      <div className={`page-overlay ${voiceVisible ? "" : "hidden"}`}>
        <div className="voice-page">
          <button
            className="page-back-btn voice-back flex items-center gap-1.5"
            onClick={() => {
              setVoiceVisible(false);
              showToastMsg("Obrolan suara diakhiri");
            }}
          >
            <ArrowLeft className="w-4 h-4" /> Kembali
          </button>

          <div className="voice-room-header flex flex-col items-center">
            <div className="voice-room-title flex items-center gap-2">
              <Mic className="w-6 h-6 text-[#57cbde]" /> Obrolan Suara
            </div>
            <div className="voice-room-sub">dengan tuna mayo</div>
          </div>

          <div className="voice-participants">
            <div className="participant" id="participantAbby">
              <div className="participant-avatar-wrap">
                <img src="https://api.dicebear.com/7.x/bottts/svg?seed=abby" className="participant-avatar" alt="abby" />
                <div className={`speaking-ring ${abbySpeaking ? "speaking-active" : ""}`} />
              </div>
              <span className="participant-name">abby</span>
              <span className="participant-mic-status flex items-center justify-center h-6">
                {micOn && !deafOn ? <Mic className="w-4 h-4 text-[#57cbde]" /> : <MicOff className="w-4 h-4 text-[#c85050]" />}
              </span>
            </div>

            <div className="voice-connector">
              <div className="connector-line"></div>
              <div className="signal-dots">
                <span className="dot d1"></span>
                <span className="dot d2"></span>
                <span className="dot d3"></span>
              </div>
            </div>

            <div className="participant" id="participantTuna">
              <div className="participant-avatar-wrap">
                <img src="https://api.dicebear.com/7.x/bottts/svg?seed=tunamayo" className="participant-avatar" alt="tuna" />
                <div className={`speaking-ring ${tunaSpeaking ? "speaking-active" : ""}`} />
              </div>
              <span className="participant-name">tuna mayo</span>
              <span className="participant-mic-status flex items-center justify-center h-6">
                <Mic className="w-4 h-4 text-[#57cbde]" />
              </span>
            </div>
          </div>

          <div className="voice-duration">{formatDuration(voiceSeconds)}</div>

          <div className="voice-controls">
            <div className="volume-row flex items-center gap-3">
              <span className="vol-label flex items-center gap-1.5">
                <Volume2 className="w-4 h-4 text-[#66c0f4]" /> Volume
              </span>
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                className="vol-slider"
                style={{
                  background: `linear-gradient(90deg, #66c0f4 ${volume}%, #3d5a72 ${volume}%)`
                }}
                onChange={(e) => setVolume(Number(e.target.value))}
              />
              <span className="vol-value">{volume}%</span>
            </div>

            <div className="control-btns flex justify-center gap-3">
              <button
                className={`ctrl-btn ${micOn && !deafOn ? "active" : "muted"}`}
                onClick={() => {
                  if (!deafOn) setMicOn(!micOn);
                }}
                title="Mic"
              >
                <span className="ctrl-icon flex items-center justify-center h-8">
                  {micOn && !deafOn ? <Mic className="w-5 h-5 text-[#57cbde]" /> : <MicOff className="w-5 h-5 text-[#c85050]" />}
                </span>
                <span className="ctrl-label">Mic</span>
              </button>
              <button
                className={`ctrl-btn ${speakerOn && !deafOn ? "active" : "muted"}`}
                onClick={() => {
                  if (!deafOn) setSpeakerOn(!speakerOn);
                }}
                title="Speaker"
              >
                <span className="ctrl-icon flex items-center justify-center h-8">
                  {speakerOn && !deafOn ? <Volume2 className="w-5 h-5 text-[#57cbde]" /> : <VolumeX className="w-5 h-5 text-[#c85050]" />}
                </span>
                <span className="ctrl-label">Speaker</span>
              </button>
              <button
                className={`ctrl-btn ${deafOn ? "active" : ""}`}
                onClick={() => {
                  const newDeaf = !deafOn;
                  setDeafOn(newDeaf);
                  if (newDeaf) {
                    setSpeakerOn(false);
                    setMicOn(false);
                  } else {
                    setSpeakerOn(true);
                    setMicOn(true);
                  }
                }}
                title="Tuli"
              >
                <span className="ctrl-icon flex items-center justify-center h-8">
                  <Headphones className={`w-5 h-5 ${deafOn ? 'text-[#57cbde]' : 'text-[#7b9ab5]'}`} />
                </span>
                <span className="ctrl-label">Headset</span>
              </button>
              <button
                className="ctrl-btn hangup-btn"
                onClick={() => {
                  setVoiceVisible(false);
                  showToastMsg("Obrolan suara diakhiri");
                }}
                title="Akhiri"
              >
                <span className="ctrl-icon flex items-center justify-center h-8">
                  <PhoneOff className="w-5 h-5 text-white" />
                </span>
                <span className="ctrl-label">Akhiri</span>
              </button>
            </div>
          </div>

          <div className="voice-quality">
            <span className="quality-dot good"></span>
            <span className="quality-label">Koneksi: Bagus</span>
          </div>
        </div>
      </div>

      {/* TOAST MESSAGE */}
      <div className={`toast ${toast.visible ? "show" : ""}`}>{toast.message}</div>

    </div>
  );
}
