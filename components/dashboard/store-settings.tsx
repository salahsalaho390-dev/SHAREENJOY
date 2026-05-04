"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Save, CheckCircle } from "lucide-react";

export function StoreSettings() {
  const { t, locale } = useI18n();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [settings, setSettings] = useState({
    storeNameAr: "متجري",
    storeNameFr: "Ma Boutique",
    storeNameEn: "My Store",
    whatsappNumber: "+213696619530",
    bannerImage: "",
    logoUrl: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSettings({ ...settings, [e.target.name]: e.target.value });
    setSuccess(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    setLoading(false);
    setSuccess(true);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("storeSettings")}</CardTitle>
        <CardDescription>
          {locale === "ar"
            ? "قم بتخصيص إعدادات متجرك ومعلومات الاتصال"
            : locale === "fr"
            ? "Personnalisez les paramètres de votre boutique et vos coordonnées"
            : "Customize your store settings and contact information"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSave} className="space-y-6">
          {success && (
            <Alert className="bg-green-50 border-green-200 text-green-800">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription>
                {locale === "ar"
                  ? "تم حفظ الإعدادات بنجاح"
                  : locale === "fr"
                  ? "Paramètres enregistrés avec succès"
                  : "Settings saved successfully"}
              </AlertDescription>
            </Alert>
          )}

          {/* Store Names */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">
              {locale === "ar" ? "اسم المتجر" : locale === "fr" ? "Nom de la boutique" : "Store Name"}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="storeNameAr">
                  {locale === "ar" ? "بالعربية" : locale === "fr" ? "En arabe" : "In Arabic"}
                </Label>
                <Input
                  id="storeNameAr"
                  name="storeNameAr"
                  value={settings.storeNameAr}
                  onChange={handleChange}
                  dir="rtl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="storeNameFr">
                  {locale === "ar" ? "بالفرنسية" : locale === "fr" ? "En français" : "In French"}
                </Label>
                <Input
                  id="storeNameFr"
                  name="storeNameFr"
                  value={settings.storeNameFr}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="storeNameEn">
                  {locale === "ar" ? "بالإنجليزية" : locale === "fr" ? "En anglais" : "In English"}
                </Label>
                <Input
                  id="storeNameEn"
                  name="storeNameEn"
                  value={settings.storeNameEn}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* WhatsApp Settings */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">
              {t("whatsappNumber")}
            </h3>
            <div className="space-y-2 max-w-md">
              <Label htmlFor="whatsappNumber">
                {locale === "ar"
                  ? "رقم واتساب لاستقبال الطلبات"
                  : locale === "fr"
                  ? "Numéro WhatsApp pour recevoir les commandes"
                  : "WhatsApp number to receive orders"}
              </Label>
              <Input
                id="whatsappNumber"
                name="whatsappNumber"
                type="tel"
                placeholder="+213 5XX XXX XXX"
                value={settings.whatsappNumber}
                onChange={handleChange}
                dir="ltr"
              />
              <p className="text-sm text-muted-foreground">
                {locale === "ar"
                  ? "سيتم إرسال الطلبات إلى هذا الرقم عبر واتساب"
                  : locale === "fr"
                  ? "Les commandes seront envoyées à ce numéro via WhatsApp"
                  : "Orders will be sent to this number via WhatsApp"}
              </p>
            </div>
          </div>

          <Separator />

          {/* Branding */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">
              {locale === "ar" ? "العلامة التجارية" : locale === "fr" ? "Image de marque" : "Branding"}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="logoUrl">
                  {locale === "ar" ? "رابط الشعار" : locale === "fr" ? "URL du logo" : "Logo URL"}
                </Label>
                <Input
                  id="logoUrl"
                  name="logoUrl"
                  type="url"
                  placeholder="https://..."
                  value={settings.logoUrl}
                  onChange={handleChange}
                  dir="ltr"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bannerImage">
                  {locale === "ar" ? "صورة البانر" : locale === "fr" ? "Image de bannière" : "Banner Image"}
                </Label>
                <Input
                  id="bannerImage"
                  name="bannerImage"
                  type="url"
                  placeholder="https://..."
                  value={settings.bannerImage}
                  onChange={handleChange}
                  dir="ltr"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <Button type="submit" disabled={loading} className="gap-2">
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {t("save")}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
