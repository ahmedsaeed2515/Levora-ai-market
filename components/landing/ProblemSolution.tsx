import React from "react";
import { Badge } from "@/components/ui/Badge";
import { CheckIcon, ZapIcon, ArrowLeftIcon, ShieldCheckIcon } from "@/components/ui/Icons";

export function ProblemSolution() {
  const operationsList = [
    { title: "التفاوض وشراء البضاعة", old: "تجميد رأس مال ومخاطرة بضاعة راكدة", levora: "كتالوج بآلاف المنتجات بدون دفع مقدم" },
    { title: "المخازن والتغليف", old: "إيجارات وعمالة وتلفيات مستمرة", levora: "مستودعات مؤمنة وتغليف احترافي مجاني" },
    { title: "تأكيد الطلبات (Call Center)", old: "رواتب ومتابعات ومعدل تأكيد ضعيف", levora: "تأكيد فوري وهاتفي بمعدل 91.4%" },
    { title: "شركات الشحن والتوصيل", old: "تأخير ومشاكل يومية مع المناديب", levora: "توصيل خلال 24-48 ساعة لـ 27 محافظة" },
    { title: "تحصيل الكاش والأموال", old: "دورة كاش بطيئة وانتظار لأسابيع", levora: "تحصيل فوري وسحب أسبوعي منتظم" },
    { title: "المرتجعات والتوالف", old: "خسائر شحن مضاعف بدون حماية", levora: "فحص وإعادة للمخزن بدون غرامات" },
    { title: "الحسابات والتقارير", old: "جداول إكسيل معقدة وتشتت أرقام", levora: "لوحة تحكم ذكية وصافي ربح لحظي" },
  ];

  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <Badge variant="teal" size="md" className="mb-4">
            التحول التشغيلي
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-tight mb-5">
            سبع وظائف مجهدة. مكان واحد يجمعها.
          </h2>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
            النموذج التقليدي يجعلك مشتتاً في 7 مهام يومية مستنزفة للوقت والمال. في Levora، دورك
            ينحصر في التسويق وجلب المبيعات فقط — والمنظومة تدير الباقي بدقة متناهية.
          </p>
        </div>

        {/* Visual Transformation Architecture: 7 Dispersed Tasks -> 1 Central Engine */}
        <div className="max-w-4xl mx-auto mb-14 p-6 sm:p-8 rounded-3xl bg-white border border-[#E2E8F0] shadow-sm">
          <div className="text-center mb-6">
            <span className="text-xs font-bold text-[#0D9488] uppercase tracking-wider">
              مخطط التجميع التشغيلي
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* 7 Scattered Tasks Box */}
            <div className="md:col-span-5 p-5 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] space-y-2">
              <div className="flex items-center justify-between pb-2 border-b border-[#FECACA]">
                <span className="text-xs font-bold text-[#991B1B]">التجارة التقليدية (7 وظائف مبعثرة)</span>
                <span className="text-[10px] font-bold text-[#DC2626] bg-white px-2 py-0.5 rounded">مجهد ومكلف</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5 text-[11px] text-[#7F1D1D] font-medium">
                <span className="p-1.5 rounded bg-white/80 border border-[#FECACA]">1. شراء المخزون</span>
                <span className="p-1.5 rounded bg-white/80 border border-[#FECACA]">2. إدارة المستودع</span>
                <span className="p-1.5 rounded bg-white/80 border border-[#FECACA]">3. كول سنتر التأكيد</span>
                <span className="p-1.5 rounded bg-white/80 border border-[#FECACA]">4. متابعة الشحن</span>
                <span className="p-1.5 rounded bg-white/80 border border-[#FECACA]">5. تحصيل الكاش</span>
                <span className="p-1.5 rounded bg-white/80 border border-[#FECACA]">6. فحص المرتجع</span>
                <span className="p-1.5 rounded bg-white/80 border border-[#FECACA] col-span-2 text-center">
                  7. الحسابات والضرائب
                </span>
              </div>
            </div>

            {/* Convergence Visual Arrow */}
            <div className="md:col-span-2 flex flex-col items-center justify-center text-center py-2">
              <div className="w-10 h-10 rounded-full bg-[#0D9488] text-white flex items-center justify-center font-black shadow-md shadow-[#0D9488]/30">
                ←
              </div>
              <span className="text-[11px] font-bold text-[#0F766E] mt-1.5">تتحول إلى</span>
            </div>

            {/* 1 Unified Central Operating Engine */}
            <div className="md:col-span-5 p-5 rounded-2xl bg-[#08090E] text-white border border-[#1E2638] space-y-3 shadow-xl">
              <div className="flex items-center justify-between pb-2 border-b border-[#1E2638]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-pulse" />
                  <span className="text-xs font-bold text-white font-mono">LEVORA ENGINE</span>
                </div>
                <span className="text-[10px] font-bold text-[#5EEAD4] bg-[#0D9488]/20 px-2 py-0.5 rounded border border-[#0D9488]/30">
                  نظام تشغيل موحد
                </span>
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                أنت تركز 100% على الإعلانات والتسويق.. وLevora تدير السبع مهام تلقائياً عبر بنية
                تحتية رقمية متكاملة.
              </p>
              <div className="p-2.5 rounded-xl bg-[#0E121B] border border-[#1E2638] flex items-center justify-between text-xs">
                <span className="text-[#94A3B8]">دورك الوحيد:</span>
                <span className="font-bold text-[#F59E0B]">التسويق وجلب المبيعات 🚀</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Operations Comparison Table */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-[#E2E8F0] shadow-sm overflow-hidden">
          <div className="grid grid-cols-12 bg-[#08090E] text-white p-4 sm:p-5 text-xs sm:text-sm font-bold border-b border-[#1E2638]">
            <div className="col-span-4 text-right">العملية التشغيلية</div>
            <div className="col-span-4 text-right text-[#94A3B8]">النموذج التقليدي (المرهق)</div>
            <div className="col-span-4 text-right text-[#F59E0B]">مع منظومة LEVORA</div>
          </div>

          <div className="divide-y divide-[#E2E8F0]">
            {operationsList.map((item, idx) => (
              <div
                key={idx}
                className="grid grid-cols-12 p-4 sm:p-5 text-xs sm:text-sm items-center hover:bg-[#F8FAFC] transition-colors gap-2"
              >
                <div className="col-span-4 font-bold text-[#0F172A]">
                  {item.title}
                </div>
                <div className="col-span-4 text-[#64748B] text-xs leading-relaxed">
                  <span className="line-through decoration-[#94A3B8]/60">{item.old}</span>
                </div>
                <div className="col-span-4 text-[#0F172A] font-semibold flex items-center gap-1.5 text-xs sm:text-sm">
                  <CheckIcon className="w-4 h-4 text-[#0D9488] shrink-0" />
                  <span>{item.levora}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Statement Banner */}
          <div className="p-5 sm:p-6 bg-[#08090E] text-white flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#1E2638]">
            <div className="flex items-center gap-3 text-right">
              <div className="w-9 h-9 rounded-xl bg-[#0D9488] flex items-center justify-center text-white shrink-0">
                <ZapIcon className="w-5 h-5" />
              </div>
              <p className="text-xs sm:text-sm text-[#E2E8F0]">
                <strong>النتيجة المباشرة:</strong> وفّر 80% من وقتك التشغيلي وضاعف ميزانيتك الإعلانية
                وأرباحك الصافية.
              </p>
            </div>

            <a href="#calculator" className="shrink-0">
              <span className="text-xs font-bold text-[#F59E0B] hover:text-white transition-colors">
                احسب أرباحك الآن ←
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
