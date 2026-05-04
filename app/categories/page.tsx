"use client";

import { useI18n } from "@/lib/i18n/context";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CategoryCard } from "@/components/categories/category-card";
import { sampleCategories } from "@/lib/sample-data";

export default function CategoriesPage() {
  const { t, locale } = useI18n();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              {t("categories")}
            </h1>
            <p className="text-muted-foreground">
              {locale === "ar"
                ? "تصفح جميع أقسام المتجر"
                : locale === "fr"
                ? "Parcourir toutes les catégories"
                : "Browse all store categories"}
            </p>
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sampleCategories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
