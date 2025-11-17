"use client";
import { jsx as i } from "react/jsx-runtime";
import { forwardRef as d, useState as y, useEffect as L } from "react";
import { DotLottieReact as x } from "@lottiefiles/dotlottie-react";
import z from "clsx";
import r from "./lottie.module.scss.js";
import { ELottieSize as N } from "./types.js";
const S = d((s, l) => {
  const {
    className: a,
    src: m,
    size: e = "default",
    autoPlay: c = !0,
    loop: p = !0,
    speed: f = 1
  } = s, [t, u] = y(null), o = `${typeof e == "number" ? e : N[e]}px`, n = z(r.lottieWrapper, a);
  return L(() => {
    o && (t == null || t.resize());
  }, [t, o]), /* @__PURE__ */ i(
    "div",
    {
      ref: l,
      className: n,
      style: { "--lottieSize": o },
      children: /* @__PURE__ */ i(
        x,
        {
          className: r.lottie,
          dotLottieRefCallback: u,
          src: m,
          autoplay: c,
          loop: p,
          speed: f,
          marker: "lottie"
        }
      )
    }
  );
});
S.displayName = "Lottie";
export {
  S as Lottie
};
