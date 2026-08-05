"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { isLoggedIn, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Only redirect if not loading and not logged in
    if (!isLoading && !isLoggedIn) {
      router.push("/login");
    }
  }, [isLoggedIn, isLoading, router]);

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#1a0b2e] via-[#2d1b4e] to-[#0d0d2b] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-[#F30050]/20 border-t-[#F30050] rounded-full animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-purple-500/20 border-b-purple-500 rounded-full animate-spin animation-delay-150" />
            </div>
          </div>
          <p className="text-white/60 text-sm animate-pulse">Checking authentication...</p>
        </div>
      </div>
    );
  }

  // If not logged in, don't render children (will redirect)
  if (!isLoggedIn) {
    return null;
  }

  // Render children if logged in
  return <>{children}</>;
};

export default ProtectedRoute;