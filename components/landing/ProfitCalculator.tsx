"use client";

import React, { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowLeftIcon } from "@/components/ui/Icons";

export function ProfitCalculator() {
  const [dailyOrders, setDailyOrders] = useState<number>(10);
  const [avgCommission, setAvgCommission] = useState<number>(180);
  const [workingDays, setWorkingDays] = useState<number>(26);

  const monthlyProfit = dailyOrders * avgCommission * workingDays;
  const yearlyProfit = monthlyProfit * 12;

  const presets = [
    { label: "بداية التجربة (5 طلبات)", orders: 5, commission: 160, days: 22 },
    { label: "تسويق يومي نشط (15 طلب)", orders: 15, commission: 190, days: 26 },
    { label: "حملات ممولة متقدمة (35 طلب)", orders: 35, commission: 220, days: 28 },
  ];

  return (
    <section
      id="calculator"
      className="py-24 md:py-32 bg-[#08090C] text-white border-b border-[#1E2230] relative"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="gold" size="md" className="mb-4">
            حاسبة العائد المباشر
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4">
            لو عملت 10 أوردرات في اليوم؟
          </h2>
          <p className="text-base sm:text-lg text-[#9AA3B4] leading-relaxed">
            اكتشف أرباحك الصافية التقديرية بناءً على مبيعاتك وبدون أي مصاريف تشغيل أو رواتب موظفين.
          </p>

          {/* Quick Presets */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <span className="text-xs text-[#5F677A] ml-2">سيناريوهات سريعة:</span>
            {presets.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setDailyOrders(p.orders);
                  setAvgCommission(p.commission);
                  setWorkingDays(p.days);
                }}
                className="text-xs px-3 py-1.5 rounded-lg bg-[#141721] border border-[#1E2230] text-[#E2E5EC] hover:text-white hover:border-[#2B54E8] transition-colors cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mathematical Equation Highlight Box */}
        <div className="max-w-4xl mx-auto rounded-2xl bg-[#0F1117] border border-[#1E2230] p-6 sm:p-10 mb-8 shadow-2xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center text-center divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-[#1E2230]">
            {/* Factor 1 */}
            <div className="pt-4 md:pt-0">
              <div className="text-xs text-[#5F677A] mb-1 font-medium">الطلبات اليومية</div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono">
                {dailyOrders}
              </div>
              <span className="text-[11px] text-[#9AA3B4]">طلب مؤكد/يوم</span>
            </div>

            {/* Factor 2 */}
            <div className="pt-4 md:pt-0">
              <div className="text-xs text-[#5F677A] mb-1 font-medium">متوسط العمولة</div>
              <div className="text-3xl sm:text-4xl font-extrabold text-[#F59E0B] font-mono">
                {avgCommission}
              </div>
              <span className="text-[11px] text-[#9AA3B4]">ج.م لكل طلب</span>
            </div>

            {/* Factor 3 */}
            <div className="pt-4 md:pt-0">
              <div className="text-xs text-[#5F677A] mb-1 font-medium">أيام العمل</div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono">
                {workingDays}
              </div>
              <span className="text-[11px] text-[#9AA3B4]">يوم شهريًا</span>
            </div>

            {/* Final Result */}
            <div className="pt-4 md:pt-0 bg-[#141721] rounded-xl p-4 border border-[#F59E0B]/30">
              <div className="text-xs text-[#F59E0B] font-bold mb-1">الربح الشهري الصافي</div>
              <div className="text-3xl sm:text-4xl font-black text-white font-mono tracking-tight">
                {monthlyProfit.toLocaleString()}
              </div>
              <span className="text-xs text-[#F59E0B] font-semibold">جنيه مصري / شهر</span>
            </div>
          </div>
        </div>

        {/* Sliders Customizer Box */}
        <div className="max-w-4xl mx-auto rounded-2xl bg-[#0F1117] border border-[#1E2230] p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Slider 1 */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-2">
                <label htmlFor="daily-orders-input" className="text-[#E2E5EC]">الطلبات اليومية:</label>
                <span className="text-[#2B54E8] font-mono">{dailyOrders} طلب</span>
              </div>
              <input
                id="daily-orders-input"
                aria-label="الطلبات اليومية"
                type="range"
                min={1}
                max={60}
                value={dailyOrders}
                onChange={(e) => setDailyOrders(Number(e.target.value))}
                className="w-full h-2 bg-[#1B1F2D] rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Slider 2 */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-2">
                <label htmlFor="avg-commission-input" className="text-[#E2E5EC]">متوسط العمولة:</label>
                <span className="text-[#F59E0B] font-mono">{avgCommission} ج.م</span>
              </div>
              <input
                id="avg-commission-input"
                aria-label="متوسط العمولة"
                type="range"
                min={50}
                max={450}
                step={10}
                value={avgCommission}
                onChange={(e) => setAvgCommission(Number(e.target.value))}
                className="w-full h-2 bg-[#1B1F2D] rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Slider 3 */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-2">
                <label htmlFor="working-days-input" className="text-[#E2E5EC]">أيام العمل بالشهر:</label>
                <span className="text-white font-mono">{workingDays} يوم</span>
              </div>
              <input
                id="working-days-input"
                aria-label="أيام العمل بالشهر"
                type="range"
                min={10}
                max={30}
                value={workingDays}
                onChange={(e) => setWorkingDays(Number(e.target.value))}
                className="w-full h-2 bg-[#1B1F2D] rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          <div className="pt-5 border-t border-[#1E2230] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#5F677A] text-right">
              * تقدير توضيحي مبني على متوسطات السوق وليس ضمانًا ماليًا للأرباح.
            </p>

            <a href="#hero" className="w-full sm:w-auto">
              <Button
                variant="cobalt"
                size="md"
                className="w-full sm:w-auto font-bold text-xs !py-2.5"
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
