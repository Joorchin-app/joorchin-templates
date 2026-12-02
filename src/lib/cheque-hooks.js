/**
 * قلاب‌های اشتراکی چک — React Query برای واکشی/اعتبار سنجی + اعلان‌های sonner.
 */

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/components/ui/sonner";
import { celebrate } from "./celebrate.js";
import {
  DIRECTION_META,
  STATUS_META,
  fetchCheques,
  removeCheque,
  saveCheque,
} from "./cheques";

const QUERY_KEY = ["cheques"];

/** فهرست چک‌ها — کش مشترک بین داشبورد، فهرست و تقویم. */
export function useCheques() {
  return useQuery({ queryKey: QUERY_KEY, queryFn: fetchCheques });
}

function invalidateCheques(queryClient) {
  void queryClient.invalidateQueries({ queryKey: QUERY_KEY });
}

/** ثبت چک جدید یا ذخیرهٔ ویرایش. */
export function useSaveCheque() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (cheque) => saveCheque(cheque),
    onSuccess: (saved, variables) => {
      invalidateCheques(queryClient);
      const direction = DIRECTION_META[saved?.direction ?? variables?.direction];
      toast.success(
        variables?.id ? "تغییرات چک ذخیره شد" : "چک با موفقیت ثبت شد",
        {
          description: direction
            ? `${direction.label} — ${saved?.counterparty || variables?.counterparty || ""}`
            : undefined,
        },
      );
    },
    onError: (error) => {
      toast.error(error?.message || "ثبت چک انجام نشد", {
        description: "دوباره تلاش کنید یا وضعیت اتصال را بررسی کنید.",
      });
    },
  });
}

const STATUS_TOAST = {
  pending: "چک به حالت «در جریان» برگشت",
  cleared: "چک پاس شد!",
  bounced: "چک «برگشتی» علامت خورد",
  cancelled: "چک باطل شد",
};

/** تغییر وضعیت یک چک با یک کلیک. */
export function useSetChequeStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ cheque, status }) =>
      saveCheque({ ...cheque, status }),
    onSuccess: (_saved, { status }) => {
      invalidateCheques(queryClient);
      if (status === "cleared") celebrate();
      toast.success(STATUS_TOAST[status] || "وضعیت چک به‌روزرسانی شد", {
        description: status === "cleared" ? "یک قدم دیگر به سمت آرامش مالی." : undefined,
      });
    },
    onError: (error) => {
      toast.error(error?.message || "تغییر وضعیت انجام نشد");
    },
  });
}

/** حذف چک با تأیید. */
export function useRemoveCheque() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => removeCheque(id),
    onSuccess: () => {
      invalidateCheques(queryClient);
      toast.success("چک حذف شد");
    },
    onError: (error) => {
      toast.error(error?.message || "حذف چک انجام نشد");
    },
  });
}

export { STATUS_META };
