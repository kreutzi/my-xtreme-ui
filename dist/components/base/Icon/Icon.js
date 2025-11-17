"use client";
import { jsx as p } from "react/jsx-runtime";
import { forwardRef as l } from "react";
import a from "clsx";
import "../../../utils/constants/commons.js";
import { unicodeToString as f } from "../../../utils/function/string.js";
/* empty css          */
import { EIconSize as d } from "./types.js";
const u = l((e, i) => {
  const { className: n, code: r, type: c = "light", size: o = "default", onClick: t } = e, m = `${typeof o == "number" ? o : d[o]}px`, s = a(
    "xtrIcon",
    "fontAwesome",
    c,
    t && "iconButton",
    n
  );
  return /* @__PURE__ */ p(
    "i",
    {
      ref: i,
      className: s,
      style: { "--iconSize": m },
      "data-content": f(r),
      role: "img",
      onClick: t
    }
  );
});
u.displayName = "Icon";
export {
  u as Icon
};
