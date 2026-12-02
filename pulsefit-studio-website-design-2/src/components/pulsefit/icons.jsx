import { cn } from "@/lib/pulsefit/cn.js";

export const InstagramIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...p}>
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.6" cy="6.4" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const TikTokIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
  </svg>
);

export const YouTubeIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M23 7.5a3.4 3.4 0 0 0-2.4-2.4C18.5 4.5 12 4.5 12 4.5s-6.5 0-8.6.6A3.4 3.4 0 0 0 1 7.5 35.6 35.6 0 0 0 .5 12a35.6 35.6 0 0 0 .5 4.5 3.4 3.4 0 0 0 2.4 2.4c2.1.6 8.6.6 8.6.6s6.5 0 8.6-.6a3.4 3.4 0 0 0 2.4-2.4 35.6 35.6 0 0 0 .5-4.5 35.6 35.6 0 0 0-.5-4.5zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
  </svg>
);

export const FacebookIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M14 8.5V6.8c0-.8.5-1.3 1.4-1.3H17V2.2C16.6 2.1 15.4 2 14.1 2 11.3 2 10 3.7 10 6.5v2H7.5V12H10v10h4V12h2.8l.5-3.5H14z" />
  </svg>
);

export const PulseMark = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.75} strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M2 13h4.2l2-5.5 3.6 11 3-8.5 1.4 3H22" />
  </svg>
);

export const Sparkle = ({ className, ...p }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={cn("shrink-0", className)} {...p}>
    <path d="M12 0l2.7 9.3L24 12l-9.3 2.7L12 24l-2.7-9.3L0 12l9.3-2.7z" />
  </svg>
);

export function Logo({ className, onClick }) {
  return (
    <a href="#top" onClick={onClick} className={cn("group flex items-center gap-2.5", className)} aria-label="PulseFit Studio">
      <span className="grid size-10 -skew-x-12 place-items-center bg-blaze transition-colors duration-300 group-hover:bg-volt">
        <PulseMark className="size-6 skew-x-12 text-black" />
      </span>
      <span className="leading-none" lang="en">
        <span className="block font-display text-[26px] tracking-wide">
          PULSE<span className="text-blaze">FIT</span>
        </span>
        <span className="mt-0.5 block font-cond text-[10px] font-bold tracking-[0.55em] text-volt">STUDIO</span>
      </span>
    </a>
  );
}
