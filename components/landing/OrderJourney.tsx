import React from "react";
import { Badge } from "@/components/ui/Badge";
import {
  PackageIcon,
  TrendingUpIcon,
  SparklesIcon,
  PhoneCallIcon,
  TruckIcon,
  CheckIcon,
  WalletIcon,
} from "@/components/ui/Icons";

export function OrderJourney() {
  const steps = [
    {
      number: "01",
      title: "اختر المنتج",
      desc: "تصفح كتالوج يضم آلاف المنتجات الرابحة بأسعار جملة تنافسية وبدون شراء مخزون.",
      icon: <PackageIcon className="w-5 h-5" />,
      tag: "من الكتالوج",
    },
    {
      number: "02",
      title: "سوّق بحملاتك",
      desc: "أطلق إعلاناتك على تيك توك، فيسبوك، أو متجرك الخاص بدون أي قيود.",
      icon: <TrendingUpIcon className="w-5 h-5" />,
      tag: "حملاتك الإعلانية",
    },
    {
      number: "03",
      title: "استقبال الطلب",
      desc: "تصل بيانات العميل تلقائياً إلى منظومة Levora دون تدخل يدوي منك.",
      icon: <SparklesIcon className="w-5 h-5" />,
      tag: "تزامن فوري",
    },
    {
      number: "04",
      title: "تأكيد الكول سنتر",
      desc: "فريق كول سنتر متخصص يتواصل هاتفياً وعبر واتساب لتأكيد العنوان والمواصفات.",
      icon: <PhoneCallIcon className="w-5 h-5" />,
      tag: "تأكيد 91.4%",
    },
    {
      number: "05",
      title: "الشحن السريع",
      desc: "تغليف فوري وشحن مباشر لجميع محافظات مصر خلال 24 إلى 48 ساعة فقط.",
      icon: <TruckIcon className="w-5 h-5" />,
      tag: "27 محافظة",
    },
    {
      number: "06",
      title: "التسليم والتحصيل",
      desc: "مندوب الشحن يسلم الأوردر ويحصل القيمة نقدًا عند الاستلام بأعلى نسبة تسليم.",
      icon: <CheckIcon className="w-5 h-5" />,
      tag: "تحصيل فوري",
    },
    {
      number: "07",
      title: "عمولتك في محفظتك",
      desc: "تُضاف أرباحك الصافية تلقائياً في حسابك وجاهزة للسحب الفوري عبر InstaPay.",
      icon: <WalletIcon className="w-5 h-5 text-[#F59E0B]" />,
      tag: "ربحك الصافي",
      highlight: true,
    },
  ];

  return (
    <section id="order-journey" className="py-24 md:py-32 bg-[#F8F9FB] relative border-b border-[#E2E6EE]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <Badge variant="teal" size="md" className="mb-4">
            دورة الطلب المتصلة
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-tight mb-5">
            من أول Click لحد وصول عمولتك لمحفظتك.
          </h2>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
            منظومة أوتوماتيكية متكاملة تعمل في الخلفية بدقة متناهية لضمان أعلى معدلات تسليم وأسرع
            تحصيل لأرباحك في مصر.
          </p>
        </div>

        {/* Connected Visual Timeline */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-4 right-4 h-1 bg-gradient-to-r from-[#0D9488]/20 via-[#0D9488]/40 to-[#F59E0B]/60 -translate-y-6 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4 lg:gap-3 relative z-10">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className={`rounded-3xl p-5 flex flex-col justify-between transition-all duration-300 relative group ${
                  step.highlight
                    ? "bg-[#08090D] text-white border-2 border-[#F59E0B]/70 shadow-2xl"
                    : "bg-white border border-[#E2E6EE] hover:border-[#0D9488]/50 hover:shadow-lg"
                }`}
              >
                <div>
                  {/* Step number badge & icon */}
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`text-2xl font-black font-mono tracking-tight tabular-nums ${
                        step.highlight ? "text-[#F59E0B]" : "text-[#0D9488]"
                      }`}
                    >
                      {step.number}
                    </span>
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        step.highlight
                          ? "bg-[#151923] text-[#F59E0B] border border-[#F59E0B]/30"
                          : "bg-[#CCFBF1]/50 text-[#0F766E] border border-[#0D9488]/20"
                      }`}
                    >
                      {step.icon}
                    </div>
                  </div>

                  <div className="mb-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                        step.highlight
                          ? "bg-[#F59E0B]/20 text-[#FCD34D]"
                          : "bg-[#F1F4F9] text-[#475569]"
                      }`}
                    >
                      {step.tag}
                    </span>
                  </div>

                  <h3
                    className={`text-sm sm:text-base font-bold mb-2 ${
                      step.highlight ? "text-white" : "text-[#0F172A]"
                    }`}
                  >
                    {step.title}
                  </h3>

                  <p
                    className={`text-xs leading-relaxed ${
                      step.highlight ? "text-[#94A3B8]" : "text-[#475569]"
                    }`}
                  >
                    {step.desc}
                  </p>
                </div>

                <div
                  className={`mt-4 pt-3 text-[10px] font-semibold border-t flex items-center justify-between ${
                    step.highlight
                      ? "border-[#1E2433] text-[#F59E0B]"
                      : "border-[#E2E6EE] text-[#0D9488]"
                  }`}
                >
                  <span>مرحلة {idx + 1} من 7</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
