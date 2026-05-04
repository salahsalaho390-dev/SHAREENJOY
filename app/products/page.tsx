"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useI18n } from "@/lib/i18n/context";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ProductCard } from "@/components/products/product-card";
import { ProductFilters } from "@/components/products/product-filters";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { sampleProducts, sampleCategories } from "@/lib/sample-data";
import { Search, SlidersHorizontal, X } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

function ProductsContent() {
  const { t, locale } = useI18n();
  const searchParams = useSearchParams();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    searchParams.get("category")
  );
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200000]);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>("newest");

  const filteredProducts = useMemo(() => {
    let filtered = [...sampleProducts];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name_ar.toLowerCase().includes(query) ||
          p.name_fr.toLowerCase().includes(query) ||
          p.name_en.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategory) {
      const category = sampleCategories.find((c) => c.slug === selectedCategory);
      if (category) {
        filtered = filtered.filter((p) => p.category_id === category.id);
      }
    }

    // Price filter
    filtered = filtered.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Rating filter
    if (minRating > 0) {
      filtered = filtered.filter((p) => p.rating >= minRating);
    }

    // Sort
    switch (sortBy) {
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
      default:
        filtered.sort(
          (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
    }

    return filtered;
  }, [searchQuery, selectedCategory, priceRange, minRating, sortBy]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory(null);
    setPriceRange([0, 200000]);
    setMinRating(0);
    setSortBy("newest");
  };

  const hasActiveFilters =
    searchQuery ||
    selectedCategory ||
    priceRange[0] > 0 ||
    priceRange[1] < 200000 ||
    minRating > 0;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              {t("products")}
            </h1>
            <p className="text-muted-foreground">
              {locale === "ar"
                ? `عرض ${filteredProducts.length} منتج`
                : locale === "fr"
                ? `Affichage de ${filteredProducts.length} produits`
                : `Showing ${filteredProducts.length} products`}
            </p>
          </div>

          <div className="flex gap-8">
            {/* Desktop Filters Sidebar */}
            <aside className="hidden lg:block w-72 flex-shrink-0">
              <ProductFilters
                categories={sampleCategories}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                priceRange={priceRange}
                onPriceRangeChange={setPriceRange}
                minRating={minRating}
                onMinRatingChange={setMinRating}
                sortBy={sortBy}
                onSortByChange={setSortBy}
              />
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              {/* Search and Mobile Filter */}
              <div className="flex gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder={t("searchProducts")}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="ps-10"
                  />
                </div>

                {/* Mobile Filter Button */}
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="lg:hidden gap-2">
                      <SlidersHorizontal className="h-4 w-4" />
                      {t("filterBy")}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="start" className="w-80">
                    <SheetHeader>
                      <SheetTitle>{t("filterBy")}</SheetTitle>
                    </SheetHeader>
                    <div className="mt-6">
                      <ProductFilters
                        categories={sampleCategories}
                        selectedCategory={selectedCategory}
                        onCategoryChange={setSelectedCategory}
                        priceRange={priceRange}
                        onPriceRangeChange={setPriceRange}
                        minRating={minRating}
                        onMinRatingChange={setMinRating}
                        sortBy={sortBy}
                        onSortByChange={setSortBy}
                      />
                    </div>
                  </SheetContent>
                </Sheet>
              </div>

              {/* Active Filters */}
              {hasActiveFilters && (
                <div className="flex items-center gap-2 mb-6 flex-wrap">
                  <span className="text-sm text-muted-foreground">
                    {locale === "ar" ? "الفلاتر النشطة:" : locale === "fr" ? "Filtres actifs:" : "Active filters:"}
                  </span>
                  {selectedCategory && (
                    <Button
                      variant="secondary"
                      size="sm"
                      className="gap-1"
                      onClick={() => setSelectedCategory(null)}
                    >
                      {sampleCategories.find((c) => c.slug === selectedCategory)?.[
                        locale === "ar" ? "name_ar" : locale === "fr" ? "name_fr" : "name_en"
                      ]}
                      <X className="h-3 w-3" />
                    </Button>
                  )}
                  {minRating > 0 && (
                    <Button
                      variant="secondary"
                      size="sm"
                      className="gap-1"
                      onClick={() => setMinRating(0)}
                    >
                      {minRating}+ {locale === "ar" ? "نجوم" : locale === "fr" ? "étoiles" : "stars"}
                      <X className="h-3 w-3" />
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                    className="text-destructive hover:text-destructive"
                  >
                    {locale === "ar" ? "مسح الكل" : locale === "fr" ? "Tout effacer" : "Clear all"}
                  </Button>
                </div>
              )}

              {/* Products Grid */}
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {t("noProductsFound")}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {locale === "ar"
                      ? "جرب تغيير معايير البحث"
                      : locale === "fr"
                      ? "Essayez de modifier vos critères de recherche"
                      : "Try changing your search criteria"}
                  </p>
                  <Button onClick={clearFilters}>
                    {locale === "ar" ? "مسح الفلاتر" : locale === "fr" ? "Effacer les filtres" : "Clear filters"}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}
