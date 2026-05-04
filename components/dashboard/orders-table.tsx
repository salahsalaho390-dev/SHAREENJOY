"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n/context";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Eye } from "lucide-react";

// Sample orders data
const sampleOrders = [
  {
    id: "1",
    order_number: "ORD-001",
    customer_name: "أحمد محمد",
    customer_phone: "+213 555 123 456",
    total_amount: 8500,
    status: "pending" as const,
    payment_method: "cod" as const,
    created_at: "2024-01-15T10:30:00Z",
  },
  {
    id: "2",
    order_number: "ORD-002",
    customer_name: "فاطمة بن علي",
    customer_phone: "+213 555 789 012",
    total_amount: 12500,
    status: "confirmed" as const,
    payment_method: "whatsapp" as const,
    created_at: "2024-01-14T14:20:00Z",
  },
  {
    id: "3",
    order_number: "ORD-003",
    customer_name: "كريم حداد",
    customer_phone: "+213 555 456 789",
    total_amount: 45000,
    status: "shipped" as const,
    payment_method: "cod" as const,
    created_at: "2024-01-13T09:15:00Z",
  },
  {
    id: "4",
    order_number: "ORD-004",
    customer_name: "سارة بوزيد",
    customer_phone: "+213 555 321 654",
    total_amount: 3500,
    status: "delivered" as const,
    payment_method: "whatsapp" as const,
    created_at: "2024-01-12T16:45:00Z",
  },
];

export function OrdersTable() {
  const { t, locale } = useI18n();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat(
      locale === "ar" ? "ar-DZ" : locale === "fr" ? "fr-DZ" : "en-DZ"
    ).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(
      locale === "ar" ? "ar-DZ" : locale === "fr" ? "fr-DZ" : "en-US",
      { year: "numeric", month: "short", day: "numeric" }
    );
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { variant: "default" | "secondary" | "destructive" | "outline"; label: string }> = {
      pending: {
        variant: "secondary",
        label: t("pending"),
      },
      confirmed: {
        variant: "default",
        label: t("confirmed"),
      },
      processing: {
        variant: "outline",
        label: t("processing"),
      },
      shipped: {
        variant: "default",
        label: t("shipped"),
      },
      delivered: {
        variant: "default",
        label: t("delivered"),
      },
      cancelled: {
        variant: "destructive",
        label: t("cancelled"),
      },
    };

    const config = statusConfig[status] || statusConfig.pending;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const filteredOrders = sampleOrders.filter((order) => {
    const matchesSearch =
      order.order_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer_name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <Card>
      <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <CardTitle>{t("manageOrders")}</CardTitle>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={locale === "ar" ? "بحث في الطلبات..." : locale === "fr" ? "Rechercher commandes..." : "Search orders..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="ps-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder={t("orderStatus")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">
                {locale === "ar" ? "جميع الحالات" : locale === "fr" ? "Tous les statuts" : "All statuses"}
              </SelectItem>
              <SelectItem value="pending">{t("pending")}</SelectItem>
              <SelectItem value="confirmed">{t("confirmed")}</SelectItem>
              <SelectItem value="shipped">{t("shipped")}</SelectItem>
              <SelectItem value="delivered">{t("delivered")}</SelectItem>
              <SelectItem value="cancelled">{t("cancelled")}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("orderNumber")}</TableHead>
                <TableHead>
                  {locale === "ar" ? "العميل" : locale === "fr" ? "Client" : "Customer"}
                </TableHead>
                <TableHead>{t("orderTotal")}</TableHead>
                <TableHead>{t("paymentMethod")}</TableHead>
                <TableHead>{t("orderStatus")}</TableHead>
                <TableHead>{t("orderDate")}</TableHead>
                <TableHead className="w-[80px]">
                  {locale === "ar" ? "الإجراءات" : locale === "fr" ? "Actions" : "Actions"}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.order_number}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium text-foreground">{order.customer_name}</p>
                      <p className="text-sm text-muted-foreground" dir="ltr">
                        {order.customer_phone}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">
                    {formatPrice(order.total_amount)} {t("currency")}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {order.payment_method === "cod" ? t("cashOnDelivery") : t("whatsappPayment")}
                    </Badge>
                  </TableCell>
                  <TableCell>{getStatusBadge(order.status)}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {formatDate(order.created_at)}
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon">
                      <Eye className="h-4 w-4" />
                      <span className="sr-only">
                        {locale === "ar" ? "عرض" : locale === "fr" ? "Voir" : "View"}
                      </span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            {locale === "ar"
              ? "لا توجد طلبات"
              : locale === "fr"
              ? "Aucune commande trouvée"
              : "No orders found"}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
