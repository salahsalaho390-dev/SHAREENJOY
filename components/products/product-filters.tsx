"use client";

import { useI18n } from "@/lib/i18n/context";
import { Category } from "@/lib/types";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Star } from "lucide-react";

interface ProductFiltersProps {
  categories: Category[];
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
  priceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
  minRating: number;
  onMinRatingChange: (rating: number) => void;
  sortBy: string;
  onSortByChange: (sort: string) => void;
}

export function ProductFilters({
  categories,
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  minRating,
  onMinRatingChange,
  sortBy,
  onSortByChange,
}: ProductFiltersProps) {
  const { t, locale } = useI18n();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat(
      locale === "ar" ? "ar-DZ" : locale === "fr" ? "fr-DZ" : "en-DZ"
    ).format(price);
  };

  const sortOptions = [
    { value: "newest", label: locale === "ar" ? "الأحدث" : locale === "fr" ? "Plus récents" : "Newest" },
    { value: "price-asc", label: locale === "ar" ? "السعر: من الأقل للأعلى" : locale === "fr" ? "Prix: croissant" : "Price: Low to High" },
    { value: "price-desc", label: locale === "ar" ? "السعر: من الأعلى للأقل" : locale === "fr" ? "Prix: décroissant" : "Price: High to Low" },
    { value: "rating", label: locale === "ar" ? "الأعلى تقييماً" : locale === "fr" ? "Mieux notés" : "Top Rated" },
  ];

  return (
    <div className="space-y-6">
      {/* Sort By */}
      <div>
        <h3 className="font-semibold text-foreground mb-3">{t("sortBy")}</h3>
        <RadioGroup value={sortBy} onValueChange={onSortByChange}>
          {sortOptions.map((option) => (
            <div key={option.value} className="flex items-center gap-2">
              <RadioGroupItem value={option.value} id={`sort-${option.value}`} />
              <Label htmlFor={`sort-${option.value}`} className="cursor-pointer text-sm">
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      <Separator />

      {/* Categories */}
      <div>
        <h3 className="font-semibold text-foreground mb-3">{t("categories")}</h3>
        <RadioGroup
          value={selectedCategory || "all"}
          onValueChange={(value) => onCategoryChange(value === "all" ? null : value)}
        >
          <div className="flex items-center gap-2">
            <RadioGroupItem value="all" id="category-all" />
            <Label htmlFor="category-all" className="cursor-pointer text-sm">
              {t("allCategories")}
            </Label>
          </div>
          {categories.map((category) => (
            <div key={category.id} className="flex items-center gap-2">
              <RadioGroupItem value={category.slug} id={`category-${category.slug}`} />
              <Label htmlFor={`category-${category.slug}`} className="cursor-pointer text-sm">
                {locale === "ar"
                  ? category.name_ar
                  : locale === "fr"
                  ? category.name_fr
                  : category.name_en}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      <Separator />

      {/* Price Range */}
      <div>
        <h3 className="font-semibold text-foreground mb-3">{t("priceRange")}</h3>
        <div className="px-2">
          <Slider
            value={priceRange}
            onValueChange={(value) => onPriceRangeChange(value as [number, number])}
            max={200000}
            step={1000}
            className="mb-4"
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{formatPrice(priceRange[0])} {t("currency")}</span>
            <span>{formatPrice(priceRange[1])} {t("currency")}</span>
          </div>
        </div>
      </div>

      <Separator />

      {/* Rating */}
      <div>
        <h3 className="font-semibold text-foreground mb-3">{t("rating")}</h3>
        <div className="space-y-2">
          {[4, 3, 2, 1, 0].map((rating) => (
            <button
              key={rating}
              onClick={() => onMinRatingChange(rating)}
              className={`flex items-center gap-2 w-full p-2 rounded-lg transition-colors ${
                minRating === rating
                  ? "bg-primary/10 text-primary"
                  : "hover:bg-muted"
              }`}
            >
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < rating ? "fill-accent text-accent" : "text-muted"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm">
                {rating > 0
                  ? locale === "ar"
                    ? `${rating} نجوم وأكثر`
                    : locale === "fr"
                    ? `${rating} étoiles et plus`
                    : `${rating} stars & up`
                  : locale === "ar"
                  ? "الكل"
                  : locale === "fr"
                  ? "Tous"
                  : "All"}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
