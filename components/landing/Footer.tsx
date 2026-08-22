import React from "react";

export function Footer() {
  return (
    <footer className="bg-[#090A0D] text-white border-t border-[#252932] pt-16 pb-12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-[#252932]">
          {/* Brand Info Column */}
          <div className="col-span-2 space-y-4">
            <a href="#hero" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#315CF5] to-[#1E3EB8] flex items-center justify-center text-white font-bold text-base shadow-md shadow-[#315CF5]/20">
                L
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold tracking-wider text-xl font-mono leading-none">
                  LEVORA
                </span>
                <span className="text-[10px] text-[#626A78] font-medium tracking-widest leading-none mt-0.5">
                  OPERATING SYSTEM
                </span>
              </div>
            </a>

            <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed max-w-sm">
              منصة تشغيل التجارة بالعمولة الرائدة. نوفر لك المنتجات، إدارة المخزون، تأكيد الطلبات،
              والشحن السريع، لتتفرغ أنت للتسويق وتحقيق أعلى أرباح.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#161922] border border-[#252932] text-[11px] text-[#9CA3AF]">
                <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                جميع الأنظمة تعمل بكفاءة 100%
              </span>
            </div>
          </div>

          {/* Column 1: Platform */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">المنصة</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#9CA3AF]">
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
                  كيف تعمل Levora
                </a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-white transition-colors">
                  حاسبة الأرباح
                </a>
              </li>
              <li>
                <a href="#control-center" className="hover:text-white transition-colors">
                  لوحة التحكم
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Company */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">الشركة</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#9CA3AF]">
              <li>
                <a href="#hero" className="hover:text-white transition-colors">
                  عن المنصة
                </a>
              </li>
              <li>
                <a href="#operations" className="hover:text-white transition-colors">
                  البنية التشغيلية
                </a>
              </li>
              <li>
                <a href="#hero" className="hover:text-white transition-colors">
                  شركاء التوريد
                </a>
              </li>
              <li>
                <a href="#hero" className="hover:text-white transition-colors">
                  تواصل معنا
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Support */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">الدعم والخصوصية</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#9CA3AF]">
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
                  سياسة المدفوعات
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#626A78] gap-4">
          <div>
            © {new Date().getFullYear()} Levora Inc. جميع الحقوق محفوظة لمنصة ليفورا.
          </div>
          <div className="flex items-center gap-4 text-[#9CA3AF]">
            <span>التجارة بالعمولة أصبحت أسهل</span>
            <span>•</span>
            <span className="text-[#315CF5] font-mono">v2.0 Standalone</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
