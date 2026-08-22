import React from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  WalletIcon,
  CheckIcon,
  ArrowLeftIcon,
  SparklesIcon,
  ShieldCheckIcon,
} from "@/components/ui/Icons";

export function Wallet() {
  const breakdownItems = [
    { label: "سعر بيع المنتج للعميل", amount: "699 ج.م", isPositive: true },
    { label: "سعر الجملة والتوريد", amount: "- 420 ج.م", isDeduction: true },
    { label: "مصاريف الشحن والتوصيل", amount: "- 65 ج.م", isDeduction: true },
    { label: "عمولتك الصافية في المحفظة", amount: "+ 214 ج.م", isResult: true },
  ];

  const payoutMethods = [
    { name: "فودافون كاش ومحافظ المحمول", speed: "تحويل فوري بنفس اليوم" },
    { name: "انستاباي InstaPay", speed: "تحويل فوري 24/7" },
    { name: "تحويل بنكي مباشر لجميع البنوك", speed: "خلال 24 ساعة عمل" },
  ];

  return (
    <section className="py-24 md:py-32 bg-[#F6F7F9] relative border-b border-[#E4E7EC]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <Badge variant="gold" size="md" className="mb-4">
            الشفافية المالية الكاملة
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111318] tracking-tight leading-tight mb-5">
            فلوسك واضحة وعمولاتك شفافة بدون مفاجآت.
          </h2>
          <p className="text-base sm:text-lg text-[#626A78] leading-relaxed">
            نعلم أن السيولة وسرعة سحب الأرباح هي شريان نمو أي مسوق. لذلك صممنا نظام تحصيل وسحب
            آلي يضمن وصول أموالك في مواعيدها المحددة.
          </p>
        </div>

        {/* Financial Cards & Unit Economics Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">
          {/* Right: Wallet Balance Overview */}
          <div className="lg:col-span-6 rounded-2xl bg-[#FFFFFF] border border-[#E4E7EC] p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E4E7EC] mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] border border-[#315CF5]/20 flex items-center justify-center text-[#315CF5]">
                    <WalletIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#111318]">محفظة Levora المالية</h3>
                    <span className="text-xs text-[#626A78]">حساب موثق ونشط</span>
                  </div>
                </div>
                <Badge variant="emerald" size="sm">
                  جاهز للسحب
                </Badge>
              </div>

              {/* 3 Balances Grid */}
              <div className="space-y-3.5 mb-6">
                <div className="p-4 rounded-xl bg-[#F9FAFB] border border-[#E4E7EC] flex items-center justify-between">
                  <div>
                    <div className="text-xs text-[#626A78] font-medium">الرصيد المتاح للسحب</div>
                    <div className="text-2xl font-black text-[#111318] font-mono mt-0.5">
                      12,250 <span className="text-xs text-[#626A78]">ج.م</span>
                    </div>
                  </div>
                  <Button variant="cobalt" size="sm" className="!py-1.5 !px-3 font-bold !text-xs">
                    طلب سحب
                  </Button>
                </div>

                <div className="p-4 rounded-xl bg-[#F9FAFB] border border-[#E4E7EC] flex items-center justify-between">
                  <div>
                    <div className="text-xs text-[#626A78] font-medium">قيد الانتظار (في الطريق مع المناديب)</div>
                    <div className="text-xl font-bold text-[#626A78] font-mono mt-0.5">
                      2,480 <span className="text-xs text-[#8E97A6]">ج.م</span>
                    </div>
                  </div>
                  <span className="text-[11px] text-[#6085FF] font-medium bg-[#EEF2FF] px-2 py-0.5 rounded">
                    12 طلب
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-[#FEF8E7] border border-[#F2C94C]/40 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-[#B78103] font-semibold">إجمالي الدفعة القادمة</div>
                    <div className="text-xl font-black text-[#B78103] font-mono mt-0.5">
                      18,340 <span className="text-xs text-[#B78103]">ج.م</span>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-[#B78103] bg-white px-2 py-0.5 rounded border border-[#F2C94C]/40">
                    الخميس القادم
                  </span>
                </div>
              </div>
            </div>

            {/* Payout Channels List */}
            <div className="pt-4 border-t border-[#E4E7EC] space-y-2">
              <span className="text-xs font-bold text-[#111318] block mb-2">طرق السحب المتاحة:</span>
              {payoutMethods.map((m, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs text-[#626A78]">
                  <div className="flex items-center gap-1.5">
                    <CheckIcon className="w-3.5 h-3.5 text-[#10B981]" />
                    <span className="text-[#111318] font-medium">{m.name}</span>
                  </div>
                  <span className="text-[11px] text-[#8E97A6]">{m.speed}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Left: Unit Economics Breakdown Example */}
          <div className="lg:col-span-6 rounded-2xl bg-[#FFFFFF] border border-[#E4E7EC] p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E4E7EC] mb-6">
                <div>
                  <h3 className="text-base font-bold text-[#111318]">حسبة الأوردر الواحد (مثال حقيقي)</h3>
                  <span className="text-xs text-[#626A78]">شفافية مطلقة في تسعير كل مليم</span>
                </div>
                <Badge variant="gold" size="sm">
                  حساب دقيق
                </Badge>
              </div>

              <div className="space-y-3 mb-6">
                {breakdownItems.map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-xl border flex items-center justify-between ${
                      item.isResult
                        ? "bg-[#FEF8E7] border-[#F2C94C] text-[#B78103]"
                        : item.isDeduction
                        ? "bg-[#F9FAFB] border-[#E4E7EC] text-[#626A78]"
                        : "bg-[#F9FAFB] border-[#E4E7EC] text-[#111318]"
                    }`}
                  >
                    <span className={`text-sm ${item.isResult ? "font-bold text-[#B78103]" : "font-medium"}`}>
                      {item.label}
                    </span>
                    <span
                      className={`font-mono text-base ${
                        item.isResult
                          ? "font-extrabold text-[#B78103] text-lg"
                          : item.isDeduction
                          ? "text-[#EF4444] font-semibold"
                          : "font-bold text-[#111318]"
                      }`}
                    >
                      {item.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#E4E7EC] bg-[#EEF2FF]/40 p-4 rounded-xl border border-[#315CF5]/20 flex items-start gap-3">
              <ShieldCheckIcon className="w-5 h-5 text-[#315CF5] shrink-0 mt-0.5" />
              <div className="text-xs text-[#111318] leading-relaxed">
                <strong>أمان كامل:</strong> في حال رفض العميل استلام الطلب لأي سبب غير تقصير من
                المسوق، تتحمل Levora منظومة المرتجع دون فرض غرامات تشغيلية عليك.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
