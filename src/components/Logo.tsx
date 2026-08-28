"use client";

import React from "react";
import { HeartPulse } from "lucide-react";

interface LogoProps {
  className?: string;
  theme?: "dark" | "light";
  showTagline?: boolean;
}

export default function Logo({ className = "h-8 w-8", theme = "dark", showTagline = true }: LogoProps) {
  const isDark = theme === "dark";
  const textColor = isDark ? "text-white" : "text-slate-900";
  const taglineColor = isDark ? "text-slate-300" : "text-slate-500";
  
  return (
    <div className="flex flex-col items-start select-none font-sans">
      <div className="flex items-center gap-2.5">
        <div className="p-2 rounded-xl bg-teal-50 border border-teal-100/50 shadow-sm shrink-0 flex items-center justify-center">
          <HeartPulse className="h-6 w-6 text-teal-600 animate-pulse" strokeWidth={2.5} />
        </div>

        <div className="flex flex-col text-left justify-center">
          <span className={`text-2xl font-extrabold tracking-tight leading-none ${textColor}`}>
            Schedula<span className="text-teal-500">.</span>
          </span>
        </div>
      </div>

      {showTagline && (
        <div className="flex items-center gap-1.5 mt-2 w-full pl-0.5">
          <div className="h-[1.2px] w-3 bg-teal-500/30" />
          <span className={`text-[8px] font-bold uppercase tracking-[0.2em] ${taglineColor}`}>
            BOOK • CONSULT • FEEL BETTER
          </span>
          <div className="h-[1.2px] w-3 bg-teal-500/30" />
        </div>
      )}
    </div>
  );
}
