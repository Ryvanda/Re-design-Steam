"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("user@test.com");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.success) {
        // Typically you'd set a cookie or localStorage here
        // We'll just use localStorage for dummy persistency
        localStorage.setItem("user", JSON.stringify(data.user));
        router.push("/");
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError("An error occurred during login.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="bg-[#181a21] p-8 rounded-md w-full max-w-md shadow-2xl border border-[#2d3b48]">
        <h1 className="text-3xl font-bold text-white mb-6 uppercase tracking-wider">Sign In</h1>
        
        {error && (
          <div className="bg-red-500/20 text-red-400 p-3 rounded mb-6 text-sm border border-red-500/50">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-[#1a9fff] text-xs font-semibold uppercase mb-2">
              Sign in with account name or email
            </label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#32353c] text-white p-3 rounded border-none focus:ring-2 focus:ring-[#1a9fff] outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-[#8f98a0] text-xs font-semibold uppercase mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#32353c] text-white p-3 rounded border-none focus:ring-2 focus:ring-[#1a9fff] outline-none"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-[#27a2fb] to-[#1a6ea6] hover:from-[#35b1fb] hover:to-[#2284c6] text-white font-medium py-3 rounded transition-all disabled:opacity-50"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
          
          <p className="text-center text-[#8f98a0] text-sm mt-4">
            Hint: Use <strong>user@test.com</strong> / <strong>password123</strong>
          </p>
        </form>
      </div>
    </div>
  );
}
