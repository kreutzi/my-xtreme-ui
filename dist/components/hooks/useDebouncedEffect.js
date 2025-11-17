"use client";
import { useEffect as r } from "react";
const n = (t, o, e) => {
  r(() => {
    const c = setTimeout(() => t(), e);
    return () => clearTimeout(c);
  }, [...o || [], e]);
};
export {
  n as useDebouncedEffect
};
