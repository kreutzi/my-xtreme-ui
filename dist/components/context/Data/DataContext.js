"use client";
import { jsx as d } from "react/jsx-runtime";
import { createContext as a, useState as i } from "react";
import { defaultSiderMode as e } from "../../layout/Sider/types.js";
const s = {
  siderMode: e,
  setSiderMode: () => null
}, n = a(s), m = ({ children: t }) => {
  const [o, r] = i(e);
  return /* @__PURE__ */ d(n.Provider, { value: { siderMode: o, setSiderMode: r }, children: t });
};
export {
  n as DataContext,
  m as DataProvider
};
