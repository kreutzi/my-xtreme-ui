"use client";
import { jsxs as N, jsx as e } from "react/jsx-runtime";
import { forwardRef as x } from "react";
import B from "clsx";
import { Icon as g } from "../Icon/Icon.js";
import { ProgressBar as h } from "../ProgressBar/ProgressBar.js";
import o from "./button.module.scss.js";
import { EButtonTypes as C } from "./types.js";
const T = x((c, m) => {
  const {
    className: p,
    style: f = {},
    label: t,
    type: l = "primary",
    size: s = "default",
    disabled: u = !1,
    loading: i = !1,
    icon: n,
    iconType: d,
    iconPosition: r = "left",
    onClick: y
  } = c, a = () => n ? /* @__PURE__ */ e(g, { className: o.icon, code: n, type: d, size: s }) : null, b = B(
    o.button,
    "shadowRipple",
    o[`${l}Type`],
    o[`${s}Size`],
    !t && o.iconOnly,
    i && o.loading,
    p
  );
  return !t && !n ? null : /* @__PURE__ */ N(
    "button",
    {
      ref: m,
      className: b,
      style: f,
      onClick: y,
      disabled: u,
      role: "button",
      children: [
        l.includes(C.link) && /* @__PURE__ */ e(h, { className: o.underline, intermediate: i }),
        r === "left" && /* @__PURE__ */ e(a, {}),
        t && /* @__PURE__ */ e("span", { className: o.label, children: t }),
        r === "right" && /* @__PURE__ */ e(a, {})
      ]
    }
  );
});
T.displayName = "Button";
export {
  T as Button
};
