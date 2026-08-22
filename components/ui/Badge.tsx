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
    teal: "bg-[#CCFBF1] text-[#0F766E] border border-[#0D9488]/30 dark:bg-[#0D9488]/15 dark:text-[#5EEAD4] dark:border-[#0D9488]/30",
    gold: "bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B]/30 dark:bg-[#F59E0B]/15 dark:text-[#FCD34D] dark:border-[#F59E0B]/30",
    emerald: "bg-[#ECFDF5] text-[#065F46] border border-[#10B981]/30 dark:bg-[#10B981]/15 dark:text-[#6EE7B7] dark:border-[#10B981]/30",
    dark: "bg-[#141926] text-[#CBD5E1] border border-[#1E2638]",
    neutral: "bg-[#F1F5F9] text-[#334155] border border-[#E2E8F0] dark:bg-[#141926] dark:text-[#CBD5E1] dark:border-[#1E2638]",
    outline: "bg-transparent text-[#334155] border border-[#CBD5E1] dark:text-[#CBD5E1] dark:border-[#1E2638]",
  };

  return (
    <span
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
