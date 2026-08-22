"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { ArrowLeftIcon, SparklesIcon } from "@/components/ui/Icons";

export function MobileStickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky bar after scrolling past the hero (e.g. 400px)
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
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#090A0D]/95 backdrop-blur-lg border-t border-[#252932] p-3 px-4 shadow-2xl transition-all duration-300">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-white">
            <span className="w-2 h-2 rounded-full bg-[#10B981]" />
            <span>ابدأ البيع بالعمولة</span>
          </div>
          <div className="text-[10px] text-[#9CA3AF]">تسجيل مجاني وبدون مخزون</div>
        </div>

        <a href="#hero" className="shrink-0">
          <Button
            variant="cobalt"
            size="sm"
            className="!py-2 !px-4 font-bold text-xs shadow-md shadow-[#315CF5]/30"
            icon={<ArrowLeftIcon className="w-3.5 h-3.5" />}
            iconPosition="left"
          >
            ابدأ مجانًا
          </Button>
        </a>
      </div>
    </div>
  );
}
