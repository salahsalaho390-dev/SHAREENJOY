"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ProductCard } from "@/components/products/product-card";
import { WhatsAppButton } from "@/components/products/whatsapp-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { sampleProducts, sampleCategories, sampleReviews } from "@/lib/sample-data";
import { ArrowLeft, ArrowRight, Check, Star, Truck, Shield, Package } from "lucide-react";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  const { id } = use(params);
  const { t, locale, dir } = useI18n();

  const product = sampleProducts.find((p) => p.id === id);
  const ArrowIcon = dir === "rtl" ? ArrowRight : ArrowLeft;

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">
              {locale === "ar" ? "المنتج غير موجود" : locale === "fr" ? "Produit non trouvé" : "Product not found"}
            </h1>
            <Link href="/products">
              <Button>{t("products")}</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const name = locale === "ar" ? product.name_ar : locale === "fr" ? product.name_fr : product.name_en;
  const description = locale === "ar" ? product.description_ar : locale === "fr" ? product.description_fr : product.description_en;
  const category = sampleCategories.find((c) => c.id === product.category_id);
  const relatedProducts = sampleProducts.filter((p) => p.category_id === product.category_id && p.id !== product.id).slice(0, 4);
  const productReviews = sampleReviews.filter((r) => r.product_id === product.id);

  const hasDiscount = product.original_price && product.original_price > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.original_price! - product.price) / product.original_price!) * 100)
    : 0;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat(locale === "ar" ? "ar-DZ" : locale === "fr" ? "fr-DZ" : "en-DZ").format(price);
  };

  const features = [
    {
      icon: Truck,
      title: locale === "ar" ? "توصيل سريع" : locale === "fr" ? "Livraison rapide" : "Fast Delivery",
      description: locale === "ar" ? "لجميع الولايات" : locale === "fr" ? "Toutes les wilayas" : "All wilayas",
    },
    {
      icon: Shield,
      title: locale === "ar" ? "ضمان الجودة" : locale === "fr" ? "Qualité garantie" : "Quality Guarantee",
      description: locale === "ar" ? "منتج أصلي 100%" : locale === "fr" ? "Produit 100% authentique" : "100% authentic",
    },
    {
      icon: Package,
      title: locale === "ar" ? "إرجاع سهل" : locale === "fr" ? "Retour facile" : "Easy Returns",
      description: locale === "ar" ? "خلال 7 أيام" : locale === "fr" ? "Sous 7 jours" : "Within 7 days",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
            <Link href="/" className="hover:text-primary transition-colors">
              {t("home")}
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-primary transition-colors">
              {t("products")}
            </Link>
            {category && (
              <>
                <span>/</span>
                <Link href={`/products?category=${category.slug}`} className="hover:text-primary transition-colors">
                  {locale === "ar" ? category.name_ar : locale === "fr" ? category.name_fr : category.name_en}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-foreground">{name}</span>
          </nav>

          {/* Product Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {/* Product Image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted">
              <Image
                src={product.images[0] || "/placeholder.svg"}
                alt={name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {hasDiscount && (
                <Badge variant="destructive" className="absolute top-4 start-4 text-lg px-4 py-2">
                  -{discountPercent}%
                </Badge>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {/* Category */}
              {category && (
                <Link href={`/products?category=${category.slug}`}>
                  <Badge variant="outline" className="hover:bg-accent transition-colors">
                    {locale === "ar" ? category.name_ar : locale === "fr" ? category.name_fr : category.name_en}
                  </Badge>
                </Link>
              )}

              {/* Name */}
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                {name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(product.rating)
                          ? "fill-accent text-accent"
                          : "text-muted"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-muted-foreground">
                  ({product.reviews_count} {t("reviews")})
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-4">
                <span className="text-3xl font-bold text-primary">
                  {formatPrice(product.price)} {t("currency")}
                </span>
                {hasDiscount && (
                  <span className="text-xl text-muted-foreground line-through">
                    {formatPrice(product.original_price!)} {t("currency")}
                  </span>
                )}
              </div>

              {/* Stock */}
              <div className="flex items-center gap-2">
                {product.stock > 0 ? (
                  <>
                    <Check className="h-5 w-5 text-green-500" />
                    <span className="text-green-600 font-medium">{t("inStock")}</span>
                    {product.stock <= 10 && (
                      <span className="text-muted-foreground">
                        ({locale === "ar" ? `باقي ${product.stock} فقط` : locale === "fr" ? `Plus que ${product.stock}` : `Only ${product.stock} left`})
                      </span>
                    )}
                  </>
                ) : (
                  <span className="text-destructive font-medium">{t("outOfStock")}</span>
                )}
              </div>

              <Separator />

              {/* Description */}
              <div>
                <h2 className="font-semibold text-foreground mb-2">{t("description")}</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {description}
                </p>
              </div>

              <Separator />

              {/* WhatsApp Order */}
              <div className="space-y-4">
                <WhatsAppButton product={product} className="w-full py-6 text-lg" />
                <p className="text-sm text-muted-foreground text-center">
                  {locale === "ar"
                    ? "اضغط للتواصل مباشرة عبر واتساب وإتمام طلبك"
                    : locale === "fr"
                    ? "Cliquez pour contacter directement via WhatsApp et finaliser votre commande"
                    : "Click to contact directly via WhatsApp and complete your order"}
                </p>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 pt-4">
                {features.map((feature, index) => (
                  <div key={index} className="text-center p-3 rounded-lg bg-muted/50">
                    <feature.icon className="h-6 w-6 mx-auto text-primary mb-2" />
                    <p className="font-medium text-foreground text-sm">{feature.title}</p>
                    <p className="text-xs text-muted-foreground">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Reviews Section */}
          {productReviews.length > 0 && (
            <section className="mb-16">
              <h2 className="text-2xl font-bold text-foreground mb-6">{t("customerReviews")}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {productReviews.map((review) => (
                  <Card key={review.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <Avatar>
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {review.profile?.full_name?.charAt(0) || "U"}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-foreground">{review.profile?.full_name}</p>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < review.rating ? "fill-accent text-accent" : "text-muted"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-muted-foreground">{review.comment}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          )}

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-6">
                {locale === "ar" ? "منتجات مشابهة" : locale === "fr" ? "Produits similaires" : "Related Products"}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
