/**
 * ورود پلکانی عناصر — کانتینر و آیتم با واریانت‌های مشترک framer-motion.
 */

import { motion } from "framer-motion";

import { riseItem, staggerParent } from "./presets.js";

/** بخش با ورود پلکانی فرزندان؛ فرزندان باید RevealItem باشند. */
export function Reveal({ as = "div", className, children, inView = false, ...rest }) {
  const Comp = motion[as] ?? motion.div;
  const trigger = inView
    ? { whileInView: "show", viewport: { once: true, margin: "-60px" } }
    : { animate: "show" };
  return (
    <Comp className={className} variants={staggerParent} initial="hidden" {...trigger} {...rest}>
      {children}
    </Comp>
  );
}

export function RevealItem({ as = "div", className, children, ...rest }) {
  const Comp = motion[as] ?? motion.div;
  return (
    <Comp className={className} variants={riseItem} {...rest}>
      {children}
    </Comp>
  );
}

export default Reveal;
