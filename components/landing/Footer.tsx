import React from "react";

export function Footer() {
  return (
    <footer className="bg-[#08090D] text-white border-t border-[#1E2433] pt-16 pb-12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-[#1E2433]">
          {/* Brand Info Column */}
          <div className="col-span-2 space-y-4">
            <a href="#hero" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#0D9488] to-[#0F766E] flex items-center justify-center text-white font-bold text-base shadow-md shadow-[#0D9488]/30">
                L
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold tracking-wider text-xl font-mono leading-none">
                  LEVORA
                </span>
                <span className="text-[10px] text-[#94A3B8] font-medium tracking-widest leading-none mt-0.5">
                  COMMERCE OS
                </span>
              </div>
            </a>

            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed max-w-sm">
              نظام تشغيل التجارة بالعمولة والدروبشيبينج في مصر. نوفر لك المنتجات الرابحة، تأكيد
              الطلبات بكول سنتر محترف، الشحن لكل المحافظات، والتحصيل وإيداع العمولات في محفظتك.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#151923] border border-[#1E2433] text-[11px] text-[#94A3B8]">
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                جميع الأنظمة اللوجستية والمالية تعمل بكفاءة 100%
              </span>
            </div>
          </div>

          {/* Column 1: Platform */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">المنصة</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#94A3B8]">
              <li>
                <a href="#hero" className="hover:text-white transition-colors">
                  الرئيسية
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  كتالوج المنتجات
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">
                  الفرق التشغيلي
                </a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-white transition-colors">
                  محاكي الأرباح
                </a>
              </li>
              <li>
                <a href="#control-center" className="hover:text-white transition-colors">
                  غرفة التحكم
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Company */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">الشركة</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#94A3B8]">
              <li>
                <a href="#hero" className="hover:text-white transition-colors">
                  عن Levora
                </a>
              </li>
              <li>
                <a href="#operations" className="hover:text-white transition-colors">
                  البنية التشغيلية
                </a>
              </li>
              <li>
                <a href="#order-journey" className="hover:text-white transition-colors">
                  مسار دورة الطلب
                </a>
              </li>
              <li>
                <a href="#hero" className="hover:text-white transition-colors">
                  انضم كمسوق
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Support */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">الدعم والشفافية</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#94A3B8]">
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  الأسئلة الشائعة
                </a>
              </li>
              <li>
                <a href="#hero" className="hover:text-white transition-colors">
                  شروط الاستخدام
                </a>
              </li>
              <li>
                <a href="#hero" className="hover:text-white transition-colors">
                  سياسة الخصوصية
                </a>
              </li>
              <li>
                <a href="#hero" className="hover:text-white transition-colors">
                  سياسة المدفوعات والسحب
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#64748B] gap-4">
          <div>
            © {new Date().getFullYear()} Levora Inc. جميع الحقوق محفوظة لمنظومة ليفورا مصر.
          </div>
          <div className="flex items-center gap-4 text-[#94A3B8]">
            <span>التجارة بالعمولة بأعلى عائد وأسرع تحصيل</span>
            <span>•</span>
            <span className="text-[#0D9488] font-mono">v2.0 Standalone</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
