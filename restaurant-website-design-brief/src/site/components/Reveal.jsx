import { useEffect, useRef, useState } from "react";
function Reveal({ children, className = "", delay = 0, as = "div" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);
  const Tag = as;
  return <Tag
    ref={ref}
    className={`reveal ${shown ? "is-in" : ""} ${className}`}
    style={{ transitionDelay: `${delay}ms` }}
  >
      {children}
    </Tag>;
}
export {
  Reveal
};
