"use client";

import { useI18n } from "@/lib/i18n/context";
import { sampleReviews } from "@/lib/sample-data";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star, Quote } from "lucide-react";

export function ReviewsSection() {
  const { t, locale } = useI18n();

  return (
    <section className="py-16 bg-gradient-to-b from-secondary/30 to-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t("customerReviews")}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {locale === "ar" 
              ? "اكتشف آراء عملائنا السعداء حول تجربتهم معنا"
              : locale === "fr"
              ? "Découvrez ce que nos clients satisfaits disent de leur expérience"
              : "Discover what our happy customers say about their experience"
            }
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleReviews.map((review) => (
            <Card key={review.id} className="border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all">
              <CardContent className="p-6 space-y-4">
                {/* Quote Icon */}
                <Quote className="h-8 w-8 text-primary/30" />

                {/* Comment */}
                <p className="text-foreground leading-relaxed">
                  {review.comment}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < review.rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-muted"
                      }`}
                    />
                  ))}
                </div>

                {/* Customer Info */}
                <div className="flex items-center gap-3 pt-2 border-t border-border">
                  <Avatar className="h-10 w-10 ring-2 ring-primary/20">
                    <AvatarFallback className="bg-gradient-to-br from-primary/20 to-primary/10 text-primary font-semibold">
                      {review.profile?.full_name?.charAt(0) || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-foreground">
                      {review.profile?.full_name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {review.profile?.city}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
