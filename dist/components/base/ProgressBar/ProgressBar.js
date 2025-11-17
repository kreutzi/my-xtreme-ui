"use client";
import { jsx as e } from "react/jsx-runtime";
import { forwardRef as p } from "react";
import n from "clsx";
import r from "./progressbar.module.scss.js";
const c = p((o, t) => {
  const { className: a, progress: m = 100, intermediate: s = !1 } = o, i = s ? 150 : Math.min(Math.max(m, 0), 100), l = n(
    r.progressBar,
    s && r.intermediate,
    a
  );
  return /* @__PURE__ */ e(
    "div",
    {
      ref: t,
      className: l,
      role: "progressbar",
      children: /* @__PURE__ */ e("span", { className: r.progress, style: { width: `${i}%` } })
    }
  );
});
c.displayName = "ProgressBar";
export {
  c as ProgressBar
};
