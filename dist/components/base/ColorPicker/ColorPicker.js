"use client";
import { jsxs as n, jsx as a } from "react/jsx-runtime";
import { forwardRef as p } from "react";
import f from "@uiw/react-color-alpha";
import d from "@uiw/react-color-shade-slider";
import C from "@uiw/react-color-wheel";
import N from "clsx";
import e from "./colorPicker.module.scss.js";
const v = p((l, m) => {
  const { className: c, shade: t = !0, alpha: h = !0, color: o = { h: 0, s: 0, v: 100, a: 1 }, setColor: s } = l, i = N(e.colorPicker, c);
  return /* @__PURE__ */ n(
    "div",
    {
      ref: m,
      className: i,
      children: [
        /* @__PURE__ */ a(
          C,
          {
            className: e.wheel,
            color: o,
            onChange: (r) => s(r.hsva)
          }
        ),
        t && /* @__PURE__ */ a(
          d,
          {
            className: e.shade,
            hsva: o,
            onChange: ({ v: r }) => s({ ...o, v: r })
          }
        ),
        h && /* @__PURE__ */ a(
          f,
          {
            className: e.alpha,
            hsva: o,
            onChange: ({ a: r }) => s({ ...o, a: r })
          }
        )
      ]
    }
  );
});
v.displayName = "ColorPicker";
export {
  v as ColorPicker
};
