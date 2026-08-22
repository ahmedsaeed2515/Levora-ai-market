"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { ArrowLeftIcon } from "@/components/ui/Icons";

export function MobileStickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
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
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#08090E]/95 backdrop-blur-lg border-t border-[#1E2638] p-3 px-4 shadow-2xl transition-all duration-300">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-white">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            <span>ابدأ البيع بالعمولة في مصر</span>
          </div>
          <div className="text-[10px] text-[#94A3B8]">تسجيل مجاني 100% وبدون مخزون</div>
        </div>

        <a href="#calculator" className="shrink-0">
          <Button
            variant="teal"
            size="sm"
            className="!py-2 !px-4 font-bold text-xs shadow-md shadow-[#0D9488]/30"
            icon={<ArrowLeftIcon className="w-3.5 h-3.5" />}
            iconPosition="left"
          >
            ابدأ البيع مجانًا
          </Button>
        </a>
      </div>
    </div>
  );
}
