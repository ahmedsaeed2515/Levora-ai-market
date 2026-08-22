"use client";

import React, { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  SparklesIcon,
  CheckIcon,
  ArrowLeftIcon,
  XIcon,
  StarIcon,
  TruckIcon,
  ShieldCheckIcon,
} from "@/components/ui/Icons";

interface Product {
  id: number;
  name: string;
  category: string;
  image: string;
  wholesalePrice: number;
  suggestedPrice: number;
  commission: number;
  stock: number;
  rating: number;
  ordersCount: number;
  features: string[];
  description: string;
}

export function Products() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const products: Product[] = [
    {
      id: 1,
      name: "سماعة لاسلكية عازلة للضوضاء Pro",
      category: "إلكترونيات",
      image: "🎧",
      wholesalePrice: 420,
      suggestedPrice: 699,
      commission: 279,
      stock: 1450,
      rating: 4.9,
      ordersCount: 840,
      features: [
        "عزل ضوضاء هجين نشط ANC",
        "بطارية تدوم حتى 36 ساعة",
        "مقاومة لرذاذ الماء IPX5",
        "ميكروفون مزدوج للمكالمات النقية",
      ],
      description:
        "من أفضل المنتجات مبيعاً بمعدل تسليم يتجاوز 88%. طلب عالٍ في جميع المحافظات وهامش ربح ممتاز للمسوق.",
    },
    {
      id: 2,
      name: "ساعة ذكية رياضية Ultra Amoled",
      category: "إلكترونيات",
      image: "⌚",
      wholesalePrice: 580,
      suggestedPrice: 990,
      commission: 410,
      stock: 920,
      rating: 4.8,
      ordersCount: 1120,
      features: [
        "شاشة Amoled عالية السطوع تحت الشمس",
        "متابعة دقات القلب والأكسجين والنوم",
        "إجراء واستقبال المكالمات بالبلوتوث",
        "أكثر من 100 وضع رياضي",
      ],
      description:
        "منتج تريندي يحقق معدلات تحويل قياسية في إعلانات تيك توك وفيسبوك. يأتي مع ضمان استبدال مجاني.",
    },
    {
      id: 3,
      name: "مفرمة ومحضر طعام متعدد الاستخدام 3 لتر",
      category: "المنزل والمطبخ",
      image: "🥣",
      wholesalePrice: 310,
      suggestedPrice: 549,
      commission: 239,
      stock: 2100,
      rating: 4.9,
      ordersCount: 1650,
      features: [
        "وعاء ستانلس ستيل غير قابل للكسر",
        "محرك نحاسي قوي 500 واط",
        "4 شفرات حادة من التيتانيوم",
        "سرعتان للفرم والتقطيع الناعم والخشن",
      ],
      description:
        "المنتج الأكثر طلباً لربات البيوت. فيديوهات تسويقية جاهزة ومعدل تأكيد كول سنتر 93%.",
    },
    {
      id: 4,
      name: "مجفف ومصفف شعر احترافي 5 في 1",
      category: "العناية والجمال",
      image: "💇‍♀️",
      wholesalePrice: 490,
      suggestedPrice: 850,
      commission: 360,
      stock: 1300,
      rating: 4.7,
      ordersCount: 980,
      features: [
        "5 رؤوس تبديل لتجفيف وفرد وتجعيد الشعر",
        "تقنية الأيونات السالبة لمنع الهيشان",
        "3 مستويات للحرارة وسرعة الهواء",
        "سلك دوار 360 درجة لسهولة الحركة",
      ],
      description:
        "منتج مميز لجمهور الفتيات والعرائس. جاذبية بصرية عالية في الفيديوهات الإعلانية وعمولة مرتفعة.",
    },
  ];

  return (
    <section id="products" className="py-24 md:py-32 bg-[#FFFFFF] relative border-b border-[#E4E7EC]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl text-right">
            <Badge variant="cobalt" size="md" className="mb-4">
              كتالوج المنتجات الحصري
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111318] tracking-tight">
              منتجات جاهزة تبدأ تسوّقها اليوم.
            </h2>
            <p className="text-base sm:text-lg text-[#626A78] mt-4 leading-relaxed">
              منتجات تم اختبار جودتها وفحص إقبالها في السوق. نضمن لك توفر المخزون المستمر وسرعة
              الشحن وخدمة ما بعد البيع.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="gold" size="md" className="!font-bold">
              +1,200 منتج نشط في الكتالوج
            </Badge>
          </div>
        </div>

        {/* 4 Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="rounded-2xl bg-[#FFFFFF] border border-[#E4E7EC] hover:border-[#315CF5]/40 transition-all duration-300 hover:shadow-xl hover:shadow-black/5 flex flex-col justify-between overflow-hidden group"
            >
              {/* Product Visual Top */}
              <div className="relative bg-[#F6F7F9] p-8 flex items-center justify-center h-56 border-b border-[#E4E7EC] group-hover:bg-[#EEF2FF]/30 transition-colors">
                <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
                  {product.image}
                </span>

                {/* Top badges */}
                <div className="absolute top-3 right-3">
                  <span className="text-[11px] font-semibold text-[#626A78] bg-white px-2 py-1 rounded-md border border-[#E4E7EC] shadow-2xs">
                    {product.category}
                  </span>
                </div>

                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#10B981] bg-[#ECFDF5] px-2 py-0.5 rounded-full border border-[#10B981]/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    متوفر بالمخزن
                  </span>
                </div>
              </div>

              {/* Product Info Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 text-xs text-[#B78103] mb-1.5 font-medium">
                    <StarIcon className="w-3.5 h-3.5 fill-current text-[#F2C94C]" />
                    <span>{product.rating}</span>
                    <span className="text-[#9CA3AF]">({product.ordersCount} طلب)</span>
                  </div>

                  <h3 className="text-base font-bold text-[#111318] group-hover:text-[#315CF5] transition-colors leading-snug mb-4">
                    {product.name}
                  </h3>

                  {/* Pricing Breakdown Grid */}
                  <div className="bg-[#F9FAFB] p-3 rounded-xl border border-[#E4E7EC]/70 space-y-2 mb-4">
                    <div className="flex items-center justify-between text-xs text-[#626A78]">
                      <span>سعر الجملة:</span>
                      <span className="font-medium font-mono">{product.wholesalePrice} ج.م</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-[#626A78]">
                      <span>البيع المقترح:</span>
                      <span className="font-medium font-mono text-[#111318]">
                        {product.suggestedPrice} ج.م
                      </span>
                    </div>

                    {/* Gold Commission Highlight */}
                    <div className="pt-2 border-t border-[#E4E7EC] flex items-center justify-between">
                      <span className="text-xs font-bold text-[#111318]">عمولتك لكل طلب:</span>
                      <span className="text-sm font-extrabold text-[#B78103] bg-[#FEF8E7] px-2 py-0.5 rounded-md border border-[#F2C94C]/40 font-mono">
                        +{product.commission} ج.م
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Action CTA */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedProduct(product)}
                  className="w-full justify-center group-hover:bg-[#315CF5] group-hover:text-white group-hover:border-[#315CF5] transition-all"
                  icon={<ArrowLeftIcon className="w-4 h-4" />}
                  iconPosition="left"
                >
                  عرض تفاصيل المنتج
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Product Details Modal Dialog */}
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="relative w-full max-w-xl bg-white rounded-2xl border border-[#E4E7EC] shadow-2xl p-6 sm:p-8 text-right max-h-[90vh] overflow-y-auto">
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 left-4 p-2 text-[#626A78] hover:text-[#111318] hover:bg-[#F6F7F9] rounded-lg transition-colors"
                aria-label="إغلاق"
              >
                <XIcon className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">{selectedProduct.image}</span>
                <div>
                  <Badge variant="cobalt" size="sm">
                    {selectedProduct.category}
                  </Badge>
                  <h3 className="text-xl font-bold text-[#111318] mt-1">
                    {selectedProduct.name}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-[#626A78] leading-relaxed mb-6">
                {selectedProduct.description}
              </p>

              <div className="grid grid-cols-3 gap-3 p-4 bg-[#F6F7F9] rounded-xl border border-[#E4E7EC] mb-6 text-center">
                <div>
                  <div className="text-xs text-[#626A78]">سعر الجملة</div>
                  <div className="text-base font-bold font-mono text-[#111318] mt-0.5">
                    {selectedProduct.wholesalePrice} ج.م
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#626A78]">سعر البيع المقترح</div>
                  <div className="text-base font-bold font-mono text-[#111318] mt-0.5">
                    {selectedProduct.suggestedPrice} ج.م
                  </div>
                </div>
                <div className="bg-[#FEF8E7] rounded-lg p-1 border border-[#F2C94C]/40">
                  <div className="text-xs text-[#B78103] font-semibold">عمولتك الصافية</div>
                  <div className="text-base font-extrabold font-mono text-[#B78103] mt-0.5">
                    +{selectedProduct.commission} ج.م
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#111318] mb-3">
                  أبرز المواصفات الفنية:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedProduct.features.map((feat, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 text-xs text-[#626A78] bg-[#F9FAFB] p-2 rounded-lg border border-[#E4E7EC]/60"
                    >
                      <CheckIcon className="w-4 h-4 text-[#10B981] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#E4E7EC]">
                <div className="flex items-center gap-2 text-xs text-[#626A78]">
                  <TruckIcon className="w-4 h-4 text-[#315CF5]" />
                  <span>تأكيد وشحن فوري لكل المحافظات</span>
                </div>
                <Button
                  variant="cobalt"
                  size="md"
                  onClick={() => setSelectedProduct(null)}
                  className="font-bold"
                >
                  ابدأ تسويق المنتج الآن
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
