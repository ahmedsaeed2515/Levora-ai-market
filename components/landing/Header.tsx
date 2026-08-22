"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { MenuIcon, XIcon, ArrowLeftIcon } from "@/components/ui/Icons";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "الرئيسية", href: "#hero" },
    { label: "كيف تعمل", href: "#how-it-works" },
    { label: "المنتجات", href: "#products" },
    { label: "حاسبة الأرباح", href: "#calculator" },
    { label: "المنظومة", href: "#operations" },
    { label: "لوحة التحكم", href: "#control-center" },
    { label: "الأسئلة الشائعة", href: "#faq" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#090A0D]/90 backdrop-blur-md border-b border-[#252932]/70 py-3 shadow-lg shadow-black/30"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo & Wordmark */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#315CF5] rounded-lg p-1"
          >
            {/* Minimalist Abstract Mark */}
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#315CF5] to-[#1E3EB8] flex items-center justify-center shadow-md shadow-[#315CF5]/20 group-hover:scale-105 transition-transform duration-200">
              <span className="text-white font-bold text-base tracking-tighter">L</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold tracking-wider text-xl font-mono leading-none">
                LEVORA
              </span>
              <span className="text-[10px] text-[#626A78] font-medium tracking-widest leading-none mt-0.5">
                OPERATING SYSTEM
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#13161F]/80 border border-[#252932] px-4 py-1.5 rounded-full backdrop-blur-sm">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 text-sm font-medium text-[#9CA3AF] hover:text-white hover:bg-white/5 rounded-full transition-all duration-150"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#login"
              className="text-sm font-medium text-[#9CA3AF] hover:text-white px-3 py-2 transition-colors duration-150"
            >
              تسجيل الدخول
            </a>
            <a href="#hero">
              <Button
                variant="cobalt"
                size="sm"
                className="!text-xs sm:!text-sm !py-2 !px-4"
                icon={<ArrowLeftIcon className="w-4 h-4" />}
                iconPosition="left"
              >
                ابدأ مجانًا
              </Button>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex sm:hidden items-center gap-2">
            <a href="#hero">
              <Button variant="cobalt" size="sm" className="!py-1.5 !px-3 !text-xs">
                ابدأ الآن
              </Button>
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#9CA3AF] hover:text-white rounded-lg border border-[#252932] bg-[#161922] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#315CF5]"
              aria-label={mobileMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
            >
              {mobileMenuOpen ? <XIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#090A0D]/95 border-b border-[#252932] backdrop-blur-xl px-4 pt-3 pb-6 space-y-3 transition-all duration-200">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-[#D1D5DB] hover:text-white hover:bg-[#161922] rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-[#252932] flex flex-col gap-2">
            <a
              href="#login"
              onClick={() => setMobileMenuOpen(false)}
              className="text-center py-2 text-sm font-medium text-[#9CA3AF] hover:text-white"
            >
              تسجيل الدخول
            </a>
            <a href="#hero" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="cobalt" size="md" className="w-full justify-center">
                ابدأ مجانًا
              </Button>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
