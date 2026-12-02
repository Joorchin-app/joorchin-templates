/**
 * عنوان تب مرورگر برای هر صفحه — «عنوان | چکوارا».
 */

import { useEffect } from "react";
import { BRAND } from "./brand.js";

export function usePageTitle(title) {
  useEffect(() => {
    const previous = document.title;
    document.title = title ? `${title} | ${BRAND.name}` : `${BRAND.name} | ${BRAND.tagline}`;
    return () => {
      document.title = previous;
    };
  }, [title]);
}

export default usePageTitle;
