import { defaultScheme as m, defaultColor as r } from "../../components/context/Theme/types.js";
import { STORAGE as e } from "../constants/commons.js";
const l = (t = m, o = r) => `
	(function() {
      try {
        const themeScheme = localStorage.getItem('${e.themeScheme}') || '${t}';
        const themeColor = localStorage.getItem('${e.themeColor}') || '${o}';

        document.documentElement.setAttribute('${e.themeSchemeAttr}', themeScheme);
        document.documentElement.setAttribute('${e.themeColorAttr}', themeColor);
      } catch (e) {}
    })();
	`;
export {
  l as themeController
};
