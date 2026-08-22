"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { MenuIcon, XIcon, ArrowLeftIcon } from "@/components/ui/Icons";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "الرئيسية", href: "#hero" },
    { label: "الفرق التشغيلي", href: "#how-it-works" },
    { label: "كتالوج المنتجات", href: "#products" },
    { label: "حاسبة الأرباح", href: "#calculator" },
    { label: "غرفة التحكم", href: "#control-center" },
    { label: "دورة الطلب", href: "#order-journey" },
    { label: "الأسئلة الشائعة", href: "#faq" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#08090E]/90 dark:bg-[#08090E]/95 bg-white/90 dark:bg-[#08090E]/95 backdrop-blur-xl border-b border-[#E2E8F0] dark:border-[#1E2638] py-3 shadow-md dark:shadow-2xl dark:shadow-black/50"
            : "bg-white/70 dark:bg-[#08090E]/70 backdrop-blur-md py-4 border-b border-[#E2E8F0]/80 dark:border-white/[0.06]"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Bespoke Luxury Brand Logo */}
            <a
              href="#hero"
              className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] rounded-xl p-1 shrink-0"
            >
              {/* Geometric Levora Mark */}
              <div className="relative w-9 h-9 rounded-xl bg-[#0E121B] dark:bg-[#141926] border border-[#0D9488]/30 flex items-center justify-center shadow-md shadow-[#0D9488]/15 group-hover:scale-105 transition-transform duration-200 overflow-hidden">
                <svg className="w-6 h-6" viewBox="0 0 32 32" fill="none">
                  <defs>
                    <linearGradient id="logoTeal" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#2DD4BF" />
                      <stop offset="100%" stopColor="#0D9488" />
                    </linearGradient>
                    <linearGradient id="logoGold" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FBBF24" />
                      <stop offset="100%" stopColor="#D97706" />
                    </linearGradient>
                  </defs>
                  {/* Dynamic Growth / Infinity Prism */}
                  <path
                    d="M7 8L16 4L25 8L16 12L7 8Z"
                    fill="url(#logoTeal)"
                  />
                  <path
                    d="M7 11.5L16 15.5V27L7 22.5V11.5Z"
                    fill="#0F766E"
                    opacity="0.9"
                  />
                  <path
                    d="M25 11.5L16 15.5V27L25 22.5V11.5Z"
                    fill="url(#logoGold)"
                  />
                  <circle cx="16" cy="15.5" r="2.5" fill="#FFFFFF" />
                </svg>
              </div>

              <div className="flex flex-col text-right">
                <div className="flex items-center gap-1.5">
                  <span className="text-[#0F172A] dark:text-white font-black tracking-wider text-xl font-mono leading-none">
                    LEVORA
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                </div>
                <span className="text-[10px] text-[#64748B] dark:text-[#94A3B8] font-semibold tracking-widest leading-none mt-1 uppercase">
                  Commerce OS
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links Pill */}
            <nav className="hidden lg:flex items-center gap-1 bg-[#F1F5F9]/80 dark:bg-[#0E121B]/90 border border-[#E2E8F0] dark:border-[#1E2638] px-4 py-1.5 rounded-full backdrop-blur-md shadow-xs">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-3.5 py-1.5 text-xs font-bold text-[#475569] dark:text-[#94A3B8] hover:text-[#0D9488] dark:hover:text-white hover:bg-white dark:hover:bg-white/5 rounded-full transition-all duration-150"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right Actions: Theme Toggle + CTAs */}
            <div className="hidden sm:flex items-center gap-2.5 shrink-0">
              {/* Dark / Light Mode Switcher */}
              <ThemeToggle />

              <a
                href="#control-center"
                className="text-xs font-bold text-[#475569] dark:text-[#94A3B8] hover:text-[#0D9488] dark:hover:text-white px-3 py-2 transition-colors duration-150"
              >
                دخول المسوقين
              </a>

              <a href="#calculator">
                <Button
                  variant="teal"
                  size="sm"
                  className="!text-xs font-bold !py-2 !px-4 shadow-sm"
                  icon={<ArrowLeftIcon className="w-3.5 h-3.5" />}
                  iconPosition="left"
                >
                  ابدأ البيع مجانًا
                </Button>
              </a>
            </div>

            {/* Mobile Menu & Theme Toggle */}
            <div className="flex sm:hidden items-center gap-2">
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white rounded-xl border border-[#E2E8F0] dark:border-[#1E2638] bg-white dark:bg-[#0E121B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] cursor-pointer shadow-xs"
                aria-label={mobileMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
              >
                {mobileMenuOpen ? <XIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="sm:hidden bg-white/95 dark:bg-[#08090E]/95 border-b border-[#E2E8F0] dark:border-[#1E2638] backdrop-blur-2xl px-5 pt-3 pb-6 space-y-3 transition-all duration-200 mt-2 shadow-xl">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-2.5 text-xs font-bold text-[#334155] dark:text-[#CBD5E1] hover:text-[#0D9488] dark:hover:text-white hover:bg-[#F1F5F9] dark:hover:bg-[#141926] rounded-xl transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#1E2638] flex flex-col gap-2.5">
              <a
                href="#control-center"
                onClick={() => setMobileMenuOpen(false)}
                className="text-center py-2 text-xs font-bold text-[#475569] dark:text-[#94A3B8]"
              >
                دخول المسوقين
              </a>
              <a href="#calculator" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="teal" size="md" className="w-full justify-center font-bold text-xs">
                  ابدأ البيع مجانًا
                </Button>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
