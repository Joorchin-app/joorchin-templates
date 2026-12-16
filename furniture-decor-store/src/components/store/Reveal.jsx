import { useEffect, useRef, useState } from "react";

export default function Reveal({ className = "", children, once = true, ...props }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === "undefined");

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        if (once) observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [once]);

  return (
    <section ref={ref} className={`fh-reveal ${visible ? "is-visible" : ""} ${className}`.trim()} {...props}>
      {children}
    </section>
  );
}
