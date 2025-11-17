"use client";
import { jsxs as f, jsx as c } from "react/jsx-runtime";
import { forwardRef as j, useState as C, useEffect as L } from "react";
import d from "clsx";
import { Icon as T } from "../../base/Icon/Icon.js";
import i from "./navigation.module.scss.js";
const $ = j((h, p) => {
  const { className: N, children: g, hrefPropName: v = "href", routes: x = [], pathname: s = "", as: e = "a" } = h, [n, l] = C("/"), y = d(
    i.navigation,
    N
  );
  return L(() => {
    n === s && l("/");
  }, [n, s]), /* @__PURE__ */ f(
    "nav",
    {
      ref: p,
      className: y,
      role: "navigation",
      children: [
        /* @__PURE__ */ c("div", { className: i.brand, children: g }),
        /* @__PURE__ */ c("div", { className: i.routeList, children: x.map((a, b) => {
          var m;
          return /* @__PURE__ */ f(
            e,
            {
              className: d(
                i.route,
                (a == null ? void 0 : a.href) === n && i.loading,
                (a == null ? void 0 : a.href) === s && i.active
              ),
              [v]: a == null ? void 0 : a.href,
              onClick: () => {
                setTimeout(() => {
                  n !== s && l(a == null ? void 0 : a.href);
                }, 150);
              },
              children: [
                (a == null ? void 0 : a.icon) && /* @__PURE__ */ c(
                  T,
                  {
                    className: (m = i) == null ? void 0 : m.icon,
                    code: a == null ? void 0 : a.icon,
                    type: (a == null ? void 0 : a.href) === s ? "duotone" : "light"
                  }
                ),
                /* @__PURE__ */ c("span", { className: i.label, children: a == null ? void 0 : a.name })
              ]
            },
            `route-${a == null ? void 0 : a.href}-${b}`
          );
        }) })
      ]
    }
  );
});
$.displayName = "Navigation";
export {
  $ as Navigation
};
