import React from "react";
import { Badge } from "@/components/ui/Badge";
import { CheckIcon, ZapIcon } from "@/components/ui/Icons";

export function ProblemSolution() {
  const operationsList = [
    { title: "التفاوض مع الموردين", old: "تجميد رأس مال ومخاطرة بضاعة راكدة", levora: "كتالوج بآلاف المنتجات بدون دفع مليم" },
    { title: "المخازن والتعبئة", old: "إيجارات وعمالة وتلفيات مستمرة", levora: "مستودعات مؤمنة وتغليف احترافي" },
    { title: "تأكيد الطلبات (Call Center)", old: "رواتب ومتابعات ومعدل تأكيد ضعيف", levora: "تأكيد آلي وهاتفي بمعدل يتجاوز 91%" },
    { title: "شركات الشحن والتوصيل", old: "تأخير ومشاكل يومية مع المناديب", levora: "توصيل خلال 24-48 ساعة لكل مصر" },
    { title: "تحصيل الأموال والكاش", old: "دورة كاش بطيئة وانتظار لأسابيع", levora: "تحصيل فوري وسحب أسبوعي منتظم" },
    { title: "المرتجعات والتوالف", old: "خسائر شحن مضاعف بدون حماية", levora: "فحص وإعادة للمخزن بدون غرامات" },
    { title: "الحسابات والتقارير", old: "جداول إكسيل معقدة وتشتت أرقام", levora: "لوحة تحكم ذكية وصافي ربح لحظي" },
  ];

  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-[#F7F8FA] border-b border-[#E2E5EC]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <Badge variant="cobalt" size="md" className="mb-4">
            الفرق التشغيلي
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B0D12] tracking-tight leading-tight mb-5">
            سبع عمليات تشغيلية. مكان واحد يديرها.
          </h2>
          <p className="text-base sm:text-lg text-[#4E5666] leading-relaxed">
            النموذج التقليدي يجعلك مشتتاً في سبع وظائف يومية. مع Levora، دورك ينحصر في التسويق
            والمبيعات فقط — والباقي مدار بالكامل.
          </p>
        </div>

        {/* Editorial Operations Table */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-[#E2E5EC] shadow-card overflow-hidden">
          <div className="grid grid-cols-12 bg-[#0F1117] text-white p-4 sm:p-5 text-xs sm:text-sm font-bold border-b border-[#1E2230]">
            <div className="col-span-4 text-right">العملية التشغيلية</div>
            <div className="col-span-4 text-right text-[#9AA3B4]">التجارة التقليدية (المرهقة)</div>
            <div className="col-span-4 text-right text-[#F59E0B]">مع LEVORA (الذكية)</div>
          </div>

          <div className="divide-y divide-[#E2E5EC]">
            {operationsList.map((item, idx) => (
              <div
                key={idx}
                className="grid grid-cols-12 p-4 sm:p-5 text-xs sm:text-sm items-center hover:bg-[#F7F8FA] transition-colors gap-2"
              >
                <div className="col-span-4 font-bold text-[#0B0D12]">
                  {item.title}
                </div>
                <div className="col-span-4 text-[#8A94A6] text-xs leading-relaxed">
                  <span className="line-through decoration-[#8A94A6]/50">{item.old}</span>
                </div>
                <div className="col-span-4 text-[#0B0D12] font-medium flex items-center gap-1.5 text-xs sm:text-sm">
                  <CheckIcon className="w-4 h-4 text-[#047857] shrink-0" />
                  <span>{item.levora}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Statement Banner */}
          <div className="p-5 sm:p-6 bg-[#08090C] text-white flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#1E2230]">
            <div className="flex items-center gap-3 text-right">
              <div className="w-9 h-9 rounded-lg bg-[#2B54E8] flex items-center justify-center text-white shrink-0">
                <ZapIcon className="w-5 h-5" />
              </div>
              <p className="text-xs sm:text-sm text-[#E2E5EC]">
                <strong>النتيجة المباشرة:</strong> وفر 80% من وقتك التشغيلي وضاعف ميزانيتك الإعلانية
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
