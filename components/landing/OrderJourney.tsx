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
      desc: "تصفح كتالوج يضم آلاف المنتجات الرابحة بأسعار جملة تنافسية.",
      icon: <PackageIcon className="w-5 h-5" />,
      tag: "من الكتالوج",
    },
    {
      number: "02",
      title: "سوّق بطريقتك",
      desc: "أنشئ إعلاناتك على فيسبوك، تيك توك، أو متجرك الخاص بدون قيود.",
      icon: <TrendingUpIcon className="w-5 h-5" />,
      tag: "حملاتك الإعلانية",
    },
    {
      number: "03",
      title: "العميل يطلب",
      desc: "يتم استقبال بيانات العميل إما عبر متجرك أو فورمة Levora المباشرة.",
      icon: <SparklesIcon className="w-5 h-5" />,
      tag: "تزامن فوري",
    },
    {
      number: "04",
      title: "Levora تؤكد الطلب",
      desc: "فريق كول سنتر متخصص يتواصل مع العميل ويؤكد العنوان والمواصفات.",
      icon: <PhoneCallIcon className="w-5 h-5" />,
      tag: "تأكيد 91%",
    },
    {
      number: "05",
      title: "نشحن فوراً",
      desc: "يتم سحب البضاعة من مخازننا وشحنها مع كبرى شركات الشحن.",
      icon: <TruckIcon className="w-5 h-5" />,
      tag: "خلال 24-48 ساعة",
    },
    {
      number: "06",
      title: "العميل يستلم ويدفع",
      desc: "مندوب الشحن يسلم الأوردر ويحصل قيمة المنتج نقدًا عند الاستلام.",
      icon: <CheckIcon className="w-5 h-5" />,
      tag: "تحصيل فوري",
    },
    {
      number: "07",
      title: "عمولتك في محفظتك",
      desc: "تُضاف أرباحك الصافية تلقائياً في حسابك وجاهزة للسحب في أي وقت.",
      icon: <WalletIcon className="w-5 h-5 text-[#F2C94C]" />,
      tag: "ربحك الصافي",
      highlight: true,
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-[#F6F7F9] relative border-b border-[#E4E7EC]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <Badge variant="cobalt" size="md" className="mb-4">
            دورة الطلب الكاملة
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111318] tracking-tight leading-tight mb-5">
            من أول Click لحد وصول عمولتك.
          </h2>
          <p className="text-base sm:text-lg text-[#626A78] leading-relaxed">
            منظومة أوتوماتيكية متكاملة تعمل في الخلفية بدقة متناهية لضمان أعلى معدلات تسليم وأسرع
            تحصيل لأرباحك.
          </p>
        </div>

        {/* Steps Grid / Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4 lg:gap-3 relative">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 relative group ${
                step.highlight
                  ? "bg-gradient-to-b from-[#111318] to-[#090A0D] text-white border-2 border-[#F2C94C]/60 shadow-xl shadow-black/15"
                  : "bg-white border border-[#E4E7EC] hover:border-[#315CF5]/40 hover:shadow-lg hover:shadow-black/5"
              }`}
            >
              {/* Step number badge & icon */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`text-2xl font-black font-mono tracking-tight ${
                      step.highlight ? "text-[#F2C94C]" : "text-[#315CF5]"
                    }`}
                  >
                    {step.number}
                  </span>
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                      step.highlight
                        ? "bg-[#1C2029] text-[#F2C94C] border border-[#F2C94C]/30"
                        : "bg-[#EEF2FF] text-[#315CF5]"
                    }`}
                  >
                    {step.icon}
                  </div>
                </div>

                <div className="mb-2">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                      step.highlight
                        ? "bg-[#FEF8E7]/15 text-[#F2C94C]"
                        : "bg-[#F0F2F5] text-[#626A78]"
                    }`}
                  >
                    {step.tag}
                  </span>
                </div>

                <h3
                  className={`text-base font-bold mb-2 ${
                    step.highlight ? "text-white" : "text-[#111318]"
                  }`}
                >
                  {step.title}
                </h3>

                <p
                  className={`text-xs leading-relaxed ${
                    step.highlight ? "text-[#9CA3AF]" : "text-[#626A78]"
                  }`}
                >
                  {step.desc}
                </p>
              </div>

              <div
                className={`mt-4 pt-3 text-[10px] font-semibold border-t flex items-center justify-between ${
                  step.highlight
                    ? "border-[#252932] text-[#F2C94C]"
                    : "border-[#E4E7EC]/60 text-[#315CF5]"
                }`}
              >
                <span>خطوة {idx + 1} من 7</span>
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
