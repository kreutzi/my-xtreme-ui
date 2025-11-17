import { useContext as t } from "react";
import { DataContext as o } from "./Data/DataContext.js";
import { ThemeContext as e } from "./Theme/ThemeContext.js";
const s = () => t(o), a = () => t(e);
export {
  s as useXData,
  a as useXTheme
};
