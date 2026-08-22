import React from "react";
import { Badge } from "@/components/ui/Badge";
import { StarIcon, SparklesIcon, CheckIcon } from "@/components/ui/Icons";

export function SocialProof() {
  return (
    <section className="py-24 md:py-32 bg-[#FFFFFF] relative border-b border-[#E4E7EC]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="cobalt" size="md" className="mb-4">
            تجربة المسوقين
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111318] tracking-tight leading-tight mb-5">
            معمولة للمسوّق اللي عايز يكبر تجارته.
          </h2>
          <p className="text-base sm:text-lg text-[#626A78] leading-relaxed">
            استمع لتجربة حقيقية توضح كيف يمكن للمنظومة الذكية تحويل التحديات اليومية إلى أرباح
            مستقرة ونمو مستمر.
          </p>
        </div>

        {/* Featured Testimonial Card (Clean editorial design) */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-[#111318] to-[#090A0D] border border-[#252932] p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
          {/* Subtle ambient light */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-[#315CF5]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            {/* Top Label with explicit Demo Disclaimer */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#252932] mb-8">
              <div className="flex items-center gap-1.5 text-[#F2C94C]">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="w-4 h-4 fill-current" />
                ))}
                <span className="text-xs font-bold text-white mr-2">تقييم ممتاز (5/5)</span>
              </div>

              {/* Transparent Demo Tag required by design standards */}
              <Badge variant="dark" size="sm" className="!text-[11px] !border-[#315CF5]/40 text-[#6085FF]">
                نموذج تجربة توضيحي
              </Badge>
            </div>

            {/* Testimonial Quote */}
            <blockquote className="text-lg sm:text-2xl text-[#E5E7EB] font-normal leading-relaxed mb-8">
              &ldquo;قبل Levora، كنت بقضي 70% من يومي في متابعة الكول سنتر ومشاكل شركات الشحن
              والمرتجعات، وما كانش عندي وقت أعمل إعلانات جديدة أو أطور أفكار للمنتجات. مع
              Levora، بقيت بركز 100% على الحملات، ومعدل التأكيد عندي وصل 92% وسرعة التحصيل في نفس
              الأسبوع.&rdquo;
            </blockquote>

            {/* Author Profile Footer */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#252932]">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#315CF5] to-[#1E3EB8] flex items-center justify-center text-white font-bold text-lg shadow-md shadow-[#315CF5]/30">
                  ك.م
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">كريم م.</h3>
                  <p className="text-xs text-[#9CA3AF]">مسوق إلكتروني متخصص في إعلانات Meta و TikTok</p>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-[#161922] px-3.5 py-2 rounded-xl border border-[#252932] text-xs text-[#34D399] font-medium">
                <CheckIcon className="w-4 h-4 text-[#10B981]" />
                <span>+650 أوردر شهرياً عبر المنصة</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
