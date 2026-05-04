"use client";

import Image from "next/image";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";
import { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import { WhatsAppButton } from "./whatsapp-button";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { t, locale } = useI18n();

  const name = locale === "ar" ? product.name_ar : locale === "fr" ? product.name_fr : product.name_en;
  const hasDiscount = product.original_price && product.original_price > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.original_price! - product.price) / product.original_price!) * 100)
    : 0;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat(locale === "ar" ? "ar-DZ" : locale === "fr" ? "fr-DZ" : "en-DZ").format(price);
  };

  return (
    <Card className="group overflow-hidden border-border hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Link href={`/products/${product.id}`}>
          <Image
            src={product.images[0] || "/placeholder.svg"}
            alt={name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-2 start-2 flex flex-col gap-1">
          {hasDiscount && (
            <Badge variant="destructive" className="text-xs">
              -{discountPercent}%
            </Badge>
          )}
          {product.is_featured && (
            <Badge className="bg-accent text-accent-foreground text-xs">
              {locale === "ar" ? "مميز" : locale === "fr" ? "Vedette" : "Featured"}
            </Badge>
          )}
        </div>

        {/* Stock Badge */}
        {product.stock <= 5 && product.stock > 0 && (
          <Badge variant="outline" className="absolute bottom-2 start-2 bg-background/80 text-xs">
            {locale === "ar" ? `باقي ${product.stock} فقط` : locale === "fr" ? `Plus que ${product.stock}` : `Only ${product.stock} left`}
          </Badge>
        )}
      </div>

      <CardContent className="p-4 space-y-3">
        {/* Name */}
        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-foreground line-clamp-2 hover:text-primary transition-colors">
            {name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(product.rating)
                    ? "fill-amber-400 text-amber-400"
                    : "text-muted"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">
            ({product.reviews_count})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-lg font-bold text-primary">
            {formatPrice(product.price)} {t("currency")}
          </span>
          {hasDiscount && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product.original_price!)} {t("currency")}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <WhatsAppButton product={product} className="flex-1" />
          <Link href={`/products/${product.id}`} className="flex-1">
            <Button variant="outline" className="w-full">
              {locale === "ar" ? "التفاصيل" : locale === "fr" ? "Détails" : "Details"}
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
