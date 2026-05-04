"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { DashboardStats } from "@/components/dashboard/dashboard-stats";
import { ProductsTable } from "@/components/dashboard/products-table";
import { OrdersTable } from "@/components/dashboard/orders-table";
import { StoreSettings } from "@/components/dashboard/store-settings";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Package, ShoppingCart, Settings, BarChart3, Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ProductForm } from "@/components/dashboard/product-form";

export default function DashboardPage() {
  const { t, locale } = useI18n();
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          {/* Dashboard Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                {t("merchantDashboard")}
              </h1>
              <p className="text-muted-foreground mt-1">
                {locale === "ar"
                  ? "إدارة متجرك ومنتجاتك وطلباتك"
                  : locale === "fr"
                  ? "Gérez votre boutique, produits et commandes"
                  : "Manage your store, products and orders"}
              </p>
            </div>

            <Dialog open={isAddProductOpen} onOpenChange={setIsAddProductOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  {t("addProduct")}
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>{t("addProduct")}</DialogTitle>
                </DialogHeader>
                <ProductForm onSuccess={() => setIsAddProductOpen(false)} />
              </DialogContent>
            </Dialog>
          </div>

          {/* Stats Cards */}
          <DashboardStats />

          {/* Tabs */}
          <Tabs defaultValue="products" className="mt-8">
            <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
              <TabsTrigger value="stats" className="gap-2">
                <BarChart3 className="h-4 w-4 hidden sm:inline" />
                {t("statistics")}
              </TabsTrigger>
              <TabsTrigger value="products" className="gap-2">
                <Package className="h-4 w-4 hidden sm:inline" />
                {t("products")}
              </TabsTrigger>
              <TabsTrigger value="orders" className="gap-2">
                <ShoppingCart className="h-4 w-4 hidden sm:inline" />
                {t("manageOrders")}
              </TabsTrigger>
              <TabsTrigger value="settings" className="gap-2">
                <Settings className="h-4 w-4 hidden sm:inline" />
                {t("storeSettings")}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="stats" className="mt-6">
              <div className="text-center py-12 text-muted-foreground">
                {locale === "ar"
                  ? "سيتم عرض الإحصائيات التفصيلية هنا"
                  : locale === "fr"
                  ? "Les statistiques détaillées seront affichées ici"
                  : "Detailed statistics will be displayed here"}
              </div>
            </TabsContent>

            <TabsContent value="products" className="mt-6">
              <ProductsTable />
            </TabsContent>

            <TabsContent value="orders" className="mt-6">
              <OrdersTable />
            </TabsContent>

            <TabsContent value="settings" className="mt-6">
              <StoreSettings />
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
}
