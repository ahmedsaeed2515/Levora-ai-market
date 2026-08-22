import React from "react";
import { Badge } from "@/components/ui/Badge";
import {
  SparklesIcon,
  GlobeIcon,
  PhoneCallIcon,
  PackageIcon,
  TruckIcon,
  WalletIcon,
  TrendingUpIcon,
} from "@/components/ui/Icons";

export function OrderJourney() {
  const steps = [
    {
      step: "01",
      title: "اختيار المنتج الرابح",
      desc: "تصفح الكتالوج، وتحميل المواد الإعلانية، وتحديد هامش ربحك بحرية كاملة.",
      icon: <SparklesIcon className="w-5 h-5 text-[#0D9488]" />,
      sla: "فوري 100%",
    },
    {
      step: "02",
      title: "إطلاق الحملة الإعلانية",
      desc: "تسويق المنتج على فيسبوك وتيك توك واستقبال الطلبات عبر متجرك أو صفحة الهبوط.",
      icon: <GlobeIcon className="w-5 h-5 text-[#0D9488]" />,
      sla: "بحسب خطتك",
    },
    {
      step: "03",
      title: "المزامنة اللحظية",
      desc: "تصل بيانات الطلب تلقائياً إلى نظام Levora عبر التكامل المباشر في أقل من ثانيتين.",
      icon: <TrendingUpIcon className="w-5 h-5 text-[#0D9488]" />,
      sla: "< ثانيتين",
    },
    {
      step: "04",
      title: "تأكيد الكول سنتر",
      desc: "مكالمة ورسالة واتساب من فريق محترف لتأكيد العنوان والمقاسات وموعد التسليم.",
      icon: <PhoneCallIcon className="w-5 h-5 text-[#0D9488]" />,
      sla: "خلال 15 دقيقة",
    },
    {
      step: "05",
      title: "التغليف والشحن السريع",
      desc: "تجهيز وتغليف آمن من مستودعاتنا وشحن فوري لـ 27 محافظة.",
      icon: <PackageIcon className="w-5 h-5 text-[#0D9488]" />,
      sla: "24-48 ساعة",
    },
    {
      step: "06",
      title: "التسليم والتحصيل كاش",
      desc: "تسليم الأوردر للعميل بنجاح وتحصيل المبلغ نقدًا وإغلاق الشحنة رقمياً.",
      icon: <TruckIcon className="w-5 h-5 text-[#0D9488]" />,
      sla: "تغطية 100%",
    },
    {
      step: "07",
      title: "إيداع عمولتك وسحبها",
      desc: "إضافة صافي الربح فوراً في محفظتك جاهزاً للتحويل الأسبوعي عبر InstaPay.",
      icon: <WalletIcon className="w-5 h-5 text-[#D97706] dark:text-[#F59E0B]" />,
      sla: "كل يوم خميس",
    },
  ];

  return (
    <section id="order-journey" className="py-24 md:py-32 bg-[#F8FAFC] dark:bg-[#08090E] border-b border-[#E2E8F0] dark:border-[#1E2638] transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <Badge variant="teal" size="md" className="mb-4">
            دورة تنفيذ الطلب
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-tight mb-5">
            من نقرة الإعلان إلى إيداع الكاش في محفظتك.
          </h2>
          <p className="text-base sm:text-lg text-[#475569] dark:text-[#94A3B8] leading-relaxed">
            سبع خطوات رقمية ولوجستية متصلة ومؤتمتة بالكامل تضمن وصول أوردرك لعميلك وتحصيل أرباحك
            بأقصى سرعة ممكنة.
          </p>
        </div>

        {/* 7-Step Connected Pipeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className={`rounded-3xl bg-white dark:bg-[#0E121B] border border-[#E2E8F0] dark:border-white/[0.08] p-6 shadow-sm dark:shadow-xl hover:border-[#0D9488] dark:hover:border-[#0D9488] transition-all duration-200 flex flex-col justify-between relative ${
                idx === 6 ? "md:col-span-2 lg:col-span-2 bg-[#FEF3C7]/40 dark:bg-[#141926] border-[#F59E0B]/40" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0] dark:border-white/[0.08] mb-4">
                  <div className="w-10 h-10 rounded-2xl bg-[#CCFBF1]/50 dark:bg-[#141926] border border-[#0D9488]/20 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-[#0F766E] dark:text-[#5EEAD4] bg-[#CCFBF1] dark:bg-[#0D9488]/20 px-2 py-0.5 rounded border border-[#0D9488]/20">
                      {item.sla}
                    </span>
                    <span className="text-xs font-mono font-bold text-[#94A3B8]">
                      {item.step}
                    </span>
                  </div>
                </div>

                <h3 className="text-base font-bold text-[#0F172A] dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E2E8F0] dark:border-white/[0.05] flex items-center justify-between text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                <span>المرحلة {idx + 1} من 7</span>
                <span className="text-[#059669] dark:text-[#10B981] font-bold">مؤتمت بنسبة 100%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
