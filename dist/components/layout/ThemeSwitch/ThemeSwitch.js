"use client";
import { jsxs as N, jsx as a } from "react/jsx-runtime";
import { forwardRef as O, useMemo as c } from "react";
import M from "clsx";
import { Button as u } from "../../base/Button/Button.js";
import { Select as j } from "../../base/Select/Select.js";
import { EThemeColor as T } from "../../context/Theme/types.js";
import { useXTheme as I } from "../../context/useContext.js";
import { useScreenType as g } from "../../hooks/useScreen.js";
import { THEME_SCHEME as m } from "../../../utils/constants/commons.js";
/* empty css                 */
const k = Object.values(T).map((t) => ({
  value: t,
  label: t.charAt(0).toUpperCase() + t.slice(1)
})), i = Object.values(T), H = O((t, d) => {
  const { className: C, type: x = "secondary", size: n = "default", iconType: s = "solid" } = t, { themeScheme: e, setThemeScheme: b, themeColor: r, setThemeColor: h } = I(), { isMobile: S, isDesktop: y } = g(), l = !S, p = c(() => m[(m.findIndex((o) => o.name === e) + 1) % m.length], [e]), v = c(() => {
    var o;
    return ((o = m.find((w) => w.name === e)) == null ? void 0 : o.icon) ?? "";
  }, [e]), f = c(() => i[(i.findIndex((o) => o === r) + 1) % i.length], [r]), E = M(
    "xtrThemeSwitch",
    C,
    l && "withLabel"
  );
  return !e || !r ? null : /* @__PURE__ */ N("div", { ref: d, className: E, children: [
    /* @__PURE__ */ a(
      u,
      {
        className: "xtrThemeScheme",
        type: x,
        size: n,
        icon: v,
        iconType: s,
        label: l ? e === "system" ? "auto" : e : void 0,
        onClick: () => p.name && b(p.name)
      }
    ),
    y ? /* @__PURE__ */ a(
      j,
      {
        clearable: !1,
        searchable: !1,
        size: n,
        options: k,
        icon: "f53f",
        iconType: s,
        placeholder: "Theme",
        value: r,
        onChange: h
      }
    ) : /* @__PURE__ */ a(
      u,
      {
        className: "xtrThemeColor",
        type: "primary",
        size: n,
        icon: "f53f",
        iconType: s,
        label: l ? r : void 0,
        onClick: () => f && h(f)
      }
    )
  ] });
});
H.displayName = "ThemeSwitch";
export {
  H as ThemeSwitch
};
