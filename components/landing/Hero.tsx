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
} from "@/components/ui/Icons";

export function Hero() {
  const [activeStep, setActiveStep] = useState<number>(4); // Default to Commission Deposit

  const stepsData = [
    {
      step: 1,
      title: "01. اختيار المنتج الرابح",
      desc: "سماعة عازلة للضوضاء ANC Pro من الكتالوج الحصري.",
      status: "متوفر بالمخزن (1,450 قطعة جاهزة)",
      badge: "سعر البيع: 699 ج.م",
      statusColor: "text-[#5EEAD4]",
      actionNote: "متاح فوراً للإطلاق الإعلاني على فيسبوك وتيك توك",
    },
    {
      step: 2,
      title: "02. تأكيد الكول سنتر",
      desc: "مكالمة هاتفية ورسالة واتساب مؤتمتة لتأكيد العنوان والمقاس.",
      status: "تم تأكيد العنوان مع العميل (المعادي، القاهرة)",
      badge: "معدل تأكيد 91.4%",
      statusColor: "text-[#5EEAD4]",
      actionNote: "فريق كول سنتر محترف يعمل 24/7",
    },
    {
      step: 3,
      title: "03. الشحن والتسليم",
      desc: "توصيل سريع خلال 24 ساعة عبر أسطول الشحن وتحصيل 699 ج.م كاش.",
      status: "تم التسليم وتحصيل المبلغ نقدًا عند الاستلام",
      badge: "تغطية 27 محافظة",
      statusColor: "text-[#10B981]",
      actionNote: "ربط مع أسرع شبكات الشحن المصرية",
    },
    {
      step: 4,
      title: "04. إيداع عمولتك الصافية",
      desc: "إيداع فوري لصافي الربح في محفظتك جاهز للسحب.",
      status: "+214.00 ج.م أُضيفت لمحفظتك الآن",
      badge: "سحب InstaPay وفودافون كاش",
      statusColor: "text-[#F59E0B]",
      actionNote: "بدون أي مصاريف إدارية أو خصومات خفية",
    },
  ];

  return (
    <section
      id="hero"
      className="relative pt-36 pb-20 md:pt-44 md:pb-32 bg-[#08090D] text-white overflow-hidden border-b border-[#1E2433]"
    >
      {/* Subtle minimal grid pattern */}
      <div className="absolute inset-0 bg-grid-minimal pointer-events-none opacity-25" />

      {/* Ambient glow */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-[#0D9488]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#F59E0B]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Right Column: Hero Headline & Core Thesis */}
          <div className="lg:col-span-6 flex flex-col items-start text-right">
            {/* Category Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0F121A] border border-[#1E2433] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#0D9488]" />
              <span className="text-[11px] sm:text-xs font-semibold text-[#94A3B8]">
                منظومة تشغيل التجارة بالعمولة والدروبشيبينج في مصر
              </span>
            </div>

            {/* Editorial Statement Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.18] mb-6">
              سوّق بذكاء.
              <br />
              <span className="text-[#0D9488]">وخلّي Levora</span>{" "}
              <span className="relative inline-block underline decoration-[#F59E0B] decoration-4 underline-offset-8">
                تدير الباقي.
              </span>
            </h1>

            {/* Supporting Copy with Egyptian Market Context */}
            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed mb-8 max-w-lg font-normal">
              اختر منتجات رابحة ومفحوصة الجودة، أطلق حملاتك الإعلانية، وسيِّب علينا تأكيد الطلبات
              بكول سنتر متخصص، والشحن لكل محافظات مصر، والتحصيل، وإيداع عمولتك الصافية فوراً.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-8">
              <a href="#calculator" className="w-full sm:w-auto">
                <Button
                  variant="teal"
                  size="lg"
                  className="w-full sm:w-auto font-black text-base px-8 py-3.5 shadow-lg"
                  icon={<ArrowLeftIcon className="w-4 h-4" />}
                  iconPosition="left"
                >
                  ابدأ البيع مجانًا
                </Button>
              </a>
              <a href="#products" className="w-full sm:w-auto">
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto text-base text-[#CBD5E1]"
                >
                  تصفح المنتجات الرابحة
                </Button>
              </a>
            </div>

            {/* Trust Micro-guarantees */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-5 text-xs text-[#64748B] pt-4 border-t border-[#1E2433] w-full">
              <div className="flex items-center gap-1.5 text-[#94A3B8]">
                <ShieldCheckIcon className="w-4 h-4 text-[#10B981]" />
                <span>بدون رأس مال أو مخزون مقدم</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5 text-[#94A3B8]">
                <CheckIcon className="w-4 h-4 text-[#0D9488]" />
                <span>تسجيل مجاني 100%</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5 text-[#94A3B8]">
                <SparklesIcon className="w-4 h-4 text-[#F59E0B]" />
                <span>سحب أسبوعي عبر InstaPay والمحافظ</span>
              </div>
            </div>
          </div>

          {/* Left Column: Interactive Commerce Execution Console */}
          <div className="lg:col-span-6 w-full">
            <div className="rounded-2xl bg-[#0F121A] border border-[#1E2433] shadow-2xl p-5 sm:p-6 space-y-4">
              {/* Console Top Bar */}
              <div className="flex items-center justify-between pb-3.5 border-b border-[#1E2433]">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-pulse" />
                  <span className="text-xs font-mono font-bold text-[#E2E8F0]">
                    CONSOLE // مسار تنفيذ الطلب المباشر
                  </span>
                </div>
                <Badge variant="dark" size="sm" className="font-mono text-[11px] text-[#5EEAD4]">
                  طلب تجريبي #1842
                </Badge>
              </div>

              {/* Step Switcher Tabs */}
              <div className="grid grid-cols-4 gap-1.5 bg-[#08090D] p-1 rounded-xl border border-[#1E2433]">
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
                        ? "bg-[#0D9488] text-white shadow-sm font-bold"
                        : "text-[#94A3B8] hover:text-white"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              {/* Active Step Details Panel */}
              <div className="p-4 rounded-xl bg-[#151923] border border-[#1E2433] space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">
                    {stepsData[activeStep - 1].title}
                  </span>
                  <span className="text-[11px] font-semibold bg-[#0F121A] text-[#CBD5E1] px-2.5 py-0.5 rounded border border-[#1E2433]">
                    {stepsData[activeStep - 1].badge}
                  </span>
                </div>

                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  {stepsData[activeStep - 1].desc}
                </p>

                <div className="p-2.5 rounded-lg bg-[#08090D] border border-[#1E2433] flex items-center justify-between text-xs">
                  <span className="text-[#64748B]">حالة المرحلة:</span>
                  <span className={`font-bold font-mono ${stepsData[activeStep - 1].statusColor}`}>
                    {stepsData[activeStep - 1].status}
                  </span>
                </div>
              </div>

              {/* Product & Financial Unit Economics */}
              <div className="p-4 rounded-xl bg-[#151923] border border-[#1E2433] flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-[#08090D] border border-[#1E2433] flex items-center justify-center shrink-0">
                    <HeadphonesIllustration className="w-10 h-10" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">سماعة لاسلكية عازلة ANC Pro</h4>
                    <span className="text-[11px] text-[#64748B] font-mono">سعر الجملة: 420 ج.م</span>
                  </div>
                </div>

                <div className="text-left shrink-0">
                  <div className="text-[11px] text-[#94A3B8] font-mono">البيع: 699 ج.م</div>
                  <div className="text-sm font-black text-[#F59E0B] font-mono mt-0.5">
                    عمولتك: +214 ج.م
                  </div>
                </div>
              </div>

              {/* Bottom Live Operations Telemetry */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="p-3 rounded-lg bg-[#151923] border border-[#1E2433] text-center">
                  <div className="text-[11px] text-[#64748B]">الطلبات المؤكدة اليوم</div>
                  <div className="text-lg font-bold text-white font-mono mt-0.5">128 طلب</div>
                </div>
                <div className="p-3 rounded-lg bg-[#151923] border border-[#1E2433] text-center">
                  <div className="text-[11px] text-[#64748B]">نسبة تأكيد الكول سنتر</div>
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
