(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  92625,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "BailoutToCSR", {
        enumerable: !0,
        get: function () {
          return o;
        },
      });
    let n = e.r(51894);
    function o({ reason: e, children: t }) {
      if ("u" < typeof window)
        throw Object.defineProperty(
          new n.BailoutToCSRError(e),
          "__NEXT_ERROR_CODE",
          { value: "E394", enumerable: !1, configurable: !0 }
        );
      return t;
    }
  },
  8679,
  (e, t, r) => {
    "use strict";
    function n(e) {
      return e
        .split("/")
        .map((e) => encodeURIComponent(e))
        .join("/");
    }
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "encodeURIPath", {
        enumerable: !0,
        get: function () {
          return n;
        },
      });
  },
  93516,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "PreloadChunks", {
        enumerable: !0,
        get: function () {
          return c;
        },
      });
    let n = e.r(78032),
      o = e.r(994),
      l = e.r(28009),
      i = e.r(8679),
      u = e.r(89130);
    function c({ moduleIds: e }) {
      if ("u" > typeof window) return null;
      let t = l.workAsyncStorage.getStore();
      if (void 0 === t) return null;
      let r = [];
      if (t.reactLoadableManifest && e) {
        let n = t.reactLoadableManifest;
        for (let t of e) {
          if (!n[t]) continue;
          let e = n[t].files;
          r.push(...e);
        }
      }
      if (0 === r.length) return null;
      let c = (0, u.getDeploymentIdQueryOrEmptyString)();
      return (0, n.jsx)(n.Fragment, {
        children: r.map((e) => {
          let r = `${t.assetPrefix}/_next/${(0, i.encodeURIPath)(e)}${c}`;
          return e.endsWith(".css")
            ? (0, n.jsx)(
                "link",
                {
                  precedence: "dynamic",
                  href: r,
                  rel: "stylesheet",
                  as: "style",
                  nonce: t.nonce,
                },
                e
              )
            : ((0, o.preload)(r, {
                as: "script",
                fetchPriority: "low",
                nonce: t.nonce,
              }),
              null);
        }),
      });
    }
  },
  14337,
  (e) => {
    "use strict";
    var t = e.i(78032);
    function r() {
      return (0, t.jsx)("section", {
        className: "relative h-screen w-full overflow-hidden",
        style: { backgroundColor: "#0C0C0C" },
        children: (0, t.jsx)("video", {
          className: "absolute inset-0 w-full h-full object-cover z-0",
          autoPlay: !0,
          loop: !0,
          muted: !0,
          playsInline: !0,
          preload: "auto",
          style: { backgroundColor: "#0C0C0C" },
          children: (0, t.jsx)("source", {
            src: "/videos/bgvideo1.mp4",
            type: "video/mp4",
          }),
        }),
      });
    }
    e.s(["default", () => r]);
  },
]);
