"use client";

import React, { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import {
  ShopifyIcon,
  MetaIcon,
  TikTokIcon,
  WebhookIcon,
  GlobeIcon,
  ZapIcon,
  CheckIcon,
} from "@/components/ui/Icons";

export function Integrations() {
  const [activeTab, setActiveTab] = useState<"platforms" | "code">("platforms");

  const integrations = [
    {
      name: "Shopify Store Sync",
      category: "متاجر إلكترونية",
      desc: "مزامنة تلقائية للمنتجات وتحديث المخزون وسحب الطلبات في أقل من ثانيتين لمنظومة Levora.",
      icon: <ShopifyIcon className="w-7 h-7 text-[#0D9488]" />,
      badge: "تكامل بضغطة زر",
    },
    {
      name: "WooCommerce & WordPress",
      category: "متاجر إلكترونية",
      desc: "إضافة رسمية لنقل الأوردرات فورياً وتحديث حالات الشحن والتحصيل في متجرك آلياً.",
      icon: <GlobeIcon className="w-7 h-7 text-[#0D9488]" />,
      badge: "ربط فوري 1-Click",
    },
    {
      name: "Meta Ads CAPI & Pixel",
      category: "إعلانات ومبيعات",
      desc: "تتبع دقيق لأحداث الشراء والتأكيد عبر Conversion API لتحسين كفاءة الاستهداف الإعلاني.",
      icon: <MetaIcon className="w-7 h-7 text-[#0D9488]" />,
      badge: "CAPI Server-Side",
    },
    {
      name: "TikTok Events API",
      category: "إعلانات ومبيعات",
      desc: "إرسال بيانات التحويل المباشرة لرفع أداء إعلانات الفيديو وتخفيض تكلفة الطلب CPA.",
      icon: <TikTokIcon className="w-7 h-7 text-[#0D9488]" />,
      badge: "تكامل رسمي",
    },
    {
      name: "Realtime Webhooks",
      category: "أتمتة مخصصة",
      desc: "استقبل إشعارات فورية عبر JSON Webhooks عند أي تغيير في حالة الطلب أو إيداع الأرباح.",
      icon: <WebhookIcon className="w-7 h-7 text-[#0D9488]" />,
      badge: "JSON Webhooks",
    },
    {
      name: "REST API Developer Suite",
      category: "تطوير وأنظمة خاصة",
      desc: "واجهة برمجة تطبيقات كاملة لربط صفحات الهبوط الخاصة وأنظمة الـ CRM بمرونة مطلقة.",
      icon: <ZapIcon className="w-7 h-7 text-[#D97706] dark:text-[#F59E0B]" />,
      badge: "OpenAPI 3.0",
    },
  ];

  const codeSample = `{
  "event": "order.delivered_and_collected",
  "timestamp": "2026-08-22T21:15:00Z",
  "data": {
    "order_id": "LEV-1842",
    "status": "DELIVERED",
    "customer": { "governorate": "Cairo", "area": "Maadi" },
    "financials": {
      "item_price": 699.00,
      "courier_cod_collected": 699.00,
      "wholesale_cost": 420.00,
      "shipping_fee": 65.00,
      "net_affiliate_commission": 214.00,
      "currency": "EGP",
      "payout_status": "CREDITED_TO_WALLET"
    }
  }
}`;

  return (
    <section id="integrations" className="py-24 md:py-32 bg-[#F8FAFC] dark:bg-[#08090E] relative border-b border-[#E2E8F0] dark:border-[#1E2638] transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge variant="teal" size="md" className="mb-4">
            الربط التقني والتكامل
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-tight mb-5">
            Levora تتكامل مع كافة أدواتك ومنصاتك.
          </h2>
          <p className="text-base sm:text-lg text-[#475569] dark:text-[#94A3B8] leading-relaxed">
            سواء كنت تسوّق عبر متجرك المستقل، صفحات الهبوط المباشرة، أو الحملات الإعلانية الممولة،
            نظامنا يتصل بسلاسة وبنقرة واحدة بدون أي تعقيد برمجي.
          </p>

          {/* Mode Switcher Tabs */}
          <div className="inline-flex p-1 rounded-2xl bg-white dark:bg-[#0E121B] border border-[#E2E8F0] dark:border-[#1E2638] mt-6 shadow-xs">
            <button
              type="button"
              onClick={() => setActiveTab("platforms")}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                activeTab === "platforms"
                  ? "bg-[#0D9488] text-white shadow-sm"
                  : "text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white"
              }`}
            >
              المنصات والمتاجر الجاهزة
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("code")}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                activeTab === "code"
                  ? "bg-[#0D9488] text-white shadow-sm"
                  : "text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white"
              }`}
            >
              واجهة المطورين والـ Webhooks
            </button>
          </div>
        </div>

        {/* Tab 1: Integration Cards Grid */}
        {activeTab === "platforms" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {integrations.map((item, idx) => (
              <div
                key={idx}
                className="rounded-3xl bg-white dark:bg-[#0E121B] border border-[#E2E8F0] dark:border-white/[0.08] p-6 sm:p-7 hover:border-[#0D9488] dark:hover:border-[#0D9488] hover:shadow-lg transition-all duration-200 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#F8FAFC] dark:bg-[#141926] border border-[#E2E8F0] dark:border-[#1E2638] flex items-center justify-center">
                      {item.icon}
                    </div>
                    <span className="text-[11px] font-bold text-[#0F766E] dark:text-[#5EEAD4] bg-[#CCFBF1] dark:bg-[#0D9488]/15 px-2.5 py-1 rounded-lg border border-[#0D9488]/20">
                      {item.badge}
                    </span>
                  </div>

                  <div className="text-xs text-[#64748B] dark:text-[#94A3B8] font-bold mb-1">{item.category}</div>
                  <h3 className="text-lg font-bold text-[#0F172A] dark:text-white mb-2">{item.name}</h3>
                  <p className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed mb-4">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0] dark:border-white/[0.05] flex items-center gap-1.5 text-xs text-[#0D9488] font-bold">
                  <CheckIcon className="w-4 h-4" />
                  <span>تفعيل فوري بضغطة زر واحدة</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Tab 2: Developer Webhook & API Explorer */
          <div className="max-w-4xl mx-auto rounded-3xl bg-[#0F172A] dark:bg-[#08090E] text-white border border-[#334155] dark:border-[#1E2638] p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#10B981]" />
                <span className="text-xs font-mono font-bold text-white">WEBHOOK // payload preview</span>
              </div>
              <span className="text-xs font-mono text-[#5EEAD4] bg-[#0D9488]/20 px-2.5 py-0.5 rounded border border-[#0D9488]/30">
                HTTP POST 200 OK
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[#08090E] border border-white/10 overflow-x-auto text-xs font-mono text-[#CBD5E1] leading-relaxed">
              <pre>{codeSample}</pre>
            </div>

            <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between text-xs text-[#94A3B8] gap-2">
              <span>يدعم الربط مع كافة صفحات الهبوط وأنظمة الـ CRM الخارجية</span>
              <span className="text-[#F59E0B] font-bold">توثيق برمجي كامل متاح للمسوقين</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
