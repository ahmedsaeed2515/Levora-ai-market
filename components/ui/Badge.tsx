import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "teal" | "gold" | "emerald" | "dark" | "neutral" | "outline";
  size?: "sm" | "md";
  className?: string;
}

export function Badge({
  children,
  variant = "teal",
  size = "sm",
  className = "",
}: BadgeProps) {
  const baseClasses =
    "inline-flex items-center gap-1.5 font-semibold rounded-full transition-all duration-150 select-none";

  const sizeClasses = {
    sm: "px-2.5 py-0.5 text-[11px]",
    md: "px-3.5 py-1 text-xs",
  };

  const variantClasses = {
    teal: "bg-[#CCFBF1]/80 text-[#0F766E] border border-[#0D9488]/30 dark:bg-[#0D9488]/15 dark:text-[#5EEAD4] dark:border-[#0D9488]/30",
    gold: "bg-[#FEF3C7] text-[#B45309] border border-[#F59E0B]/30 dark:bg-[#F59E0B]/15 dark:text-[#FCD34D] dark:border-[#F59E0B]/30",
    emerald: "bg-[#ECFDF5] text-[#047857] border border-[#10B981]/25 dark:bg-[#10B981]/15 dark:text-[#6EE7B7] dark:border-[#10B981]/30",
    dark: "bg-[#151923] text-[#94A3B8] border border-[#1E2433]",
    neutral: "bg-[#F1F4F9] text-[#475569] border border-[#E2E6EE] dark:bg-[#151923] dark:text-[#94A3B8] dark:border-[#1E2433]",
    outline: "bg-transparent text-[#475569] border border-[#E2E6EE] dark:text-[#94A3B8] dark:border-[#1E2433]",
  };

  return (
    <span
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
