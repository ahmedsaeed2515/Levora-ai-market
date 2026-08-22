import React from "react";
import { Badge } from "@/components/ui/Badge";
import { StarIcon, CheckIcon } from "@/components/ui/Icons";

export function SocialProof() {
  return (
    <section className="py-24 md:py-32 bg-[#FFFFFF] relative border-b border-[#E2E6EE]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="teal" size="md" className="mb-4">
            تجربة المسوقين في مصر
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-tight mb-5">
            مصممة للمسوّق اللي عايز يكبّر تجارته بدون وجع دماغ.
          </h2>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
            كيف تحول المنظومة التشغيلية المتكاملة التحديات اللوجستية اليومية إلى أرباح مستقرة
            وسيولة سريعة أسبوعياً.
          </p>
        </div>

        {/* Featured Testimonial Card */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-[#08090D] border border-[#1E2433] p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
          {/* Subtle ambient light */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-[#0D9488]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            {/* Top Label */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#1E2433] mb-8">
              <div className="flex items-center gap-1.5 text-[#F59E0B]">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="w-4 h-4 fill-current" />
                ))}
                <span className="text-xs font-bold text-white mr-2">تقييم ممتاز (5/5)</span>
              </div>

              <Badge variant="dark" size="sm" className="!text-[11px] !border-[#0D9488]/30 text-[#5EEAD4]">
                تجربة مسوق موثقة
              </Badge>
            </div>

            {/* Testimonial Quote */}
            <blockquote className="text-lg sm:text-2xl text-[#E2E8F0] font-normal leading-relaxed mb-8">
              &ldquo;قبل Levora، كنت بقضي 70% من يومي في متابعة الكول سنتر ومشاكل شركات الشحن
              والمرتجعات، وما كانش عندي وقت أعمل إعلانات جديدة أو أطور أفكار للمنتجات. مع
              Levora، بقيت بركز 100% على الحملات، ومعدل التأكيد عندي وصل 92% وسرعة التحصيل في نفس
              الأسبوع عبر InstaPay.&rdquo;
            </blockquote>

            {/* Author Profile Footer */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#1E2433]">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0D9488] to-[#0F766E] flex items-center justify-center text-white font-bold text-lg shadow-md shadow-[#0D9488]/30">
                  ك.م
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">كريم م.</h3>
                  <p className="text-xs text-[#94A3B8]">مسوق إلكتروني متخصص في إعلانات Meta و TikTok</p>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-[#151923] px-3.5 py-2 rounded-xl border border-[#1E2433] text-xs text-[#10B981] font-semibold">
                <CheckIcon className="w-4 h-4 text-[#10B981]" />
                <span className="font-mono tabular-nums">+650 طلب شهرياً عبر المنصة</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
