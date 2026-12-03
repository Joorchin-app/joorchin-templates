import { motion, useReducedMotion } from "framer-motion";
function Reveal({
  children,
  delay = 0,
  y = 22,
  rotate = 0,
  className
}) {
  const reduce = useReducedMotion();
  return <motion.div
    className={className}
    initial={reduce ? { opacity: 1 } : { opacity: 0, y, rotate }}
    whileInView={{ opacity: 1, y: 0, rotate: 0 }}
    viewport={{ once: true, margin: "-70px" }}
    transition={{ duration: 0.55, delay, ease: [0.2, 0.7, 0.3, 1] }}
  >
      {children}
    </motion.div>;
}
export {
  Reveal as default
};
