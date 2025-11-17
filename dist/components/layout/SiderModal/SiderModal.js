"use client";
import { jsxs as r, jsx as s } from "react/jsx-runtime";
import { forwardRef as y } from "react";
import c from "clsx";
import { Button as l } from "../../base/Button/Button.js";
import { Icon as h } from "../../base/Icon/Icon.js";
import { useXData as u } from "../../context/useContext.js";
import e from "./siderModal.module.scss.js";
const x = y((d, m) => {
  const {
    className: t,
    children: n,
    title: N,
    icon: i,
    primaryButtonProps: o = {},
    secondaryButtonProps: a = {}
  } = d, { setSiderMode: p } = u(), f = c(
    e.siderModal,
    t
  );
  return /* @__PURE__ */ r(
    "div",
    {
      ref: m,
      className: f,
      role: "dialog",
      children: [
        /* @__PURE__ */ r("div", { className: e.header, children: [
          /* @__PURE__ */ s(l, { className: e.back, icon: "f053", onClick: () => p("closed") }),
          i && /* @__PURE__ */ s(h, { className: e.icon, code: i, type: "duotone" }),
          /* @__PURE__ */ s("p", { className: e.title, children: N })
        ] }),
        /* @__PURE__ */ s("div", { className: e.body, children: n }),
        /* @__PURE__ */ r("div", { className: e.footer, children: [
          /* @__PURE__ */ s(
            l,
            {
              type: "primary",
              ...o,
              className: c(e.primaryButton, o == null ? void 0 : o.className)
            }
          ),
          /* @__PURE__ */ s(
            l,
            {
              type: "secondary",
              ...a,
              className: c(e.secondaryButton, a == null ? void 0 : a.className)
            }
          )
        ] })
      ]
    }
  );
});
x.displayName = "SiderModal";
export {
  x as SiderModal
};
