"use client";

import React, { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { WalletIcon, CheckIcon, ShieldCheckIcon, SparklesIcon } from "@/components/ui/Icons";

export function Wallet() {
  const [payoutSuccess, setPayoutSuccess] = useState<boolean>(false);

  const breakdown = [
    { label: "سعر بيع المنتج للعميل", amount: "699 ج.م", isPlus: true },
    { label: "سعر الجملة والتوريد", amount: "- 420 ج.م", isMinus: true },
    { label: "مصاريف الشحن والتوصيل", amount: "- 65 ج.م", isMinus: true },
    { label: "عمولتك الصافية في المحفظة", amount: "+ 214 ج.م", isNet: true },
  ];

  const handleSimulatePayout = () => {
    setPayoutSuccess(true);
    setTimeout(() => {
      setPayoutSuccess(false);
    }, 4000);
  };

  return (
    <section id="wallet" className="py-24 md:py-32 bg-white dark:bg-[#08090E] border-b border-[#E2E8F0] dark:border-[#1E2638] transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <Badge variant="gold" size="md" className="mb-4">
            الشفافية المالية المباشرة
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-tight mb-5">
            كل جنيه واضح بدون أي خصومات خفية.
          </h2>
          <p className="text-base sm:text-lg text-[#475569] dark:text-[#94A3B8] leading-relaxed">
            السيولة وسرعة السحب هي شريان نمو تجارتك. مع Levora، كل مليم محسوب بدقة متناهية وتصلك
            أرباحك الصافية أسبوعياً بدون تأخير.
          </p>
        </div>

        {/* 2 Column Financial Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          {/* Right: Balances Overview */}
          <div className="p-7 sm:p-8 rounded-3xl bg-[#F8FAFC] dark:bg-[#0E121B] border border-[#E2E8F0] dark:border-white/[0.08] flex flex-col justify-between shadow-sm dark:shadow-xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0] dark:border-white/[0.08] mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#CCFBF1]/50 dark:bg-[#141926] border border-[#0D9488]/20 flex items-center justify-center text-[#0D9488]">
                    <WalletIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0F172A] dark:text-white">محفظة أرباح المسوق</h3>
                    <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">سحب أسبوعي منتظم كل خميس</span>
                  </div>
                </div>
                <Badge variant="emerald" size="sm">
                  مفعل وجاهز للسحب
                </Badge>
              </div>

              <div className="space-y-3.5 mb-6">
                <div className="p-4 rounded-2xl bg-white dark:bg-[#141926] border border-[#E2E8F0] dark:border-white/[0.08] flex items-center justify-between shadow-xs">
                  <div>
                    <div className="text-xs text-[#475569] dark:text-[#94A3B8] font-medium">الرصيد المتاح للسحب الفوري</div>
                    <div className="text-2xl font-black text-[#0F172A] dark:text-white font-mono tabular-nums mt-0.5">
                      12,250 <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">ج.م</span>
                    </div>
                  </div>
                  <Button
                    variant="teal"
                    size="sm"
                    onClick={handleSimulatePayout}
                    className="!py-2 !px-3.5 font-bold !text-xs shadow-sm"
                  >
                    تجربة طلب سحب
                  </Button>
                </div>

                {payoutSuccess && (
                  <div className="p-3.5 rounded-2xl bg-[#ECFDF5] dark:bg-[#065F46]/30 border border-[#10B981]/30 text-xs text-[#065F46] dark:text-[#A7F3D0] flex items-center gap-2 animate-fadeIn font-bold">
                    <SparklesIcon className="w-4 h-4 text-[#10B981] shrink-0" />
                    <span>تم إرسال طلب السحب بنجاح! يتم التحويل لحظياً عبر شبكة InstaPay.</span>
                  </div>
                )}

                <div className="p-4 rounded-2xl bg-white dark:bg-[#141926] border border-[#E2E8F0] dark:border-white/[0.08] flex items-center justify-between shadow-xs">
                  <div>
                    <div className="text-xs text-[#475569] dark:text-[#94A3B8] font-medium">قيد التسليم (مع مناديب الشحن)</div>
                    <div className="text-xl font-bold text-[#475569] dark:text-[#CBD5E1] font-mono tabular-nums mt-0.5">
                      2,480 <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">ج.م</span>
                    </div>
                  </div>
                  <span className="text-xs text-[#0D9488] dark:text-[#5EEAD4] font-bold bg-[#CCFBF1]/50 dark:bg-[#0D9488]/20 px-2 py-0.5 rounded-lg border border-[#0D9488]/20">
                    12 طلب
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-[#FEF3C7] dark:bg-[#F59E0B]/15 border border-[#F59E0B]/30 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-[#92400E] dark:text-[#FCD34D] font-bold">الدفعة القادمة المجدولة</div>
                    <div className="text-xl font-black text-[#92400E] dark:text-[#F59E0B] font-mono tabular-nums mt-0.5">
                      18,340 <span className="text-xs text-[#92400E] dark:text-[#F59E0B]">ج.م</span>
                    </div>
                  </div>
                  <span className="text-xs font-black text-[#92400E] dark:text-[#FCD34D]">الخميس القادم</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E8F0] dark:border-white/[0.08] space-y-2 text-xs text-[#475569] dark:text-[#94A3B8] font-medium">
              <div className="flex items-center gap-2">
                <CheckIcon className="w-3.5 h-3.5 text-[#0D9488]" />
                <span>تحويل فوري ومباشر عبر شبكة المدفوعات اللحظية InstaPay</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckIcon className="w-3.5 h-3.5 text-[#0D9488]" />
                <span>سحب على فودافون كاش، أورنج كاش، اتصالات كاش، وWE Pay</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckIcon className="w-3.5 h-3.5 text-[#0D9488]" />
                <span>تحويل بنكي مباشر لجميع البنوك المصرية (CIB, QNB, الأهلي, مصر)</span>
              </div>
            </div>
          </div>

          {/* Left: Single Order Breakdown */}
          <div className="p-7 sm:p-8 rounded-3xl bg-[#F8FAFC] dark:bg-[#0E121B] border border-[#E2E8F0] dark:border-white/[0.08] flex flex-col justify-between shadow-sm dark:shadow-xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0] dark:border-white/[0.08] mb-6">
                <div>
                  <h3 className="text-base font-bold text-[#0F172A] dark:text-white">حسبة الأوردر الواحد بدقة</h3>
                  <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">مثال حقيقي لطلب سماعة ANC Pro</span>
                </div>
                <Badge variant="neutral" size="sm">
                  طلب #1842
                </Badge>
              </div>

              <div className="space-y-3 mb-6">
                {breakdown.map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-2xl border flex items-center justify-between ${
                      item.isNet
                        ? "bg-[#FEF3C7] dark:bg-[#F59E0B]/15 border-[#F59E0B]/40 shadow-xs"
                        : "bg-white dark:bg-[#141926] border-[#E2E8F0] dark:border-white/[0.08] shadow-xs"
                    }`}
                  >
                    <span
                      className={`text-sm ${
                        item.isNet ? "font-black text-[#92400E] dark:text-[#F59E0B]" : "font-bold text-[#0F172A] dark:text-white"
                      }`}
                    >
                      {item.label}
                    </span>
                    <span
                      className={`font-mono tabular-nums ${
                        item.isNet
                          ? "font-black text-[#92400E] dark:text-[#F59E0B] text-base"
                          : item.isMinus
                          ? "text-[#DC2626] font-bold text-sm"
                          : "font-bold text-[#0F172A] dark:text-white text-sm"
                      }`}
                    >
                      {item.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E8F0] dark:border-white/[0.08] flex items-start gap-2.5 text-xs text-[#475569] dark:text-[#94A3B8]">
              <ShieldCheckIcon className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
              <p>
                <strong>حماية كاملة 100%:</strong> لا توجد أي مصاريف إدارية خفية أو خصومات مفاجئة.
                أرباحك المؤكدة مضمونة وتتحول بالكامل.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
