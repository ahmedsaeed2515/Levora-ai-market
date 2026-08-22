"use client";

import React, { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { TrendingUpIcon } from "@/components/ui/Icons";

export function ControlCenter() {
  const [activeFilter, setActiveFilter] = useState<"all" | "delivered" | "confirmed">("all");

  const recentOrders = [
    {
      id: "#2845",
      product: "سماعة عازلة ANC Pro",
      customer: "محمود أ.",
      governorate: "القاهرة (مدينة نصر)",
      commission: 214,
      status: "delivered",
      statusLabel: "تم التسليم والتحصيل",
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
      product: "مفرمة طعام ستانلس 3 لتر",
      customer: "أحمد س.",
      governorate: "الإسكندرية (سموحة)",
      commission: 185,
      status: "confirmed",
      statusLabel: "تم تأكيد الكول سنتر",
      time: "منذ 40 د",
    },
    {
      id: "#2842",
      product: "سماعة عازلة ANC Pro",
      customer: "نورهان ع.",
      governorate: "الدقهلية (المنصورة)",
      commission: 214,
      status: "delivered",
      statusLabel: "تم التسليم والتحصيل",
      time: "منذ ساعة",
    },
  ];

  const filteredOrders =
    activeFilter === "all"
      ? recentOrders
      : recentOrders.filter((o) => (activeFilter === "delivered" ? o.status === "delivered" : o.status === "confirmed"));

  const governorateStats = [
    { name: "القاهرة الكبرى والجيزة", orders: 480, percentage: 38, color: "bg-[#0D9488]" },
    { name: "الإسكندرية والساحل", orders: 270, percentage: 22, color: "bg-[#14B8A6]" },
    { name: "محافظات الدلتا (طنطا، المنصورة)", orders: 240, percentage: 19, color: "bg-[#10B981]" },
    { name: "مدن القناة والصعيد", orders: 250, percentage: 21, color: "bg-[#F59E0B]" },
  ];

  return (
    <section
      id="control-center"
      className="py-24 md:py-32 bg-[#08090D] text-white border-b border-[#1E2433] relative overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <Badge variant="teal" size="md" className="mb-4">
            غرفة التحكم والمتابعة
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-5">
            كل تجارتك قدامك بوضوح لحظي.
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            الطلبات، الأرباح، شحنات المناديب، وتحليلات الأداء اللحظية. لوحة تحكم ذكية مصممة لتمنحك
            الرؤية الكاملة لمسار أعمالك.
          </p>
        </div>

        {/* Dashboard Showcase Deck */}
        <div className="max-w-5xl mx-auto rounded-3xl bg-[#0F121A] border border-[#1E2433] shadow-2xl overflow-hidden">
          {/* Top Title Bar */}
          <div className="flex flex-wrap items-center justify-between px-6 py-4 bg-[#08090D] border-b border-[#1E2433] gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#0D9488] flex items-center justify-center text-white font-bold text-sm shadow-md shadow-[#0D9488]/30">
                L
              </div>
              <div>
                <div className="text-sm font-bold text-white flex items-center gap-2">
                  <span>لوحة تحكم المسوق الحية</span>
                  <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                </div>
                <div className="text-[11px] text-[#64748B] font-mono">تحديث حي مباشر • شبكة مصر</div>
              </div>
            </div>

            <div className="bg-[#151923] px-3 py-1 rounded-xl border border-[#1E2433] text-xs font-semibold text-[#CBD5E1]">
              آخر 30 يومًا
            </div>
          </div>

          {/* 4 Financial & Operational KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 border-b border-[#1E2433]">
            <div className="p-4 rounded-2xl bg-[#151923] border border-[#1E2433]">
              <div className="text-xs text-[#64748B] mb-1 font-semibold">إجمالي المبيعات المحصلة</div>
              <div className="text-2xl font-black text-white font-mono tabular-nums">
                148,250 <span className="text-xs text-[#64748B]">ج.م</span>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-[#10B981] mt-1.5 font-bold">
                <TrendingUpIcon className="w-3.5 h-3.5" />
                <span>+24% نمو شهري</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#151923] border border-[#F59E0B]/30">
              <div className="text-xs text-[#F59E0B] mb-1 font-semibold">صافي العمولات المتاحة</div>
              <div className="text-2xl font-black text-[#F59E0B] font-mono tabular-nums">
                42,680 <span className="text-xs text-[#94A3B8]">ج.م</span>
              </div>
              <div className="text-[11px] text-[#5EEAD4] mt-1.5 font-semibold">جاهزة للسحب الفوري</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#151923] border border-[#1E2433]">
              <div className="text-xs text-[#64748B] mb-1 font-semibold">نسبة تأكيد الكول سنتر</div>
              <div className="text-2xl font-black text-white font-mono tabular-nums">91.4%</div>
              <div className="text-[11px] text-[#0D9488] mt-1.5 font-semibold">مكالمات + واتساب</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#151923] border border-[#1E2433]">
              <div className="text-xs text-[#64748B] mb-1 font-semibold">نسبة التسليم الإجمالية</div>
              <div className="text-2xl font-black text-white font-mono tabular-nums">84.2%</div>
              <div className="text-[11px] text-[#10B981] mt-1.5 font-semibold">أعلى من متوسط السوق</div>
            </div>
          </div>

          {/* Orders Feed & Regional Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6">
            {/* Recent Orders Live Table */}
            <div className="lg:col-span-8 p-5 rounded-2xl bg-[#151923] border border-[#1E2433]">
              <div className="flex flex-wrap items-center justify-between pb-3 border-b border-[#1E2433] mb-4 gap-2">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-white">سجل الطلبات اللحظي</h3>
                  <span className="text-xs text-[#64748B]">({filteredOrders.length} طلبات)</span>
                </div>

                <div className="flex bg-[#08090D] p-0.5 rounded-xl border border-[#1E2433] text-xs">
                  <button
                    type="button"
                    onClick={() => setActiveFilter("all")}
                    className={`px-3 py-1 rounded-lg font-semibold transition-colors cursor-pointer ${
                      activeFilter === "all" ? "bg-[#0D9488] text-white" : "text-[#94A3B8]"
                    }`}
                  >
                    الكل
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFilter("delivered")}
                    className={`px-3 py-1 rounded-lg font-semibold transition-colors cursor-pointer ${
                      activeFilter === "delivered" ? "bg-[#0D9488] text-white" : "text-[#94A3B8]"
                    }`}
                  >
                    تم التسليم
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFilter("confirmed")}
                    className={`px-3 py-1 rounded-lg font-semibold transition-colors cursor-pointer ${
                      activeFilter === "confirmed" ? "bg-[#0D9488] text-white" : "text-[#94A3B8]"
                    }`}
                  >
                    تم التأكيد
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead>
                    <tr className="text-[#64748B] border-b border-[#1E2433] pb-2 font-semibold">
                      <th className="py-2">رقم الطلب</th>
                      <th className="py-2">المنتج</th>
                      <th className="py-2">المحافظة</th>
                      <th className="py-2">الحالة</th>
                      <th className="py-2">صافي العمولة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1E2433]/70">
                    {filteredOrders.map((order) => (
                      <tr key={order.id}>
                        <td className="py-2.5 font-mono text-[#5EEAD4] font-bold">{order.id}</td>
                        <td className="py-2.5 font-medium text-white">{order.product}</td>
                        <td className="py-2.5 text-[#94A3B8]">{order.governorate}</td>
                        <td className="py-2.5">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold border ${
                              order.status === "delivered"
                                ? "bg-[#10B981]/15 text-[#6EE7B7] border-[#10B981]/30"
                                : order.status === "shipping"
                                ? "bg-[#0D9488]/15 text-[#5EEAD4] border-[#0D9488]/30"
                                : "bg-[#F59E0B]/15 text-[#FCD34D] border-[#F59E0B]/30"
                            }`}
                          >
                            {order.statusLabel}
                          </span>
                        </td>
                        <td className="py-2.5 font-mono font-black text-[#F59E0B] tabular-nums">
                          +{order.commission} ج.م
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Regional Breakdown Matrix */}
            <div className="lg:col-span-4 p-5 rounded-2xl bg-[#151923] border border-[#1E2433] flex flex-col justify-between">
              <div>
                <div className="pb-3 border-b border-[#1E2433] mb-4">
                  <h3 className="text-sm font-bold text-white">التوزيع الجغرافي للمبيعات</h3>
                </div>

                <div className="space-y-3.5">
                  {governorateStats.map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-[#E2E8F0] font-medium">{item.name}</span>
                        <span className="text-[#94A3B8] font-mono font-bold">{item.percentage}%</span>
                      </div>
                      <div className="w-full h-2 bg-[#08090D] rounded-full overflow-hidden">
                        <div
                          className={`h-full ${item.color} rounded-full`}
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-[#1E2433] text-xs text-[#94A3B8] flex items-center justify-between">
                <span>تغطية شبكة الـ 27 محافظة</span>
                <span className="text-[#10B981] font-bold">نشط 100%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
