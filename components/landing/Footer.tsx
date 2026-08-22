import React from "react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const links = {
    platform: [
      { label: "كتالوج المنتجات", href: "#products" },
      { label: "حاسبة الأرباح", href: "#calculator" },
      { label: "غرفة التحكم الحية", href: "#control-center" },
      { label: "دورة تنفيذ الطلب", href: "#order-journey" },
      { label: "التكاملات والـ APIs", href: "#integrations" },
    ],
    operations: [
      { label: "تأكيد الكول سنتر", href: "#how-it-works" },
      { label: "الشحن لـ 27 محافظة", href: "#how-it-works" },
      { label: "محفظة InstaPay", href: "#wallet" },
      { label: "إدارة المرتجعات", href: "#how-it-works" },
      { label: "فحص الجودة والمخازن", href: "#how-it-works" },
    ],
    support: [
      { label: "مركز المساعدة", href: "#faq" },
      { label: "الأسئلة الشائعة", href: "#faq" },
      { label: "دليل المبتدئين", href: "#calculator" },
      { label: "تواصل مع الدعم", href: "#faq" },
    ],
    legal: [
      { label: "شروط الاستخدام", href: "#" },
      { label: "سياسة الخصوصية", href: "#" },
      { label: "اتفاقية العمولة", href: "#" },
    ],
  };

  return (
    <footer className="bg-white dark:bg-[#08090E] text-[#0F172A] dark:text-white border-t border-[#E2E8F0] dark:border-[#1E2638] pt-16 pb-12 transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand Info */}
          <div className="col-span-2 text-right">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-xl bg-[#0E121B] dark:bg-[#141926] border border-[#0D9488]/30 flex items-center justify-center">
                <svg className="w-5 h-5" viewBox="0 0 32 32" fill="none">
                  <path d="M7 8L16 4L25 8L16 12L7 8Z" fill="#0D9488" />
                  <path d="M7 11.5L16 15.5V27L7 22.5V11.5Z" fill="#0F766E" />
                  <path d="M25 11.5L16 15.5V27L25 22.5V11.5Z" fill="#F59E0B" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-wider font-mono text-[#0F172A] dark:text-white">
                LEVORA
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#94A3B8] leading-relaxed mb-6 max-w-sm">
              منصة تشغيل التجارة بالعمولة والدروبشيبينج الرائدة في مصر. نوفر المنتجات، تأكيد
              الطلبات، والشحن لـ 27 محافظة، وإيداع الأرباح الصافية أسبوعياً.
            </p>

            <div className="inline-flex items-center gap-2 p-2 rounded-xl bg-[#F1F5F9] dark:bg-[#0E121B] border border-[#E2E8F0] dark:border-[#1E2638] text-xs text-[#059669] dark:text-[#10B981]">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              <span>جميع أنظمة الكول سنتر والشحن تعمل بكفاءة 100%</span>
            </div>
          </div>

          {/* Nav Links Column 1 */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] dark:text-white mb-4">
              المنصة
            </h4>
            <ul className="space-y-2.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
              {links.platform.map((item, idx) => (
                <li key={idx}>
                  <a href={item.href} className="hover:text-[#0D9488] dark:hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Nav Links Column 2 */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] dark:text-white mb-4">
              الخدمات والتشغيل
            </h4>
            <ul className="space-y-2.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
              {links.operations.map((item, idx) => (
                <li key={idx}>
                  <a href={item.href} className="hover:text-[#0D9488] dark:hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Nav Links Column 3 */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] dark:text-white mb-4">
              الدعم والقانوني
            </h4>
            <ul className="space-y-2.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
              {links.support.map((item, idx) => (
                <li key={idx}>
                  <a href={item.href} className="hover:text-[#0D9488] dark:hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
              {links.legal.map((item, idx) => (
                <li key={idx}>
                  <a href={item.href} className="hover:text-[#0D9488] dark:hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#E2E8F0] dark:border-[#1E2638] flex flex-col sm:flex-row items-center justify-between text-xs text-[#64748B] dark:text-[#94A3B8] gap-4">
          <p>© {currentYear} Levora. جميع الحقوق محفوظة لجمهورية مصر العربية.</p>
          <div className="flex items-center gap-4 text-[#64748B] dark:text-[#94A3B8]">
            <span>InstaPay مدعوم</span>
            <span>•</span>
            <span>فودافون كاش ومحافظ المحمول</span>
            <span>•</span>
            <span>تحويل بنكي مباشر</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
