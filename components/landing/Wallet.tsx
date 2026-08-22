import React from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { WalletIcon, CheckIcon, ShieldCheckIcon } from "@/components/ui/Icons";

export function Wallet() {
  const breakdown = [
    { label: "سعر بيع المنتج للعميل", amount: "699 ج.م", isPlus: true },
    { label: "سعر الجملة والتوريد", amount: "- 420 ج.م", isMinus: true },
    { label: "مصاريف الشحن والتوصيل", amount: "- 65 ج.م", isMinus: true },
    { label: "عمولتك الصافية في المحفظة", amount: "+ 214 ج.م", isNet: true },
  ];

  return (
    <section className="py-24 md:py-32 bg-[#FFFFFF] border-b border-[#E2E5EC]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <Badge variant="gold" size="md" className="mb-4">
            الشفافية المالية
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B0D12] tracking-tight leading-tight mb-5">
            كل جنيه واضح بدون خصومات خفية.
          </h2>
          <p className="text-base sm:text-lg text-[#4E5666] leading-relaxed">
            السيولة وسرعة السحب هي أساس نموك. مع Levora، كل مليم محسوب بدقة وتصلك أرباحك في مواعيدها
            المحددة بدون تأخير.
          </p>
        </div>

        {/* 2 Column Financial Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          {/* Right: Balances Overview */}
          <div className="p-7 rounded-2xl bg-[#F7F8FA] border border-[#E2E5EC] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E2E5EC] mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[#EEF2FE] flex items-center justify-center text-[#2B54E8]">
                    <WalletIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0B0D12]">محفظة الأرباح</h3>
                    <span className="text-xs text-[#8A94A6]">سحب أسبوعي منتظم</span>
                  </div>
                </div>
                <Badge variant="emerald" size="sm">
                  مفعل ونشط
                </Badge>
              </div>

              <div className="space-y-3.5 mb-6">
                <div className="p-4 rounded-xl bg-white border border-[#E2E5EC] flex items-center justify-between shadow-card">
                  <div>
                    <div className="text-xs text-[#4E5666]">الرصيد المتاح للسحب الفوري</div>
                    <div className="text-2xl font-bold text-[#0B0D12] font-mono mt-0.5">
                      12,250 <span className="text-xs text-[#8A94A6]">ج.م</span>
                    </div>
                  </div>
                  <Button variant="cobalt" size="sm" className="!py-1.5 !px-3 font-semibold !text-xs">
                    طلب سحب
                  </Button>
                </div>

                <div className="p-4 rounded-xl bg-white border border-[#E2E5EC] flex items-center justify-between shadow-card">
                  <div>
                    <div className="text-xs text-[#4E5666]">قيد التسليم (مع المناديب)</div>
                    <div className="text-xl font-bold text-[#4E5666] font-mono mt-0.5">
                      2,480 <span className="text-xs text-[#8A94A6]">ج.م</span>
                    </div>
                  </div>
                  <span className="text-xs text-[#2B54E8] font-medium bg-[#EEF2FE] px-2 py-0.5 rounded">
                    12 طلب
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-[#FEF3C7] border border-[#F59E0B]/30 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-[#B45309] font-medium">الدفعة القادمة</div>
                    <div className="text-xl font-black text-[#B45309] font-mono mt-0.5">
                      18,340 <span className="text-xs text-[#B45309]">ج.م</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#B45309]">الخميس القادم</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E5EC] space-y-1.5 text-xs text-[#4E5666]">
              <div className="flex items-center gap-1.5">
                <CheckIcon className="w-3.5 h-3.5 text-[#047857]" />
                <span>تحويل فوري عبر انستاباي InstaPay</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckIcon className="w-3.5 h-3.5 text-[#047857]" />
                <span>سحب على فودافون كاش وكافة المحافظ الإلكترونية</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckIcon className="w-3.5 h-3.5 text-[#047857]" />
                <span>تحويل بنكي مباشر لجميع البنوك المصرية</span>
              </div>
            </div>
          </div>

          {/* Left: Single Order Breakdown */}
          <div className="p-7 rounded-2xl bg-[#F7F8FA] border border-[#E2E5EC] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E2E5EC] mb-6">
                <div>
                  <h3 className="text-base font-bold text-[#0B0D12]">حسبة الأوردر الواحد</h3>
                  <span className="text-xs text-[#8A94A6]">مثال حقيقي لطلب سماعة Soundcore</span>
                </div>
                <Badge variant="neutral" size="sm">
                  طلب #1842
                </Badge>
              </div>

              <div className="space-y-3 mb-6">
                {breakdown.map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-xl border flex items-center justify-between ${
                      item.isNet
                        ? "bg-[#FEF3C7] border-[#F59E0B]/40"
                        : "bg-white border-[#E2E5EC] shadow-card"
                    }`}
                  >
                    <span
                      className={`text-sm ${
                        item.isNet ? "font-bold text-[#B45309]" : "font-medium text-[#0B0D12]"
                      }`}
                    >
                      {item.label}
                    </span>
                    <span
                      className={`font-mono ${
                        item.isNet
                          ? "font-black text-[#B45309] text-base"
                          : item.isMinus
                          ? "text-[#DC2626] font-semibold text-sm"
                          : "font-bold text-[#0B0D12] text-sm"
                      }`}
                    >
                      {item.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E5EC] flex items-start gap-2.5 text-xs text-[#4E5666]">
              <ShieldCheckIcon className="w-4 h-4 text-[#2B54E8] shrink-0 mt-0.5" />
              <p>
                <strong>حماية كاملة:</strong> لا توجد أي مصاريف إدارية أو رسوم خفية تخصم من أرباحك
                المؤكدة.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
