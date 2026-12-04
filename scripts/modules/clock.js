let r;
var s = (o) => {
  if (!r) {
    const n = o.forwardRef(({ color: i = "currentColor", size: e = 24, ...l }, t) => {
      return o.createElement(
        "svg",
        {
          ref: t,
          xmlns: "http://www.w3.org/2000/svg",
          width: e,
          height: e,
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: i,
          strokeWidth: "2",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          ...l,
        },
        o.createElement("circle", { cx: "12", cy: "12", r: "10" }),
        o.createElement("polyline", { points: "12 6 12 12 16 14" })
      );
    });
    ((n.displayName = "Clock"), (r = n));
  }
  return r;
};
const __FramerMetadata__ = {
  exports: {
    default: { type: "reactComponent", slots: [], annotations: { framerContractVersion: "1" } },
    __FramerMetadata__: { type: "variable" },
  },
};
export { __FramerMetadata__, s as default };
