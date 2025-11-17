"use client";
import { jsxs as f, Fragment as q, jsx as l } from "react/jsx-runtime";
import { forwardRef as D, useMemo as g, useState as p, useEffect as L } from "react";
import { useFloating as U, autoUpdate as z, shift as A, flip as B, offset as G, useTransitionStyles as J, useInteractions as K, useClick as Q, useDismiss as V } from "@floating-ui/react";
import C from "clsx";
import { colord as t, getFormat as H } from "colord";
import { ColorPicker as W } from "../ColorPicker/ColorPicker.js";
import { Icon as X } from "../Icon/Icon.js";
import { Textfield as Y } from "../Textfield/Textfield.js";
import "../../../utils/constants/commons.js";
import { mergeRefs as Z } from "../../../utils/function/mergeRefs.js";
import h from "./colorPopper.module.scss.js";
const _ = D((v, y) => {
  const { className: P, popperClassName: F, placeholder: N = "Color Picker", showReset: R = !0, shade: b, alpha: k, color: s, setColor: o } = v, u = g(() => t(s), []), r = g(() => H(s), [s]), [i, n] = p(t(s).toHsv()), [w, a] = p(t(s).toHex()), [I, d] = p(!1), { refs: x, floatingStyles: S, context: c } = U({
    open: I,
    onOpenChange: d,
    middleware: [
      A(),
      B(),
      G(({ placement: e }) => e === "bottom" ? 10 : 16)
    ],
    whileElementsMounted: z
  }), { isMounted: T, styles: E } = J(c, {
    duration: 200,
    initial: (e) => ({
      opacity: 0,
      scale: 0.9,
      translate: (e == null ? void 0 : e.side) === "bottom" ? "0 12px" : "0 -12px"
    })
  }), { getReferenceProps: M, getFloatingProps: O } = K([
    Q(c),
    V(c)
  ]), j = (e) => {
    const m = H(e);
    a(e), m && (m === "hex" && e.length > 6 || m !== "hex") && n(t(e).toHsv());
  };
  return L(() => {
    const e = t(i);
    e.isEqual(t(s)) || (r === "rgb" ? o == null || o(e.toRgb()) : r === "hex" ? o == null || o(e.toHex()) : r === "hsl" ? o == null || o(e.toHsl()) : r === "hsv" && (o == null || o(e.toHsv())));
  }, [s, r, i, o]), /* @__PURE__ */ f(q, { children: [
    /* @__PURE__ */ l(
      Y,
      {
        className: C(h.colorInput, P),
        ref: x.setReference,
        placeholder: N,
        icon: "color",
        value: w,
        onChange: (e) => j(e.target.value),
        style: { "--chipColor": t(i).toHex() },
        onFocus: () => d(!0),
        ...M()
      }
    ),
    T && /* @__PURE__ */ f(
      "div",
      {
        ref: Z([y, x.setFloating]),
        className: C(h.colorPopper, F),
        style: { ...S, ...E },
        ...O(),
        children: [
          /* @__PURE__ */ f("div", { className: h.header, children: [
            /* @__PURE__ */ l("h1", { children: "Choose a color" }),
            R && /* @__PURE__ */ l(
              X,
              {
                code: "f1da",
                onClick: () => {
                  n(u.toHsv()), a(u.toHex());
                }
              }
            )
          ] }),
          /* @__PURE__ */ l(
            W,
            {
              shade: b,
              alpha: k,
              color: i,
              setColor: (e) => {
                n(e), a(t(e).toHex());
              }
            }
          )
        ]
      }
    )
  ] });
});
_.displayName = "ColorPopper";
export {
  _ as ColorPopper
};
