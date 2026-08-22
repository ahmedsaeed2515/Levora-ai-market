"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  ArrowLeftIcon,
  SparklesIcon,
  TrendingUpIcon,
  CheckIcon,
  ShieldCheckIcon,
  PlayIcon,
  BellIcon,
  PackageIcon,
  TruckIcon,
} from "@/components/ui/Icons";

export function Hero() {
  const [activeTab, setActiveTab] = useState<"today" | "week">("today");
  const [notificationIndex, setNotificationIndex] = useState(0);

  const notifications = [
    {
      id: 1,
      title: "تم تسليم الطلب #2841",
      meta: "المعادي، القاهرة",
      amount: "+320 ج.م",
      type: "delivery",
      time: "منذ دقيقتين",
    },
    {
      id: 2,
      title: "طلب جديد مؤكد #2842",
      meta: "سموحة، الإسكندرية",
      amount: "+245 ج.م",
      type: "order",
      time: "منذ 4 دقائق",
    },
    {
      id: 3,
      title: "تم تسليم الطلب #2839",
      meta: "المنصورة، الدقهلية",
      amount: "+410 ج.م",
      type: "delivery",
      time: "منذ 9 دقائق",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setNotificationIndex((prev) => (prev + 1) % notifications.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [notifications.length]);

  const activeNotif = notifications[notificationIndex];

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-20 md:pt-36 md:pb-28 bg-[#090A0D] overflow-hidden flex items-center"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-[#315CF5]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-[#F2C94C]/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-grid-dark opacity-70 pointer-events-none" />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Right Column: Hero Headline & Value Proposition */}
          <div className="lg:col-span-6 flex flex-col items-start text-right">
            {/* Category Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#161922] border border-[#252932] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#315CF5] animate-pulse" />
              <span className="text-xs font-semibold text-[#9CA3AF]">
                منصة تشغيل التجارة بالعمولة الرائدة
              </span>
              <Badge variant="cobalt" size="sm" className="!text-[10px] !py-0 !px-1.5">
                جديد 2.0
              </Badge>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-bold text-white tracking-tight leading-[1.15] mb-6">
              سوّق بذكاء.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#315CF5] via-[#6085FF] to-white">
                وخلّي Levora تشغّل الباقي.
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg lg:text-xl text-[#9CA3AF] leading-relaxed mb-8 max-w-xl">
              اختر منتجات جاهزة للتسويق، روّج لها بطريقتك، وسيب علينا تأكيد الطلبات والشحن
              والتشغيل والتحصيل. وأنت تابع مبيعاتك وعمولاتك من مكان واحد.
            </p>

            {/* Primary & Secondary Action CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-8">
              <a href="#calculator" className="w-full sm:w-auto">
                <Button
                  variant="cobalt"
                  size="lg"
                  className="w-full sm:w-auto font-bold text-base px-8 py-4 shadow-xl shadow-[#315CF5]/25"
                  icon={<ArrowLeftIcon className="w-5 h-5" />}
                  iconPosition="left"
                >
                  ابدأ البيع مجانًا
                </Button>
              </a>
              <a href="#how-it-works" className="w-full sm:w-auto">
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto text-base text-[#D1D5DB]"
                  icon={<PlayIcon className="w-4 h-4 text-[#315CF5]" />}
                  iconPosition="right"
                >
                  شاهد كيف تعمل Levora
                </Button>
              </a>
            </div>

            {/* Trust Points */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs sm:text-sm text-[#626A78] pt-2 border-t border-[#252932]/60 w-full">
              <div className="flex items-center gap-1.5 text-[#9CA3AF]">
                <ShieldCheckIcon className="w-4 h-4 text-[#10B981]" />
                <span>بدون مخزون مقدم</span>
              </div>
              <span className="text-[#252932]">•</span>
              <div className="flex items-center gap-1.5 text-[#9CA3AF]">
                <CheckIcon className="w-4 h-4 text-[#315CF5]" />
                <span>تسجيل مجاني 100%</span>
              </div>
              <span className="text-[#252932]">•</span>
              <div className="flex items-center gap-1.5 text-[#9CA3AF]">
                <SparklesIcon className="w-4 h-4 text-[#F2C94C]" />
                <span>عمولات واضحة وتلقائية</span>
              </div>
            </div>
          </div>

          {/* Left Column: Realistic Interactive Dashboard Preview */}
          <div className="lg:col-span-6 relative w-full">
            {/* Dashboard Mockup Window */}
            <div className="relative rounded-2xl bg-[#111318] border border-[#252932] shadow-2xl shadow-black/80 overflow-hidden">
              {/* Window Titlebar */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#0D0E12] border-b border-[#252932]">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#EF4444]/80" />
                  <div className="w-3 h-3 rounded-full bg-[#F59E0B]/80" />
                  <div className="w-3 h-3 rounded-full bg-[#10B981]/80" />
                  <span className="text-xs text-[#626A78] font-mono mr-2">levora.app/marketer</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 bg-[#161922] px-2 py-0.5 rounded text-[11px] text-[#9CA3AF]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-ping" />
                    <span>مباشر الآن</span>
                  </div>
                  <div className="flex bg-[#161922] p-0.5 rounded-lg border border-[#252932]">
                    <button
                      type="button"
                      onClick={() => setActiveTab("today")}
                      className={`px-2.5 py-0.5 text-xs rounded font-medium transition-all ${
                        activeTab === "today"
                          ? "bg-[#315CF5] text-white"
                          : "text-[#9CA3AF] hover:text-white"
                      }`}
                    >
                      اليوم
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("week")}
                      className={`px-2.5 py-0.5 text-xs rounded font-medium transition-all ${
                        activeTab === "week"
                          ? "bg-[#315CF5] text-white"
                          : "text-[#9CA3AF] hover:text-white"
                      }`}
                    >
                      أسبوع
                    </button>
                  </div>
                </div>
              </div>

              {/* Dashboard Content Container */}
              <div className="p-4 sm:p-6 space-y-5">
                {/* 4 Core Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {/* Metric 1 */}
                  <div className="bg-[#161922] p-3 rounded-xl border border-[#252932]">
                    <div className="text-[11px] text-[#626A78] mb-1 font-medium">الطلبات اليوم</div>
                    <div className="text-xl sm:text-2xl font-bold text-white font-mono">128</div>
                    <div className="flex items-center gap-1 text-[10px] text-[#10B981] mt-1">
                      <TrendingUpIcon className="w-3 h-3" />
                      <span>+14.2% مقارنة بأمس</span>
                    </div>
                  </div>

                  {/* Metric 2 (Gold Commission Highlight) */}
                  <div className="bg-[#161922] p-3 rounded-xl border border-[#F2C94C]/30 relative overflow-hidden">
                    <div className="absolute -top-6 -left-6 w-12 h-12 bg-[#F2C94C]/10 rounded-full blur-sm" />
                    <div className="text-[11px] text-[#9CA3AF] mb-1 font-medium">إجمالي العمولات</div>
                    <div className="text-xl sm:text-2xl font-bold text-[#F2C94C] font-mono">
                      18,420 <span className="text-xs text-[#9CA3AF]">ج.م</span>
                    </div>
                    <div className="text-[10px] text-[#9CA3AF] mt-1">جاهزة للسحب الفوري</div>
                  </div>

                  {/* Metric 3 */}
                  <div className="bg-[#161922] p-3 rounded-xl border border-[#252932]">
                    <div className="text-[11px] text-[#626A78] mb-1 font-medium">معدل التأكيد</div>
                    <div className="text-xl sm:text-2xl font-bold text-white font-mono">91%</div>
                    <div className="text-[10px] text-[#6085FF] mt-1">بواسطة Call Center</div>
                  </div>

                  {/* Metric 4 */}
                  <div className="bg-[#161922] p-3 rounded-xl border border-[#252932]">
                    <div className="text-[11px] text-[#626A78] mb-1 font-medium">معدل التسليم</div>
                    <div className="text-xl sm:text-2xl font-bold text-white font-mono">78%</div>
                    <div className="text-[10px] text-[#10B981] mt-1">أعلى من متوسط السوق</div>
                  </div>
                </div>

                {/* Performance Chart Simulation */}
                <div className="bg-[#161922] p-4 rounded-xl border border-[#252932]">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-sm bg-[#315CF5]" />
                      <span className="text-xs font-semibold text-[#D1D5DB]">
                        منحنى نمو العمولات (ج.م)
                      </span>
                    </div>
                    <span className="text-[11px] text-[#626A78]">تحديث حي كل 60 ثانية</span>
                  </div>

                  {/* SVG Line Chart */}
                  <div className="h-28 w-full">
                    <svg viewBox="0 0 500 120" className="w-full h-full overflow-visible">
                      <defs>
                        <linearGradient id="heroChartGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#315CF5" stopOpacity="0.4" />
                          <stop offset="100%" stopColor="#315CF5" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                      {/* Grid Lines */}
                      <line x1="0" y1="30" x2="500" y2="30" stroke="#252932" strokeDasharray="3 3" />
                      <line x1="0" y1="70" x2="500" y2="70" stroke="#252932" strokeDasharray="3 3" />
                      <line x1="0" y1="110" x2="500" y2="110" stroke="#252932" strokeDasharray="3 3" />

                      {/* Area Fill */}
                      <path
                        d="M 0 100 Q 80 85 140 60 T 260 45 T 380 25 T 500 15 L 500 120 L 0 120 Z"
                        fill="url(#heroChartGrad)"
                      />

                      {/* Curve Line */}
                      <path
                        d="M 0 100 Q 80 85 140 60 T 260 45 T 380 25 T 500 15"
                        fill="none"
                        stroke="#315CF5"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />

                      {/* Active glowing point */}
                      <circle cx="500" cy="15" r="5" fill="#315CF5" />
                      <circle cx="500" cy="15" r="9" fill="#315CF5" fillOpacity="0.3" />
                    </svg>
                  </div>
                  <div className="flex justify-between text-[10px] text-[#626A78] mt-2 font-mono">
                    <span>السبت</span>
                    <span>الأحد</span>
                    <span>الإثنين</span>
                    <span>الثلاثاء</span>
                    <span>الأربعاء</span>
                    <span>الخميس</span>
                    <span>الجمعة (اليوم)</span>
                  </div>
                </div>

                {/* Live Order Micro Feed */}
                <div className="bg-[#0E1015] p-3 rounded-xl border border-[#252932] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#315CF5]/10 border border-[#315CF5]/20 flex items-center justify-center text-[#315CF5]">
                      {activeNotif.type === "delivery" ? (
                        <TruckIcon className="w-4 h-4" />
                      ) : (
                        <PackageIcon className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white flex items-center gap-1.5">
                        <span>{activeNotif.title}</span>
                        <span className="text-[10px] text-[#626A78]">• {activeNotif.meta}</span>
                      </div>
                      <div className="text-[10px] text-[#626A78]">{activeNotif.time}</div>
                    </div>
                  </div>
                  <Badge variant="gold" size="sm" className="font-mono font-bold">
                    {activeNotif.amount}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Floating Live Notification Pill (Asymmetrical badge) */}
            <div className="absolute -bottom-5 -right-4 sm:-right-6 bg-[#161922]/90 backdrop-blur-md border border-[#315CF5]/40 rounded-xl p-3 shadow-xl shadow-black/60 hidden sm:flex items-center gap-3 max-w-[260px]">
              <div className="w-9 h-9 rounded-lg bg-[#315CF5] flex items-center justify-center text-white shrink-0">
                <BellIcon className="w-4 h-4" />
              </div>
              <div className="text-right">
                <div className="text-xs font-bold text-white">إيداع عمولة تلقائي</div>
                <div className="text-[11px] text-[#F2C94C] font-semibold">+680 ج.م تحويل للمحفظة</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
