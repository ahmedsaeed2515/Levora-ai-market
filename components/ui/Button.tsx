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
    "inline-flex items-center justify-center font-bold rounded-xl transition-all duration-200 active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090D]";

  const sizeClasses = {
    sm: "px-3.5 py-1.5 text-xs gap-1.5",
    md: "px-5 py-2.5 text-sm gap-2",
    lg: "px-7 py-3.5 text-base gap-2.5",
  };

  const variantClasses = {
    primary:
      "bg-[#0D9488] text-white hover:bg-[#0F766E] shadow-md shadow-[#0D9488]/20 hover:shadow-lg hover:shadow-[#0D9488]/30",
    teal:
      "bg-[#0D9488] text-white hover:bg-[#0F766E] shadow-md shadow-[#0D9488]/20 hover:shadow-lg hover:shadow-[#0D9488]/30",
    gold:
      "bg-[#F59E0B] text-[#08090D] hover:bg-[#D97706] shadow-md shadow-[#F59E0B]/25 font-black hover:shadow-lg",
    secondary:
      "bg-[#151923] text-[#F1F5F9] hover:bg-[#1C2230] border border-[#1E2433] hover:border-[#0D9488]/50",
    outline:
      "bg-transparent text-[#0F172A] hover:bg-[#F8F9FB] border border-[#E2E6EE] hover:border-[#0D9488] dark:text-[#F1F5F9] dark:border-[#1E2433] dark:hover:bg-[#151923] dark:hover:border-[#0D9488]/50",
    ghost:
      "bg-transparent text-[#475569] hover:text-[#0F172A] hover:bg-black/5 dark:text-[#94A3B8] dark:hover:text-white dark:hover:bg-white/5",
    white:
      "bg-white text-[#08090D] hover:bg-[#F8F9FB] shadow-xl font-extrabold hover:scale-[1.02]",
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
