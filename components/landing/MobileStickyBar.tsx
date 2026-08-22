"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { ArrowLeftIcon } from "@/components/ui/Icons";

export function MobileStickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky bar only after scrolling down 400px
      if (window.scrollY > 400) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <aside
      aria-label="شريط الإجراءات السريعة"
      className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#08090E]/95 border-t border-[#E2E8F0] dark:border-[#1E2638] p-3 backdrop-blur-xl transition-all duration-300 shadow-2xl"
    >
      <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
        <div className="text-right">
          <div className="text-xs font-bold text-[#0F172A] dark:text-white">
            ابدأ التسويق بدون رأس مال
          </div>
          <div className="text-[10px] text-[#059669] dark:text-[#10B981] font-bold">
            سحب أسبوعي عبر InstaPay
          </div>
        </div>

        <a href="#calculator" className="shrink-0">
          <Button
            variant="teal"
            size="sm"
            className="!py-2 !px-4 !text-xs font-bold shadow-md shadow-[#0D9488]/20"
            icon={<ArrowLeftIcon className="w-3.5 h-3.5" />}
            iconPosition="left"
          >
            سجل مجاناً
          </Button>
        </a>
      </div>
    </aside>
  );
}
