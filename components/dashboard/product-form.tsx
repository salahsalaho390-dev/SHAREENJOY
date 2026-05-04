"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import { sampleCategories } from "@/lib/sample-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";

interface ProductFormProps {
  onSuccess?: () => void;
}

export function ProductForm({ onSuccess }: ProductFormProps) {
  const { t, locale } = useI18n();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    nameAr: "",
    nameFr: "",
    nameEn: "",
    descriptionAr: "",
    descriptionFr: "",
    descriptionEn: "",
    price: "",
    originalPrice: "",
    categoryId: "",
    stock: "",
    isFeatured: false,
    isActive: true,
    imageUrl: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setLoading(false);
    onSuccess?.();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Product Names */}
      <div>
        <h3 className="font-semibold text-foreground mb-4">
          {locale === "ar" ? "اسم المنتج" : locale === "fr" ? "Nom du produit" : "Product Name"}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="nameAr">
              {locale === "ar" ? "بالعربية" : locale === "fr" ? "En arabe" : "In Arabic"} *
            </Label>
            <Input
              id="nameAr"
              name="nameAr"
              value={formData.nameAr}
              onChange={handleChange}
              required
              dir="rtl"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="nameFr">
              {locale === "ar" ? "بالفرنسية" : locale === "fr" ? "En français" : "In French"} *
            </Label>
            <Input
              id="nameFr"
              name="nameFr"
              value={formData.nameFr}
              onChange={handleChange}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="nameEn">
              {locale === "ar" ? "بالإنجليزية" : locale === "fr" ? "En anglais" : "In English"} *
            </Label>
            <Input
              id="nameEn"
              name="nameEn"
              value={formData.nameEn}
              onChange={handleChange}
              required
            />
          </div>
        </div>
      </div>

      <Separator />

      {/* Descriptions */}
      <div>
        <h3 className="font-semibold text-foreground mb-4">
          {t("description")}
        </h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="descriptionAr">
              {locale === "ar" ? "بالعربية" : locale === "fr" ? "En arabe" : "In Arabic"}
            </Label>
            <Textarea
              id="descriptionAr"
              name="descriptionAr"
              value={formData.descriptionAr}
              onChange={handleChange}
              rows={3}
              dir="rtl"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="descriptionFr">
              {locale === "ar" ? "بالفرنسية" : locale === "fr" ? "En français" : "In French"}
            </Label>
            <Textarea
              id="descriptionFr"
              name="descriptionFr"
              value={formData.descriptionFr}
              onChange={handleChange}
              rows={3}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="descriptionEn">
              {locale === "ar" ? "بالإنجليزية" : locale === "fr" ? "En anglais" : "In English"}
            </Label>
            <Textarea
              id="descriptionEn"
              name="descriptionEn"
              value={formData.descriptionEn}
              onChange={handleChange}
              rows={3}
            />
          </div>
        </div>
      </div>

      <Separator />

      {/* Pricing & Inventory */}
      <div>
        <h3 className="font-semibold text-foreground mb-4">
          {locale === "ar" ? "السعر والمخزون" : locale === "fr" ? "Prix et stock" : "Pricing & Inventory"}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-2">
            <Label htmlFor="price">{t("price")} ({t("currency")}) *</Label>
            <Input
              id="price"
              name="price"
              type="number"
              min="0"
              step="0.01"
              value={formData.price}
              onChange={handleChange}
              required
              dir="ltr"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="originalPrice">{t("oldPrice")} ({t("currency")})</Label>
            <Input
              id="originalPrice"
              name="originalPrice"
              type="number"
              min="0"
              step="0.01"
              value={formData.originalPrice}
              onChange={handleChange}
              dir="ltr"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="stock">
              {locale === "ar" ? "المخزون" : locale === "fr" ? "Stock" : "Stock"} *
            </Label>
            <Input
              id="stock"
              name="stock"
              type="number"
              min="0"
              value={formData.stock}
              onChange={handleChange}
              required
              dir="ltr"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="categoryId">{t("category")} *</Label>
            <Select
              value={formData.categoryId}
              onValueChange={(value) => setFormData({ ...formData, categoryId: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder={t("allCategories")} />
              </SelectTrigger>
              <SelectContent>
                {sampleCategories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {locale === "ar"
                      ? category.name_ar
                      : locale === "fr"
                      ? category.name_fr
                      : category.name_en}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <Separator />

      {/* Image */}
      <div className="space-y-2">
        <Label htmlFor="imageUrl">
          {locale === "ar" ? "رابط الصورة" : locale === "fr" ? "URL de l'image" : "Image URL"}
        </Label>
        <Input
          id="imageUrl"
          name="imageUrl"
          type="url"
          placeholder="https://..."
          value={formData.imageUrl}
          onChange={handleChange}
          dir="ltr"
        />
      </div>

      {/* Toggles */}
      <div className="flex flex-col sm:flex-row gap-6">
        <div className="flex items-center gap-3">
          <Switch
            id="isFeatured"
            checked={formData.isFeatured}
            onCheckedChange={(checked) => setFormData({ ...formData, isFeatured: checked })}
          />
          <Label htmlFor="isFeatured">
            {locale === "ar" ? "منتج مميز" : locale === "fr" ? "Produit vedette" : "Featured Product"}
          </Label>
        </div>
        <div className="flex items-center gap-3">
          <Switch
            id="isActive"
            checked={formData.isActive}
            onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
          />
          <Label htmlFor="isActive">
            {locale === "ar" ? "نشط (معروض للبيع)" : locale === "fr" ? "Actif (en vente)" : "Active (for sale)"}
          </Label>
        </div>
      </div>

      {/* Submit */}
      <div className="flex justify-end gap-2 pt-4">
        <Button type="submit" disabled={loading} className="min-w-32">
          {loading && <Loader2 className="me-2 h-4 w-4 animate-spin" />}
          {t("save")}
        </Button>
      </div>
    </form>
  );
}
