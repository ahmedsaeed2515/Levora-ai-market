"use client";

import React, { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowLeftIcon } from "@/components/ui/Icons";

export function ProfitCalculator() {
  const [dailyOrders, setDailyOrders] = useState<number>(15);
  const [avgCommission, setAvgCommission] = useState<number>(220);
  const [workingDays, setWorkingDays] = useState<number>(26);

  const monthlyOrders = dailyOrders * workingDays;
  const monthlyProfit = monthlyOrders * avgCommission;
  const yearlyProfit = monthlyProfit * 12;
  const estimatedGMV = monthlyOrders * 680;

  const presets = [
    { label: "مبتدئ جديد (5 طلبات)", orders: 5, commission: 180, days: 22 },
    { label: "مسوّق نشط (15 طلب)", orders: 15, commission: 220, days: 26 },
    { label: "وكالة وحملات Scale (40 طلب)", orders: 40, commission: 250, days: 28 },
    { label: "حوت تجارة E-Com (80 طلب)", orders: 80, commission: 280, days: 30 },
  ];

  return (
    <section
      id="calculator"
      className="py-24 md:py-32 bg-white dark:bg-[#08090E] text-[#0F172A] dark:text-white border-b border-[#E2E8F0] dark:border-[#1E2638] relative overflow-hidden transition-colors duration-300"
    >
      {/* Background architectural pattern */}
      <div className="absolute inset-0 bg-grid-minimal pointer-events-none opacity-15" />

      {/* Background ambient glow */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#F59E0B]/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="gold" size="md" className="mb-4">
            محاكي العائد المالي المباشر
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight mb-4">
            كم ستكون أرباحك الصافية شهرياً؟
          </h2>
          <p className="text-base sm:text-lg text-[#475569] dark:text-[#94A3B8] leading-relaxed">
            اكتشف أرباحك الصافية التقديرية بناءً على مبيعاتك وبدون أي مصاريف تشغيل، إيجار مخازن، أو
            رواتب موظفين.
          </p>

          {/* Quick Scenario Presets */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <span className="text-xs text-[#64748B] dark:text-[#94A3B8] ml-2 font-medium">سيناريوهات سريعة:</span>
            {presets.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setDailyOrders(p.orders);
                  setAvgCommission(p.commission);
                  setWorkingDays(p.days);
                }}
                className={`text-xs font-bold px-3.5 py-2 rounded-xl border transition-all cursor-pointer ${
                  dailyOrders === p.orders
                    ? "bg-[#0D9488] text-white border-[#0D9488] shadow-md shadow-[#0D9488]/20"
                    : "bg-[#F8FAFC] dark:bg-[#0E121B] border-[#E2E8F0] dark:border-white/[0.08] text-[#475569] dark:text-[#CBD5E1] hover:text-[#0F172A] dark:hover:text-white hover:border-[#0D9488]"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Calculated KPI Highlights Deck */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-[#F8FAFC] dark:bg-[#0E121B] border border-[#E2E8F0] dark:border-white/[0.08] p-6 sm:p-10 mb-8 shadow-sm dark:shadow-2xl relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center text-center divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-[#E2E8F0] dark:divide-white/[0.08]">
            {/* Factor 1: Monthly Orders */}
            <div className="pt-4 md:pt-0">
              <div className="text-xs text-[#64748B] dark:text-[#94A3B8] mb-1 font-semibold">إجمالي الطلبات شهرياً</div>
              <div className="text-3xl sm:text-4xl font-black text-[#0F172A] dark:text-white font-mono tabular-nums">
                {monthlyOrders.toLocaleString("en-US")}
              </div>
              <span className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">({dailyOrders} طلب/يوم)</span>
            </div>

            {/* Factor 2: Commission */}
            <div className="pt-4 md:pt-0">
              <div className="text-xs text-[#64748B] dark:text-[#94A3B8] mb-1 font-semibold">متوسط عمولة الطلب</div>
              <div className="text-3xl sm:text-4xl font-black text-[#D97706] dark:text-[#F59E0B] font-mono tabular-nums">
                {avgCommission}
              </div>
              <span className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">ج.م صافي الربح</span>
            </div>

            {/* Factor 3: Estimated GMV */}
            <div className="pt-4 md:pt-0">
              <div className="text-xs text-[#64748B] dark:text-[#94A3B8] mb-1 font-semibold">حجم المبيعات الإجمالي</div>
              <div className="text-3xl sm:text-4xl font-black text-[#0F172A] dark:text-white font-mono tabular-nums">
                {(estimatedGMV / 1000).toFixed(0)}k
              </div>
              <span className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">ج.م قيمة السلع</span>
            </div>

            {/* Final Calculated Result */}
            <div className="pt-4 md:pt-0 bg-[#FEF3C7] dark:bg-[#141926] rounded-2xl p-4 border border-[#F59E0B]/30 shadow-md">
              <div className="text-xs text-[#92400E] dark:text-[#F59E0B] font-bold mb-1">الربح الشهري الصافي</div>
              <div className="text-3xl sm:text-4xl font-black text-[#92400E] dark:text-white font-mono tracking-tight tabular-nums">
                {monthlyProfit.toLocaleString("en-US")}
              </div>
              <span className="text-xs text-[#92400E] dark:text-[#F59E0B] font-bold">ج.م / شهر في جيبك</span>
            </div>
          </div>

          {/* Equation Ribbon */}
          <div className="mt-6 pt-4 border-t border-[#E2E8F0] dark:border-white/[0.08] flex flex-wrap items-center justify-between text-xs text-[#64748B] dark:text-[#94A3B8] gap-2 font-mono">
            <div className="flex items-center gap-1.5 font-medium">
              <span>{dailyOrders} طلب</span>
              <span className="text-[#94A3B8]">×</span>
              <span className="text-[#D97706] dark:text-[#F59E0B] font-bold">{avgCommission} ج.م</span>
              <span className="text-[#94A3B8]">×</span>
              <span>{workingDays} يوم</span>
              <span className="text-[#94A3B8]">=</span>
              <strong className="text-[#0F172A] dark:text-white font-bold">{monthlyProfit.toLocaleString("en-US")} ج.م صافي أرباحك</strong>
            </div>
            <div className="text-[11px] text-[#0D9488] dark:text-[#5EEAD4] font-bold">
              (توقع سنوي: {yearlyProfit.toLocaleString("en-US")} ج.م)
            </div>
          </div>
        </div>

        {/* Sliders Customizer Box */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-[#F8FAFC] dark:bg-[#0E121B] border border-[#E2E8F0] dark:border-white/[0.08] p-6 sm:p-8 space-y-6 relative shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Slider 1: Orders */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-2">
                <label htmlFor="daily-orders-input" className="text-[#0F172A] dark:text-[#E2E8F0]">الطلبات اليومية:</label>
                <span className="text-[#0D9488] font-mono font-bold tabular-nums">{dailyOrders} طلب/يوم</span>
              </div>
              <input
                id="daily-orders-input"
                aria-label="الطلبات اليومية"
                type="range"
                min={1}
                max={100}
                value={dailyOrders}
                onChange={(e) => setDailyOrders(Number(e.target.value))}
                className="w-full h-2 bg-[#E2E8F0] dark:bg-[#141926] rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Slider 2: Commission */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-2">
                <label htmlFor="avg-commission-input" className="text-[#0F172A] dark:text-[#E2E8F0]">متوسط العمولة للأوردر:</label>
                <span className="text-[#D97706] dark:text-[#F59E0B] font-mono font-bold tabular-nums">{avgCommission} ج.م</span>
              </div>
              <input
                id="avg-commission-input"
                aria-label="متوسط العمولة للأوردر"
                type="range"
                min={50}
                max={500}
                step={10}
                value={avgCommission}
                onChange={(e) => setAvgCommission(Number(e.target.value))}
                className="w-full h-2 bg-[#E2E8F0] dark:bg-[#141926] rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Slider 3: Days */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-2">
                <label htmlFor="working-days-input" className="text-[#0F172A] dark:text-[#E2E8F0]">أيام العمل بالشهر:</label>
                <span className="text-[#0F172A] dark:text-white font-mono font-bold tabular-nums">{workingDays} يوم</span>
              </div>
              <input
                id="working-days-input"
                aria-label="أيام العمل بالشهر"
                type="range"
                min={10}
                max={30}
                value={workingDays}
                onChange={(e) => setWorkingDays(Number(e.target.value))}
                className="w-full h-2 bg-[#E2E8F0] dark:bg-[#141926] rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          <div className="pt-5 border-t border-[#E2E8F0] dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
              <span className="w-2 h-2 rounded-full bg-[#10B981]" />
              <span>تحويل أسبوعي منتظم للعمولات كل يوم خميس عبر InstaPay والمحافظ</span>
            </div>

            <a href="#hero" className="w-full sm:w-auto">
              <Button
                variant="teal"
                size="md"
                className="w-full sm:w-auto font-bold text-xs !py-2.5 shadow-md"
                icon={<ArrowLeftIcon className="w-4 h-4" />}
                iconPosition="left"
              >
                ابدأ البيع وحقق أرباحك
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
