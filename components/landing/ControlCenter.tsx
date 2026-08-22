"use client";

import React, { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { TrendingUpIcon } from "@/components/ui/Icons";

export function ControlCenter() {
  const [activeFilter, setActiveFilter] = useState<"all" | "delivered" | "confirmed">("all");

  const recentOrders = [
    {
      id: "#2845",
      product: "سماعة لاسلكية عازلة Pro",
      customer: "محمود أ.",
      governorate: "القاهرة (مدينة نصر)",
      commission: 214,
      status: "delivered",
      statusLabel: "تم التسليم",
      time: "منذ 10 د",
    },
    {
      id: "#2844",
      product: "ساعة ذكية رياضية Ultra",
      customer: "سارة م.",
      governorate: "الجيزة (الدقي)",
      commission: 320,
      status: "shipping",
      statusLabel: "جاري الشحن",
      time: "منذ 25 د",
    },
    {
      id: "#2843",
      product: "محضر ومفرمة طعام 3 لتر",
      customer: "أحمد س.",
      governorate: "الإسكندرية (سموحة)",
      commission: 185,
      status: "confirmed",
      statusLabel: "تم التأكيد",
      time: "منذ 40 د",
    },
    {
      id: "#2842",
      product: "سماعة لاسلكية عازلة Pro",
      customer: "نورهان ع.",
      governorate: "الدقهلية (المنصورة)",
      commission: 214,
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
    { name: "القاهرة الكبرى", orders: 480, percentage: 38, color: "bg-[#2B54E8]" },
    { name: "الإسكندرية والساحل", orders: 270, percentage: 22, color: "bg-[#4B72FA]" },
    { name: "محافظات الدلتا", orders: 240, percentage: 19, color: "bg-[#10B981]" },
    { name: "مدن القناة والصعيد", orders: 250, percentage: 21, color: "bg-[#F59E0B]" },
  ];

  return (
    <section
      id="control-center"
      className="py-24 md:py-32 bg-[#08090C] text-white border-b border-[#1E2230] relative"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <Badge variant="cobalt" size="md" className="mb-4">
            غرفة التحكم والمتابعة
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mb-5">
            كل تجارتك قدامك بوضوح.
          </h2>
          <p className="text-base sm:text-lg text-[#9AA3B4] leading-relaxed">
            الطلبات، الأرباح، المنتجات، وتحليلات الأداء اللحظية. لوحة تحكم ذكية مصممة لتمنحك الرؤية
            الكاملة لمسار أعمالك.
          </p>
        </div>

        {/* Dashboard Showcase Frame */}
        <div className="max-w-5xl mx-auto rounded-2xl bg-[#0F1117] border border-[#1E2230] shadow-2xl overflow-hidden">
          {/* Top Title Bar */}
          <div className="flex flex-wrap items-center justify-between px-6 py-4 bg-[#0B0C10] border-b border-[#1E2230] gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#2B54E8] flex items-center justify-center text-white font-bold text-sm">
                L
              </div>
              <div>
                <div className="text-sm font-bold text-white flex items-center gap-2">
                  <span>لوحة تحكم المسوق</span>
                  <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                </div>
                <div className="text-[11px] text-[#5F677A]">تحديث حي مباشر • 2026</div>
              </div>
            </div>

            <div className="bg-[#141721] px-3 py-1 rounded-lg border border-[#1E2230] text-xs text-[#E2E5EC]">
              آخر 30 يومًا
            </div>
          </div>

          {/* 4 KPI Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 border-b border-[#1E2230]">
            <div className="p-4 rounded-xl bg-[#141721] border border-[#1E2230]">
              <div className="text-xs text-[#5F677A] mb-1 font-medium">إجمالي المبيعات</div>
              <div className="text-2xl font-bold text-white font-mono">
                148,250 <span className="text-xs text-[#5F677A]">ج.م</span>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-[#10B981] mt-1.5">
                <TrendingUpIcon className="w-3.5 h-3.5" />
                <span>+24% نمو شهري</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#141721] border border-[#F59E0B]/30">
              <div className="text-xs text-[#F59E0B] mb-1 font-medium">صافي العمولات</div>
              <div className="text-2xl font-bold text-[#F59E0B] font-mono">
                42,680 <span className="text-xs text-[#9AA3B4]">ج.م</span>
              </div>
              <div className="text-[11px] text-[#9AA3B4] mt-1.5">جاهزة للسحب الفوري</div>
            </div>

            <div className="p-4 rounded-xl bg-[#141721] border border-[#1E2230]">
              <div className="text-xs text-[#5F677A] mb-1 font-medium">نسبة التأكيد</div>
              <div className="text-2xl font-bold text-white font-mono">91.4%</div>
              <div className="text-[11px] text-[#6B8AFF] mt-1.5">كول سنتر وواتساب</div>
            </div>

            <div className="p-4 rounded-xl bg-[#141721] border border-[#1E2230]">
              <div className="text-xs text-[#5F677A] mb-1 font-medium">نسبة التسليم</div>
              <div className="text-2xl font-bold text-white font-mono">84.2%</div>
              <div className="text-[11px] text-[#10B981] mt-1.5">أعلى من متوسط السوق</div>
            </div>
          </div>

          {/* Orders Feed & Regional Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6">
            {/* Recent Orders */}
            <div className="lg:col-span-8 p-5 rounded-xl bg-[#141721] border border-[#1E2230]">
              <div className="flex flex-wrap items-center justify-between pb-3 border-b border-[#1E2230] mb-4 gap-2">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-white">أحدث الطلبات</h3>
                  <span className="text-xs text-[#5F677A]">({filteredOrders.length} طلبات)</span>
                </div>

                <div className="flex bg-[#0B0C10] p-0.5 rounded-lg border border-[#1E2230] text-xs">
                  <button
                    type="button"
                    onClick={() => setActiveFilter("all")}
                    className={`px-2.5 py-1 rounded font-medium transition-colors cursor-pointer ${
                      activeFilter === "all" ? "bg-[#2B54E8] text-white" : "text-[#9AA3B4]"
                    }`}
                  >
                    الكل
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFilter("delivered")}
                    className={`px-2.5 py-1 rounded font-medium transition-colors cursor-pointer ${
                      activeFilter === "delivered" ? "bg-[#2B54E8] text-white" : "text-[#9AA3B4]"
                    }`}
                  >
                    تم التسليم
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFilter("confirmed")}
                    className={`px-2.5 py-1 rounded font-medium transition-colors cursor-pointer ${
                      activeFilter === "confirmed" ? "bg-[#2B54E8] text-white" : "text-[#9AA3B4]"
                    }`}
                  >
                    تم التأكيد
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead>
                    <tr className="text-[#5F677A] border-b border-[#1E2230] pb-2">
                      <th className="py-2">رقم الطلب</th>
                      <th className="py-2">المنتج</th>
                      <th className="py-2">المحافظة</th>
                      <th className="py-2">الحالة</th>
                      <th className="py-2">العمولة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1E2230]/70">
                    {filteredOrders.map((order) => (
                      <tr key={order.id}>
                        <td className="py-2.5 font-mono text-[#6B8AFF] font-bold">{order.id}</td>
                        <td className="py-2.5 font-medium text-white">{order.product}</td>
                        <td className="py-2.5 text-[#9AA3B4]">{order.governorate}</td>
                        <td className="py-2.5">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium ${
                              order.status === "delivered"
                                ? "bg-[#10B981]/15 text-[#34D399]"
                                : order.status === "shipping"
                                ? "bg-[#2B54E8]/15 text-[#6B8AFF]"
                                : "bg-[#F59E0B]/15 text-[#F59E0B]"
                            }`}
                          >
                            {order.statusLabel}
                          </span>
                        </td>
                        <td className="py-2.5 font-mono font-bold text-[#F59E0B]">
                          +{order.commission} ج.م
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Regional Breakdown */}
            <div className="lg:col-span-4 p-5 rounded-xl bg-[#141721] border border-[#1E2230] flex flex-col justify-between">
              <div>
                <div className="pb-3 border-b border-[#1E2230] mb-4">
                  <h3 className="text-sm font-bold text-white">التوزيع الجغرافي للطلبات</h3>
                </div>

                <div className="space-y-3">
                  {governorateStats.map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-[#E2E5EC]">{item.name}</span>
                        <span className="text-[#9AA3B4] font-mono">{item.percentage}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-[#0B0C10] rounded-full overflow-hidden">
                        <div
                          className={`h-full ${item.color} rounded-full`}
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-[#1E2230] text-xs text-[#9AA3B4] flex items-center justify-between">
                <span>تغطية 27 محافظة</span>
                <span className="text-[#10B981] font-semibold">نشط 100%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
