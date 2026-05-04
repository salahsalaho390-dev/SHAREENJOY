"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useI18n } from "@/lib/i18n/context";
import { createClient } from "@/lib/supabase/client";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Loader2, ShoppingBag, Store, User } from "lucide-react";

export default function SignupPage() {
  const { t, locale } = useI18n();
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "customer" as "customer" | "merchant",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (formData.password !== formData.confirmPassword) {
      setError(
        locale === "ar"
          ? "كلمتا المرور غير متطابقتين"
          : locale === "fr"
          ? "Les mots de passe ne correspondent pas"
          : "Passwords do not match"
      );
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError(
        locale === "ar"
          ? "كلمة المرور يجب أن تكون 6 أحرف على الأقل"
          : locale === "fr"
          ? "Le mot de passe doit contenir au moins 6 caractères"
          : "Password must be at least 6 characters"
      );
      setLoading(false);
      return;
    }

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo:
            process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ??
            `${window.location.origin}/auth/callback`,
          data: {
            full_name: formData.fullName,
            phone: formData.phone,
            role: formData.role,
          },
        },
      });

      if (error) {
        if (error.message.includes("already registered")) {
          setError(
            locale === "ar"
              ? "هذا البريد الإلكتروني مسجل بالفعل"
              : locale === "fr"
              ? "Cet email est déjà enregistré"
              : "This email is already registered"
          );
        } else {
          setError(error.message);
        }
        return;
      }

      setSuccess(true);
    } catch {
      setError(t("error"));
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-12 px-4">
          <Card className="w-full max-w-md text-center">
            <CardHeader>
              <div className="mx-auto w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                <svg
                  className="h-8 w-8 text-green-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <CardTitle className="text-2xl">
                {locale === "ar"
                  ? "تم إنشاء الحساب بنجاح!"
                  : locale === "fr"
                  ? "Compte créé avec succès!"
                  : "Account created successfully!"}
              </CardTitle>
              <CardDescription className="mt-2">
                {locale === "ar"
                  ? "تحقق من بريدك الإلكتروني لتأكيد حسابك"
                  : locale === "fr"
                  ? "Vérifiez votre email pour confirmer votre compte"
                  : "Check your email to confirm your account"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/auth/login">
                <Button className="w-full">{t("login")}</Button>
              </Link>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <ShoppingBag className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-2xl">{t("signupTitle")}</CardTitle>
              <CardDescription className="mt-2">
                {locale === "ar"
                  ? "أنشئ حسابك للبدء في التسوق أو البيع"
                  : locale === "fr"
                  ? "Créez votre compte pour commencer à acheter ou vendre"
                  : "Create your account to start shopping or selling"}
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSignup} className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Account Type */}
              <div className="space-y-3">
                <Label>
                  {locale === "ar" ? "نوع الحساب" : locale === "fr" ? "Type de compte" : "Account Type"}
                </Label>
                <RadioGroup
                  value={formData.role}
                  onValueChange={(value) => setFormData({ ...formData, role: value as "customer" | "merchant" })}
                  className="grid grid-cols-2 gap-4"
                >
                  <Label
                    htmlFor="customer"
                    className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      formData.role === "customer"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <RadioGroupItem value="customer" id="customer" className="sr-only" />
                    <User className={`h-6 w-6 ${formData.role === "customer" ? "text-primary" : "text-muted-foreground"}`} />
                    <span className={`font-medium ${formData.role === "customer" ? "text-primary" : ""}`}>
                      {t("registerAsCustomer")}
                    </span>
                  </Label>
                  <Label
                    htmlFor="merchant"
                    className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      formData.role === "merchant"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <RadioGroupItem value="merchant" id="merchant" className="sr-only" />
                    <Store className={`h-6 w-6 ${formData.role === "merchant" ? "text-primary" : "text-muted-foreground"}`} />
                    <span className={`font-medium ${formData.role === "merchant" ? "text-primary" : ""}`}>
                      {t("registerAsMerchant")}
                    </span>
                  </Label>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="fullName">{t("fullName")}</Label>
                <Input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">{t("email")}</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="email@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  dir="ltr"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">{t("phone")}</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+213 5XX XXX XXX"
                  value={formData.phone}
                  onChange={handleChange}
                  dir="ltr"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">{t("password")}</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  dir="ltr"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">{t("confirmPassword")}</Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  dir="ltr"
                />
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading && <Loader2 className="me-2 h-4 w-4 animate-spin" />}
                {t("signup")}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                {t("hasAccount")}{" "}
                <Link href="/auth/login" className="text-primary hover:underline font-medium">
                  {t("login")}
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
}
