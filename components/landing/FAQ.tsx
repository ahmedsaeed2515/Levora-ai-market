"use client";

import React, { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { ChevronDownIcon } from "@/components/ui/Icons";

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "هل أحتاج لدفع أي مبالغ أو شراء بضاعة مقدماً للبدء؟",
      a: "لا على الإطلاق! التسجيل في Levora مجاني 100%، ولا تحتاج لشراء أي بضاعة مقدماً أو دفع رسوم اشتراك شهرية. أنت تختار المنتجات من الكتالوج وتسوقها بحملاتك، ويتم خصم تكلفة المنتج والشحن تلقائياً من قيمة التحصيل عند تسليم الأوردر وإيداع عمولتك الصافية فوراً في محفظتك.",
      tag: "البداية ورأس المال",
    },
    {
      q: "كيف ومتى أستلم أرباحي وعمولاتي الصافية؟",
      a: "بمجرد تسليم الطلب للعميل بنجاح وتحصيل المبلغ كاش، تضاف عمولتك مباشرة في محفظتك على المنصة. يتم تحويل أرباحك أسبوعياً كل يوم خميس عبر انستاباي InstaPay، فودافون كاش ومحافظ المحمول، أو تحويل بنكي مباشر بدون أي تأخير.",
      tag: "المدفوعات والسحب",
    },
    {
      q: "كيف تتم عملية تأكيد الطلبات مع العملاء لضمان استلام الأوردر؟",
      a: "بمجرد وصول بيانات الطلب إلى المنصة، يتولى فريق الكول سنتر المحترف والأنظمة الذكية التواصل مع العميل هاتفياً وعبر واتساب خلال 15 دقيقة لتأكيد العنوان والمقاسات والمواصفات وموعد التسليم لضمان تحقيق أعلى معدل تسليم (يتجاوز 91%).",
      tag: "الكول سنتر والتأكيد",
    },
    {
      q: "ما هي المحافظات التي تغطيها شبكة الشحن والتوزيع؟",
      a: "تغطي شبكتنا اللوجستية جميع محافظات مصر (27 محافظة) من القاهرة والإسكندرية والدلتا إلى مدن القناة والصعيد، بمتوسط مدة توصيل تتراوح بين 24 إلى 48 ساعة فقط بفضل الربط مع كبرى أساطيل التوزيع.",
      tag: "الشحن والتسليم",
    },
    {
      q: "ماذا يحدث في حال رفض العميل استلام الأوردر أو وجود مرتجع؟",
      a: "نظام Levora يتعامل مع المرتجعات بمرونة وأمان كامل. في حال تعذر التسليم لأسباب خارجة عن إرادتك، يتم إعادة المنتج للمخزن وفحصه دون تحميلك أي غرامات أو خصومات تعسفية على أرباحك الأخرى المؤكدة.",
      tag: "المرتجعات والحماية",
    },
    {
      q: "هل يمكنني ربط متجري الخاص على شوبيفاي أو ووكومرس؟",
      a: "نعم بالتأكيد! توفر المنصة تكاملات جاهزة بضغطة زر مع Shopify و WooCommerce، بالإضافة إلى Webhooks و REST APIs لمزامنة المنتجات وتمرير الطلبات تلقائياً وبنقرة واحدة.",
      tag: "التكاملات والربط",
    },
  ];

  const toggleFAQ = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 md:py-32 bg-white dark:bg-[#08090E] relative border-b border-[#E2E8F0] dark:border-[#1E2638] transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="teal" size="md" className="mb-4">
            كل ما يهمك معرفته
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-tight mb-5">
            الأسئلة الأكثر شيوعاً.
          </h2>
          <p className="text-base sm:text-lg text-[#475569] dark:text-[#94A3B8] leading-relaxed">
            إجابات واضحة ومباشرة على كل الأسئلة التي قد تراودك حول آلية العمل، الأرباح، والتشغيل.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="max-w-3xl mx-auto space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-[#F8FAFC] dark:bg-[#0E121B] border border-[#E2E8F0] dark:border-white/[0.08] overflow-hidden transition-all duration-200 shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(idx)}
                  className="w-full p-5 sm:p-6 text-right flex items-center justify-between gap-4 hover:bg-[#F1F5F9] dark:hover:bg-[#141926] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-bold text-[#0F766E] dark:text-[#5EEAD4] bg-[#CCFBF1] dark:bg-[#0D9488]/15 px-2.5 py-0.5 rounded-md border border-[#0D9488]/20 shrink-0">
                      {faq.tag}
                    </span>
                    <span className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-white leading-snug">
                      {faq.q}
                    </span>
                  </div>
                  <div
                    className={`w-8 h-8 rounded-full bg-[#CCFBF1]/60 dark:bg-[#141926] text-[#0D9488] dark:text-[#5EEAD4] flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 bg-[#0D9488] text-white dark:bg-[#0D9488]" : ""
                    }`}
                  >
                    <ChevronDownIcon className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-2 text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed border-t border-[#E2E8F0] dark:border-white/[0.08] bg-white/60 dark:bg-[#08090E]/60">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
