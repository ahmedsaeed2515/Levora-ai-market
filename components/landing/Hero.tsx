"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  ArrowLeftIcon,
  CheckIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TruckIcon,
  PhoneCallIcon,
  WalletIcon,
} from "@/components/ui/Icons";

export function Hero() {
  const [activeStep, setActiveStep] = useState<number>(4);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setActiveStep((prev) => (prev % 4) + 1);
      }, 2400);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stepsData = [
    {
      step: 1,
      title: "01. اختيار المنتج وتجهيز الحملة",
      desc: "سماعة عازلة ANC Pro من الكتالوج الحصري. فحص جودة كامل ومخزون فوري بالمستودعات.",
      status: "متوفر بالمخزن: 1,450 قطعة جاهزة للشحن",
      badge: "سعر البيع: 699 ج.م",
      statusColor: "text-[#0D9488] dark:text-[#5EEAD4]",
      actionNote: "متاح فوراً للإطلاق الإعلاني على فيسبوك وتيك توك",
      icon: <SparklesIcon className="w-4 h-4 text-[#0D9488]" />,
    },
    {
      step: 2,
      title: "02. تأكيد الكول سنتر الذكي",
      desc: "مكالمة هاتفية فورية ورسالة واتساب تفاعلية لتأكيد العنوان والمواصفات وموعد التسليم.",
      status: "تم تأكيد العنوان مع العميل (المعادي، القاهرة)",
      badge: "معدل تأكيد 91.4%",
      statusColor: "text-[#0D9488] dark:text-[#5EEAD4]",
      actionNote: "فريق كول سنتر محترف يعمل 24/7",
      icon: <PhoneCallIcon className="w-4 h-4 text-[#0D9488]" />,
    },
    {
      step: 3,
      title: "03. الشحن والتسليم السريع",
      desc: "تغليف فوري وشحن مباشر خلال 24 ساعة عبر أسطول التوزيع وتحصيل 699 ج.م كاش.",
      status: "تم التسليم بنجاح وتحصيل المبلغ نقدًا",
      badge: "تغطية 27 محافظة",
      statusColor: "text-[#059669] dark:text-[#10B981]",
      actionNote: "ربط رقمي مباشر مع مناديب الشحن",
      icon: <TruckIcon className="w-4 h-4 text-[#059669] dark:text-[#10B981]" />,
    },
    {
      step: 4,
      title: "04. إيداع عمولتك الصافية",
      desc: "إيداع فوري لصافي الربح في محفظتك جاهز للسحب الفوري عبر InstaPay والمحافظ.",
      status: "+214.00 ج.م أُضيفت لمحفظتك الآن",
      badge: "سحب أسبوعي فوري",
      statusColor: "text-[#D97706] dark:text-[#F59E0B]",
      actionNote: "بدون أي مصاريف إدارية أو خصومات خفية",
      icon: <WalletIcon className="w-4 h-4 text-[#D97706] dark:text-[#F59E0B]" />,
    },
  ];

  return (
    <section
      id="hero"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-[#F8FAFC] dark:bg-[#08090E] text-[#0F172A] dark:text-white overflow-hidden border-b border-[#E2E8F0] dark:border-[#1E2638] transition-colors duration-300"
    >
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-grid-minimal pointer-events-none opacity-20" />

      {/* Ambient background glow */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#0D9488]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Right Column: Hero Headline & Core Thesis */}
          <div className="lg:col-span-6 flex flex-col items-start text-right">
            {/* Top Category Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#0E121B] border border-[#E2E8F0] dark:border-white/[0.1] mb-6 shadow-xs backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              <span className="text-xs font-bold text-[#475569] dark:text-[#CBD5E1]">
                نظام تشغيل التجارة بالعمولة والدروبشيبينج المتكامل في مصر
              </span>
            </div>

            {/* Editorial Statement Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-black text-[#0F172A] dark:text-white tracking-tight leading-[1.16] mb-6">
              سوّق بذكاء.
              <br />
              <span className="text-[#0D9488]">وخلّي Levora</span>{" "}
              <span className="relative inline-block underline decoration-[#F59E0B] decoration-4 underline-offset-8">
                تدير الباقي.
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-[#475569] dark:text-[#94A3B8] leading-relaxed mb-8 max-w-xl font-normal">
              اختر منتجات رابحة ومفحوصة الجودة، أطلق حملاتك الإعلانية على تيك توك وفيسبوك،
              وسيِّب علينا تأكيد الطلبات بكول سنتر متخصص، والشحن لـ 27 محافظة، والتحصيل كاش، وإيداع
              عمولتك الصافية فوراً في محفظتك.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-8">
              <a href="#calculator" className="w-full sm:w-auto">
                <Button
                  variant="teal"
                  size="lg"
                  className="w-full sm:w-auto font-black text-base px-8 py-3.5 shadow-lg shadow-[#0D9488]/20 hover:scale-[1.02]"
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
                  className="w-full sm:w-auto text-base text-[#475569] dark:text-[#CBD5E1] hover:border-[#0D9488]/50"
                >
                  تصفح المنتجات الرابحة
                </Button>
              </a>
            </div>

            {/* Live Trust Metrics Bar */}
            <div className="grid grid-cols-3 gap-4 p-4 rounded-3xl bg-white dark:bg-[#0E121B] border border-[#E2E8F0] dark:border-white/[0.08] shadow-sm dark:shadow-2xl w-full mb-8">
              <div className="text-right">
                <div className="text-xl sm:text-2xl font-black font-mono text-[#0F172A] dark:text-white tabular-nums">
                  +48,500
                </div>
                <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8] mt-0.5 font-medium">طلب تم تسليمه هذا الشهر</div>
              </div>

              <div className="text-right border-r border-[#E2E8F0] dark:border-white/[0.08] pr-4">
                <div className="text-xl sm:text-2xl font-black font-mono text-[#059669] dark:text-[#10B981] tabular-nums">
                  91.4%
                </div>
                <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8] mt-0.5 font-medium">معدل تأكيد الكول سنتر</div>
              </div>

              <div className="text-right border-r border-[#E2E8F0] dark:border-white/[0.08] pr-4">
                <div className="text-xl sm:text-2xl font-black font-mono text-[#D97706] dark:text-[#F59E0B] tabular-nums">
                  0 ج.م
                </div>
                <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8] mt-0.5 font-medium">رأس مال مقدم مطلوب</div>
              </div>
            </div>

            {/* Trust Micro-guarantees */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-5 text-xs text-[#64748B] dark:text-[#94A3B8] pt-4 border-t border-[#E2E8F0] dark:border-[#1E2638] w-full font-medium">
              <div className="flex items-center gap-1.5 text-[#334155] dark:text-[#CBD5E1]">
                <ShieldCheckIcon className="w-4 h-4 text-[#059669] dark:text-[#10B981]" />
                <span>بدون رأس مال أو مخزون مقدم</span>
              </div>
              <span className="text-[#94A3B8] dark:text-[#64748B]">•</span>
              <div className="flex items-center gap-1.5 text-[#334155] dark:text-[#CBD5E1]">
                <CheckIcon className="w-4 h-4 text-[#0D9488]" />
                <span>تسجيل مجاني 100%</span>
              </div>
              <span className="text-[#94A3B8] dark:text-[#64748B]">•</span>
              <div className="flex items-center gap-1.5 text-[#334155] dark:text-[#CBD5E1]">
                <SparklesIcon className="w-4 h-4 text-[#D97706] dark:text-[#F59E0B]" />
                <span>سحب أسبوعي عبر InstaPay والمحافظ</span>
              </div>
            </div>
          </div>

          {/* Left Column: Interactive Commerce Execution Deck */}
          <div className="lg:col-span-6 w-full">
            <div className="rounded-3xl bg-white dark:bg-[#0E121B] border border-[#E2E8F0] dark:border-white/[0.08] shadow-xl dark:shadow-2xl p-6 sm:p-7 space-y-4 relative">
              {/* Console Top Bar */}
              <div className="flex items-center justify-between pb-3.5 border-b border-[#E2E8F0] dark:border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-pulse" />
                  <span className="text-xs font-mono font-bold text-[#0F172A] dark:text-[#E2E8F0]">
                    CONSOLE // مسار تنفيذ الطلب المباشر
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-lg bg-[#F1F5F9] dark:bg-white/[0.05] border border-[#E2E8F0] dark:border-white/[0.1] text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white cursor-pointer transition-colors"
                  >
                    {isPlaying ? "⏸ إيقاف العرض" : "▶ محاكاة تلقائية"}
                  </button>
                  <Badge variant="dark" size="sm" className="font-mono text-[11px] text-[#0D9488] dark:text-[#5EEAD4]">
                    طلب #1842
                  </Badge>
                </div>
              </div>

              {/* Step Switcher Tabs */}
              <div className="grid grid-cols-4 gap-1.5 bg-[#F1F5F9] dark:bg-[#08090E]/90 p-1.5 rounded-2xl border border-[#E2E8F0] dark:border-white/[0.08]">
                {[
                  { idx: 1, label: "01. المنتج" },
                  { idx: 2, label: "02. التأكيد" },
                  { idx: 3, label: "03. الشحن" },
                  { idx: 4, label: "04. العمولة" },
                ].map((s) => (
                  <button
                    key={s.idx}
                    type="button"
                    onClick={() => {
                      setActiveStep(s.idx);
                      setIsPlaying(false);
                    }}
                    className={`py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                      activeStep === s.idx
                        ? "bg-[#0D9488] text-white shadow-md font-bold"
                        : "text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white hover:bg-white/40 dark:hover:bg-white/5"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              {/* Active Step Details Panel */}
              <div className="p-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#141926]/90 border border-[#E2E8F0] dark:border-white/[0.08] space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-white dark:bg-[#0E121B] flex items-center justify-center border border-[#E2E8F0] dark:border-white/[0.08]">
                      {stepsData[activeStep - 1].icon}
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white">
                      {stepsData[activeStep - 1].title}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold bg-white dark:bg-[#0E121B] text-[#475569] dark:text-[#CBD5E1] px-2.5 py-0.5 rounded-lg border border-[#E2E8F0] dark:border-white/[0.08]">
                    {stepsData[activeStep - 1].badge}
                  </span>
                </div>

                <p className="text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                  {stepsData[activeStep - 1].desc}
                </p>

                <div className="p-2.5 rounded-xl bg-white dark:bg-[#08090E]/90 border border-[#E2E8F0] dark:border-white/[0.08] flex items-center justify-between text-xs">
                  <span className="text-[#64748B] dark:text-[#94A3B8]">حالة المرحلة اللحظية:</span>
                  <span className={`font-bold font-mono ${stepsData[activeStep - 1].statusColor}`}>
                    {stepsData[activeStep - 1].status}
                  </span>
                </div>
              </div>

              {/* Product & Financial Unit Economics */}
              <div className="p-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#141926]/90 border border-[#E2E8F0] dark:border-white/[0.08] flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-[#E2E8F0] dark:border-white/[0.08]">
                    <Image
                      src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80"
                      alt="سماعة ANC Pro"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white">
                      سماعة لاسلكية عازلة ANC Pro
                    </h4>
                    <span className="text-[11px] text-[#64748B] dark:text-[#94A3B8] font-mono">سعر الجملة والتوريد: 420 ج.م</span>
                  </div>
                </div>

                <div className="text-left shrink-0">
                  <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8] font-mono">سعر البيع: 699 ج.م</div>
                  <div className="text-sm sm:text-base font-black text-[#D97706] dark:text-[#F59E0B] font-mono mt-0.5">
                    عمولتك: +214 ج.م
                  </div>
                </div>
              </div>

              {/* Bottom Live Operations Telemetry */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#141926]/90 border border-[#E2E8F0] dark:border-white/[0.08] text-center">
                  <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">الطلبات المؤكدة اليوم</div>
                  <div className="text-lg font-bold text-[#0F172A] dark:text-white font-mono mt-0.5">128 طلب</div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#141926]/90 border border-[#E2E8F0] dark:border-white/[0.08] text-center">
                  <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">نسبة تأكيد الكول سنتر</div>
                  <div className="text-lg font-bold text-[#059669] dark:text-[#10B981] font-mono mt-0.5">91.4%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
