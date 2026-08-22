import React from "react";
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
  const integrations = [
    {
      name: "Shopify",
      category: "متاجر إلكترونية",
      desc: "مزامنة المنتجات وتحديث المخزون وسحب الطلبات تلقائيًا إلى منظومة Levora.",
      icon: <ShopifyIcon className="w-7 h-7 text-[#0D9488]" />,
      badge: "تكامل سلس",
    },
    {
      name: "WooCommerce",
      category: "متاجر إلكترونية",
      desc: "ربط فوري عبر إضافة ووكومرس لنقل الأوردرات ومعالجة الشحن آليًا.",
      icon: <GlobeIcon className="w-7 h-7 text-[#0D9488]" />,
      badge: "ربط فوري",
    },
    {
      name: "Meta Ads (Facebook & IG)",
      category: "إعلانات ومبيعات",
      desc: "تتبع دقيق لأحداث الشراء (Purchase Events) لتحسين خوارزميات الاستهداف.",
      icon: <MetaIcon className="w-7 h-7 text-[#0D9488]" />,
      badge: "Pixel دقيق",
    },
    {
      name: "TikTok Ads & Pixel",
      category: "إعلانات ومبيعات",
      desc: "إرسال بيانات التحويل المباشرة لرفع كفاءة إعلانات الفيديو وتخفيض تكلفة الطلب.",
      icon: <TikTokIcon className="w-7 h-7 text-[#0D9488]" />,
      badge: "CAPI متقدم",
    },
    {
      name: "Webhooks",
      category: "أتمتة مخصصة",
      desc: "استقبل إشعارات فورية عند تغيير حالة أي طلب (تأكيد، شحن، تسليم، تحصيل).",
      icon: <WebhookIcon className="w-7 h-7 text-[#0D9488]" />,
      badge: "إشعارات فورية",
    },
    {
      name: "REST API",
      category: "تطوير وأنظمة خاصة",
      desc: "واجهة برمجة تطبيقات كاملة لربط أنظمتك الخاصة وحلولك المخصصة بمرونة تامة.",
      icon: <ZapIcon className="w-7 h-7 text-[#F59E0B]" />,
      badge: "للمطورين",
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-[#FFFFFF] relative border-b border-[#E2E6EE]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <Badge variant="teal" size="md" className="mb-4">
            الربط التقني والتكامل
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-tight mb-5">
            Levora تتكامل مع كافة أدواتك ومنصاتك.
          </h2>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
            سواء كنت تسوّق عبر متجرك المستقل، صفحات الهبوط المباشرة، أو الحملات الإعلانية الممولة،
            نظامنا يتصل بسلاسة وبنقرة واحدة.
          </p>
        </div>

        {/* Integration Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {integrations.map((item, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-[#FFFFFF] border border-[#E2E6EE] p-6 hover:border-[#0D9488]/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#F8F9FB] border border-[#E2E6EE] flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="text-[11px] font-bold text-[#0F766E] bg-[#CCFBF1]/60 px-2.5 py-1 rounded-lg border border-[#0D9488]/20">
                    {item.badge}
                  </span>
                </div>

                <div className="text-xs text-[#94A3B8] font-semibold mb-1">{item.category}</div>
                <h3 className="text-lg font-bold text-[#0F172A] mb-2">{item.name}</h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-4">
                  {item.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E2E6EE] flex items-center gap-1.5 text-xs text-[#0D9488] font-semibold">
                <CheckIcon className="w-4 h-4" />
                <span>جاهز للربط في ثوانٍ</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
