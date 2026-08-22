import React from "react";
import { Badge } from "@/components/ui/Badge";
import {
  CheckIcon,
  XIcon,
  SparklesIcon,
  ArrowLeftIcon,
  ZapIcon,
  LayersIcon,
} from "@/components/ui/Icons";

export function ProblemSolution() {
  const traditionalPainPoints = [
    { title: "التفاوض مع الموردين", desc: "شراء كميات كبيرة برأس مال مجمد ومخاطرة بضاعة راكدة" },
    { title: "إدارة المخزن والتعبئة", desc: "تأجير مساحات، عمالة، ومشاكل تلف البضاعة والأخطاء" },
    { title: "فريق Call Center", desc: "تكاليف شهرية، تدريب، ومعدلات تأكيد منخفضة تضيع مبيعاتك" },
    { title: "متابعة شركات الشحن", desc: "تأخير في التوصيل ومشاكل يومية مع مناديب الشحن" },
    { title: "تحصيل الأموال", desc: "دورة كاش طويلة وانتظار أسابيع لاستلام مستحقاتك" },
    { title: "إدارة المرتجعات", desc: "خسائر شحن مضاعف بدون آلية واضحة لحماية أرباحك" },
    { title: "تشتت التقارير والأرقام", desc: "جداول إكسيل معقدة وصعوبة حساب صافي الربح الحقيقي" },
  ];

  const levoraSolutions = [
    {
      title: "كتالوج منتجات جاهز وفوري",
      desc: "آلاف المنتجات الرابحة بأسعار جملة مباشرة دون أن تدفع قرشاً واحداً مقدماً.",
      badge: "صفر مخاطرة",
    },
    {
      title: "مركز عمليات متكامل",
      desc: "تخزين مؤمن، فحص جودة، وتغليف احترافي يرفع من قيمة علامتك التجارية.",
      badge: "جودة مضمونة",
    },
    {
      title: "تأكيد فوري عبر الذكاء الاصطناعي والكول سنتر",
      desc: "مكالمات ورسائل واتساب مؤتمتة تؤكد 91% من طلباتك خلال دقائق من الشراء.",
      badge: "تأكيد 91%",
    },
    {
      title: "شبكة لوجستية لجميع محافظات مصر",
      desc: "توصيل خلال 24-48 ساعة لتقليل نسب الإلغاء ورفع معدل التسليم.",
      badge: "توصيل سريع",
    },
    {
      title: "محفظة رقمية وسحب دوري",
      desc: "إيداع فوري للعمولة بمجرد تسليم الطلب مع خيارات سحب متنوعة.",
      badge: "تحويل فوري",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-[#F6F7F9] relative">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <Badge variant="cobalt" size="md" className="mb-4">
            الفرق بين التقليدي والذكي
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111318] tracking-tight leading-tight mb-5">
            التجارة مش المفروض تشغلك في سبع وظائف.
          </h2>
          <p className="text-base sm:text-lg text-[#626A78] leading-relaxed">
            النموذج التقليدي يجعلك مشتتاً بين العمليات والمخاطر. مع Levora أنت تركز فقط على ما
            تحبه وتتقنه: <strong className="text-[#111318]">التسويق والمبيعات والنمو</strong>.
          </p>
        </div>

        {/* Problem vs Solution Comparative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left / Problem Card (Traditional Chaos) */}
          <div className="lg:col-span-5 rounded-2xl bg-[#FFFFFF] border border-[#E4E7EC] p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#E4E7EC] mb-6">
                <div>
                  <span className="text-xs font-bold text-[#EF4444] uppercase tracking-wider block mb-1">
                    الطريقة المرهقة
                  </span>
                  <h3 className="text-xl font-bold text-[#111318]">التجارة التقليدية</h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#FEF2F2] border border-[#EF4444]/20 flex items-center justify-center text-[#EF4444]">
                  <XIcon className="w-5 h-5" />
                </div>
              </div>

              <div className="space-y-4">
                {traditionalPainPoints.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-2.5 rounded-lg bg-[#F9FAFB] border border-[#E4E7EC]/60"
                  >
                    <div className="w-5 h-5 rounded-full bg-[#EF4444]/10 text-[#EF4444] flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold font-mono">
                      ✕
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[#111318]">{item.title}</h4>
                      <p className="text-xs text-[#626A78] mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#E4E7EC] text-xs text-[#626A78] font-medium bg-[#F9FAFB] p-3 rounded-xl text-center">
              النتيجة: 80% من وقتك يضيع في المشاكل التشغيلية بدل النمو.
            </div>
          </div>

          {/* Center Connector Indicator (Desktop) */}
          <div className="hidden lg:flex lg:col-span-2 flex-col items-center justify-center gap-4">
            <div className="w-0.5 h-16 bg-gradient-to-b from-[#EF4444] to-[#315CF5]" />
            <div className="w-12 h-12 rounded-full bg-[#315CF5] text-white flex items-center justify-center shadow-lg shadow-[#315CF5]/30">
              <ZapIcon className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-[#315CF5] tracking-wider uppercase">
              التحول الذكي
            </span>
            <div className="w-0.5 h-16 bg-gradient-to-b from-[#315CF5] to-[#10B981]" />
          </div>

          {/* Right / Solution Card (Levora Operating System) */}
          <div className="lg:col-span-5 rounded-2xl bg-gradient-to-b from-[#111318] to-[#090A0D] border border-[#315CF5]/40 p-6 sm:p-8 flex flex-col justify-between shadow-xl shadow-black/20 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#315CF5]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center justify-between pb-5 border-b border-[#252932] mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-[#F2C94C] uppercase tracking-wider">
                      الحل المتكامل
                    </span>
                    <Badge variant="gold" size="sm" className="!text-[10px] !py-0">
                      محرك التشغيل
                    </Badge>
                  </div>
                  <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                    <span>LEVORA</span>
                    <span className="text-xs text-[#9CA3AF] font-normal font-sans">
                      منصة واحدة تدير كل شيء
                    </span>
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#315CF5] flex items-center justify-center text-white shadow-md shadow-[#315CF5]/30">
                  <CheckIcon className="w-5 h-5" />
                </div>
              </div>

              <div className="space-y-4">
                {levoraSolutions.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#161922] border border-[#252932] hover:border-[#315CF5]/40 transition-colors duration-200"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-[#10B981]/20 text-[#34D399] flex items-center justify-center shrink-0">
                          <CheckIcon className="w-3.5 h-3.5" />
                        </div>
                        <h4 className="text-sm font-bold text-white">{item.title}</h4>
                      </div>
                      <span className="text-[11px] font-medium text-[#6085FF] bg-[#315CF5]/10 px-2 py-0.5 rounded-md border border-[#315CF5]/20">
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-xs text-[#9CA3AF] pr-7 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-8 pt-4 border-t border-[#252932] flex items-center justify-between">
              <span className="text-xs text-[#9CA3AF] font-medium">
                تفرغ للتسويق واستلم عمولاتك دوريًا
              </span>
              <a
                href="#products"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#F2C94C] hover:text-white transition-colors"
              >
                <span>تصفح المنتجات</span>
                <ArrowLeftIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
