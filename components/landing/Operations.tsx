import React from "react";
import { Badge } from "@/components/ui/Badge";
import {
  PackageIcon,
  BoxesIcon,
  PhoneCallIcon,
  TruckIcon,
  RefreshCwIcon,
  HeadphonesIcon,
  CheckIcon,
} from "@/components/ui/Icons";

export function Operations() {
  const capabilities = [
    {
      id: "sourcing",
      icon: <PackageIcon className="w-6 h-6 text-[#315CF5]" />,
      title: "اختيار وتوريد المنتجات",
      enTitle: "Product Sourcing",
      desc: "فريق متخصص يبحث عن المنتجات الأكثر طلباً في السوق ويجري فحص جودة صارم قبل إدراجها بالكتالوج.",
      metrics: ["فحص جودة بنسبة 100%", "أسعار جملة مباشرة من المستوردين"],
    },
    {
      id: "inventory",
      icon: <BoxesIcon className="w-6 h-6 text-[#315CF5]" />,
      title: "إدارة المخزون الذكي",
      enTitle: "Inventory Management",
      desc: "مستودعات مؤمنة ومجهزة بنظام تتبع رقمي فوري لضمان عدم نفاد المنتجات الرابحة أثناء حملاتك.",
      metrics: ["تتبع حي للمخزون", "تنبيهات فورية عند انخفاض الكميات"],
    },
    {
      id: "call-center",
      icon: <PhoneCallIcon className="w-6 h-6 text-[#315CF5]" />,
      title: "تأكيد الطلبات المتقدم",
      enTitle: "Call Center Operations",
      desc: "فريق كول سنتر مدرب باحترافية على تقنيات البيع والتأكيد السريع عبر المكالمات الصوتية ورسائل واتساب.",
      metrics: ["معدل تأكيد يصل إلى 91%", "تأكيد فوري خلال 15 دقيقة"],
    },
    {
      id: "logistics",
      icon: <TruckIcon className="w-6 h-6 text-[#315CF5]" />,
      title: "الشحن والتوزيع السريع",
      enTitle: "Logistics & Delivery",
      desc: "شراكات استراتيجية مع أكبر أساطيل الشحن في مصر لتغطية كافة المدن والقرى بأعلى معدلات تسليم.",
      metrics: ["تغطية 27 محافظة", "تسليم خلال 24 إلى 48 ساعة"],
    },
    {
      id: "returns",
      icon: <RefreshCwIcon className="w-6 h-6 text-[#315CF5]" />,
      title: "إدارة المرتجعات آلياً",
      enTitle: "Returns & Exchange",
      desc: "نظام ذكي لمعالجة المرتجعات وفحص سلامة المنتجات بدون أي خصومات تعسفية على أرباح المسوق.",
      metrics: ["إعادة فحص المنتج فورًا", "حماية كاملة لعمولاتك المؤكدة"],
    },
    {
      id: "support",
      icon: <HeadphonesIcon className="w-6 h-6 text-[#315CF5]" />,
      title: "الدعم الفني والتدريب",
      enTitle: "Dedicated Marketer Support",
      desc: "مدير حساب مخصص لكل مسوق نشط لتقديم الاستشارات التسويقية وحل أي معوقات تشغيلية في أسرع وقت.",
      metrics: ["مدير حساب مخصص", "استشارات لتحسين نتائج الحملات"],
    },
  ];

  return (
    <section id="operations" className="py-24 md:py-32 bg-[#FFFFFF] relative border-b border-[#E4E7EC]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <Badge variant="cobalt" size="md" className="mb-4">
            البنية التحتية التشغيلية
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111318] tracking-tight leading-tight mb-5">
            ورا كل أوردر منظومة كاملة شغالة معاك.
          </h2>
          <p className="text-base sm:text-lg text-[#626A78] leading-relaxed">
            لا داعي لتوظيف فريق عمل أو تأجير مخازن. Levora توفر لك القوة التشغيلية لكبرى شركات
            التجارة الإلكترونية في شاشة واحدة.
          </p>
        </div>

        {/* 6 Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap) => (
            <div
              key={cap.id}
              className="rounded-2xl bg-[#FFFFFF] border border-[#E4E7EC] p-6 sm:p-7 flex flex-col justify-between hover:border-[#315CF5]/50 hover:shadow-xl hover:shadow-black/5 transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#EEF2FF] border border-[#315CF5]/20 flex items-center justify-center group-hover:scale-105 group-hover:bg-[#315CF5] group-hover:text-white transition-all duration-200">
                    <span className="group-hover:text-white transition-colors">{cap.icon}</span>
                  </div>
                  <span className="text-[11px] font-mono font-medium text-[#8E97A6] bg-[#F6F7F9] px-2.5 py-1 rounded-md border border-[#E4E7EC]">
                    {cap.enTitle}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#111318] mb-2 group-hover:text-[#315CF5] transition-colors">
                  {cap.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#626A78] leading-relaxed mb-6">
                  {cap.desc}
                </p>
              </div>

              {/* Metrics bullet points */}
              <div className="pt-4 border-t border-[#E4E7EC]/70 space-y-2">
                {cap.metrics.map((metric, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-medium text-[#111318]">
                    <CheckIcon className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                    <span>{metric}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
