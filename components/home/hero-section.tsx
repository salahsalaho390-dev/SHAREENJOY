"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, ShoppingBag, Truck, Shield, Headphones } from "lucide-react";

export function HeroSection() {
  const { t, locale, dir } = useI18n();

  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  const features = [
    {
      icon: Truck,
      title: locale === "ar" ? "توصيل سريع" : locale === "fr" ? "Livraison rapide" : "Fast Delivery",
      description: locale === "ar" ? "لجميع أنحاء الجزائر" : locale === "fr" ? "Partout en Algérie" : "All over Algeria",
    },
    {
      icon: Shield,
      title: locale === "ar" ? "دفع آمن" : locale === "fr" ? "Paiement sécurisé" : "Secure Payment",
      description: locale === "ar" ? "الدفع عند الاستلام" : locale === "fr" ? "Paiement à la livraison" : "Cash on delivery",
    },
    {
      icon: Headphones,
      title: locale === "ar" ? "دعم على مدار الساعة" : locale === "fr" ? "Support 24/7" : "24/7 Support",
      description: locale === "ar" ? "خدمة عملاء متميزة" : locale === "fr" ? "Service client excellent" : "Excellent customer service",
    },
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLDAsMCwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50" />

      <div className="container mx-auto px-4 py-16 md:py-24 relative">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <ShoppingBag className="h-4 w-4" />
            <span>
              {locale === "ar" ? "منصة التجارة الأولى في الجزائر" : locale === "fr" ? "La première plateforme e-commerce en Algérie" : "Algeria's #1 E-commerce Platform"}
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
            {t("heroTitle")}
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            {t("heroSubtitle")}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/products">
              <Button size="lg" className="gap-2 px-8">
                {t("shopNow")}
                <ArrowIcon className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button size="lg" variant="outline" className="px-8">
                {t("registerAsMerchant")}
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center shadow-sm">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
