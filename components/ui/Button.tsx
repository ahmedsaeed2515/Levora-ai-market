import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "cobalt" | "secondary" | "outline" | "ghost" | "white";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  children: React.ReactNode;
  className?: string;
}

export function Button({
  variant = "cobalt",
  size = "md",
  icon,
  iconPosition = "right",
  children,
  className = "",
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed select-none";

  const sizeClasses = {
    sm: "px-3.5 py-1.5 text-xs gap-1.5",
    md: "px-5 py-2.5 text-sm gap-2",
    lg: "px-7 py-3.5 text-base gap-2.5 font-semibold",
  };

  const variantClasses = {
    cobalt:
      "bg-[#315CF5] text-white hover:bg-[#2449D8] shadow-md shadow-[#315CF5]/20 hover:shadow-lg hover:shadow-[#315CF5]/30 focus-visible:ring-2 focus-visible:ring-[#315CF5] focus-visible:ring-offset-2",
    secondary:
      "bg-[#161922] text-[#F3F4F6] hover:bg-[#1F2330] border border-[#252932] hover:border-[#315CF5]/40 focus-visible:ring-2 focus-visible:ring-[#315CF5]",
    outline:
      "bg-transparent text-[#111318] hover:bg-[#F6F7F9] border border-[#E4E7EC] hover:border-[#315CF5] dark:text-[#F3F4F6] dark:border-[#252932] dark:hover:bg-[#161922] dark:hover:border-[#315CF5]/50",
    ghost:
      "bg-transparent text-[#626A78] hover:text-[#111318] hover:bg-black/5 dark:text-[#9CA3AF] dark:hover:text-white dark:hover:bg-white/5",
    white:
      "bg-white text-[#111318] hover:bg-[#F6F7F9] shadow-lg shadow-black/10 font-bold",
  };

  return (
    <button
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {icon && iconPosition === "right" && <span>{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === "left" && <span>{icon}</span>}
    </button>
  );
}
