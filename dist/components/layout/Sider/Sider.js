"use client";
import { jsxs as g, jsx as t } from "react/jsx-runtime";
import { forwardRef as x, useRef as c } from "react";
import N from "clsx";
import { useXData as W } from "../../context/useContext.js";
import e from "./sider.module.scss.js";
const v = x((a, m) => {
  var l, o;
  const {
    className: h,
    children: f,
    leftSider: s,
    showMiniLeftSider: p = !0,
    rightSider: n,
    showMiniRightSider: S = !1
  } = a, { siderMode: d } = W(), i = c(null), r = c(null), u = N(
    e.sider,
    d === "left" && s && e.leftOpen,
    p && e.miniLeftSider,
    d === "right" && n && e.rightOpen,
    S && e.miniRightSider,
    h
  );
  return /* @__PURE__ */ g(
    "main",
    {
      ref: m,
      className: u,
      style: {
        "--leftSiderWidth": `${(l = i == null ? void 0 : i.current) == null ? void 0 : l.clientWidth}px`,
        "--rightSiderWidth": `${(o = r == null ? void 0 : r.current) == null ? void 0 : o.clientWidth}px`
      },
      role: "region",
      children: [
        /* @__PURE__ */ t("div", { ref: i, className: e.leftSiderContainer, children: s }),
        /* @__PURE__ */ t("div", { ref: r, className: e.rightSiderContainer, children: n }),
        /* @__PURE__ */ t("div", { className: e.content, children: f })
      ]
    }
  );
});
v.displayName = "Sider";
export {
  v as Sider
};
