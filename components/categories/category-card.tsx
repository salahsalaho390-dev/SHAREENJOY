"use client";

import Image from "next/image";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";
import { Category } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const { locale } = useI18n();

  const name = locale === "ar" ? category.name_ar : locale === "fr" ? category.name_fr : category.name_en;

  return (
    <Link href={`/products?category=${category.slug}`}>
      <Card className="group overflow-hidden border-border hover:shadow-xl hover:shadow-primary/10 hover:border-primary/50 transition-all duration-300">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <Image
            src={category.image_url || "/placeholder.svg"}
            alt={name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/40 to-transparent opacity-70 group-hover:opacity-80 transition-opacity" />
          <div className="absolute inset-x-0 bottom-0 p-4">
            <h3 className="text-lg font-semibold text-white text-center drop-shadow-lg">
              {name}
            </h3>
          </div>
        </div>
      </Card>
    </Link>
  );
}
