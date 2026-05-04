"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/home/hero-section";
import { ReviewsSection } from "@/components/home/reviews-section";
import { ProductCard } from "@/components/products/product-card";
import { CategoryCard } from "@/components/categories/category-card";
import { Button } from "@/components/ui/button";
import { sampleProducts, sampleCategories } from "@/lib/sample-data";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function HomePage() {
  const { t, locale, dir } = useI18n();

  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;
  const featuredProducts = sampleProducts.filter((p) => p.is_featured);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection />

        {/* Categories Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                {t("categories")}
              </h2>
              <Link href="/categories">
                <Button variant="ghost" className="gap-2">
                  {t("viewAll")}
                  <ArrowIcon className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {sampleCategories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                {t("featuredProducts")}
              </h2>
              <Link href="/products">
                <Button variant="ghost" className="gap-2">
                  {t("viewAll")}
                  <ArrowIcon className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Promotional Banner */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-primary/80 p-8 md:p-12">
              <div className="relative z-10 max-w-2xl">
                <h2 className="text-2xl md:text-4xl font-bold text-primary-foreground mb-4">
                  {locale === "ar"
                    ? "هل أنت تاجر؟ انضم إلينا اليوم!"
                    : locale === "fr"
                    ? "Êtes-vous un marchand? Rejoignez-nous aujourd'hui!"
                    : "Are you a merchant? Join us today!"}
                </h2>
                <p className="text-primary-foreground/90 mb-6 text-lg">
                  {locale === "ar"
                    ? "ابدأ ببيع منتجاتك واستقبل الطلبات عبر واتساب بكل سهولة"
                    : locale === "fr"
                    ? "Commencez à vendre vos produits et recevez des commandes via WhatsApp facilement"
                    : "Start selling your products and receive orders via WhatsApp easily"}
                </p>
                <Link href="/auth/signup">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="gap-2"
                  >
                    {t("registerAsMerchant")}
                    <ArrowIcon className="h-4 w-4" />
                  </Button>
                </Link>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-0 end-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 end-1/4 w-32 h-32 bg-white/10 rounded-full translate-y-1/2" />
            </div>
          </div>
        </section>

        {/* New Arrivals Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                {t("newArrivals")}
              </h2>
              <Link href="/products">
                <Button variant="ghost" className="gap-2">
                  {t("viewAll")}
                  <ArrowIcon className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {sampleProducts.slice(4, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <ReviewsSection />
      </main>

      <Footer />
    </div>
  );
}
