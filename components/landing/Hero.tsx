"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  ArrowLeftIcon,
  CheckIcon,
  ShieldCheckIcon,
  SparklesIcon,
  HeadphonesIllustration,
  TruckIcon,
  PhoneCallIcon,
  WalletIcon,
  TrendingUpIcon,
} from "@/components/ui/Icons";

export function Hero() {
  const [activeStep, setActiveStep] = useState<number>(3); // Default to "Commission Paid"

  const stepsData = [
    {
      step: 1,
      title: "01. اختيار المنتج",
      desc: "سماعة عازلة للضوضاء Pro من الكتالوج",
      status: "متوفر بالمخزن (1,450 قطعة)",
      badge: "سعر البيع: 699 ج.م",
      statusColor: "text-[#2B54E8]",
    },
    {
      step: 2,
      title: "02. تأكيد الكول سنتر",
      desc: "مكالمة وتأكيد واتساب مع العميل في القاهرة",
      status: "تم تأكيد المقاس والعنوان بنجاح",
      badge: "معدل تأكيد 92%",
      statusColor: "text-[#2B54E8]",
    },
    {
      step: 3,
      title: "03. الشحن والتسليم",
      desc: "توصيل للمنزل خلال 24 ساعة وتحصيل 699 ج.م",
      status: "تم التسليم بنجاح (المعادي، القاهرة)",
      badge: "تحصيل فوري",
      statusColor: "text-[#10B981]",
    },
    {
      step: 4,
      title: "04. إيداع عمولتك",
      desc: "إيداع فوري لصافي أرباحك في المحفظة",
      status: "+214.00 ج.م أُضيفت لمحفظتك الآن",
      badge: "جاهز للسحب الفوري",
      statusColor: "text-[#F59E0B]",
    },
  ];

  return (
    <section
      id="hero"
      className="relative pt-32 pb-20 md:pt-40 md:pb-32 bg-[#08090C] text-white overflow-hidden border-b border-[#1E2230]"
    >
      {/* Subtle minimal grid */}
      <div className="absolute inset-0 bg-grid-minimal pointer-events-none opacity-30" />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Right Column: Hero Headline & Copy */}
          <div className="lg:col-span-6 flex flex-col items-start text-right">
            {/* Category Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141721] border border-[#1E2230] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#2B54E8]" />
              <span className="text-xs font-medium text-[#9AA3B4]">
                منظومة تشغيل التجارة بالعمولة
              </span>
            </div>

            {/* Editorial Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-white tracking-tight leading-[1.18] mb-6">
              سوّق بذكاء.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#2B54E8] via-[#6B8AFF] to-white">
                وخلّي Levora تشغّل الباقي.
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-[#9AA3B4] leading-relaxed mb-8 max-w-lg">
              اختر منتجات رابحة ومفحوصة الجودة، أطلق حملاتك الإعلانية، وسيِّب علينا تأكيد الطلبات،
              والشحن، والتحصيل، وإيداع أرباحك الصافية.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-8">
              <a href="#calculator" className="w-full sm:w-auto">
                <Button
                  variant="cobalt"
                  size="lg"
                  className="w-full sm:w-auto font-bold text-base px-8 py-3.5 shadow-sm"
                  icon={<ArrowLeftIcon className="w-4 h-4" />}
                  iconPosition="left"
                >
                  ابدأ البيع الآن مجانًا
                </Button>
              </a>
              <a href="#products" className="w-full sm:w-auto">
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto text-base"
                >
                  تصفح المنتجات الرابحة
                </Button>
              </a>
            </div>

            {/* Micro Guarantees */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-5 text-xs text-[#5F677A] pt-4 border-t border-[#1E2230] w-full">
              <div className="flex items-center gap-1.5 text-[#9AA3B4]">
                <ShieldCheckIcon className="w-4 h-4 text-[#10B981]" />
                <span>بدون مخزون مقدم</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5 text-[#9AA3B4]">
                <CheckIcon className="w-4 h-4 text-[#2B54E8]" />
                <span>تسجيل مجاني 100%</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5 text-[#9AA3B4]">
                <SparklesIcon className="w-4 h-4 text-[#F59E0B]" />
                <span>تحصيل وسحب أسبوعي</span>
              </div>
            </div>
          </div>

          {/* Left Column: Interactive Commerce Execution Console */}
          <div className="lg:col-span-6 w-full">
            <div className="rounded-2xl bg-[#0F1117] border border-[#1E2230] shadow-2xl p-5 sm:p-6 space-y-5">
              {/* Console Top Bar */}
              <div className="flex items-center justify-between pb-3.5 border-b border-[#1E2230]">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                  <span className="text-xs font-mono font-medium text-[#E2E5EC]">
                    CONSOLE // مسار تنفيذ الطلب التفاعلي
                  </span>
                </div>
                <Badge variant="dark" size="sm" className="font-mono text-[11px]">
                  طلب #1842
                </Badge>
              </div>

              {/* Interactive Step Switcher */}
              <div className="grid grid-cols-4 gap-1.5 bg-[#08090C] p-1 rounded-xl border border-[#1E2230]">
                {[
                  { idx: 1, label: "01. المنتج" },
                  { idx: 2, label: "02. التأكيد" },
                  { idx: 3, label: "03. الشحن" },
                  { idx: 4, label: "04. العمولة" },
                ].map((s) => (
                  <button
                    key={s.idx}
                    type="button"
                    onClick={() => setActiveStep(s.idx)}
                    className={`py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                      activeStep === s.idx
                        ? "bg-[#2B54E8] text-white shadow-sm font-bold"
                        : "text-[#9AA3B4] hover:text-white"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              {/* Dynamic Step Details Card */}
              <div className="p-4 rounded-xl bg-[#141721] border border-[#1E2230] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">
                    {stepsData[activeStep - 1].title}
                  </span>
                  <span className="text-[11px] font-medium bg-[#1B1F2D] text-[#E2E5EC] px-2.5 py-0.5 rounded border border-[#1E2230]">
                    {stepsData[activeStep - 1].badge}
                  </span>
                </div>

                <p className="text-xs text-[#9AA3B4] leading-relaxed">
                  {stepsData[activeStep - 1].desc}
                </p>

                <div className="p-2.5 rounded-lg bg-[#0F1117] border border-[#1E2230] flex items-center justify-between text-xs">
                  <span className="text-[#5F677A]">حالة المرحلة:</span>
                  <span className={`font-bold font-mono ${stepsData[activeStep - 1].statusColor}`}>
                    {stepsData[activeStep - 1].status}
                  </span>
                </div>
              </div>

              {/* Product & Economics Snapshot */}
              <div className="p-4 rounded-xl bg-[#141721] border border-[#1E2230] flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-[#0F1117] border border-[#1E2230] flex items-center justify-center shrink-0">
                    <HeadphonesIllustration className="w-10 h-10" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">سماعة لاسلكية عازلة Pro</h4>
                    <span className="text-[11px] text-[#5F677A]">تكلفة الجملة: 420 ج.م</span>
                  </div>
                </div>

                <div className="text-left shrink-0">
                  <div className="text-[11px] text-[#9AA3B4]">البيع: 699 ج.م</div>
                  <div className="text-sm font-extrabold text-[#F59E0B] font-mono mt-0.5">
                    عمولتك: +214 ج.م
                  </div>
                </div>
              </div>

              {/* Bottom Live Metrics */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="p-3 rounded-lg bg-[#141721] border border-[#1E2230] text-center">
                  <div className="text-[11px] text-[#5F677A]">الطلبات المؤكدة اليوم</div>
                  <div className="text-lg font-bold text-white font-mono mt-0.5">128 طلب</div>
                </div>
                <div className="p-3 rounded-lg bg-[#141721] border border-[#1E2230] text-center">
                  <div className="text-[11px] text-[#5F677A]">نسبة التأكيد الكلية</div>
                  <div className="text-lg font-bold text-[#10B981] font-mono mt-0.5">91.4%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
