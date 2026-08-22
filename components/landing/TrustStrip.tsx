import React from "react";
import {
  BoxesIcon,
  PhoneCallIcon,
  TruckIcon,
  WalletIcon,
  ShieldCheckIcon,
} from "@/components/ui/Icons";

export function TrustStrip() {
  const trustPoints = [
    {
      title: "بدون رأس مال مقدم",
      desc: "اختر المنتجات وابدأ الترويج فوراً بدون شراء مسبق للمخزون",
      icon: <BoxesIcon className="w-5 h-5 text-[#0D9488]" />,
    },
    {
      title: "تأكيد فوري للطلبات",
      desc: "فريق كول سنتر محترف يؤكد الأوردر مع عميلك في أقل من 15 دقيقة",
      icon: <PhoneCallIcon className="w-5 h-5 text-[#0D9488]" />,
    },
    {
      title: "شحن لـ 27 محافظة",
      desc: "توصيل سريع خلال 24-48 ساعة مع كبرى شركات الشحن والتحصيل كاش",
      icon: <TruckIcon className="w-5 h-5 text-[#0D9488]" />,
    },
    {
      title: "سحب أرباح أسبوعي",
      desc: "تحويل دوري لعمولاتك الصافية كل خميس عبر InstaPay ومحافظ كاش",
      icon: <WalletIcon className="w-5 h-5 text-[#0D9488]" />,
    },
    {
      title: "فحص جودة وضمان",
      desc: "فحص دقيق لكل قطعة قبل الشحن مع سياسة استبدال سلسة ومرنة",
      icon: <ShieldCheckIcon className="w-5 h-5 text-[#0D9488]" />,
    },
  ];

  return (
    <section className="py-12 bg-white dark:bg-[#0E121B] border-b border-[#E2E8F0] dark:border-[#1E2638] transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4 divide-y sm:divide-y-0 lg:divide-x lg:divide-x-reverse divide-[#E2E8F0] dark:divide-[#1E2638]">
          {trustPoints.map((item, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-start text-right pt-4 sm:pt-0 ${
                idx > 0 ? "lg:pr-4" : ""
              }`}
            >
              <div className="w-10 h-10 rounded-2xl bg-[#CCFBF1]/50 dark:bg-[#141926] border border-[#0D9488]/20 flex items-center justify-center mb-3">
                {item.icon}
              </div>
              <h3 className="text-sm font-bold text-[#0F172A] dark:text-white mb-1">
                {item.title}
              </h3>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
