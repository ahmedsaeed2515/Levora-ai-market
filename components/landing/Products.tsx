"use client";

import React, { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  CheckIcon,
  ArrowLeftIcon,
  XIcon,
  StarIcon,
  TruckIcon,
  HeadphonesIllustration,
  WatchIllustration,
  FoodProcessorIllustration,
  StylerIllustration,
} from "@/components/ui/Icons";

interface Product {
  id: number;
  name: string;
  category: string;
  illustration: React.ReactNode;
  wholesalePrice: number;
  suggestedPrice: number;
  commission: number;
  stock: number;
  rating: number;
  deliveryRate: string;
  features: string[];
  description: string;
  marketingTip: string;
}

export function Products() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const products: Product[] = [
    {
      id: 1,
      name: "سماعة لاسلكية عازلة للضوضاء ANC Pro",
      category: "إلكترونيات واكسسوارات",
      illustration: <HeadphonesIllustration className="w-24 h-24" />,
      wholesalePrice: 420,
      suggestedPrice: 699,
      commission: 214,
      stock: 1450,
      rating: 4.9,
      deliveryRate: "89% تسليم ناجح",
      features: [
        "عزل ضوضاء هجين نشط Hybrid ANC",
        "بطارية تدوم حتى 36 ساعة تشغيل متواصل",
        "ميكروفون مزدوج للمكالمات النقية",
        "ضمان استبدال فوري 14 يومًا",
      ],
      description:
        "المنتج الأكثر طلباً في السوق حالياً. فحص جودة صارم ومخزون متجدد باستمرار في مخازن القاهرة والإسكندرية.",
      marketingTip: "أفضل زاوية تسويقية: التركيز على عزل الصوت ونقاء المكالمات للطلبة والموظفين.",
    },
    {
      id: 2,
      name: "ساعة ذكية رياضية Ultra Amoled",
      category: "إلكترونيات واكسسوارات",
      illustration: <WatchIllustration className="w-24 h-24" />,
      wholesalePrice: 580,
      suggestedPrice: 950,
      commission: 320,
      stock: 920,
      rating: 4.8,
      deliveryRate: "86% تسليم ناجح",
      features: [
        "شاشة Amoled عالية السطوع تحت الشمس",
        "إجراء واستقبال المكالمات بالبلوتوث",
        "حساسات متطورة للنبض والأكسجين",
        "متوافقة مع iOS وأندرويد بالكامل",
      ],
      description:
        "تحقق معدلات تحويل قياسية في إعلانات تيك توك وفيسبوك. عمولة مجزية وهامش ربح ممتاز للمسوق.",
      marketingTip: "أفضل زاوية تسويقية: استعراض مظهرها الفاخر وإجراء مكالمة هاتفية حقيقية بالفيديو.",
    },
    {
      id: 3,
      name: "محضر ومفرمة طعام ستانلس 3 لتر",
      category: "المنزل والمطبخ",
      illustration: <FoodProcessorIllustration className="w-24 h-24" />,
      wholesalePrice: 310,
      suggestedPrice: 549,
      commission: 185,
      stock: 2100,
      rating: 4.9,
      deliveryRate: "93% تسليم ناجح",
      features: [
        "وعاء ستانلس ستيل قوي غير قابل للكسر",
        "محرك نحاسي فائق القوة 500 واط",
        "4 شفرات تيتانيوم حادة وسهلة التنظيف",
        "معدل تأكيد كول سنتر استثنائي 94%",
      ],
      description:
        "منتج أساسي لكل منزل مصري. إقبال واسع وتأكيد فوري من فريق الكول سنتر مع معدل تسليم قياسي.",
      marketingTip: "أفضل زاوية تسويقية: تجربة فرم اللحوم والخضار في 10 ثوانٍ بالفيديو.",
    },
    {
      id: 4,
      name: "مجفف ومصفف شعر احترافي 5 في 1",
      category: "العناية والجمال",
      illustration: <StylerIllustration className="w-24 h-24" />,
      wholesalePrice: 490,
      suggestedPrice: 850,
      commission: 295,
      stock: 1300,
      rating: 4.8,
      deliveryRate: "88% تسليم ناجح",
      features: [
        "5 رؤوس تبديل لتجفيف وفرد وتجعيد الشعر",
        "تقنية الأيونات السالبة لمنع الهيشان",
        "3 مستويات للحرارة وسرعة الهواء",
        "سلك دوار 360 درجة لسهولة الاستخدام",
      ],
      description:
        "منتج تريندي يحقق مبيعات قوية لفئة الفتيات والعرائس مع هامش ربح مرتفع وإقبال واسع على مدار العام.",
      marketingTip: "أفضل زاوية تسويقية: مقارنة سرعة تصفيف الشعر قبل وبعد في ثوانٍ.",
    },
  ];

  return (
    <section id="products" className="py-24 md:py-32 bg-[#FFFFFF] border-b border-[#E2E6EE]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl text-right">
            <span className="text-xs font-bold text-[#0D9488] uppercase tracking-wider block mb-2">
              كتالوج المنتجات الحصرية
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight">
              منتجات رابحة تبدأ تسويقها فورًا.
            </h2>
            <p className="text-base sm:text-lg text-[#475569] mt-4 leading-relaxed font-normal">
              جميع المنتجات مفحوصة الجودة، ومتوفرة بكميات ضخمة في مخازننا، وجاهزة للشحن والتسليم
              المباشر لعملائك.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Badge variant="teal" size="md">
              +1,200 منتج متاح بالمخازن
            </Badge>
          </div>
        </div>

        {/* 4 Studio Product Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="rounded-3xl border border-[#E2E6EE] hover:border-[#0D9488] transition-all duration-200 flex flex-col justify-between overflow-hidden group bg-white shadow-sm hover:shadow-xl"
            >
              {/* Product Visual Area */}
              <div className="relative bg-[#F8F9FB] p-6 flex items-center justify-center h-56 border-b border-[#E2E6EE] group-hover:bg-[#CCFBF1]/20 transition-colors">
                <div className="group-hover:scale-105 transition-transform duration-200">
                  {product.illustration}
                </div>

                <div className="absolute top-3 right-3">
                  <span className="text-[11px] font-semibold text-[#475569] bg-white px-2 py-0.5 rounded-md border border-[#E2E6EE]">
                    {product.category}
                  </span>
                </div>

                <div className="absolute top-3 left-3">
                  <span className="text-[10px] font-bold text-[#047857] bg-[#ECFDF5] px-2 py-0.5 rounded-full border border-[#10B981]/25">
                    متوفر بالمخزن
                  </span>
                </div>
              </div>

              {/* Product Details & Economics */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#94A3B8] mb-2">
                    <div className="flex items-center gap-1 text-[#B45309] font-bold">
                      <StarIcon className="w-3.5 h-3.5 fill-current text-[#F59E0B]" />
                      <span>{product.rating}</span>
                    </div>
                    <span className="text-[#047857] font-semibold">{product.deliveryRate}</span>
                  </div>

                  <h3 className="text-base font-bold text-[#0F172A] group-hover:text-[#0D9488] transition-colors leading-snug mb-4">
                    {product.name}
                  </h3>

                  {/* Financial Pricing Matrix */}
                  <div className="p-3 rounded-2xl bg-[#F8F9FB] border border-[#E2E6EE] space-y-1.5 mb-4">
                    <div className="flex items-center justify-between text-xs text-[#475569]">
                      <span>سعر البيع المقترح:</span>
                      <span className="font-bold text-[#0F172A] font-mono">
                        {product.suggestedPrice} ج.م
                      </span>
                    </div>

                    <div className="pt-1.5 border-t border-[#E2E6EE] flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0F172A]">عمولتك الصافية:</span>
                      <span className="text-xs font-black text-[#B45309] bg-[#FEF3C7] px-2 py-0.5 rounded-md border border-[#F59E0B]/30 font-mono">
                        +{product.commission} ج.م
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quick View Button */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedProduct(product)}
                  className="w-full justify-center group-hover:bg-[#0D9488] group-hover:text-white group-hover:border-[#0D9488] text-xs font-bold"
                  icon={<ArrowLeftIcon className="w-3.5 h-3.5" />}
                  iconPosition="left"
                >
                  تفاصيل المنتج والمواصفات
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Product Quick View Drawer Modal */}
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <div className="relative w-full max-w-lg bg-white rounded-3xl border border-[#E2E6EE] shadow-2xl p-6 sm:p-8 text-right max-h-[90vh] overflow-y-auto">
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 left-4 p-2 text-[#94A3B8] hover:text-[#0F172A] hover:bg-[#F8F9FB] rounded-xl transition-colors cursor-pointer"
                aria-label="إغلاق"
              >
                <XIcon className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-2xl bg-[#08090D] flex items-center justify-center shrink-0 border border-[#1E2433]">
                  {selectedProduct.illustration}
                </div>
                <div>
                  <Badge variant="teal" size="sm">
                    {selectedProduct.category}
                  </Badge>
                  <h3 className="text-lg font-bold text-[#0F172A] mt-1">
                    {selectedProduct.name}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-[#475569] leading-relaxed mb-4">
                {selectedProduct.description}
              </p>

              {/* Marketing Angle Banner */}
              <div className="p-3.5 rounded-2xl bg-[#CCFBF1]/40 border border-[#0D9488]/30 text-xs text-[#0F766E] mb-5 leading-relaxed">
                <strong>💡 نصيحة تسويقية:</strong> {selectedProduct.marketingTip}
              </div>

              <div className="grid grid-cols-2 gap-3 p-4 bg-[#F8F9FB] rounded-2xl border border-[#E2E6EE] mb-5 text-center">
                <div>
                  <div className="text-xs text-[#94A3B8]">سعر البيع المقترح</div>
                  <div className="text-base font-bold font-mono text-[#0F172A] mt-0.5">
                    {selectedProduct.suggestedPrice} ج.م
                  </div>
                </div>
                <div className="bg-[#FEF3C7] rounded-xl p-2 border border-[#F59E0B]/30">
                  <div className="text-xs text-[#B45309] font-bold">عمولتك الصافية لكل أوردر</div>
                  <div className="text-lg font-black font-mono text-[#B45309] mt-0.5">
                    +{selectedProduct.commission} ج.م
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-2.5">
                  المواصفات والضمانات:
                </h4>
                <div className="space-y-1.5">
                  {selectedProduct.features.map((feat, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 text-xs text-[#475569] bg-[#F8F9FB] p-2.5 rounded-xl border border-[#E2E6EE]"
                    >
                      <CheckIcon className="w-3.5 h-3.5 text-[#0D9488] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#E2E6EE]">
                <div className="flex items-center gap-2 text-xs text-[#475569]">
                  <TruckIcon className="w-4 h-4 text-[#0D9488]" />
                  <span>شحن لكل المحافظات خلال 24-48 ساعة</span>
                </div>
                <Button
                  variant="teal"
                  size="md"
                  onClick={() => setSelectedProduct(null)}
                  className="font-bold text-xs"
                >
                  ابدأ البيع مجانًا
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
