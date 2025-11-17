"use client";
import { jsxs as w, jsx as o } from "react/jsx-runtime";
import { forwardRef as v, useMemo as f } from "react";
import D from "clsx";
import { Icon as F } from "../Icon/Icon.js";
import r from "./textfield.module.scss.js";
const L = v((g, T) => {
  const {
    className: C,
    style: I,
    type: e = "text",
    textarea: n,
    placeholder: a,
    autoComplete: m = "off",
    autoFocus: d,
    icon: l,
    iconType: E = "regular",
    value: s,
    onChange: h,
    onFocus: x,
    onBlur: y,
    onKeyUp: c,
    onKeyDown: i,
    onEnterKey: u
  } = g, p = f(() => {
    if (n === !0) return null;
    if (l) return l;
    if (e === "number") return "23";
    if (e === "search") return "f002";
    if (e === "password") return "f30d";
  }, [n, l, e]), K = f(() => {
    if (a) return a;
    if (e === "number") return "Enter a number";
    if (e === "search") return "Search";
    if (e === "password") return "Enter password";
    if (e === "phone") return "Enter phone number";
  }, [a, e]), j = f(() => e === "phone" ? "number" : e, [e]), N = (t) => {
    c == null || c(t);
  }, b = (t) => {
    t.key === "Enter" && (u == null || u(t)), i == null || i(t);
  }, k = D(
    r.textfield,
    p && r.withIcon,
    n && r.textarea,
    s && r.hasValue,
    e === "phone" && r.phone,
    C
  );
  return /* @__PURE__ */ w(
    "div",
    {
      ref: T,
      className: k,
      role: "textbox",
      style: I,
      children: [
        p && !n && /* @__PURE__ */ o(F, { className: r.icon, code: p, type: E }),
        e === "phone" && /* @__PURE__ */ w("div", { className: r.dialCode, children: [
          /* @__PURE__ */ o("span", { style: { backgroundImage: "url(https://flagcdn.com/in.svg)" } }),
          /* @__PURE__ */ o("p", { children: "+91" })
        ] }),
        n ? /* @__PURE__ */ o(
          "textarea",
          {
            className: r.input,
            autoFocus: d,
            autoComplete: m,
            value: s,
            onChange: h,
            onFocus: x,
            onBlur: y,
            onKeyUp: N,
            onKeyDown: b
          }
        ) : /* @__PURE__ */ o(
          "input",
          {
            className: r.input,
            type: j,
            autoFocus: d,
            autoComplete: m,
            value: s,
            onChange: h,
            onFocus: x,
            onBlur: y,
            onKeyUp: N,
            onKeyDown: b
          }
        ),
        /* @__PURE__ */ o("label", { className: r.placeholder, children: K })
      ]
    }
  );
});
L.displayName = "Textfield";
export {
  L as Textfield
};
