import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "cobalt" | "gold" | "dark" | "emerald" | "outline";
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
    cobalt:
      "bg-[#EEF2FF] text-[#315CF5] border border-[#315CF5]/20 dark:bg-[#315CF5]/10 dark:text-[#6085FF] dark:border-[#315CF5]/30",
    gold: "bg-[#FEF8E7] text-[#B78103] border border-[#F2C94C]/40 dark:bg-[#F2C94C]/10 dark:text-[#F2C94C] dark:border-[#F2C94C]/30",
    emerald:
      "bg-[#ECFDF5] text-[#059669] border border-[#10B981]/30 dark:bg-[#10B981]/10 dark:text-[#34D399] dark:border-[#10B981]/30",
    dark: "bg-[#1C2029] text-[#9CA3AF] border border-[#252932]",
    outline: "bg-transparent text-[#626A78] border border-[#E4E7EC] dark:border-[#252932] dark:text-[#9CA3AF]",
  };

  return (
    <span
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
