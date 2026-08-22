import React from "react";
import { Badge } from "@/components/ui/Badge";
import { StarIcon } from "@/components/ui/Icons";

export function SocialProof() {
  const testimonials = [
    {
      name: "كريم م.",
      role: "Media Buyer متخصص في إعلانات Meta و TikTok",
      volume: "+650 طلب شهرياً",
      quote:
        "قبل Levora، كنت بقضي 70% من يومي في متابعة الكول سنتر ومشاكل شركات الشحن والمرتجعات. مع Levora، بقيت بركز 100% على الحملات، ومعدل التأكيد عندي وصل 92% وسرعة التحصيل في نفس الأسبوع عبر InstaPay.",
      rating: 5,
    },
    {
      name: "أحمد س.",
      role: "صانع محتوى ومسوّق على منصات الفيديو",
      volume: "+420 طلب شهرياً",
      quote:
        "الكتالوج فيه منتجات بتبيع نفسها، وتأكيد الكول سنتر خلال 15 دقيقة بيرفع معدل الاستلام جداً لأن العميل بيكون لسه فاكر الأوردر. أرباحي بتتحول بانتظام وبدون أي خصومات غير مفهومة.",
      rating: 5,
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-[#F8FAFC] dark:bg-[#08090E] relative border-b border-[#E2E8F0] dark:border-[#1E2638] transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="teal" size="md" className="mb-4">
            تجارب المسوقين في مصر
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-tight mb-5">
            مصممة للمسوّق اللي عايز يكبّر تجارته بدون وجع دماغ.
          </h2>
          <p className="text-base sm:text-lg text-[#475569] dark:text-[#94A3B8] leading-relaxed">
            كيف تحول المنظومة التشغيلية المتكاملة التحديات اللوجستية اليومية إلى أرباح مستقرة
            وسيولة سريعة أسبوعياً.
          </p>
        </div>

        {/* Aggregate Stats Banner */}
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 p-6 rounded-3xl bg-white dark:bg-[#0E121B] border border-[#E2E8F0] dark:border-white/[0.08] text-center shadow-xs">
          <div>
            <div className="text-2xl sm:text-3xl font-black text-[#0F172A] dark:text-white font-mono tabular-nums">
              +48,500
            </div>
            <div className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1 font-medium">طلب تم تسليمه شهرياً</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-black text-[#0D9488] font-mono tabular-nums">
              91.4%
            </div>
            <div className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1 font-medium">معدل تأكيد الكول سنتر</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-black text-[#D97706] dark:text-[#F59E0B] font-mono tabular-nums">
              +12M
            </div>
            <div className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1 font-medium">ج.م عمولات تم صرفها</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-black text-[#059669] dark:text-[#10B981] font-mono tabular-nums">
              0 تأخير
            </div>
            <div className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1 font-medium">في مواعيد السحب الأسبوعي</div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-white dark:bg-[#0E121B] border border-[#E2E8F0] dark:border-[#1E2638] p-7 sm:p-8 text-[#0F172A] dark:text-white relative overflow-hidden shadow-sm dark:shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0] dark:border-[#1E2638] mb-5">
                  <div className="flex items-center gap-1 text-[#F59E0B]">
                    {[...Array(t.rating)].map((_, i) => (
                      <StarIcon key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>

                  <span className="text-[11px] font-bold text-[#0F766E] dark:text-[#5EEAD4] bg-[#CCFBF1] dark:bg-[#0D9488]/15 px-2.5 py-0.5 rounded-full border border-[#0D9488]/30">
                    {t.volume}
                  </span>
                </div>

                <blockquote className="text-sm sm:text-base text-[#334155] dark:text-[#CBD5E1] font-normal leading-relaxed mb-6">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-4 border-t border-[#E2E8F0] dark:border-[#1E2638] flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-[#0F172A] dark:text-white">{t.name}</h4>
                  <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">{t.role}</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0D9488] to-[#0F766E] flex items-center justify-center text-white font-bold text-xs shadow-md">
                  {t.name[0]}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
