"use client";

import React, { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { ChevronDownIcon } from "@/components/ui/Icons";

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "هل أحتاج لدفع أي مبالغ أو شراء بضاعة مقدماً للبدء؟",
      a: "لا على الإطلاق! التسجيل في Levora مجاني 100%، ولا تحتاج لشراء أي بضاعة أو دفع رسوم اشتراك شهرية. أنت تختار المنتجات وتسوقها فقط، ويتم خصم تكلفة المنتج والشحن تلقائياً من قيمة التحصيل عند تسليم الأوردر وإيداع عمولتك الصافية.",
    },
    {
      q: "كيف ومتى أستلم أرباحي وعمولاتي؟",
      a: "بمجرد تسليم الطلب للعميل بنجاح وتحصيل المبلغ، تضاف عمولتك مباشرة في محفظتك على المنصة. يمكنك طلب سحب أرباحك أسبوعياً عبر فودافون كاش، محفظة إلكترونية، انستاباي InstaPay، أو تحويل بنكي مباشر.",
    },
    {
      q: "كيف تتم عملية تأكيد الطلبات مع العملاء؟",
      a: "بمجرد وصول بيانات الطلب إلى المنصة، يقوم فريق الكول سنتر الاحترافي والأنظمة الذكية التلقائية بالتواصل مع العميل عبر الهاتف ورسائل واتساب لتأكيد العنوان والمقاسات والمواصفات وموعد التسليم لضمان أعلى معدل استلام ممكن.",
    },
    {
      q: "ما هي المحافظات التي تغطيها شبكة الشحن؟",
      a: "تغطي شبكتنا اللوجستية جميع محافظات مصر (27 محافظة) من الإسكندرية إلى أسوان، بمتوسط مدة توصيل تتراوح بين 24 إلى 48 ساعة فقط.",
    },
    {
      q: "ماذا يحدث في حال رفض العميل استلام الأوردر أو وجود مرتجع؟",
      a: "نظام Levora يتعامل مع المرتجعات بمرونة كاملة. في حال تعذر التسليم لأسباب خارجة عن إرادتك، يتم إعادة المنتج للمخزن وفحصه دون أي مصاريف إضافية أو خصومات مفاجئة على أرباحك الأخرى.",
    },
    {
      q: "هل يمكنني ربط متجري الخاص على شوبيفاي أو ووكومرس؟",
      a: "نعم بالتأكيد! توفر المنصة تكاملات مباشرة مع Shopify و WooCommerce، بالإضافة إلى Webhooks و REST APIs لمزامنة المنتجات وتمرير الطلبات تلقائياً.",
    },
  ];

  const toggleFAQ = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 md:py-32 bg-[#F6F7F9] relative border-b border-[#E4E7EC]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="cobalt" size="md" className="mb-4">
            كل ما يهمك معرفته
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111318] tracking-tight leading-tight mb-5">
            الأسئلة الأكثر شيوعاً.
          </h2>
          <p className="text-base sm:text-lg text-[#626A78] leading-relaxed">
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
                className="rounded-2xl bg-white border border-[#E4E7EC] overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(idx)}
                  className="w-full p-5 sm:p-6 text-right flex items-center justify-between gap-4 hover:bg-[#F9FAFB] transition-colors cursor-pointer"
                >
                  <span className="text-base sm:text-lg font-bold text-[#111318] leading-snug">
                    {faq.q}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full bg-[#EEF2FF] text-[#315CF5] flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 bg-[#315CF5] text-white" : ""
                    }`}
                  >
                    <ChevronDownIcon className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-base text-[#626A78] leading-relaxed border-t border-[#E4E7EC]/60 bg-[#FAFAFA]">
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
