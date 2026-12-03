import { useEffect, useState } from "react";
import { Zap } from "lucide-react";
import { cn } from "@/site/utils/cn";
import { Button } from "./ui/Button";
function StickyBook({ onClick }) {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const form = document.getElementById("book");
    if (!form || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => setHidden(entries.some((entry) => entry.isIntersecting)), {
      threshold: 0.1
    });
    io.observe(form);
    return () => io.disconnect();
  }, []);
  return <div
    className={cn(
      "fixed inset-x-0 bottom-0 z-40 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-10 transition-transform duration-300 ease-out md:hidden",
      hidden && "pointer-events-none translate-y-full"
    )}
    aria-hidden={hidden}
  >
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink via-ink/85 to-transparent" aria-hidden />
      <div className={cn("relative px-4", hidden && "invisible")}>
        <Button size="lg" className="w-full" onClick={onClick} tabIndex={hidden ? -1 : 0} icon={<Zap className="h-5 w-5" />}>
          Book Now · Free Class
        </Button>
      </div>
    </div>;
}
export {
  StickyBook
};
