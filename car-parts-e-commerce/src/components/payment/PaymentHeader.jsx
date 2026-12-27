import { Link } from "react-router-dom";
import { Lock } from "lucide-react";
import { ApexLogo } from "@/components/ApexHeader";
import { toPersianDigits } from "@/data/apexData";
import { STEPS } from "./paymentConfig";

export default function PaymentHeader({ currentStepIndex }) {
  return (
    <header className="border-b border-white/[0.07] bg-[#070709]/90 backdrop-blur-xl sticky top-0 z-30 print:hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 shrink-0 group">
          <ApexLogo />
          <div className="leading-tight hidden sm:block">
            <div className="text-sm font-extrabold text-white">اپکس موتور</div>
            <div className="text-[10px] tracking-[0.2em] text-[#FF5A1F] font-semibold">
              APEX MOTOR
            </div>
          </div>
        </Link>

        <div className="flex items-center gap-2 sm:gap-4" aria-label="مراحل خرید">
          {STEPS.map((s, idx) => {
            const isCompleted = idx < currentStepIndex;
            const isActive = idx === currentStepIndex;
            return (
              <div key={s.id} className="flex items-center gap-2 sm:gap-3">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center transition-colors ${
                      isActive
                        ? "bg-[#FF5A1F] text-white shadow-[0_0_16px_rgba(255,90,31,0.5)]"
                        : isCompleted
                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                        : "bg-white/[0.06] text-zinc-500 border border-white/10"
                    }`}
                  >
                    {isCompleted ? "✓" : toPersianDigits(idx + 1)}
                  </span>
                  <span
                    className={`text-xs font-semibold hidden md:inline ${
                      isActive
                        ? "text-white"
                        : isCompleted
                        ? "text-zinc-300"
                        : "text-zinc-500"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                {idx < STEPS.length - 1 && (
                  <div
                    className={`w-6 sm:w-12 h-[2px] rounded-full ${
                      isCompleted ? "bg-emerald-500/50" : "bg-white/10"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 text-xs text-zinc-400 shrink-0">
          <Lock className="w-3.5 h-3.5 text-emerald-400" />
          <span className="hidden sm:inline">پرداخت امن SSL</span>
        </div>
      </div>
    </header>
  );
}
