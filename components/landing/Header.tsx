"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { MenuIcon, XIcon, ArrowLeftIcon } from "@/components/ui/Icons";
import { LivePulseTicker } from "./LivePulseTicker";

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
    { label: "الفرق التشغيلي", href: "#how-it-works" },
    { label: "كتالوج المنتجات", href: "#products" },
    { label: "حاسبة الأرباح", href: "#calculator" },
    { label: "دورة الطلب", href: "#order-journey" },
    { label: "غرفة التحكم", href: "#control-center" },
    { label: "الأسئلة الشائعة", href: "#faq" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Signature Bar: Live Commerce Pulse */}
      <LivePulseTicker />

      <div
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#08090E]/95 backdrop-blur-md border-b border-[#1E2638] py-2.5 shadow-xl shadow-black/40"
            : "bg-[#08090E]/80 backdrop-blur-sm py-4 border-b border-[#1E2638]/60"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo & Wordmark */}
            <a
              href="#hero"
              className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] rounded-lg p-1"
            >
              {/* Minimalist Architectural Mark */}
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0D9488] to-[#0F766E] flex items-center justify-center shadow-md shadow-[#0D9488]/20 group-hover:scale-105 transition-transform duration-200">
                <span className="text-white font-bold text-base tracking-tighter">L</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold tracking-wider text-xl font-mono leading-none">
                  LEVORA
                </span>
                <span className="text-[10px] text-[#94A3B8] font-medium tracking-widest leading-none mt-0.5">
                  COMMERCE OS
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 bg-[#0E121B]/90 border border-[#1E2638] px-4 py-1.5 rounded-full backdrop-blur-sm">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-3 py-1 text-xs font-semibold text-[#94A3B8] hover:text-white hover:bg-white/5 rounded-full transition-all duration-150"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Action CTAs */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                href="#control-center"
                className="text-xs font-bold text-[#94A3B8] hover:text-white px-3 py-2 transition-colors duration-150"
              >
                دخول المسوقين
              </a>
              <a href="#calculator">
                <Button
                  variant="teal"
                  size="sm"
                  className="!text-xs sm:!text-sm !py-2 !px-4"
                  icon={<ArrowLeftIcon className="w-4 h-4" />}
                  iconPosition="left"
                >
                  ابدأ البيع مجانًا
                </Button>
              </a>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex sm:hidden items-center gap-2">
              <a href="#calculator">
                <Button variant="teal" size="sm" className="!py-1.5 !px-3 !text-xs">
                  ابدأ البيع مجانًا
                </Button>
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-[#94A3B8] hover:text-white rounded-lg border border-[#1E2638] bg-[#0E121B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
                aria-label={mobileMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
              >
                {mobileMenuOpen ? <XIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="sm:hidden bg-[#08090E]/95 border-b border-[#1E2638] backdrop-blur-xl px-4 pt-3 pb-6 space-y-3 transition-all duration-200 mt-2">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 text-xs font-semibold text-[#CBD5E1] hover:text-white hover:bg-[#141926] rounded-lg transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-[#1E2638] flex flex-col gap-2">
              <a
                href="#control-center"
                onClick={() => setMobileMenuOpen(false)}
                className="text-center py-2 text-xs font-semibold text-[#94A3B8] hover:text-white"
              >
                دخول المسوقين
              </a>
              <a href="#calculator" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="teal" size="md" className="w-full justify-center">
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
