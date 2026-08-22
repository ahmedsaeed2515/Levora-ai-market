import React from "react";
import { Badge } from "@/components/ui/Badge";
import {
  BoxesIcon,
  ShieldCheckIcon,
  PhoneCallIcon,
  TruckIcon,
  RefreshCwIcon,
  SparklesIcon,
  CheckIcon,
} from "@/components/ui/Icons";

export function Operations() {
  const operations = [
    {
      title: "التوريد وفحص الجودة",
      desc: "فحص 100% لكل قطعة قبل دخول المخزن لضمان خلوها من أي عيوب صناعة وتفادي المرتجعات.",
      icon: <ShieldCheckIcon className="w-6 h-6 text-[#0D9488]" />,
      metrics: "نسبة تلفيات أقل من 0.4%",
    },
    {
      title: "المستودعات والتخزين الذكي",
      desc: "مستودعات مركزية ومؤمنة في القاهرة والإسكندرية مع إدارة مخزون فورية لحظة بلحظة.",
      icon: <BoxesIcon className="w-6 h-6 text-[#0D9488]" />,
      metrics: "مخزون جاهز +100k قطعة",
    },
    {
      title: "فريق الكول سنتر المتخصص",
      desc: "تأكيد صوتي ورسائل واتساب فورية خلال 15 دقيقة مع معالجة استفسارات العملاء باحترافية.",
      icon: <PhoneCallIcon className="w-6 h-6 text-[#0D9488]" />,
      metrics: "معدل تأكيد 91.4%",
    },
    {
      title: "الشحن السريع والتحصيل",
      desc: "ربط رقمي مباشر مع أساطيل التوزيع لتسليم الأوردرات لـ 27 محافظة خلال 24-48 ساعة.",
      icon: <TruckIcon className="w-6 h-6 text-[#0D9488]" />,
      metrics: "تغطية 100% لمدن مصر",
    },
    {
      title: "إدارة المرتجعات الآمنة",
      desc: "استلام وإعادة فحص المرتجع وإعادته للمخزن بدون أي رسوم تعسفية على أرباح المسوق.",
      icon: <RefreshCwIcon className="w-6 h-6 text-[#0D9488]" />,
      metrics: "حماية كاملة لأرباحك",
    },
    {
      title: "دعم مخصص ونمو مستمر",
      desc: "مدير حساب مخصص لمساعدتك في اختيار المنتجات الأكثر ربحية وتحسين نتائج حملاتك.",
      icon: <SparklesIcon className="w-6 h-6 text-[#0D9488]" />,
      metrics: "دعم فني واستشاري 24/7",
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-white dark:bg-[#08090E] border-b border-[#E2E8F0] dark:border-[#1E2638] transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <Badge variant="teal" size="md" className="mb-4">
            البنية التحتية والتشغيل
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-tight mb-5">
            بنية تحتية عملاقة تعمل لصالح تجارتك.
          </h2>
          <p className="text-base sm:text-lg text-[#475569] dark:text-[#94A3B8] leading-relaxed">
            استثمرنا في المخازن، والأنظمة اللوجستية، وفرق العمل المحترفة لنوفر لك بيئة تشغيلية
            تضاهي أكبر شركات التجارة العالمية.
          </p>
        </div>

        {/* 6 Capabilities Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {operations.map((op, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-[#F8FAFC] dark:bg-[#0E121B] border border-[#E2E8F0] dark:border-white/[0.08] p-6 sm:p-7 hover:border-[#0D9488] dark:hover:border-[#0D9488] transition-all duration-200 flex flex-col justify-between shadow-xs hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0] dark:border-white/[0.08] mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-white dark:bg-[#141926] border border-[#E2E8F0] dark:border-[#1E2638] flex items-center justify-center">
                    {op.icon}
                  </div>
                  <span className="text-[11px] font-bold text-[#059669] dark:text-[#10B981] bg-[#ECFDF5] dark:bg-[#10B981]/15 px-2.5 py-1 rounded-lg border border-[#10B981]/30">
                    {op.metrics}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#0F172A] dark:text-white mb-2">
                  {op.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed mb-4">
                  {op.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E2E8F0] dark:border-white/[0.05] flex items-center gap-1.5 text-xs text-[#0D9488] font-bold">
                <CheckIcon className="w-4 h-4" />
                <span>جاهز ومفعل تلقائياً لحسابك</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
