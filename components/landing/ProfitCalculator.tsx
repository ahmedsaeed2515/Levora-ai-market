"use client";

import React, { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  SparklesIcon,
  TrendingUpIcon,
  ArrowLeftIcon,
  WalletIcon,
  CheckIcon,
} from "@/components/ui/Icons";

export function ProfitCalculator() {
  const [dailyOrders, setDailyOrders] = useState<number>(10);
  const [avgCommission, setAvgCommission] = useState<number>(180);
  const [workingDays, setWorkingDays] = useState<number>(26);

  // Calculations
  const monthlyProfit = dailyOrders * avgCommission * workingDays;
  const yearlyProfit = monthlyProfit * 12;
  const totalMonthlyOrders = dailyOrders * workingDays;

  const presets = [
    { label: "مبتدئ (بداية التجربة)", orders: 5, commission: 160, days: 22 },
    { label: "نشط (تسويق يومي)", orders: 12, commission: 200, days: 26 },
    { label: "محترف (حملات ممولة)", orders: 35, commission: 250, days: 30 },
  ];

  const applyPreset = (preset: (typeof presets)[0]) => {
    setDailyOrders(preset.orders);
    setAvgCommission(preset.commission);
    setWorkingDays(preset.days);
  };

  return (
    <section
      id="calculator"
      className="py-24 md:py-32 bg-[#090A0D] relative border-b border-[#252932] overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-10 w-[450px] h-[450px] bg-[#315CF5]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-[#F2C94C]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-dark opacity-40 pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="gold" size="md" className="mb-4">
            حاسبة العمولات التفاعلية
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-5">
            احسب أرباحك المحتملة مع Levora.
          </h2>
          <p className="text-base sm:text-lg text-[#9CA3AF] leading-relaxed">
            حدد حجم مبيعاتك المتوقع واكتشف العائد الصافي الذي يمكنك تحقيقه شهرياً بدون أي تكاليف
            تشغيلية ثابتة.
          </p>

          {/* Quick Presets */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <span className="text-xs text-[#626A78] ml-2">نماذج جاهزة:</span>
            {presets.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => applyPreset(p)}
                className="text-xs px-3 py-1.5 rounded-lg bg-[#161922] border border-[#252932] text-[#D1D5DB] hover:text-white hover:border-[#315CF5] transition-all cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Calculator Main Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">
          {/* Controls Column */}
          <div className="lg:col-span-7 rounded-2xl bg-[#111318] border border-[#252932] p-6 sm:p-8 flex flex-col justify-between shadow-xl">
            <div className="space-y-7">
              {/* Slider 1: Daily Orders */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="daily-orders-slider" className="text-sm font-bold text-white flex items-center gap-2">
                    <span>عدد الطلبات اليومية المؤكدة</span>
                  </label>
                  <div className="text-base font-bold text-[#315CF5] font-mono bg-[#161922] px-3 py-1 rounded-lg border border-[#252932]">
                    {dailyOrders} <span className="text-xs text-[#9CA3AF]">طلب/يوم</span>
                  </div>
                </div>
                <input
                  id="daily-orders-slider"
                  aria-label="عدد الطلبات اليومية المؤكدة"
                  type="range"
                  min={1}
                  max={80}
                  step={1}
                  value={dailyOrders}
                  onChange={(e) => setDailyOrders(Number(e.target.value))}
                  className="w-full h-2 bg-[#1C2029] rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#626A78] mt-1 font-mono">
                  <span>1 طلب</span>
                  <span>25 طلب</span>
                  <span>50 طلب</span>
                  <span>80 طلب</span>
                </div>
              </div>

              {/* Slider 2: Average Commission */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="avg-commission-slider" className="text-sm font-bold text-white flex items-center gap-2">
                    <span>متوسط العمولة لكل طلب</span>
                  </label>
                  <div className="text-base font-bold text-[#F2C94C] font-mono bg-[#161922] px-3 py-1 rounded-lg border border-[#252932]">
                    {avgCommission} <span className="text-xs text-[#9CA3AF]">ج.م</span>
                  </div>
                </div>
                <input
                  id="avg-commission-slider"
                  aria-label="متوسط العمولة لكل طلب"
                  type="range"
                  min={50}
                  max={500}
                  step={10}
                  value={avgCommission}
                  onChange={(e) => setAvgCommission(Number(e.target.value))}
                  className="w-full h-2 bg-[#1C2029] rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#626A78] mt-1 font-mono">
                  <span>50 ج.م</span>
                  <span>200 ج.م</span>
                  <span>350 ج.م</span>
                  <span>500 ج.م</span>
                </div>
              </div>

              {/* Slider 3: Working Days */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="working-days-slider" className="text-sm font-bold text-white flex items-center gap-2">
                    <span>أيام العمل في الشهر</span>
                  </label>
                  <div className="text-base font-bold text-white font-mono bg-[#161922] px-3 py-1 rounded-lg border border-[#252932]">
                    {workingDays} <span className="text-xs text-[#9CA3AF]">يوم</span>
                  </div>
                </div>
                <input
                  id="working-days-slider"
                  aria-label="أيام العمل في الشهر"
                  type="range"
                  min={10}
                  max={30}
                  step={1}
                  value={workingDays}
                  onChange={(e) => setWorkingDays(Number(e.target.value))}
                  className="w-full h-2 bg-[#1C2029] rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#626A78] mt-1 font-mono">
                  <span>10 أيام</span>
                  <span>20 يوم</span>
                  <span>26 يوم</span>
                  <span>30 يوم</span>
                </div>
              </div>
            </div>

            {/* Formula display */}
            <div className="mt-8 pt-4 border-t border-[#252932] flex items-center justify-between text-xs text-[#9CA3AF] font-mono bg-[#161922] p-3 rounded-xl">
              <span>المعادلة:</span>
              <span>
                {dailyOrders} طلب × {avgCommission} ج.م × {workingDays} يوم
              </span>
            </div>
          </div>

          {/* Result Highlight Card */}
          <div className="lg:col-span-5 rounded-2xl bg-gradient-to-b from-[#161922] to-[#111318] border border-[#315CF5]/50 p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-48 h-48 bg-[#315CF5]/15 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center justify-between pb-4 border-b border-[#252932] mb-6">
                <span className="text-xs font-bold text-[#9CA3AF] uppercase tracking-wider">
                  العائد المتوقع
                </span>
                <Badge variant="gold" size="sm">
                  صافي أرباحك
                </Badge>
              </div>

              {/* Monthly Profit Number */}
              <div className="mb-6">
                <div className="text-xs text-[#9CA3AF] mb-1">الربح الشهري التقديري</div>
                <div className="text-4xl sm:text-5xl font-black text-white font-mono tracking-tight text-transparent bg-clip-text bg-gradient-to-l from-[#F2C94C] via-[#FFE28A] to-white">
                  {monthlyProfit.toLocaleString()}{" "}
                  <span className="text-xl sm:text-2xl font-bold text-[#9CA3AF]">ج.م</span>
                </div>
              </div>

              {/* Sub Metrics */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-[#090A0D] p-3 rounded-xl border border-[#252932]">
                  <div className="text-[11px] text-[#626A78]">إجمالي طلبات الشهر</div>
                  <div className="text-lg font-bold text-white font-mono mt-0.5">
                    {totalMonthlyOrders.toLocaleString()} طلب
                  </div>
                </div>
                <div className="bg-[#090A0D] p-3 rounded-xl border border-[#252932]">
                  <div className="text-[11px] text-[#626A78]">الربح السنوي المتوقع</div>
                  <div className="text-lg font-bold text-[#34D399] font-mono mt-0.5">
                    {(yearlyProfit / 1000).toFixed(0)} ألف ج.م
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-xs text-[#9CA3AF] mb-6">
                <div className="flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-[#10B981]" />
                  <span>لا يوجد أي اقتطاعات أو رسوم تشغيل خفية</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-[#10B981]" />
                  <span>سحب أسبوعي عبر المحافظ الإلكترونية والحسابات البنكية</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-4 border-t border-[#252932]">
              <a href="#hero">
                <Button
                  variant="cobalt"
                  size="md"
                  className="w-full font-bold shadow-lg shadow-[#315CF5]/25"
                  icon={<ArrowLeftIcon className="w-4 h-4" />}
                  iconPosition="left"
                >
                  ابدأ تحقيق هذه الأرباح الآن
                </Button>
              </a>

              {/* Strict Disclaimer */}
              <p className="text-[10px] text-[#626A78] text-center mt-3 leading-relaxed">
                * تقدير تقريبي مبني على متوسطات أداء المسوقين وليس ضمانًا ماليًا للأرباح.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
