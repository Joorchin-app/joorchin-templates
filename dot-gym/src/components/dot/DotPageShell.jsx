import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DotHeader from "./DotHeader";
import DotFooter from "./DotFooter";
import BookingDialog from "./BookingDialog";
import MemberPortalDialog from "./MemberPortalDialog";
import SeoHead from "@/seo/SeoHead";
import { image } from "@/lib/images";
import { ScrollProgressRail } from "./motion/pageMotions";

/**
 * Shared chrome shell for dedicated subpages.
 * Leaves <main> surface/layout completely open so each page can own its own
 * distinct visual design language.
 */
export function DotPageShell({
  children,
  title,
  description,
  mainClassName = "flex-1",
  shellClassName = "bg-dark-surface text-dark-on-surface",
  bookingContext: externalBookingContext,
  onBookingContextChange,
}) {
  const navigate = useNavigate();
  const [internalBooking, setInternalBooking] = useState(null);
  const [memberPortalOpen, setMemberPortalOpen] = useState(false);

  const isControlled = onBookingContextChange !== undefined;
  const bookingContext = isControlled ? externalBookingContext : internalBooking;
  const setBookingContext = isControlled ? onBookingContextChange : setInternalBooking;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  function openGeneralBooking() {
    setBookingContext({
      eyebrow: "شروع مسیر",
      heading: "رزرو جلسه اول",
      requestType: "trial_session",
      programTitle: "بازدید و ارزیابی اولیه رایگان در باشگاه دات",
    });
  }

  return (
    <div className={`min-h-screen flex flex-col ${shellClassName}`} dir="rtl">
      <SeoHead
        title={title}
        description={description}
        ogImage={image("dot-logo")}
      />
      <ScrollProgressRail />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-50 focus:bg-primary focus:text-on-primary focus:px-4 focus:py-2 focus:rounded-md font-label text-[13px] font-semibold"
      >
        رفتن به محتوای اصلی
      </a>

      <DotHeader
        onOpenMemberPortal={() => setMemberPortalOpen(true)}
        onOpenBooking={openGeneralBooking}
      />

      <main id="main-content" className={mainClassName}>
        {typeof children === "function"
          ? children({ openBooking: setBookingContext, openGeneralBooking })
          : children}
      </main>

      <DotFooter />

      <BookingDialog
        open={Boolean(bookingContext)}
        onClose={() => setBookingContext(null)}
        context={bookingContext}
      />

      <MemberPortalDialog
        open={memberPortalOpen}
        onClose={() => setMemberPortalOpen(false)}
        onGoToMembership={() => navigate("/membership")}
      />
    </div>
  );
}

export default DotPageShell;
