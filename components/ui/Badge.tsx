import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "cobalt" | "gold" | "dark" | "emerald" | "outline" | "neutral";
  size?: "sm" | "md";
  className?: string;
}

export function Badge({
  children,
  variant = "cobalt",
  size = "sm",
  className = "",
}: BadgeProps) {
  const baseClasses =
    "inline-flex items-center gap-1.5 font-medium rounded-full transition-all duration-200";

  const sizeClasses = {
    sm: "px-2.5 py-0.5 text-xs",
    md: "px-3.5 py-1 text-sm",
  };

  const variantClasses = {
    cobalt: "bg-[#EEF2FE] text-[#2B54E8] border border-[#2B54E8]/20",
    gold: "bg-[#FEF3C7] text-[#B45309] border border-[#F59E0B]/30",
    emerald: "bg-[#ECFDF5] text-[#047857] border border-[#10B981]/25",
    dark: "bg-[#141721] text-[#9AA3B4] border border-[#1E2230]",
    neutral: "bg-[#F7F8FA] text-[#4E5666] border border-[#E2E5EC]",
    outline: "bg-transparent text-[#4E5666] border border-[#E2E5EC]",
  };

  return (
    <span
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
