import React from "react";

interface GlassCardProps {
  children: React.ReactNode;
  variant?: "dark" | "light" | "elevated" | "accent";
  className?: string;
  glow?: boolean;
}

export function GlassCard({
  children,
  variant = "dark",
  className = "",
  glow = false,
}: GlassCardProps) {
  const baseClasses =
    "rounded-3xl transition-all duration-300 relative overflow-hidden backdrop-blur-xl";

  const variantClasses = {
    dark: "bg-[#0E121B]/80 border border-white/[0.08] text-white shadow-2xl",
    light: "bg-white/85 border border-[#E2E8F0] text-[#0F172A] shadow-md",
    elevated: "bg-[#141926]/90 border border-white/[0.12] text-white shadow-2xl",
    accent: "bg-[#0E121B]/90 border border-[#0D9488]/40 text-white shadow-xl shadow-[#0D9488]/10",
  };

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {/* Specular top highlight line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

      {/* Optional ambient corner glow */}
      {glow && (
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#0D9488]/20 rounded-full blur-2xl pointer-events-none" />
      )}

      <div className="relative z-10">{children}</div>
    </div>
  );
}
