import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Levora — منصة تشغيل التجارة بالعمولة المتكاملة",
  description:
    "سوّق بذكاء وخلّي Levora تشغّل الباقي: اختر منتجات رابحة، روّج لها، ودعنا نتكفل بتأكيد الطلبات والشحن والتحصيل وإيداع العمولات في محفظتك.",
  keywords: [
    "Levora",
    "التجارة بالعمولة",
    "أفلييت مصر",
    "دروبشيبينج",
    "منصة تجارة الكترونية",
    "تسويق بالعمولة",
    "تأكيد الطلبات",
    "شحن وتحصيل",
  ],
  authors: [{ name: "Levora Platform" }],
  creator: "Levora",
  publisher: "Levora",
  metadataBase: new URL("https://levora.market"),
  openGraph: {
    title: "Levora — سوّق بذكاء وخلّي Levora تشغّل الباقي",
    description:
      "منصة تشغيل التجارة بالعمولة الرائدة. منتجات جاهزة، تأكيد فوري للطلبات، شحن لجميع المحافظات، وعمولات شفافة.",
    url: "https://levora.market",
    siteName: "Levora",
    locale: "ar_EG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Levora — سوّق بالعمولة وخلي التشغيل علينا",
    description:
      "منصة تجارة بالعمولة تساعدك تختار المنتجات وتسوقها بينما Levora تدير تأكيد الطلبات والشحن ومتابعة الأرباح.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={ibmPlexArabic.variable}>
      <body className="min-h-screen bg-[#08090D] text-[#F1F5F9] antialiased selection:bg-[#0D9488]/30 selection:text-[#CCFBF1]">
        {children}
      </body>
    </html>
  );
}
