"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

export default function LoginPage() {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  
  const { isLoggedIn, login } = useAuth();
  const router = useRouter();

  // Redirect if already logged in
  useEffect(() => {
    if (isLoggedIn) {
      router.push("/");
    }
  }, [isLoggedIn, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (username && password) {
      login(username);
      router.push("/");
    } else {
      setError("Please fill in all fields");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a0b2e] via-[#2d1b4e] to-[#0d0d2b] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-5xl font-bold bg-gradient-to-r from-[#F30050] to-[#ff6b9d] bg-clip-text text-transparent mb-2">
            SW Explorer
          </div>
          <p className="text-white/40 text-sm">Sign in to explore the Star Wars universe</p>
        </div>

        {/* Login Card */}
        <div className="bg-[#1a0b2e]/80 backdrop-blur-sm rounded-2xl border border-white/10 p-8 shadow-2xl">
          <h2 className="text-2xl text-center font-bold text-white mb-6">Welcome Back</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-white/60">Username</label>
              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setError("");
                }}
                className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/30 focus:border-[#F30050] focus:outline-none focus:ring-2 focus:ring-[#F30050]/20 transition-all"
                disabled={isLoading}
                autoFocus
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-white/60">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/30 focus:border-[#F30050] focus:outline-none focus:ring-2 focus:ring-[#F30050]/20 transition-all"
                disabled={isLoading}
              />
            </div>

            {error && (
              <div className="rounded-lg bg-red-500/20 px-4 py-2 text-sm text-red-400 animate-fadeIn">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="relative w-full overflow-hidden rounded-lg bg-[#F30050] py-3 font-medium text-white transition-all hover:bg-[#d00045] hover:shadow-lg hover:shadow-[#F30050]/30 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Logging in...
                </span>
              ) : (
                "Sign In"
              )}
            </button>

            <div className="mt-4 text-center text-xs text-white/40">
              <p>Demo: Use any username and password</p>
              <p className="mt-1">(Mock authentication for demo purposes)</p>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-white/20 text-xs">
          <p>© 2024 Star Wars Explorer. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}