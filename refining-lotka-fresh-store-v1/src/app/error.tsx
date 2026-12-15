"use client";

import { useEffect } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ErrorState } from "@/components/States";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-5 py-24">
        <ErrorState
          title="خطایی در نمایش صفحه پیش آمد"
          message={error.message || "لطفاً دوباره تلاش کنید."}
          onRetry={reset}
        />
      </main>
      <SiteFooter />
    </>
  );
}
