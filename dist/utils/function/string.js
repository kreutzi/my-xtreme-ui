const t = (r) => isNaN(r) || r < 0 || r > 1114111 || Math.floor(r) !== r ? "" : String.fromCodePoint(r), e = (r) => t(parseInt(`0x${r}`, 16)), a = (r) => r.charAt(0).toUpperCase() + r.slice(1);
export {
  a as capitalizeFirstLetter,
  t as safeStringFromCodePoint,
  e as unicodeToString
};
