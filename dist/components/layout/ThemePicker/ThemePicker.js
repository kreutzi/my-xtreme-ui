"use client";
import { jsxs as m, jsx as o } from "react/jsx-runtime";
import { forwardRef as T } from "react";
import c from "clsx";
import { ActionCard as C } from "../../base/ActionCard/ActionCard.js";
import { Button as k } from "../../base/Button/Button.js";
import { Icon as S } from "../../base/Icon/Icon.js";
import { EThemeColor as $ } from "../../context/Theme/types.js";
import { useXTheme as g } from "../../context/useContext.js";
import { THEME_SCHEME as u } from "../../../utils/constants/commons.js";
import { capitalizeFirstLetter as y } from "../../../utils/function/string.js";
import e from "./themePicker.module.scss.js";
import { EThemePickerGap as x, EThemePickerSize as E } from "./types.js";
const P = T((a, l) => {
  const { className: h, size: i = "default" } = a, { themeScheme: t, setThemeScheme: n, themeColor: d, setThemeColor: p } = g(), f = c(
    e.themePicker,
    h
  );
  return /* @__PURE__ */ m(
    "div",
    {
      ref: l,
      className: f,
      role: "region",
      style: {
        "--schemeSize": `${E[i]}px`,
        "--schemeGap": `${x[i]}px`
      },
      children: [
        /* @__PURE__ */ o("div", { className: e.themeSchemes, role: "radiogroup", children: u.map(({ name: r, icon: s }, N) => /* @__PURE__ */ m(
          C,
          {
            className: c(e.themeSchemeItem, e[r], t === r && e.active),
            onClick: () => n(r),
            children: [
              /* @__PURE__ */ m("div", { className: e.design, children: [
                /* @__PURE__ */ o("div", { className: e.navigation, children: Array.from({ length: 6 }, (I, v) => /* @__PURE__ */ o("div", { className: e.navigationItem }, `ThemeScheme-${r}-navigation-${v}`)) }),
                /* @__PURE__ */ m("div", { className: e.content, children: [
                  /* @__PURE__ */ o("div", { className: e.header }),
                  /* @__PURE__ */ o("div", { className: e.profile })
                ] })
              ] }),
              /* @__PURE__ */ m("div", { className: e.footer, children: [
                /* @__PURE__ */ o(S, { className: e.footerIcon, code: t === r ? "f058" : s, type: "solid" }),
                /* @__PURE__ */ o("span", { className: e.footerLabel, children: r })
              ] })
            ]
          },
          `ThemeScheme-${r}-${N}`
        )) }),
        /* @__PURE__ */ o("div", { className: e.themeColors, role: "radiogroup", children: Object.keys($).map((r, s) => /* @__PURE__ */ o(
          k,
          {
            className: e.themeColorsItem,
            size: i,
            icon: "f00c",
            iconType: "solid",
            style: {
              "--themeColor": `var(--color${y(r)}Accent)`,
              color: d === r ? "white" : "transparent"
            },
            onClick: () => p(r)
          },
          `ThemeColor-${r}-${s}`
        )) })
      ]
    }
  );
});
P.displayName = "ThemePicker";
export {
  P as ThemePicker
};
