"use client";
import { useState as n, useEffect as c } from "react";
const o = {
  mobile: "(max-width: 639px)",
  tablet: "(min-width: 640px) and (max-width: 1023px)"
}, l = () => {
  const [e, i] = n("desktop");
  return c(() => {
    const t = {
      mobile: window.matchMedia(o.mobile),
      tablet: window.matchMedia(o.tablet)
    }, a = () => i(t.mobile.matches ? "mobile" : t.tablet.matches ? "tablet" : "desktop");
    return a(), Object.values(t).forEach((s) => s.addEventListener("change", a)), () => Object.values(t).forEach((s) => s.removeEventListener("change", a));
  }, []), {
    screenType: e,
    isMobile: e === "mobile",
    isTablet: e === "tablet",
    isDesktop: e === "desktop"
  };
};
export {
  l as useScreenType
};
