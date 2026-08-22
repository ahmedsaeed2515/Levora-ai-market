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
      icon: <PackageIcon className="w-5 h-5 text-[#315CF5]" />,
      title: "منتجات جاهزة للتسويق",
      subtitle: "منتجات رابحة ومختارة بعناية",
    },
    {
      icon: <BoxesIcon className="w-5 h-5 text-[#315CF5]" />,
      title: "بدون أي تخزين",
      subtitle: "لا مخاطرة بشراء بضاعة مقدمًا",
    },
    {
      icon: <PhoneCallIcon className="w-5 h-5 text-[#315CF5]" />,
      title: "تأكيد فوري للطلبات",
      subtitle: "فريق كول سنتر احترافي 24/7",
    },
    {
      icon: <TruckIcon className="w-5 h-5 text-[#315CF5]" />,
      title: "شحن لكل المحافظات",
      subtitle: "ربط مع أسرع شبكات التوصيل",
    },
    {
      icon: <WalletIcon className="w-5 h-5 text-[#315CF5]" />,
      title: "أرباح وعمولات واضحة",
      subtitle: "سحب دوري سريع بدون تأخير",
    },
  ];

  return (
    <section className="bg-[#FFFFFF] border-y border-[#E4E7EC] py-8 relative z-20 shadow-xs">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-4 divide-y lg:divide-y-0 lg:divide-x lg:divide-x-reverse divide-[#E4E7EC]/70">
          {trustPoints.map((item, idx) => (
            <div
              key={idx}
              className={`flex items-center gap-3.5 pt-4 lg:pt-0 ${
                idx > 0 ? "lg:pr-4" : ""
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] border border-[#315CF5]/15 flex items-center justify-center shrink-0 shadow-xs">
                {item.icon}
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-[#111318] leading-tight">
                  {item.title}
                </div>
                <div className="text-xs text-[#626A78] mt-0.5 leading-snug">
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
