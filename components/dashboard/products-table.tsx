"use client";

import { useState } from "react";
import Image from "next/image";
import { useI18n } from "@/lib/i18n/context";
import { sampleProducts } from "@/lib/sample-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Edit, MoreHorizontal, Search, Trash2 } from "lucide-react";

export function ProductsTable() {
  const { t, locale } = useI18n();
  const [searchQuery, setSearchQuery] = useState("");

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat(
      locale === "ar" ? "ar-DZ" : locale === "fr" ? "fr-DZ" : "en-DZ"
    ).format(price);
  };

  const filteredProducts = sampleProducts.filter((product) => {
    const name = locale === "ar" ? product.name_ar : locale === "fr" ? product.name_fr : product.name_en;
    return name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <Card>
      <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <CardTitle>{t("products")}</CardTitle>
        <div className="relative w-full sm:w-64">
          <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={t("searchProducts")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="ps-10"
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">
                  {locale === "ar" ? "الصورة" : locale === "fr" ? "Image" : "Image"}
                </TableHead>
                <TableHead>
                  {locale === "ar" ? "المنتج" : locale === "fr" ? "Produit" : "Product"}
                </TableHead>
                <TableHead>{t("price")}</TableHead>
                <TableHead>
                  {locale === "ar" ? "المخزون" : locale === "fr" ? "Stock" : "Stock"}
                </TableHead>
                <TableHead>
                  {locale === "ar" ? "الحالة" : locale === "fr" ? "Statut" : "Status"}
                </TableHead>
                <TableHead className="w-[80px]">
                  {locale === "ar" ? "الإجراءات" : locale === "fr" ? "Actions" : "Actions"}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => {
                const name = locale === "ar" ? product.name_ar : locale === "fr" ? product.name_fr : product.name_en;
                return (
                  <TableRow key={product.id}>
                    <TableCell>
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-muted">
                        <Image
                          src={product.images[0] || "/placeholder.svg"}
                          alt={name}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-foreground">{name}</p>
                        <p className="text-sm text-muted-foreground">
                          {t("rating")}: {product.rating}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{formatPrice(product.price)} {t("currency")}</p>
                        {product.original_price && (
                          <p className="text-sm text-muted-foreground line-through">
                            {formatPrice(product.original_price)} {t("currency")}
                          </p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={product.stock > 10 ? "text-green-600" : product.stock > 0 ? "text-orange-500" : "text-destructive"}>
                        {product.stock}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={product.is_active ? "default" : "secondary"}>
                        {product.is_active
                          ? locale === "ar"
                            ? "نشط"
                            : locale === "fr"
                            ? "Actif"
                            : "Active"
                          : locale === "ar"
                          ? "غير نشط"
                          : locale === "fr"
                          ? "Inactif"
                          : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">
                              {locale === "ar" ? "القائمة" : locale === "fr" ? "Menu" : "Menu"}
                            </span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem className="gap-2">
                            <Edit className="h-4 w-4" />
                            {t("edit")}
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2 text-destructive">
                            <Trash2 className="h-4 w-4" />
                            {t("delete")}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
