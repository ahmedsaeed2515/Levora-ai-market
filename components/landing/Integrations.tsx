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
      icon: <ShopifyIcon className="w-7 h-7 text-[#95BF47]" />,
      badge: "تكامل سلس",
    },
    {
      name: "WooCommerce",
      category: "متاجر إلكترونية",
      desc: "ربط فوري عبر إضافة ووكومرس لنقل الأوردرات ومعالجة الشحن آليًا.",
      icon: <GlobeIcon className="w-7 h-7 text-[#7F54B3]" />,
      badge: "ربط فوري",
    },
    {
      name: "Meta Ads (Facebook & IG)",
      category: "إعلانات ومبيعات",
      desc: "تتبع دقيق لأحداث الشراء (Purchase Events) لتحسين خوارزميات الاستهداف.",
      icon: <MetaIcon className="w-7 h-7 text-[#0668E1]" />,
      badge: "Pixel دقيق",
    },
    {
      name: "TikTok Ads & Pixel",
      category: "إعلانات ومبيعات",
      desc: "إرسال بيانات التحويل المباشرة لرفع كفاءة إعلانات الفيديو وتخفيض تكلفة الطلب.",
      icon: <TikTokIcon className="w-7 h-7 text-[#111318]" />,
      badge: "CAPI متقدم",
    },
    {
      name: "Webhooks",
      category: "أتمتة مخصصة",
      desc: "استقبل إشعارات فورية عند تغيير حالة أي طلب (تأكيد، شحن، تسليم، إلغاء).",
      icon: <WebhookIcon className="w-7 h-7 text-[#315CF5]" />,
      badge: "إشعارات فورية",
    },
    {
      name: "REST API",
      category: "تطوير وأنظمة خاصة",
      desc: "واجهة برمجة تطبيقات كاملة لربط أنظمتك الخاصة وحلولك المخصصة بمرونة تامة.",
      icon: <ZapIcon className="w-7 h-7 text-[#F2C94C]" />,
      badge: "للمطورين",
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-[#FFFFFF] relative border-b border-[#E4E7EC]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <Badge variant="cobalt" size="md" className="mb-4">
            الربط التقني والتكامل
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111318] tracking-tight leading-tight mb-5">
            Levora تتكامل مع أدواتك ومنصاتك.
          </h2>
          <p className="text-base sm:text-lg text-[#626A78] leading-relaxed">
            سواء كنت تسوّق عبر متجرك المستقل، صفحات الهبوط المباشرة، أو الحملات الإعلانية الممولة،
            نظامنا يتصل بسلاسة مع كل أدواتك.
          </p>
        </div>

        {/* Integration Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {integrations.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-[#FFFFFF] border border-[#E4E7EC] p-6 hover:border-[#315CF5]/40 hover:shadow-lg hover:shadow-black/5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#F6F7F9] border border-[#E4E7EC] flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="text-[11px] font-semibold text-[#315CF5] bg-[#EEF2FF] px-2.5 py-1 rounded-md border border-[#315CF5]/20">
                    {item.badge}
                  </span>
                </div>

                <div className="text-xs text-[#8E97A6] font-medium mb-1">{item.category}</div>
                <h3 className="text-lg font-bold text-[#111318] mb-2">{item.name}</h3>
                <p className="text-xs sm:text-sm text-[#626A78] leading-relaxed mb-4">
                  {item.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E4E7EC]/70 flex items-center gap-1.5 text-xs text-[#10B981] font-medium">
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
