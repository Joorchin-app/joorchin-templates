/**
 * tazeh market — icon name → component registry.
 *
 * Kept in a plain `.js` module (no JSX) so `icons.jsx` exports only components
 * and this file can map editorial icon names to those components.
 */

import {
  Snowflake,
  Clock,
  Leaf,
  Shield,
  Truck,
  Fish,
  Chicken,
  Meat,
} from "./icons.jsx";

/** Map a benefit/plan/care icon name to a component. */
export const iconByName = {
  snowflake: Snowflake,
  clock: Clock,
  leaf: Leaf,
  shield: Shield,
  truck: Truck,
  fish: Fish,
  chicken: Chicken,
  meat: Meat,
};
