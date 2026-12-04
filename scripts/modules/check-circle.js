let o;
var s = (r) => {
  if (!o) {
    const e = r.forwardRef(({ color: i = "currentColor", size: n = 24, ...t }, l) => {
      return r.createElement(
        "svg",
        {
          ref: l,
          xmlns: "http://www.w3.org/2000/svg",
          width: n,
          height: n,
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: i,
          strokeWidth: "2",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          ...t,
        },
        r.createElement("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }),
        r.createElement("polyline", { points: "22 4 12 14.01 9 11.01" })
      );
    });
    ((e.displayName = "CheckCircle"), (o = e));
  }
  return o;
};
const __FramerMetadata__ = {
  exports: {
    default: { type: "reactComponent", slots: [], annotations: { framerContractVersion: "1" } },
    __FramerMetadata__: { type: "variable" },
  },
};
export { __FramerMetadata__, s as default };
