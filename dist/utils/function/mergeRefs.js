function r(n, t) {
  if (typeof n == "function")
    n(t);
  else if (n != null)
    try {
      n.current = t;
    } catch {
      throw new Error(`Cannot assign value "${t}" to ref "${n}"`);
    }
}
function c(n) {
  return (t) => {
    n.forEach((o) => r(o, t));
  };
}
export {
  r as assignRef,
  c as mergeRefs
};
