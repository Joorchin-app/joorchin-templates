/**
 * قلاب‌های اشتراکی تراکنش‌ها — React Query برای واکشی/اعتبار سنجی + اعلان‌های sonner.
 */

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/components/ui/sonner";
import { KIND_META, fetchTransactions, removeTransaction, saveTransaction } from "./transactions";

const QUERY_KEY = ["transactions"];

/** فهرست تراکنش‌ها — کش مشترک بین داشبورد و فهرست. */
export function useTransactions() {
  return useQuery({ queryKey: QUERY_KEY, queryFn: fetchTransactions });
}

function invalidateTransactions(queryClient) {
  void queryClient.invalidateQueries({ queryKey: QUERY_KEY });
}

/** ثبت تراکنش جدید یا ذخیرهٔ ویرایش. */
export function useSaveTransaction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (tx) => saveTransaction(tx),
    onSuccess: (saved, variables) => {
      invalidateTransactions(queryClient);
      const kind = KIND_META[saved?.kind ?? variables?.kind];
      toast.success(
        variables?.id ? "تغییرات تراکنش ذخیره شد" : "تراکنش با موفقیت ثبت شد",
        {
          description: kind ? `${kind.label} — ${saved?.note || variables?.note || ""}` : undefined,
        },
      );
    },
    onError: (error) => {
      toast.error(error?.message || "ثبت تراکنش انجام نشد", {
        description: "دوباره تلاش کنید یا وضعیت اتصال را بررسی کنید.",
      });
    },
  });
}

/** حذف تراکنش با تأیید. */
export function useRemoveTransaction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => removeTransaction(id),
    onSuccess: () => {
      invalidateTransactions(queryClient);
      toast.success("تراکنش حذف شد");
    },
    onError: (error) => {
      toast.error(error?.message || "حذف تراکنش انجام نشد");
    },
  });
}
