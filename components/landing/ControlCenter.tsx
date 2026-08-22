"use client";

import React, { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  TrendingUpIcon,
  PackageIcon,
  TruckIcon,
  PhoneCallIcon,
  WalletIcon,
  SparklesIcon,
  ArrowLeftIcon,
  CheckIcon,
} from "@/components/ui/Icons";

export function ControlCenter() {
  const [activeFilter, setActiveFilter] = useState<"all" | "delivered" | "confirmed">("all");

  const recentOrders = [
    {
      id: "#2845",
      product: "سماعة لاسلكية عازلة Pro",
      customer: "محمود أ.",
      governorate: "القاهرة (مدينة نصر)",
      commission: 279,
      status: "delivered",
      statusLabel: "تم التسليم",
      time: "منذ 10 دقائق",
    },
    {
      id: "#2844",
      product: "ساعة ذكية رياضية Ultra",
      customer: "سارة م.",
      governorate: "الجيزة (الدقي)",
      commission: 410,
      status: "shipping",
      statusLabel: "جاري الشحن",
      time: "منذ 25 دقيقة",
    },
    {
      id: "#2843",
      product: "مفرمة ومحضر طعام 3 لتر",
      customer: "أحمد س.",
      governorate: "الإسكندرية (سموحة)",
      commission: 239,
      status: "confirmed",
      statusLabel: "تم التأكيد",
      time: "منذ 40 دقيقة",
    },
    {
      id: "#2842",
      product: "مجفف ومصفف شعر 5 في 1",
      customer: "نورهان ع.",
      governorate: "الدقهلية (المنصورة)",
      commission: 360,
      status: "delivered",
      statusLabel: "تم التسليم",
      time: "منذ ساعة",
    },
  ];

  const filteredOrders =
    activeFilter === "all"
      ? recentOrders
      : recentOrders.filter((o) => o.status === activeFilter);

  const governorateStats = [
    { name: "القاهرة الكبرى", orders: 480, percentage: 38, color: "bg-[#315CF5]" },
    { name: "الإسكندرية والساحل", orders: 270, percentage: 22, color: "bg-[#6085FF]" },
    { name: "محافظات الدلتا", orders: 240, percentage: 19, color: "bg-[#10B981]" },
    { name: "مدن القناة", orders: 150, percentage: 12, color: "bg-[#F2C94C]" },
    { name: "محافظات الصعيد", orders: 110, percentage: 9, color: "bg-[#8B5CF6]" },
  ];

  return (
    <section
      id="control-center"
      className="py-24 md:py-32 bg-[#090A0D] relative border-b border-[#252932] overflow-hidden"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-[#315CF5]/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-dark opacity-35 pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <Badge variant="cobalt" size="md" className="mb-4">
            غرفة التحكم الرقمية
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mb-5">
            كل تجارتك قدامك في شاشة واحدة.
          </h2>
          <p className="text-base sm:text-lg text-[#9CA3AF] leading-relaxed">
            الطلبات، الأرباح، المنتجات، وتحليلات الأداء اللحظية. لوحة تحكم ذكية مصممة لتمنحك الرؤية
            الكاملة لنمو أعمالك بدون تعقيدات.
          </p>
        </div>

        {/* Big Dashboard Showcase Window */}
        <div className="rounded-2xl bg-[#111318] border border-[#252932] shadow-2xl shadow-black/90 overflow-hidden">
          {/* Top Bar of the Mock Dashboard */}
          <div className="flex flex-wrap items-center justify-between px-6 py-4 bg-[#0D0E12] border-b border-[#252932] gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#315CF5] flex items-center justify-center text-white font-bold text-sm">
                L
              </div>
              <div>
                <div className="text-sm font-bold text-white flex items-center gap-2">
                  <span>لوحة تحكم المسوق</span>
                  <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                </div>
                <div className="text-[11px] text-[#626A78]">تحديث حي مباشر • أغسطس 2026</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-[#9CA3AF] hidden sm:inline">الفترة الزمنية:</span>
              <div className="bg-[#161922] px-3 py-1.5 rounded-lg border border-[#252932] text-xs font-medium text-white flex items-center gap-2">
                <span>آخر 30 يومًا</span>
              </div>
            </div>
          </div>

          {/* 4 Top KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 border-b border-[#252932] bg-[#111318]">
            <div className="bg-[#161922] p-4 rounded-xl border border-[#252932]">
              <div className="text-xs text-[#9CA3AF] mb-1 font-medium">إجمالي المبيعات</div>
              <div className="text-2xl sm:text-3xl font-bold text-white font-mono">148,250 <span className="text-xs text-[#626A78]">ج.م</span></div>
              <div className="flex items-center gap-1 text-[11px] text-[#10B981] mt-2 font-medium">
                <TrendingUpIcon className="w-3.5 h-3.5" />
                <span>+24% عن الشهر السابق</span>
              </div>
            </div>

            <div className="bg-[#161922] p-4 rounded-xl border border-[#F2C94C]/30 relative overflow-hidden">
              <div className="text-xs text-[#F2C94C] mb-1 font-semibold">صافي العمولات المكتسبة</div>
              <div className="text-2xl sm:text-3xl font-bold text-[#F2C94C] font-mono">42,680 <span className="text-xs text-[#9CA3AF]">ج.م</span></div>
              <div className="text-[11px] text-[#9CA3AF] mt-2">جاهزة للسحب الفوري</div>
            </div>

            <div className="bg-[#161922] p-4 rounded-xl border border-[#252932]">
              <div className="text-xs text-[#9CA3AF] mb-1 font-medium">نسبة تأكيد الطلبات</div>
              <div className="text-2xl sm:text-3xl font-bold text-white font-mono">91.4%</div>
              <div className="text-[11px] text-[#6085FF] mt-2">تأكيد عبر الكول سنتر والواتساب</div>
            </div>

            <div className="bg-[#161922] p-4 rounded-xl border border-[#252932]">
              <div className="text-xs text-[#9CA3AF] mb-1 font-medium">نسبة التسليم الفعلي</div>
              <div className="text-2xl sm:text-3xl font-bold text-white font-mono">84.2%</div>
              <div className="text-[11px] text-[#10B981] mt-2">شحن وتوصيل فائق السرعة</div>
            </div>
          </div>

          {/* Main Dashboard Layout: Orders Table & Regional Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6">
            {/* Left: Recent Orders Live Feed */}
            <div className="lg:col-span-8 bg-[#161922] rounded-xl border border-[#252932] p-5">
              <div className="flex flex-wrap items-center justify-between pb-4 border-b border-[#252932] mb-4 gap-2">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-white">أحدث حركة للطلبات</h3>
                  <Badge variant="cobalt" size="sm">
                    {filteredOrders.length} طلبات
                  </Badge>
                </div>

                <div className="flex bg-[#0D0E12] p-0.5 rounded-lg border border-[#252932] text-xs">
                  <button
                    type="button"
                    onClick={() => setActiveFilter("all")}
                    className={`px-3 py-1 rounded-md font-medium transition-all ${
                      activeFilter === "all"
                        ? "bg-[#315CF5] text-white"
                        : "text-[#9CA3AF] hover:text-white"
                    }`}
                  >
                    الكل
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFilter("delivered")}
                    className={`px-3 py-1 rounded-md font-medium transition-all ${
                      activeFilter === "delivered"
                        ? "bg-[#315CF5] text-white"
                        : "text-[#9CA3AF] hover:text-white"
                    }`}
                  >
                    تم التسليم
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFilter("confirmed")}
                    className={`px-3 py-1 rounded-md font-medium transition-all ${
                      activeFilter === "confirmed"
                        ? "bg-[#315CF5] text-white"
                        : "text-[#9CA3AF] hover:text-white"
                    }`}
                  >
                    تم التأكيد
                  </button>
                </div>
              </div>

              {/* Table of Orders */}
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead>
                    <tr className="text-[#626A78] border-b border-[#252932] pb-2">
                      <th className="py-2.5 font-medium">رقم الطلب</th>
                      <th className="py-2.5 font-medium">المنتج</th>
                      <th className="py-2.5 font-medium">المحافظة</th>
                      <th className="py-2.5 font-medium">الحالة</th>
                      <th className="py-2.5 font-medium">العمولة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#252932]/60">
                    {filteredOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-[#1C2029]/50 transition-colors">
                        <td className="py-3 font-mono font-bold text-[#6085FF]">{order.id}</td>
                        <td className="py-3 font-medium text-white">{order.product}</td>
                        <td className="py-3 text-[#9CA3AF]">{order.governorate}</td>
                        <td className="py-3">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                              order.status === "delivered"
                                ? "bg-[#10B981]/15 text-[#34D399] border border-[#10B981]/30"
                                : order.status === "shipping"
                                ? "bg-[#315CF5]/15 text-[#6085FF] border border-[#315CF5]/30"
                                : "bg-[#F2C94C]/15 text-[#F2C94C] border border-[#F2C94C]/30"
                            }`}
                          >
                            <span className="w-1 h-1 rounded-full bg-current" />
                            {order.statusLabel}
                          </span>
                        </td>
                        <td className="py-3 font-mono font-bold text-[#F2C94C]">
                          +{order.commission} ج.م
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right: Governorates Distribution */}
            <div className="lg:col-span-4 bg-[#161922] rounded-xl border border-[#252932] p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#252932] mb-4">
                  <h3 className="text-sm font-bold text-white">توزيع المبيعات الجغرافي</h3>
                  <span className="text-[11px] text-[#626A78]">تغطية شاملة</span>
                </div>

                <div className="space-y-3.5">
                  {governorateStats.map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-[#D1D5DB] font-medium">{item.name}</span>
                        <span className="text-[#9CA3AF] font-mono">
                          {item.orders} طلب ({item.percentage}%)
                        </span>
                      </div>
                      <div className="w-full h-2 bg-[#0D0E12] rounded-full overflow-hidden">
                        <div
                          className={`h-full ${item.color} rounded-full`}
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#252932] bg-[#0D0E12] p-3 rounded-xl flex items-center justify-between">
                <div className="text-xs text-[#9CA3AF]">
                  <span>أعلى معدل تسليم: </span>
                  <strong className="text-white">القاهرة (94%)</strong>
                </div>
                <Badge variant="emerald" size="sm">
                  ممتاز
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
