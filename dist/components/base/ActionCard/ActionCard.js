"use client";
import { jsx as m } from "react/jsx-runtime";
import { forwardRef as p } from "react";
import f from "clsx";
import t from "./actionCard.module.scss.js";
import { EActionCardSize as i } from "./types.js";
const C = p((e, a) => {
  const {
    className: s,
    children: c,
    style: n = {},
    size: r = "default",
    onClick: d
  } = e, o = Array.isArray(r) ? r : [i[r], i[r]], l = f(
    t.actionCard,
    "shadowRipple",
    t[`${r}Size`],
    s
  );
  return /* @__PURE__ */ m(
    "div",
    {
      ref: a,
      className: l,
      style: {
        "--cardWidth": `${o[0]}px`,
        "--cardHeight": `${o[1]}px`,
        ...n
      },
      onClick: d,
      role: "contentinfo",
      children: c
    }
  );
});
C.displayName = "ActionCard";
export {
  C as ActionCard
};
