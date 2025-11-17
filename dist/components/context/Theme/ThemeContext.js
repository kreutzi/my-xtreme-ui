"use client";
import { jsx as i } from "react/jsx-runtime";
import { createContext as S, useState as n, useEffect as s } from "react";
import { STORAGE as e } from "../../../utils/constants/commons.js";
const h = {
  themeScheme: void 0,
  setThemeScheme: () => null,
  themeColor: void 0,
  setThemeColor: () => null
}, d = S(h), A = ({ children: u }) => {
  const [t, l] = n(h.themeScheme), [o, c] = n(h.themeColor);
  return s(() => {
    let m = localStorage.getItem(e.themeScheme), r = localStorage.getItem(e.themeColor);
    m || (m = (document == null ? void 0 : document.documentElement.getAttribute(e.themeSchemeAttr)) ?? void 0), r || (r = (document == null ? void 0 : document.documentElement.getAttribute(e.themeColorAttr)) ?? void 0), m && l(m), r && c(r);
  }, []), s(() => {
    !t || !o || (document.documentElement.setAttribute(e.themeSchemeAttr, t), document.documentElement.setAttribute(e.themeColorAttr, o), localStorage.setItem(e.themeScheme, t), localStorage.setItem(e.themeColor, o));
  }, [t, o]), /* @__PURE__ */ i(d.Provider, { value: { themeScheme: t, setThemeScheme: l, themeColor: o, setThemeColor: c }, children: u });
};
export {
  d as ThemeContext,
  A as ThemeProvider
};
