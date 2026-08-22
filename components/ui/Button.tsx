import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "teal" | "gold" | "secondary" | "outline" | "ghost" | "white";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  children: React.ReactNode;
  className?: string;
}

export function Button({
  variant = "teal",
  size = "md",
  icon,
  iconPosition = "right",
  children,
  className = "",
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center font-bold rounded-xl transition-all duration-200 active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090E]";

  const sizeClasses = {
    sm: "px-3.5 py-1.5 text-xs gap-1.5",
    md: "px-5 py-2.5 text-sm gap-2",
    lg: "px-7 py-3.5 text-base gap-2.5",
  };

  const variantClasses = {
    primary:
      "bg-[#0D9488] text-white hover:bg-[#0F766E] shadow-sm hover:shadow-md transition-all",
    teal:
      "bg-[#0D9488] text-white hover:bg-[#0F766E] shadow-sm hover:shadow-md transition-all",
    gold:
      "bg-[#F59E0B] text-[#08090E] hover:bg-[#D97706] shadow-sm hover:shadow-md font-black transition-all",
    secondary:
      "bg-[#141926] text-[#F8FAFC] hover:bg-[#1B2232] border border-[#1E2638] hover:border-[#0D9488]/60 transition-all",
    outline:
      "bg-transparent text-[#0F172A] hover:bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#0D9488] dark:text-[#F8FAFC] dark:border-[#1E2638] dark:hover:bg-[#141926] dark:hover:border-[#0D9488]/60 transition-all",
    ghost:
      "bg-transparent text-[#475569] hover:text-[#0F172A] hover:bg-black/5 dark:text-[#94A3B8] dark:hover:text-white dark:hover:bg-white/5 transition-colors",
    white:
      "bg-white text-[#08090E] hover:bg-[#F8FAFC] shadow-lg font-extrabold hover:shadow-xl transition-all",
  };

  return (
    <button
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {icon && iconPosition === "right" && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === "left" && <span className="shrink-0">{icon}</span>}
    </button>
  );
}
