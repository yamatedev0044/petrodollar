(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  19482,
  (e) => {
    "use strict";
    var t = e.i(78032),
      o = e.i(11207);
    function c({ children: e }) {
      return (
        (0, o.useEffect)(() => {
          (document.documentElement.style.scrollBehavior = "smooth"),
            (document.body.style.scrollBehavior = "smooth");
        }, []),
        (0, t.jsx)(t.Fragment, { children: e })
      );
    }
    e.s(["default", () => c]);
  },
]);
