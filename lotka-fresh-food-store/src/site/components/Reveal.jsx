import { createElement } from "react";
import { motion, useReducedMotion } from "framer-motion";

const MotionDiv = motion.div;

function Reveal({ children, delay = 0, y = 22, rotate = 0, className }) {
  const reduce = useReducedMotion();
  return createElement(MotionDiv, {
    className,
    initial: reduce ? { opacity: 1 } : { opacity: 0, y, rotate },
    whileInView: { opacity: 1, y: 0, rotate: 0 },
    viewport: { once: true, margin: "-70px" },
    transition: { duration: 0.55, delay, ease: [0.2, 0.7, 0.3, 1] },
  }, children);
}

export default Reveal;
