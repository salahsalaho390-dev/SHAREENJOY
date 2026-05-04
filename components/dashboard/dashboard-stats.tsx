"use client";

import { useI18n } from "@/lib/i18n/context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, ShoppingCart, DollarSign, TrendingUp } from "lucide-react";

export function DashboardStats() {
  const { t, locale } = useI18n();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat(
      locale === "ar" ? "ar-DZ" : locale === "fr" ? "fr-DZ" : "en-DZ"
    ).format(price);
  };

  const stats = [
    {
      title: t("totalProducts"),
      value: "24",
      icon: Package,
      change: "+3",
      changeLabel: locale === "ar" ? "هذا الشهر" : locale === "fr" ? "Ce mois" : "This month",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: t("totalOrders"),
      value: "156",
      icon: ShoppingCart,
      change: "+12",
      changeLabel: locale === "ar" ? "هذا الأسبوع" : locale === "fr" ? "Cette semaine" : "This week",
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      title: t("totalRevenue"),
      value: `${formatPrice(485000)} ${t("currency")}`,
      icon: DollarSign,
      change: "+18%",
      changeLabel: locale === "ar" ? "مقارنة بالشهر الماضي" : locale === "fr" ? "Par rapport au mois dernier" : "Compared to last month",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: locale === "ar" ? "معدل التحويل" : locale === "fr" ? "Taux de conversion" : "Conversion Rate",
      value: "4.2%",
      icon: TrendingUp,
      change: "+0.5%",
      changeLabel: locale === "ar" ? "هذا الأسبوع" : locale === "fr" ? "Cette semaine" : "This week",
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <div className={`p-2 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-green-500 font-medium">{stat.change}</span>{" "}
              {stat.changeLabel}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
