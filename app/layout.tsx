import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Levora — منصة تشغيل التجارة بالعمولة والدروبشيبينج في مصر",
  description:
    "سوّق بذكاء وخلّي Levora تدير الباقي: اختر منتجات رابحة ومفحوصة، روّج لها بحملاتك، وتكفلنا بتأكيد الطلبات بكول سنتر متخصص والشحن لـ 27 محافظة وإيداع العمولات الصافية في محفظتك.",
  keywords: [
    "Levora",
    "التجارة بالعمولة",
    "أفلييت مصر",
    "دروبشيبينج مصر",
    "منصة تجارة الكترونية",
    "تسويق بالعمولة",
    "تأكيد الطلبات",
    "شحن وتحصيل كاش",
  ],
  authors: [{ name: "Levora Platform" }],
  creator: "Levora",
  publisher: "Levora",
  metadataBase: new URL("https://levora.market"),
  openGraph: {
    title: "Levora — سوّق بذكاء وخلّي Levora تدير الباقي",
    description:
      "منصة تشغيل التجارة بالعمولة الرائدة في مصر. منتجات جاهزة، تأكيد فوري للطلبات، شحن لـ 27 محافظة، وعمولات شفافة وسحب أسبوعي.",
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
    <html lang="ar" dir="rtl" className={`dark ${ibmPlexArabic.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-[#F8FAFC] text-[#0F172A] dark:bg-[#08090E] dark:text-[#F8FAFC] antialiased selection:bg-[#0D9488]/30 selection:text-[#CCFBF1] transition-colors duration-200">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
