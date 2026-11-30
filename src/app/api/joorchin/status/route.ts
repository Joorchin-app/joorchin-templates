import { NextResponse } from "next/server";
import { joorchinStatus } from "@/lib/joorchin";

export const dynamic = "force-dynamic";

/** وضعیت اتصال به جورچین — برای نمایش روی صفحهٔ تسویه */
export async function GET() {
  const status = joorchinStatus();
  return NextResponse.json({
    ...status,
    onlinePayment: status.configured ? "درگاه جورچین" : "درگاه آزمایشی",
    features: ["online_payment", "cod", "pwa"],
  });
}
