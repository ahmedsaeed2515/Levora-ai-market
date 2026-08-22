"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  CheckIcon,
  ArrowLeftIcon,
  XIcon,
  StarIcon,
  TruckIcon,
} from "@/components/ui/Icons";

interface Product {
  id: number;
  name: string;
  category: string;
  categoryKey: string;
  imageUrl: string;
  imageAlt: string;
  wholesalePrice: number;
  suggestedPrice: number;
  commission: number;
  marginPercent: number;
  stock: number;
  rating: number;
  deliveryRate: string;
  features: string[];
  description: string;
  marketingTip: string;
  targetAudience: string;
}

export function Products() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [simulatedQuantity, setSimulatedQuantity] = useState<number>(10);

  const categories = [
    { key: "all", label: "جميع المنتجات (1,200+)" },
    { key: "electronics", label: "إلكترونيات واكسسوارات" },
    { key: "home", label: "المنزل والمطبخ" },
    { key: "beauty", label: "العناية والجمال" },
  ];

  const products: Product[] = [
    {
      id: 1,
      name: "سماعة لاسلكية عازلة للضوضاء ANC Pro",
      category: "إلكترونيات واكسسوارات",
      categoryKey: "electronics",
      imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
      imageAlt: "سماعة عازلة ANC Pro لاسلكية احترافية",
      wholesalePrice: 420,
      suggestedPrice: 699,
      commission: 214,
      marginPercent: 31,
      stock: 1450,
      rating: 4.9,
      deliveryRate: "89% تسليم ناجح",
      targetAudience: "الشباب والطلبة والموظفون (18-35 سنة)",
      features: [
        "عزل ضوضاء هجين نشط Hybrid ANC",
        "بطارية تدوم حتى 36 ساعة تشغيل متواصل",
        "ميكروفون مزدوج للمكالمات النقية",
        "ضمان استبدال فوري 14 يومًا",
      ],
      description:
        "المنتج الأكثر طلباً في السوق حالياً. فحص جودة صارم ومخزون متجدد باستمرار في مخازن القاهرة والإسكندرية.",
      marketingTip: "أفضل زاوية تسويقية: التركيز على عزل الصوت التام أثناء المذاكرة والمواصلات ونقاء المكالمات.",
    },
    {
      id: 2,
      name: "ساعة ذكية رياضية Ultra Amoled",
      category: "إلكترونيات واكسسوارات",
      categoryKey: "electronics",
      imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
      imageAlt: "ساعة ذكية رياضية بشاشة Amoled",
      wholesalePrice: 580,
      suggestedPrice: 950,
      commission: 320,
      marginPercent: 34,
      stock: 920,
      rating: 4.8,
      deliveryRate: "86% تسليم ناجح",
      targetAudience: "الرجال والرياضيون والمهتمون بالمظهر العصري",
      features: [
        "شاشة Amoled عالية السطوع تحت الشمس",
        "إجراء واستقبال المكالمات بالبلوتوث",
        "حساسات متطورة للنبض والأكسجين",
        "متوافقة مع iOS وأندرويد بالكامل",
      ],
      description:
        "تحقق معدلات تحويل قياسية في إعلانات تيك توك وفيسبوك. عمولة مجزية وهامش ربح ممتاز للمسوق.",
      marketingTip: "أفضل زاوية تسويقية: استعراض مظهرها الفاخر وإجراء مكالمة هاتفية حقيقية بالفيديو لإظهار الميكروفون.",
    },
    {
      id: 3,
      name: "محضر ومفرمة طعام ستانلس 3 لتر",
      category: "المنزل والمطبخ",
      categoryKey: "home",
      imageUrl: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=800&auto=format&fit=crop&q=80",
      imageAlt: "محضر ومفرمة طعام ستانلس ستيل للمطبخ",
      wholesalePrice: 310,
      suggestedPrice: 549,
      commission: 185,
      marginPercent: 34,
      stock: 2100,
      rating: 4.9,
      deliveryRate: "93% تسليم ناجح",
      targetAudience: "ربات البيوت والمتزوجات الجدد ومحبو الطهي",
      features: [
        "وعاء ستانلس ستيل قوي غير قابل للكسر",
        "محرك نحاسي فائق القوة 500 واط",
        "4 شفرات تيتانيوم حادة وسهلة التنظيف",
        "معدل تأكيد كول سنتر استثنائي 94%",
      ],
      description:
        "منتج أساسي لكل منزل مصري. إقبال واسع وتأكيد فوري من فريق الكول سنتر مع معدل تسليم قياسي.",
      marketingTip: "أفضل زاوية تسويقية: تجربة فرم اللحوم والخضار في 10 ثوانٍ بمقارنة حية قبل وبعد.",
    },
    {
      id: 4,
      name: "مجفف ومصفف شعر احترافي 5 في 1",
      category: "العناية والجمال",
      categoryKey: "beauty",
      imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=80",
      imageAlt: "مجفف ومصفف شعر 5 في 1 احترافي",
      wholesalePrice: 490,
      suggestedPrice: 850,
      commission: 295,
      marginPercent: 35,
      stock: 1300,
      rating: 4.8,
      deliveryRate: "88% تسليم ناجح",
      targetAudience: "الفتيات، طالبات الجامعة، والعرائس",
      features: [
        "5 رؤوس تبديل لتجفيف وفرد وتجعيد الشعر",
        "تقنية الأيونات السالبة لمنع الهيشان",
        "3 مستويات للحرارة وسرعة الهواء",
        "سلك دوار 360 درجة لسهولة الاستخدام",
      ],
      description:
        "منتج تريندي يحقق مبيعات قوية لفئة الفتيات والعرائس مع هامش ربح مرتفع وإقبال واسع على مدار العام.",
      marketingTip: "أفضل زاوية تسويقية: فيديو استعراض تصفيف الشعر في دقائق مع التركيز على توفير وقت وفلوس الكوافير.",
    },
  ];

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.categoryKey === activeCategory);

  return (
    <section id="products" className="py-24 md:py-32 bg-[#F8FAFC] dark:bg-[#08090E] border-b border-[#E2E8F0] dark:border-[#1E2638] transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl text-right">
            <span className="text-xs font-bold text-[#0D9488] uppercase tracking-wider block mb-2">
              كتالوج المنتجات الحصرية
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              منتجات رابحة تبدأ تسويقها فورًا.
            </h2>
            <p className="text-base sm:text-lg text-[#475569] dark:text-[#94A3B8] mt-4 leading-relaxed font-normal">
              جميع المنتجات مفحوصة الجودة، ومتوفرة بكميات ضخمة في مخازننا، وجاهزة للشحن والتسليم
              المباشر لعملائك مع أعلى هوامش ربح في السوق.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Badge variant="teal" size="md">
              +1,200 منتج متاح بالمخازن
            </Badge>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-[#E2E8F0] dark:border-[#1E2638]">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setActiveCategory(cat.key)}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer ${
                activeCategory === cat.key
                  ? "bg-[#0D9488] text-white shadow-md shadow-[#0D9488]/20"
                  : "bg-white dark:bg-[#0E121B] text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white hover:bg-[#F1F5F9] dark:hover:bg-[#141926] border border-[#E2E8F0] dark:border-[#1E2638]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Studio Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="rounded-3xl border border-[#E2E8F0] dark:border-[#1E2638] hover:border-[#0D9488] dark:hover:border-[#0D9488] transition-all duration-200 flex flex-col justify-between overflow-hidden group bg-white dark:bg-[#0E121B] shadow-sm hover:shadow-xl"
            >
              {/* Product Real Image Visual Area */}
              <div className="relative bg-[#F1F5F9] dark:bg-[#141926] h-60 overflow-hidden border-b border-[#E2E8F0] dark:border-[#1E2638]">
                <Image
                  src={product.imageUrl}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

                <div className="absolute top-3 right-3">
                  <span className="text-[11px] font-bold text-[#0F172A] bg-white/95 dark:bg-[#08090E]/95 dark:text-[#E2E8F0] px-2.5 py-1 rounded-lg border border-black/10 dark:border-white/10 shadow-xs backdrop-blur-md">
                    {product.category}
                  </span>
                </div>

                <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-[#ECFDF5]/95 dark:bg-[#065F46]/90 px-2.5 py-1 rounded-full border border-[#10B981]/30 backdrop-blur-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                  <span className="text-[10px] font-bold text-[#065F46] dark:text-[#A7F3D0]">
                    {product.stock} قطعة بالمخزن
                  </span>
                </div>
              </div>

              {/* Product Details & Economics */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#94A3B8] mb-2">
                    <div className="flex items-center gap-1 text-[#B45309] dark:text-[#F59E0B] font-bold">
                      <StarIcon className="w-3.5 h-3.5 fill-current text-[#F59E0B]" />
                      <span>{product.rating}</span>
                    </div>
                    <span className="text-[#059669] dark:text-[#10B981] font-bold">{product.deliveryRate}</span>
                  </div>

                  <h3 className="text-base font-bold text-[#0F172A] dark:text-white group-hover:text-[#0D9488] transition-colors leading-snug mb-4">
                    {product.name}
                  </h3>

                  {/* Financial Pricing Matrix */}
                  <div className="p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[#141926] border border-[#E2E8F0] dark:border-[#1E2638] space-y-1.5 mb-4">
                    <div className="flex items-center justify-between text-xs text-[#475569] dark:text-[#94A3B8]">
                      <span>سعر البيع المقترح:</span>
                      <span className="font-bold text-[#0F172A] dark:text-white font-mono">
                        {product.suggestedPrice} ج.م
                      </span>
                    </div>

                    <div className="pt-1.5 border-t border-[#E2E8F0] dark:border-[#1E2638] flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0F172A] dark:text-[#E2E8F0]">عمولتك الصافية:</span>
                      <span className="text-xs font-black text-[#92400E] dark:text-[#F59E0B] bg-[#FEF3C7] dark:bg-[#F59E0B]/15 px-2.5 py-0.5 rounded-md border border-[#F59E0B]/30 font-mono">
                        +{product.commission} ج.م ({product.marginPercent}%)
                      </span>
                    </div>
                  </div>
                </div>

                {/* High Contrast Crystal-Clear Button */}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProduct(product);
                    setSimulatedQuantity(10);
                  }}
                  className="w-full py-2.5 px-4 rounded-xl font-bold text-xs transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer bg-[#0F172A] text-white hover:bg-[#0D9488] dark:bg-[#1E2638] dark:text-[#F8FAFC] dark:hover:bg-[#0D9488] dark:hover:text-white border border-[#334155] dark:border-[#2A364F] shadow-sm active:scale-[0.98]"
                >
                  <ArrowLeftIcon className="w-3.5 h-3.5" />
                  <span>تفاصيل المنتج والمواصفات</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Product Quick View Drawer Modal */}
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
            <div className="relative w-full max-w-lg bg-white dark:bg-[#0E121B] rounded-3xl border border-[#E2E8F0] dark:border-[#1E2638] shadow-2xl p-6 sm:p-8 text-right max-h-[90vh] overflow-y-auto">
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 left-4 p-2 text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white hover:bg-[#F8FAFC] dark:hover:bg-[#141926] rounded-xl transition-colors cursor-pointer"
                aria-label="إغلاق"
              >
                <XIcon className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 mb-4">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden shrink-0 border border-[#E2E8F0] dark:border-[#1E2638]">
                  <Image
                    src={selectedProduct.imageUrl}
                    alt={selectedProduct.imageAlt}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <Badge variant="teal" size="sm">
                    {selectedProduct.category}
                  </Badge>
                  <h3 className="text-lg font-bold text-[#0F172A] dark:text-white mt-1">
                    {selectedProduct.name}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed mb-4">
                {selectedProduct.description}
              </p>

              {/* Marketing Angle Banner */}
              <div className="p-3.5 rounded-2xl bg-[#CCFBF1]/40 dark:bg-[#0D9488]/15 border border-[#0D9488]/30 text-xs text-[#0F766E] dark:text-[#5EEAD4] mb-4 leading-relaxed font-medium">
                <strong>💡 نصيحة وزاوية التسويق:</strong> {selectedProduct.marketingTip}
              </div>

              {/* Audience Tag */}
              <div className="text-xs text-[#475569] dark:text-[#94A3B8] bg-[#F8FAFC] dark:bg-[#141926] p-3 rounded-2xl border border-[#E2E8F0] dark:border-[#1E2638] mb-4">
                <strong className="text-[#0F172A] dark:text-white">الجمهور المستهدف:</strong> {selectedProduct.targetAudience}
              </div>

              {/* In-Modal Profit Calculator */}
              <div className="p-4 bg-[#F8FAFC] dark:bg-[#141926] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2638] mb-5">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-bold text-[#0F172A] dark:text-white">احسب أرباحك لو بعت كمية من هذا المنتج:</span>
                  <span className="font-bold font-mono text-[#0D9488] dark:text-[#5EEAD4]">{simulatedQuantity} طلب</span>
                </div>

                <div className="grid grid-cols-4 gap-1.5 mb-3">
                  {[5, 10, 25, 50].map((qty) => (
                    <button
                      key={qty}
                      type="button"
                      onClick={() => setSimulatedQuantity(qty)}
                      className={`py-1 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                        simulatedQuantity === qty
                          ? "bg-[#0D9488] text-white border-[#0D9488]"
                          : "bg-white dark:bg-[#08090E] text-[#475569] dark:text-[#94A3B8] border-[#E2E8F0] dark:border-[#1E2638] hover:border-[#0D9488]"
                      }`}
                    >
                      {qty} طلبات
                    </button>
                  ))}
                </div>

                <div className="bg-[#FEF3C7] dark:bg-[#F59E0B]/15 p-3 rounded-xl border border-[#F59E0B]/30 flex items-center justify-between">
                  <span className="text-xs text-[#92400E] dark:text-[#FCD34D] font-bold">صافي أرباحك المقدرة:</span>
                  <span className="text-base font-black font-mono text-[#92400E] dark:text-[#F59E0B]">
                    +{(simulatedQuantity * selectedProduct.commission).toLocaleString("en-US")} ج.م
                  </span>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] dark:text-white mb-2.5">
                  المواصفات والضمانات:
                </h4>
                <div className="space-y-1.5">
                  {selectedProduct.features.map((feat, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 text-xs text-[#475569] dark:text-[#94A3B8] bg-[#F8FAFC] dark:bg-[#141926] p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#1E2638]"
                    >
                      <CheckIcon className="w-3.5 h-3.5 text-[#0D9488] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#E2E8F0] dark:border-[#1E2638]">
                <div className="flex items-center gap-2 text-xs text-[#475569] dark:text-[#94A3B8]">
                  <TruckIcon className="w-4 h-4 text-[#0D9488]" />
                  <span>شحن لكل المحافظات خلال 24-48 ساعة</span>
                </div>
                <a href="#calculator" onClick={() => setSelectedProduct(null)}>
                  <Button variant="teal" size="md" className="font-bold text-xs">
                    ابدأ تسويق هذا المنتج
                  </Button>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
