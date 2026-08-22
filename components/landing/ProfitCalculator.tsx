"use client";

import React, { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowLeftIcon, SparklesIcon } from "@/components/ui/Icons";

export function ProfitCalculator() {
  const [dailyOrders, setDailyOrders] = useState<number>(12);
  const [avgCommission, setAvgCommission] = useState<number>(210);
  const [workingDays, setWorkingDays] = useState<number>(26);

  const monthlyProfit = dailyOrders * avgCommission * workingDays;
  const yearlyProfit = monthlyProfit * 12;

  const presets = [
    { label: "بداية التجربة (5 طلبات)", orders: 5, commission: 180, days: 22 },
    { label: "تسويق يومي نشط (15 طلب)", orders: 15, commission: 210, days: 26 },
    { label: "حملات وتوسّع Scale (35 طلب)", orders: 35, commission: 230, days: 28 },
  ];

  return (
    <section
      id="calculator"
      className="py-24 md:py-32 bg-[#08090D] text-white border-b border-[#1E2433] relative overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#0D9488]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F59E0B]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="gold" size="md" className="mb-4">
            محاكي العائد المالي المباشر
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            لو عملت 12 أوردر في اليوم؟
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            اكتشف أرباحك الصافية التقديرية بناءً على مبيعاتك وبدون أي مصاريف تشغيل، إيجار مخازن، أو
            رواتب موظفين.
          </p>

          {/* Quick Scenario Presets */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <span className="text-xs text-[#64748B] ml-2 font-medium">سيناريوهات سريعة:</span>
            {presets.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setDailyOrders(p.orders);
                  setAvgCommission(p.commission);
                  setWorkingDays(p.days);
                }}
                className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-[#0F121A] border border-[#1E2433] text-[#CBD5E1] hover:text-white hover:border-[#0D9488] transition-colors cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mathematical Equation & Highlight Matrix */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-[#0F121A] border border-[#1E2433] p-6 sm:p-10 mb-8 shadow-2xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center text-center divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-[#1E2433]">
            {/* Factor 1: Daily Orders */}
            <div className="pt-4 md:pt-0">
              <div className="text-xs text-[#64748B] mb-1 font-semibold">الطلبات اليومية</div>
              <div className="text-3xl sm:text-4xl font-black text-white font-mono tabular-nums">
                {dailyOrders}
              </div>
              <span className="text-[11px] text-[#94A3B8]">طلب مؤكد/يوم</span>
            </div>

            {/* Factor 2: Commission */}
            <div className="pt-4 md:pt-0">
              <div className="text-xs text-[#64748B] mb-1 font-semibold">متوسط العمولة</div>
              <div className="text-3xl sm:text-4xl font-black text-[#F59E0B] font-mono tabular-nums">
                {avgCommission}
              </div>
              <span className="text-[11px] text-[#94A3B8]">ج.م لكل طلب</span>
            </div>

            {/* Factor 3: Working Days */}
            <div className="pt-4 md:pt-0">
              <div className="text-xs text-[#64748B] mb-1 font-semibold">أيام العمل بالشهـر</div>
              <div className="text-3xl sm:text-4xl font-black text-white font-mono tabular-nums">
                {workingDays}
              </div>
              <span className="text-[11px] text-[#94A3B8]">يوم شهريًا</span>
            </div>

            {/* Final Calculated Result */}
            <div className="pt-4 md:pt-0 bg-[#151923] rounded-2xl p-4 border border-[#F59E0B]/30">
              <div className="text-xs text-[#F59E0B] font-bold mb-1">الربح الشهري الصافي</div>
              <div className="text-3xl sm:text-4xl font-black text-white font-mono tracking-tight tabular-nums">
                {monthlyProfit.toLocaleString("en-US")}
              </div>
              <span className="text-xs text-[#F59E0B] font-bold">ج.م / شهر</span>
            </div>
          </div>

          {/* Equation Ribbon */}
          <div className="mt-6 pt-4 border-t border-[#1E2433] flex flex-wrap items-center justify-between text-xs text-[#94A3B8] gap-2 font-mono">
            <div className="flex items-center gap-1.5">
              <span>{dailyOrders} طلب</span>
              <span className="text-[#64748B]">×</span>
              <span className="text-[#F59E0B]">{avgCommission} ج.م</span>
              <span className="text-[#64748B]">×</span>
              <span>{workingDays} يوم</span>
              <span className="text-[#64748B]">=</span>
              <strong className="text-white">{monthlyProfit.toLocaleString("en-US")} ج.م شهريًا</strong>
            </div>
            <div className="text-[11px] text-[#5EEAD4]">
              (توقع سنوي: {yearlyProfit.toLocaleString("en-US")} ج.م)
            </div>
          </div>
        </div>

        {/* Sliders Customizer Box */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-[#0F121A] border border-[#1E2433] p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Slider 1: Orders */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-2">
                <label htmlFor="daily-orders-input" className="text-[#E2E8F0]">الطلبات اليومية:</label>
                <span className="text-[#0D9488] font-mono font-bold tabular-nums">{dailyOrders} طلب</span>
              </div>
              <input
                id="daily-orders-input"
                aria-label="الطلبات اليومية"
                type="range"
                min={1}
                max={60}
                value={dailyOrders}
                onChange={(e) => setDailyOrders(Number(e.target.value))}
                className="w-full h-2 bg-[#151923] rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Slider 2: Commission */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-2">
                <label htmlFor="avg-commission-input" className="text-[#E2E8F0]">متوسط العمولة للأوردر:</label>
                <span className="text-[#F59E0B] font-mono font-bold tabular-nums">{avgCommission} ج.م</span>
              </div>
              <input
                id="avg-commission-input"
                aria-label="متوسط العمولة للأوردر"
                type="range"
                min={50}
                max={450}
                step={10}
                value={avgCommission}
                onChange={(e) => setAvgCommission(Number(e.target.value))}
                className="w-full h-2 bg-[#151923] rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Slider 3: Days */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-2">
                <label htmlFor="working-days-input" className="text-[#E2E8F0]">أيام العمل بالشهر:</label>
                <span className="text-white font-mono font-bold tabular-nums">{workingDays} يوم</span>
              </div>
              <input
                id="working-days-input"
                aria-label="أيام العمل بالشهر"
                type="range"
                min={10}
                max={30}
                value={workingDays}
                onChange={(e) => setWorkingDays(Number(e.target.value))}
                className="w-full h-2 bg-[#151923] rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          <div className="pt-5 border-t border-[#1E2433] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#64748B] text-right">
              * نموذج تقديري مبني على معدلات مبيعات حقيقية بكتالوج Levora.
            </p>

            <a href="#hero" className="w-full sm:w-auto">
              <Button
                variant="teal"
                size="md"
                className="w-full sm:w-auto font-bold text-xs !py-2.5"
                icon={<ArrowLeftIcon className="w-4 h-4" />}
                iconPosition="left"
              >
                ابدأ البيع مجانًا
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
