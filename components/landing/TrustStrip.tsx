import React from "react";
import {
  PackageIcon,
  BoxesIcon,
  PhoneCallIcon,
  TruckIcon,
  WalletIcon,
} from "@/components/ui/Icons";

export function TrustStrip() {
  const trustPoints = [
    {
      icon: <PackageIcon className="w-5 h-5 text-[#0D9488]" />,
      title: "منتجات رابحة جاهزة",
      subtitle: "مفحوصة الجودة بالمخازن",
    },
    {
      icon: <BoxesIcon className="w-5 h-5 text-[#0D9488]" />,
      title: "بدون أي شراء للمخزون",
      subtitle: "لا تخاطر برأس مال مقدم",
    },
    {
      icon: <PhoneCallIcon className="w-5 h-5 text-[#0D9488]" />,
      title: "تأكيد كول سنتر 91.4%",
      subtitle: "مكالمات ورسائل واتساب",
    },
    {
      icon: <TruckIcon className="w-5 h-5 text-[#0D9488]" />,
      title: "شحن 27 محافظة",
      subtitle: "تسليم خلال 24-48 ساعة",
    },
    {
      icon: <WalletIcon className="w-5 h-5 text-[#0D9488]" />,
      title: "سحب أسبوعي فوري",
      subtitle: "عبر InstaPay وفودافون كاش",
    },
  ];

  return (
    <section className="bg-[#FFFFFF] border-b border-[#E2E8F0] py-7 relative z-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-4 divide-y lg:divide-y-0 lg:divide-x lg:divide-x-reverse divide-[#E2E8F0]">
          {trustPoints.map((item, idx) => (
            <div
              key={idx}
              className={`flex items-center gap-3.5 pt-4 lg:pt-0 ${
                idx > 0 ? "lg:pr-4" : ""
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-[#CCFBF1]/50 border border-[#0D9488]/20 flex items-center justify-center shrink-0 shadow-xs">
                {item.icon}
              </div>
              <div className="text-right">
                <div className="text-xs sm:text-sm font-bold text-[#0F172A] leading-tight">
                  {item.title}
                </div>
                <div className="text-[11px] text-[#475569] mt-0.5 leading-snug font-medium">
                  {item.subtitle}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
