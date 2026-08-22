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
      icon: <PackageIcon className="w-6 h-6 text-[#0D9488]" />,
      title: "اختيار وتوريد المنتجات",
      enTitle: "Product Sourcing",
      desc: "فريق متخصص يبحث عن المنتجات الأكثر طلباً في السوق ويجري فحص جودة صارم قبل إدراجها بالكتالوج.",
      metrics: ["فحص جودة بنسبة 100%", "أسعار جملة مباشرة من المستوردين"],
    },
    {
      id: "inventory",
      icon: <BoxesIcon className="w-6 h-6 text-[#0D9488]" />,
      title: "إدارة المخزون الذكي",
      enTitle: "Inventory Management",
      desc: "مستودعات مؤمنة ومجهزة بنظام تتبع رقمي فوري لضمان عدم نفاد المنتجات الرابحة أثناء حملاتك.",
      metrics: ["مخازن بالقاهرة والإسكندرية", "تنبيهات فورية عند انخفاض الكميات"],
    },
    {
      id: "call-center",
      icon: <PhoneCallIcon className="w-6 h-6 text-[#0D9488]" />,
      title: "تأكيد الطلبات المتقدم",
      enTitle: "Call Center Operations",
      desc: "فريق كول سنتر مدرب باحترافية على تقنيات البيع والتأكيد السريع عبر المكالمات الصوتية ورسائل واتساب.",
      metrics: ["معدل تأكيد يصل إلى 91.4%", "تأكيد فوري خلال 15 دقيقة"],
    },
    {
      id: "logistics",
      icon: <TruckIcon className="w-6 h-6 text-[#0D9488]" />,
      title: "الشحن والتوزيع السريع",
      enTitle: "Logistics & Delivery",
      desc: "شراكات استراتيجية مع أكبر أساطيل الشحن في مصر لتغطية كافة المدن والقرى بأعلى معدلات تسليم.",
      metrics: ["تغطية 27 محافظة مصرية", "تسليم خلال 24 إلى 48 ساعة"],
    },
    {
      id: "returns",
      icon: <RefreshCwIcon className="w-6 h-6 text-[#0D9488]" />,
      title: "إدارة المرتجعات آلياً",
      enTitle: "Returns & Exchange",
      desc: "نظام ذكي لمعالجة المرتجعات وفحص سلامة المنتجات بدون أي خصومات تعسفية على أرباح المسوق.",
      metrics: ["إعادة فحص المنتج فورًا", "حماية كاملة لعمولاتك المؤكدة"],
    },
    {
      id: "support",
      icon: <HeadphonesIcon className="w-6 h-6 text-[#0D9488]" />,
      title: "الدعم الفني والنمو",
      enTitle: "Dedicated Marketer Support",
      desc: "مدير حساب مخصص لكل مسوق نشط لتقديم الاستشارات التسويقية وحل أي معوقات تشغيلية في أسرع وقت.",
      metrics: ["مدير حساب مصري مخصص", "استشارات لتحسين نتائج الحملات"],
    },
  ];

  return (
    <section id="operations" className="py-24 md:py-32 bg-[#FFFFFF] relative border-b border-[#E2E6EE]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <Badge variant="teal" size="md" className="mb-4">
            البنية التحتية التشغيلية
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-tight mb-5">
            ورا كل أوردر منظومة كاملة شغالة معاك.
          </h2>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
            لا داعي لتوظيف فريق عمل أو تأجير مخازن. Levora توفر لك القوة التشغيلية لكبرى شركات
            التجارة الإلكترونية في شاشة واحدة.
          </p>
        </div>

        {/* 6 Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap) => (
            <div
              key={cap.id}
              className="rounded-3xl bg-[#FFFFFF] border border-[#E2E6EE] p-6 sm:p-7 flex flex-col justify-between hover:border-[#0D9488]/50 hover:shadow-xl transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#CCFBF1]/50 border border-[#0D9488]/20 flex items-center justify-center group-hover:scale-105 group-hover:bg-[#0D9488] transition-all duration-200">
                    <span className="group-hover:text-white transition-colors">{cap.icon}</span>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-[#64748B] bg-[#F8F9FB] px-2.5 py-1 rounded-lg border border-[#E2E6EE]">
                    {cap.enTitle}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#0F172A] mb-2 group-hover:text-[#0D9488] transition-colors">
                  {cap.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-6">
                  {cap.desc}
                </p>
              </div>

              {/* Metrics bullet points */}
              <div className="pt-4 border-t border-[#E2E6EE] space-y-2">
                {cap.metrics.map((metric, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
                    <CheckIcon className="w-3.5 h-3.5 text-[#0D9488] shrink-0" />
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
