import React from "react";
import { Button } from "@/components/ui/Button";
import { ArrowLeftIcon, SparklesIcon, CheckIcon } from "@/components/ui/Icons";

export function FinalCTA() {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-[#0F766E] via-[#0D9488] to-[#042F2E] text-white relative overflow-hidden">
      {/* Dynamic Background Patterns */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/25 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="max-w-3xl mx-auto">
          {/* Subtle Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 mb-6 backdrop-blur-sm">
            <SparklesIcon className="w-4 h-4 text-[#F59E0B]" />
            <span className="text-xs font-bold text-white">انضم لأقوى منظومة تجارة بالعمولة في مصر</span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight mb-6">
            جاهز تبدأ أول أوردر اليوم؟
          </h2>

          {/* Subheadline */}
          <p className="text-base sm:text-xl text-white/90 leading-relaxed mb-10 max-w-xl mx-auto font-normal">
            اختار المنتج الرابح. ابدأ التسويق بطريقتك.
            <br className="hidden sm:inline" />
            وسيِّب التأكيد والشحن والتحصيل على Levora.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <a href="#hero" className="w-full sm:w-auto">
              <Button
                variant="white"
                size="lg"
                className="w-full sm:w-auto text-base sm:text-lg font-black px-9 py-4 text-[#08090D] shadow-2xl hover:scale-105"
                icon={<ArrowLeftIcon className="w-5 h-5 text-[#0D9488]" />}
                iconPosition="left"
              >
                ابدأ البيع مجانًا
              </Button>
            </a>
            <a href="#calculator" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto border-white/40 text-white hover:bg-white/15 hover:border-white text-base"
              >
                احسب أرباحك أولاً
              </Button>
            </a>
          </div>

          {/* Microcopy & Guarantees */}
          <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs sm:text-sm text-white/85 font-semibold">
            <div className="flex items-center gap-1.5">
              <CheckIcon className="w-4 h-4 text-[#CCFBF1]" />
              <span>بدون رأس مال مقدم</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5">
              <CheckIcon className="w-4 h-4 text-[#CCFBF1]" />
              <span>تفعيل فوري للحساب</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5">
              <CheckIcon className="w-4 h-4 text-[#CCFBF1]" />
              <span>دعم مستمر للمسوقين في مصر</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
