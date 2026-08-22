"use client";

import React, { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { TrendingUpIcon } from "@/components/ui/Icons";

export function ControlCenter() {
  const [activeFilter, setActiveFilter] = useState<"all" | "delivered" | "shipping" | "confirmed">("all");

  const recentOrders = [
    {
      id: "#2845",
      product: "سماعة عازلة ANC Pro",
      customer: "محمود أ.",
      governorate: "القاهرة (مدينة نصر)",
      commission: 214,
      status: "delivered",
      statusLabel: "تم التسليم والتحصيل",
      time: "منذ دقيقتين",
    },
    {
      id: "#2844",
      product: "ساعة ذكية رياضية Ultra",
      customer: "سارة م.",
      governorate: "الجيزة (الدقي)",
      commission: 320,
      status: "shipping",
      statusLabel: "جاري الشحن والتسليم",
      time: "منذ 15 د",
    },
    {
      id: "#2843",
      product: "مفرمة طعام ستانلس 3 لتر",
      customer: "أحمد س.",
      governorate: "الإسكندرية (سموحة)",
      commission: 185,
      status: "confirmed",
      statusLabel: "تم تأكيد الكول سنتر",
      time: "منذ 28 د",
    },
    {
      id: "#2842",
      product: "مجفف ومصفف شعر 5 في 1",
      customer: "ياسمين ح.",
      governorate: "الغربية (طنطا)",
      commission: 295,
      status: "delivered",
      statusLabel: "تم التسليم والتحصيل",
      time: "منذ 45 د",
    },
    {
      id: "#2841",
      product: "سماعة عازلة ANC Pro",
      customer: "نورهان ع.",
      governorate: "الدقهلية (المنصورة)",
      commission: 214,
      status: "confirmed",
      statusLabel: "تم تأكيد الكول سنتر",
      time: "منذ ساعة",
    },
  ];

  const filteredOrders =
    activeFilter === "all"
      ? recentOrders
      : recentOrders.filter((o) => o.status === activeFilter);

  const governorateStats = [
    { name: "القاهرة الكبرى والجيزة", orders: 480, percentage: 38, color: "bg-[#0D9488]" },
    { name: "الإسكندرية والساحل الشمالي", orders: 270, percentage: 22, color: "bg-[#14B8A6]" },
    { name: "محافظات الدلتا (طنطا، المنصورة، الزقازيق)", orders: 260, percentage: 21, color: "bg-[#10B981]" },
    { name: "مدن القناة ومحافظات الصعيد", orders: 240, percentage: 19, color: "bg-[#F59E0B]" },
  ];

  return (
    <section
      id="control-center"
      className="py-24 md:py-32 bg-white dark:bg-[#08090E] text-[#0F172A] dark:text-white border-b border-[#E2E8F0] dark:border-[#1E2638] relative overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <Badge variant="teal" size="md" className="mb-4">
            غرفة التحكم والمتابعة الحية
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-tight mb-5">
            كل تفصيلة في تجارتك قدامك لحظة بلحظة.
          </h2>
          <p className="text-base sm:text-lg text-[#475569] dark:text-[#94A3B8] leading-relaxed">
            الطلبات، الأرباح، مسار شحنات المناديب، ونسب التأكيد والتسليم. لوحة تحكم ذكية مصممة
            لتمنحك الرؤية والتحكم الكامل لتوسيع مبيعاتك.
          </p>
        </div>

        {/* Dashboard Showcase Deck */}
        <div className="max-w-5xl mx-auto rounded-3xl bg-[#F8FAFC] dark:bg-[#0E121B] border border-[#E2E8F0] dark:border-white/[0.08] overflow-hidden relative shadow-lg dark:shadow-2xl">
          {/* Top Title Bar */}
          <div className="flex flex-wrap items-center justify-between px-6 py-4 bg-white dark:bg-[#08090E]/90 border-b border-[#E2E8F0] dark:border-white/[0.08] gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#0D9488] flex items-center justify-center text-white font-bold text-sm shadow-md shadow-[#0D9488]/30">
                L
              </div>
              <div>
                <div className="text-sm font-bold text-[#0F172A] dark:text-white flex items-center gap-2">
                  <span>لوحة تحكم المسوق الحية // Live Telemetry</span>
                  <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                </div>
                <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8] font-mono">تحديث فوري مباشر • شبكة مصر للدروبشيبينج</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#059669] dark:text-[#10B981] bg-[#ECFDF5] dark:bg-[#10B981]/15 px-2.5 py-1 rounded-lg border border-[#10B981]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                99.98% جاهزية المنظومة
              </span>
              <div className="bg-white dark:bg-[#141926]/90 px-3 py-1 rounded-xl border border-[#E2E8F0] dark:border-white/[0.08] text-xs font-semibold text-[#475569] dark:text-[#CBD5E1]">
                آخر 30 يومًا
              </div>
            </div>
          </div>

          {/* 4 Financial & Operational KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 border-b border-[#E2E8F0] dark:border-white/[0.08]">
            <div className="p-4 rounded-2xl bg-white dark:bg-[#141926]/80 border border-[#E2E8F0] dark:border-white/[0.08] shadow-xs">
              <div className="text-xs text-[#64748B] dark:text-[#94A3B8] mb-1 font-semibold">إجمالي المبيعات المحصلة</div>
              <div className="text-2xl font-black text-[#0F172A] dark:text-white font-mono tabular-nums">
                148,250 <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">ج.م</span>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-[#059669] dark:text-[#10B981] mt-1.5 font-bold">
                <TrendingUpIcon className="w-3.5 h-3.5" />
                <span>+28.4% نمو شهري</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FEF3C7]/40 dark:bg-[#141926]/80 border border-[#F59E0B]/30 shadow-xs">
              <div className="text-xs text-[#92400E] dark:text-[#F59E0B] mb-1 font-semibold">صافي العمولات المتاحة</div>
              <div className="text-2xl font-black text-[#92400E] dark:text-[#F59E0B] font-mono tabular-nums">
                42,680 <span className="text-xs text-[#92400E] dark:text-[#94A3B8]">ج.م</span>
              </div>
              <div className="text-[11px] text-[#0D9488] dark:text-[#5EEAD4] mt-1.5 font-bold">جاهزة للسحب عبر InstaPay</div>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-[#141926]/80 border border-[#E2E8F0] dark:border-white/[0.08] shadow-xs">
              <div className="text-xs text-[#64748B] dark:text-[#94A3B8] mb-1 font-semibold">نسبة تأكيد الكول سنتر</div>
              <div className="text-2xl font-black text-[#0F172A] dark:text-white font-mono tabular-nums">91.4%</div>
              <div className="text-[11px] text-[#0D9488] dark:text-[#0D9488] mt-1.5 font-bold">مكالمات صوتية + واتساب</div>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-[#141926]/80 border border-[#E2E8F0] dark:border-white/[0.08] shadow-xs">
              <div className="text-xs text-[#64748B] dark:text-[#94A3B8] mb-1 font-semibold">نسبة التسليم الإجمالية</div>
              <div className="text-2xl font-black text-[#0F172A] dark:text-white font-mono tabular-nums">84.8%</div>
              <div className="text-[11px] text-[#059669] dark:text-[#10B981] mt-1.5 font-bold">أعلى من متوسط السوق بـ 18%</div>
            </div>
          </div>

          {/* Orders Feed & Regional Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6">
            {/* Recent Orders Table */}
            <div className="lg:col-span-8 p-5 rounded-2xl bg-white dark:bg-[#141926]/80 border border-[#E2E8F0] dark:border-white/[0.08] shadow-xs">
              <div className="flex flex-wrap items-center justify-between pb-3 border-b border-[#E2E8F0] dark:border-white/[0.08] mb-4 gap-2">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-[#0F172A] dark:text-white">سجل الطلبات اللحظي</h3>
                  <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">({filteredOrders.length} طلبات)</span>
                </div>

                <div className="flex flex-wrap bg-[#F1F5F9] dark:bg-[#08090E]/90 p-0.5 rounded-xl border border-[#E2E8F0] dark:border-white/[0.08] text-xs">
                  <button
                    type="button"
                    onClick={() => setActiveFilter("all")}
                    className={`px-3 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                      activeFilter === "all" ? "bg-[#0D9488] text-white" : "text-[#475569] dark:text-[#94A3B8]"
                    }`}
                  >
                    الكل
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFilter("delivered")}
                    className={`px-3 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                      activeFilter === "delivered" ? "bg-[#0D9488] text-white" : "text-[#475569] dark:text-[#94A3B8]"
                    }`}
                  >
                    تم التسليم
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFilter("shipping")}
                    className={`px-3 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                      activeFilter === "shipping" ? "bg-[#0D9488] text-white" : "text-[#475569] dark:text-[#94A3B8]"
                    }`}
                  >
                    جاري الشحن
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFilter("confirmed")}
                    className={`px-3 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                      activeFilter === "confirmed" ? "bg-[#0D9488] text-white" : "text-[#475569] dark:text-[#94A3B8]"
                    }`}
                  >
                    تم التأكيد
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead>
                    <tr className="text-[#64748B] dark:text-[#94A3B8] border-b border-[#E2E8F0] dark:border-white/[0.08] pb-2 font-semibold">
                      <th className="py-2">رقم الطلب</th>
                      <th className="py-2">المنتج</th>
                      <th className="py-2">المحافظة</th>
                      <th className="py-2">الحالة</th>
                      <th className="py-2">صافي العمولة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0] dark:divide-white/[0.05]">
                    {filteredOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-[#F8FAFC] dark:hover:bg-white/[0.02] transition-colors">
                        <td className="py-2.5 font-mono text-[#0D9488] dark:text-[#5EEAD4] font-bold">{order.id}</td>
                        <td className="py-2.5 font-bold text-[#0F172A] dark:text-white">{order.product}</td>
                        <td className="py-2.5 text-[#64748B] dark:text-[#94A3B8]">{order.governorate}</td>
                        <td className="py-2.5">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold border ${
                              order.status === "delivered"
                                ? "bg-[#ECFDF5] text-[#065F46] border-[#10B981]/30 dark:bg-[#10B981]/15 dark:text-[#6EE7B7]"
                                : order.status === "shipping"
                                ? "bg-[#CCFBF1] text-[#0F766E] border-[#0D9488]/30 dark:bg-[#0D9488]/15 dark:text-[#5EEAD4]"
                                : "bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]/30 dark:bg-[#F59E0B]/15 dark:text-[#FCD34D]"
                            }`}
                          >
                            {order.statusLabel}
                          </span>
                        </td>
                        <td className="py-2.5 font-mono font-black text-[#D97706] dark:text-[#F59E0B] tabular-nums">
                          +{order.commission} ج.م
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Regional Breakdown Matrix */}
            <div className="lg:col-span-4 p-5 rounded-2xl bg-white dark:bg-[#141926]/80 border border-[#E2E8F0] dark:border-white/[0.08] flex flex-col justify-between shadow-xs">
              <div>
                <div className="pb-3 border-b border-[#E2E8F0] dark:border-white/[0.08] mb-4">
                  <h3 className="text-sm font-bold text-[#0F172A] dark:text-white">التوزيع الجغرافي للمبيعات</h3>
                </div>

                <div className="space-y-3.5">
                  {governorateStats.map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-[#334155] dark:text-[#E2E8F0] font-semibold">{item.name}</span>
                        <span className="text-[#64748B] dark:text-[#94A3B8] font-mono font-bold">{item.percentage}%</span>
                      </div>
                      <div className="w-full h-2 bg-[#E2E8F0] dark:bg-[#08090E] rounded-full overflow-hidden">
                        <div
                          className={`h-full ${item.color} rounded-full`}
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-[#E2E8F0] dark:border-white/[0.08] text-xs text-[#64748B] dark:text-[#94A3B8] flex items-center justify-between">
                <span>تغطية شبكة الـ 27 محافظة</span>
                <span className="text-[#059669] dark:text-[#10B981] font-bold">نشط 100% في كافة المراكز</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
