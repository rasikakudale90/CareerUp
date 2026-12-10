"use client";

import React from "react";
import Link from "next/link";
import { Lock, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { SpotlightCard } from "@/components/motion/SpotlightCard";

/** Loading state shown while verifying the persisted user session. */
export function SessionLoadingGate() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-[var(--accent)] border-t-transparent animate-spin" />
        <span className="text-xs text-[var(--text-muted)] font-medium">Verifying Session...</span>
      </div>
    </div>
  );
}

interface ProtectedAuthGateProps {
  title?: string;
  description?: string;
}

/** Authentication gate blocking unauthenticated visitors from private CareerUp routes. */
export function ProtectedAuthGate({
  title = "Protected Career Center",
  description = "You are currently logged out. Please sign in or create an account to upload your resume, access your personalized Career DNA, and view your roadmap.",
}: ProtectedAuthGateProps) {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] flex flex-col relative overflow-hidden">
      {/* ATMOSPHERIC BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/career1.png"
          alt="Cinematic Landscape"
          className="w-full h-full object-cover object-center opacity-15 filter blur-[2px] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-[var(--bg-primary)]/85 to-[var(--bg-primary)]/70" />
      </div>

      <div className="relative z-20">
        <Navbar />
      </div>

      <main className="flex-1 flex items-center justify-center p-4 relative z-10 my-8">
        <div className="w-full max-w-md">
          <SpotlightCard className="p-8 sm:p-10 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-2xl text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-[var(--accent)]/15 text-[var(--accent)] flex items-center justify-center mx-auto border border-[var(--accent)]/30 shadow-xl">
              <Lock className="h-8 w-8" />
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-500 border border-amber-500/30">
                Authentication Required
              </span>
              <h2 className="text-2xl font-bold text-[var(--text-primary)] tracking-tight mt-2">
                {title}
              </h2>
              <p className="text-xs text-[var(--text-secondary)] mt-1.5 leading-relaxed">
                {description}
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <Link
                href="/auth/signin"
                className="w-full py-3.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all"
              >
                <span className="shimmer-text">Sign In to Your Account</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/auth/register"
                className="w-full py-3.5 rounded-xl bg-[var(--bg-card-subtle)] hover:bg-[var(--border-color)] border border-[var(--border-color)] text-xs font-semibold text-[var(--text-primary)] flex items-center justify-center transition-colors"
              >
                Create New Student Profile
              </Link>
            </div>
          </SpotlightCard>
        </div>
      </main>
    </div>
  );
}
