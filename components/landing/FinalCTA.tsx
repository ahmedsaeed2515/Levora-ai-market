import React from "react";
import { Button } from "@/components/ui/Button";
import { ArrowLeftIcon, ShieldCheckIcon, CheckIcon, SparklesIcon } from "@/components/ui/Icons";

export function FinalCTA() {
  return (
    <section className="py-24 md:py-32 bg-[#F8FAFC] dark:bg-[#08090E] relative overflow-hidden border-b border-[#E2E8F0] dark:border-[#1E2638] transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-3xl bg-gradient-to-br from-[#0F766E] to-[#115E59] text-white p-8 sm:p-14 lg:p-16 relative overflow-hidden shadow-2xl">
          {/* Subtle background decoration */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#F59E0B]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl mx-auto text-center relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-xs font-bold text-[#CCFBF1] mb-6">
              <SparklesIcon className="w-4 h-4" />
              انضم لأكثر من 1,200 مسوّق نشط في مصر
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight mb-6 text-white">
              جاهز تبدأ تجارتك وتضاعف أرباحك الصافية؟
            </h2>

            <p className="text-base sm:text-lg text-[#CCFBF1] leading-relaxed mb-8 max-w-2xl mx-auto font-normal">
              بدون رأس مال، بدون شراء مخزون، وبدون وجع دماغ الكول سنتر ومشاكل الشحن. ابدأ التسويق
              الآن وخلي Levora تتولى إدارة العملية بالكامل.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <a href="#calculator" className="w-full sm:w-auto">
                <Button
                  variant="gold"
                  size="lg"
                  className="w-full sm:w-auto font-black text-base px-8 py-4 shadow-xl hover:scale-105"
                  icon={<ArrowLeftIcon className="w-4 h-4" />}
                  iconPosition="left"
                >
                  سجل الآن مجانًا وابدأ البيع
                </Button>
              </a>
              <a href="#products" className="w-full sm:w-auto">
                <Button
                  variant="white"
                  size="lg"
                  className="w-full sm:w-auto font-bold text-base px-8 py-4 text-[#0F766E] hover:bg-[#F8FAFC]"
                >
                  استكشف كتالوج المنتجات
                </Button>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-[#CCFBF1] pt-6 border-t border-white/20">
              <div className="flex items-center gap-1.5 font-semibold">
                <ShieldCheckIcon className="w-4 h-4 text-[#CCFBF1]" />
                <span>بدون رأس مال مقدم</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5 font-semibold">
                <CheckIcon className="w-4 h-4 text-[#CCFBF1]" />
                <span>تسجيل فوري خلال دقيقة</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5 font-semibold">
                <SparklesIcon className="w-4 h-4 text-[#F59E0B]" />
                <span>سحب أسبوعي عبر InstaPay</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
