"use client";

import React from "react";

interface PulseEvent {
  id: string;
  type: "payout" | "delivery" | "confirmation";
  text: string;
  location?: string;
  badge: string;
  badgeClass: string;
}

export function LivePulseTicker() {
  const events: PulseEvent[] = [
    {
      id: "1",
      type: "payout",
      text: "كريم م. سحب 4,850 ج.م",
      location: "القاهرة",
      badge: "InstaPay فوري",
      badgeClass: "bg-[#0D9488]/20 text-[#5EEAD4] border-[#0D9488]/30",
    },
    {
      id: "2",
      type: "delivery",
      text: "طلب #1842 تم تسليمه (+214 ج.م عمولة)",
      location: "المعادي، القاهرة",
      badge: "تم التسليم والتحصيل",
      badgeClass: "bg-[#10B981]/20 text-[#6EE7B7] border-[#10B981]/30",
    },
    {
      id: "3",
      type: "payout",
      text: "سارة أ. سحبت 2,300 ج.م",
      location: "الجيزة",
      badge: "فودافون كاش",
      badgeClass: "bg-[#F59E0B]/20 text-[#FCD34D] border-[#F59E0B]/30",
    },
    {
      id: "4",
      type: "delivery",
      text: "طلب #1840 تم تسليمه (+320 ج.م عمولة)",
      location: "سموحة، الإسكندرية",
      badge: "تم التسليم",
      badgeClass: "bg-[#10B981]/20 text-[#6EE7B7] border-[#10B981]/30",
    },
    {
      id: "5",
      type: "payout",
      text: "أحمد ع. سحب 7,150 ج.م",
      location: "طنطا",
      badge: "تحويل بنكي",
      badgeClass: "bg-[#0D9488]/20 text-[#5EEAD4] border-[#0D9488]/30",
    },
    {
      id: "6",
      type: "confirmation",
      text: "طلب #1839 تم تأكيده مع العميل هاتفياً",
      location: "المنصورة",
      badge: "كول سنتر Levora",
      badgeClass: "bg-[#38BDF8]/20 text-[#7DD3FC] border-[#38BDF8]/30",
    },
    {
      id: "7",
      type: "payout",
      text: "محمود خ. سحب 3,400 ج.م",
      location: "أسيوط",
      badge: "InstaPay فوري",
      badgeClass: "bg-[#0D9488]/20 text-[#5EEAD4] border-[#0D9488]/30",
    },
  ];

  // Duplicate for seamless infinite loop
  const displayEvents = [...events, ...events];

  return (
    <div className="w-full bg-[#050608] border-b border-[#1E2638] text-xs text-[#94A3B8] py-2 overflow-hidden select-none relative z-50">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        {/* Fixed Title Label */}
        <div className="flex items-center gap-2 pl-4 border-l border-[#1E2638] shrink-0 bg-[#050608] z-10 font-bold text-white text-[11px] sm:text-xs">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
          </span>
          <span className="font-mono text-[#0D9488]">PULSE</span>
          <span className="text-[#94A3B8] hidden sm:inline">| نبض التجارة الحية:</span>
        </div>

        {/* Marquee Container */}
        <div className="overflow-hidden whitespace-nowrap flex-1 relative">
          <div className="animate-marquee flex items-center gap-8 text-[11px] sm:text-xs">
            {displayEvents.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="inline-flex items-center gap-2 text-[#CBD5E1]">
                <span className="text-white font-medium">{item.text}</span>
                {item.location && <span className="text-[#64748B]">({item.location})</span>}
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold border ${item.badgeClass}`}
                >
                  {item.badge}
                </span>
                <span className="text-[#334155] mx-1">•</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
