(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  8821,
  (e) => {
    "use strict";
    var t = e.i(78032),
      r = e.i(11207);
    function n({ error: e, reset: n }) {
      return (
        (0, r.useEffect)(() => {
          console.error(e);
        }, [e]),
        (0, t.jsx)("div", {
          className: "flex min-h-screen items-center justify-center",
          children: (0, t.jsxs)("div", {
            className: "text-center",
            children: [
              (0, t.jsx)("h2", {
                className: "mb-4 text-2xl font-bold text-gray-900",
                children: "Something went wrong!",
              }),
              (0, t.jsx)("p", {
                className: "mb-6 text-gray-600",
                children:
                  "We encountered an unexpected error. Please try again.",
              }),
              (0, t.jsx)("button", {
                onClick: n,
                className:
                  "rounded-md bg-black px-4 py-2 text-white hover:bg-gray-800 transition-colors",
                children: "Try again",
              }),
            ],
          }),
        })
      );
    }
    e.s(["default", () => n]);
  },
]);
