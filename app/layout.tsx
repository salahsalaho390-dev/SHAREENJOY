import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Noto_Sans_Arabic } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { I18nProvider } from "@/lib/i18n/context";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-arabic",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "سوق الجزائر | Souk Algérie - منصة التجارة الإلكترونية",
  description:
    "منصة التجارة الإلكترونية الأولى للتجار الجزائريين. تسوق أفضل المنتجات بأسعار تنافسية مع التوصيل لجميع الولايات.",
  keywords: [
    "تسوق أونلاين",
    "الجزائر",
    "e-commerce",
    "Algérie",
    "سوق",
    "منتجات جزائرية",
  ],
  authors: [{ name: "Souk Algeria" }],
  creator: "Souk Algeria",
  openGraph: {
    type: "website",
    locale: "ar_DZ",
    alternateLocale: ["fr_DZ", "en_US"],
    title: "سوق الجزائر | Souk Algérie",
    description: "منصة التجارة الإلكترونية الأولى للتجار الجزائريين",
    siteName: "Souk Algeria",
  },
  twitter: {
    card: "summary_large_image",
    title: "سوق الجزائر | Souk Algérie",
    description: "منصة التجارة الإلكترونية الأولى للتجار الجزائريين",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1a1a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="bg-background">
      <body
        className={`${geist.variable} ${geistMono.variable} ${notoArabic.variable} font-sans antialiased min-h-screen flex flex-col`}
      >
        <I18nProvider>{children}</I18nProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
