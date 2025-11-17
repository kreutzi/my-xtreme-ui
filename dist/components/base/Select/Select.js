"use client";
import { jsxs as M, jsx as c } from "react/jsx-runtime";
import { useState as I, useMemo as O } from "react";
import j from "clsx";
import y from "react-select";
import { Icon as z } from "../Icon/Icon.js";
/* empty css            */
function $(m) {
  const {
    className: d,
    multi: s = !1,
    placeholder: l = "Select an option",
    noOptionsMessage: f,
    icon: o,
    size: n = "default",
    iconType: u = "regular",
    clearable: h = !0,
    searchable: r = !0,
    disabled: S = !1,
    loading: x = !1,
    options: a,
    value: t,
    onChange: g
  } = m, [i, p] = I(!1), v = O(
    () => a.find((e) => e.value === t),
    [a, t]
  ), C = j(
    "xtrSelectWrapper",
    n && `${n}Size`,
    s ? "multi" : "single",
    o && "withIcon",
    !!t && "withValue",
    i && "open",
    !r && "noSearch",
    d
  );
  return /* @__PURE__ */ M("div", { className: C, children: [
    /* @__PURE__ */ c(
      y,
      {
        className: "xtrSelect",
        classNamePrefix: "xtrSelect",
        isMulti: s,
        menuIsOpen: i,
        onMenuOpen: () => p(!0),
        onMenuClose: () => p(!1),
        noOptionsMessage: f,
        placeholder: l,
        isClearable: h,
        isSearchable: r,
        isDisabled: S,
        isLoading: x,
        options: a,
        value: v,
        onChange: (e) => {
          const b = s ? e == null ? void 0 : e.map(({ value: N }) => N) : e == null ? void 0 : e.value;
          g(b);
        }
      }
    ),
    l && !s && /* @__PURE__ */ c("p", { className: "placeholder", children: l }),
    o && /* @__PURE__ */ c(z, { className: "xtrSelectIcon", code: o, type: u })
  ] });
}
export {
  $ as Select
};
