(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  15973,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "warnOnce", {
        enumerable: !0,
        get: function () {
          return n;
        },
      });
    let n = (e) => {};
  },
  567,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "useMergedRef", {
        enumerable: !0,
        get: function () {
          return o;
        },
      });
    let n = e.r(11207);
    function o(e, t) {
      let r = (0, n.useRef)(null),
        o = (0, n.useRef)(null);
      return (0, n.useCallback)(
        (n) => {
          if (null === n) {
            let e = r.current;
            e && ((r.current = null), e());
            let t = o.current;
            t && ((o.current = null), t());
          } else e && (r.current = i(e, n)), t && (o.current = i(t, n));
        },
        [e, t]
      );
    }
    function i(e, t) {
      if ("function" != typeof e)
        return (
          (e.current = t),
          () => {
            e.current = null;
          }
        );
      {
        let r = e(t);
        return "function" == typeof r ? r : () => e(null);
      }
    }
    ("function" == typeof r.default ||
      ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  64753,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      assign: function () {
        return l;
      },
      searchParamsToUrlQuery: function () {
        return i;
      },
      urlQueryToSearchParams: function () {
        return s;
      },
    };
    for (var o in n) Object.defineProperty(r, o, { enumerable: !0, get: n[o] });
    function i(e) {
      let t = {};
      for (let [r, n] of e.entries()) {
        let e = t[r];
        void 0 === e
          ? (t[r] = n)
          : Array.isArray(e)
          ? e.push(n)
          : (t[r] = [e, n]);
      }
      return t;
    }
    function a(e) {
      return "string" == typeof e
        ? e
        : ("number" != typeof e || isNaN(e)) && "boolean" != typeof e
        ? ""
        : String(e);
    }
    function s(e) {
      let t = new URLSearchParams();
      for (let [r, n] of Object.entries(e))
        if (Array.isArray(n)) for (let e of n) t.append(r, a(e));
        else t.set(r, a(n));
      return t;
    }
    function l(e, ...t) {
      for (let r of t) {
        for (let t of r.keys()) e.delete(t);
        for (let [t, n] of r.entries()) e.append(t, n);
      }
      return e;
    }
  },
  79003,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      formatUrl: function () {
        return s;
      },
      formatWithValidation: function () {
        return c;
      },
      urlObjectKeys: function () {
        return l;
      },
    };
    for (var o in n) Object.defineProperty(r, o, { enumerable: !0, get: n[o] });
    let i = e.r(44066)._(e.r(64753)),
      a = /https?|ftp|gopher|file/;
    function s(e) {
      let { auth: t, hostname: r } = e,
        n = e.protocol || "",
        o = e.pathname || "",
        s = e.hash || "",
        l = e.query || "",
        c = !1;
      (t = t ? encodeURIComponent(t).replace(/%3A/i, ":") + "@" : ""),
        e.host
          ? (c = t + e.host)
          : r &&
            ((c = t + (~r.indexOf(":") ? `[${r}]` : r)),
            e.port && (c += ":" + e.port)),
        l && "object" == typeof l && (l = String(i.urlQueryToSearchParams(l)));
      let u = e.search || (l && `?${l}`) || "";
      return (
        n && !n.endsWith(":") && (n += ":"),
        e.slashes || ((!n || a.test(n)) && !1 !== c)
          ? ((c = "//" + (c || "")), o && "/" !== o[0] && (o = "/" + o))
          : c || (c = ""),
        s && "#" !== s[0] && (s = "#" + s),
        u && "?" !== u[0] && (u = "?" + u),
        (o = o.replace(/[?#]/g, encodeURIComponent)),
        (u = u.replace("#", "%23")),
        `${n}${c}${o}${u}${s}`
      );
    }
    let l = [
      "auth",
      "hash",
      "host",
      "hostname",
      "href",
      "path",
      "pathname",
      "port",
      "protocol",
      "query",
      "search",
      "slashes",
    ];
    function c(e) {
      return s(e);
    }
  },
  44201,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      DecodeError: function () {
        return y;
      },
      MiddlewareNotFoundError: function () {
        return w;
      },
      MissingStaticPage: function () {
        return x;
      },
      NormalizeError: function () {
        return b;
      },
      PageNotFoundError: function () {
        return v;
      },
      SP: function () {
        return h;
      },
      ST: function () {
        return g;
      },
      WEB_VITALS: function () {
        return i;
      },
      execOnce: function () {
        return a;
      },
      getDisplayName: function () {
        return d;
      },
      getLocationOrigin: function () {
        return c;
      },
      getURL: function () {
        return u;
      },
      isAbsoluteUrl: function () {
        return l;
      },
      isResSent: function () {
        return f;
      },
      loadGetInitialProps: function () {
        return p;
      },
      normalizeRepeatedSlashes: function () {
        return m;
      },
      stringifyError: function () {
        return j;
      },
    };
    for (var o in n) Object.defineProperty(r, o, { enumerable: !0, get: n[o] });
    let i = ["CLS", "FCP", "FID", "INP", "LCP", "TTFB"];
    function a(e) {
      let t,
        r = !1;
      return (...n) => (r || ((r = !0), (t = e(...n))), t);
    }
    let s = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/,
      l = (e) => s.test(e);
    function c() {
      let { protocol: e, hostname: t, port: r } = window.location;
      return `${e}//${t}${r ? ":" + r : ""}`;
    }
    function u() {
      let { href: e } = window.location,
        t = c();
      return e.substring(t.length);
    }
    function d(e) {
      return "string" == typeof e ? e : e.displayName || e.name || "Unknown";
    }
    function f(e) {
      return e.finished || e.headersSent;
    }
    function m(e) {
      let t = e.split("?");
      return (
        t[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") +
        (t[1] ? `?${t.slice(1).join("?")}` : "")
      );
    }
    async function p(e, t) {
      let r = t.res || (t.ctx && t.ctx.res);
      if (!e.getInitialProps)
        return t.ctx && t.Component
          ? { pageProps: await p(t.Component, t.ctx) }
          : {};
      let n = await e.getInitialProps(t);
      if (r && f(r)) return n;
      if (!n)
        throw Object.defineProperty(
          Error(
            `"${d(
              e
            )}.getInitialProps()" should resolve to an object. But found "${n}" instead.`
          ),
          "__NEXT_ERROR_CODE",
          { value: "E394", enumerable: !1, configurable: !0 }
        );
      return n;
    }
    let h = "u" > typeof performance,
      g =
        h &&
        ["mark", "measure", "getEntriesByName"].every(
          (e) => "function" == typeof performance[e]
        );
    class y extends Error {}
    class b extends Error {}
    class v extends Error {
      constructor(e) {
        super(),
          (this.code = "ENOENT"),
          (this.name = "PageNotFoundError"),
          (this.message = `Cannot find module for page: ${e}`);
      }
    }
    class x extends Error {
      constructor(e, t) {
        super(),
          (this.message = `Failed to load static file for page: ${e} ${t}`);
      }
    }
    class w extends Error {
      constructor() {
        super(),
          (this.code = "ENOENT"),
          (this.message = "Cannot find the middleware module");
      }
    }
    function j(e) {
      return JSON.stringify({ message: e.message, stack: e.stack });
    }
  },
  87776,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "isLocalURL", {
        enumerable: !0,
        get: function () {
          return i;
        },
      });
    let n = e.r(44201),
      o = e.r(20750);
    function i(e) {
      if (!(0, n.isAbsoluteUrl)(e)) return !0;
      try {
        let t = (0, n.getLocationOrigin)(),
          r = new URL(e, t);
        return r.origin === t && (0, o.hasBasePath)(r.pathname);
      } catch (e) {
        return !1;
      }
    }
  },
  79648,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "errorOnce", {
        enumerable: !0,
        get: function () {
          return n;
        },
      });
    let n = (e) => {};
  },
  20946,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      default: function () {
        return y;
      },
      useLinkStatus: function () {
        return v;
      },
    };
    for (var o in n) Object.defineProperty(r, o, { enumerable: !0, get: n[o] });
    let i = e.r(44066),
      a = e.r(78032),
      s = i._(e.r(11207)),
      l = e.r(79003),
      c = e.r(12593),
      u = e.r(567),
      d = e.r(44201),
      f = e.r(35753);
    e.r(15973);
    let m = e.r(20278),
      p = e.r(87776),
      h = e.r(49556);
    function g(e) {
      return "string" == typeof e ? e : (0, l.formatUrl)(e);
    }
    function y(t) {
      var r;
      let n,
        o,
        i,
        [l, y] = (0, s.useOptimistic)(m.IDLE_LINK_STATUS),
        v = (0, s.useRef)(null),
        {
          href: x,
          as: w,
          children: j,
          prefetch: _ = null,
          passHref: S,
          replace: k,
          shallow: C,
          scroll: N,
          onClick: E,
          onMouseEnter: O,
          onTouchStart: F,
          legacyBehavior: P = !1,
          onNavigate: R,
          ref: z,
          unstable_dynamicOnHover: A,
          ...T
        } = t;
      (n = j),
        P &&
          ("string" == typeof n || "number" == typeof n) &&
          (n = (0, a.jsx)("a", { children: n }));
      let L = s.default.useContext(c.AppRouterContext),
        M = !1 !== _,
        I =
          !1 !== _
            ? null === (r = _) || "auto" === r
              ? h.FetchStrategy.PPR
              : h.FetchStrategy.Full
            : h.FetchStrategy.PPR,
        { href: $, as: D } = s.default.useMemo(() => {
          let e = g(x);
          return { href: e, as: w ? g(w) : e };
        }, [x, w]);
      if (P) {
        if (n?.$$typeof === Symbol.for("react.lazy"))
          throw Object.defineProperty(
            Error(
              "`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag."
            ),
            "__NEXT_ERROR_CODE",
            { value: "E863", enumerable: !1, configurable: !0 }
          );
        o = s.default.Children.only(n);
      }
      let B = P ? o && "object" == typeof o && o.ref : z,
        q = s.default.useCallback(
          (e) => (
            null !== L &&
              (v.current = (0, m.mountLinkInstance)(e, $, L, I, M, y)),
            () => {
              v.current &&
                ((0, m.unmountLinkForCurrentNavigation)(v.current),
                (v.current = null)),
                (0, m.unmountPrefetchableInstance)(e);
            }
          ),
          [M, $, L, I, y]
        ),
        H = {
          ref: (0, u.useMergedRef)(q, B),
          onClick(t) {
            P || "function" != typeof E || E(t),
              P &&
                o.props &&
                "function" == typeof o.props.onClick &&
                o.props.onClick(t),
              !L ||
                t.defaultPrevented ||
                (function (t, r, n, o, i, a, l) {
                  if ("u" > typeof window) {
                    let c,
                      { nodeName: u } = t.currentTarget;
                    if (
                      ("A" === u.toUpperCase() &&
                        (((c = t.currentTarget.getAttribute("target")) &&
                          "_self" !== c) ||
                          t.metaKey ||
                          t.ctrlKey ||
                          t.shiftKey ||
                          t.altKey ||
                          (t.nativeEvent && 2 === t.nativeEvent.which))) ||
                      t.currentTarget.hasAttribute("download")
                    )
                      return;
                    if (!(0, p.isLocalURL)(r)) {
                      i && (t.preventDefault(), location.replace(r));
                      return;
                    }
                    if ((t.preventDefault(), l)) {
                      let e = !1;
                      if (
                        (l({
                          preventDefault: () => {
                            e = !0;
                          },
                        }),
                        e)
                      )
                        return;
                    }
                    let { dispatchNavigateAction: d } = e.r(42400);
                    s.default.startTransition(() => {
                      d(n || r, i ? "replace" : "push", a ?? !0, o.current);
                    });
                  }
                })(t, $, D, v, k, N, R);
          },
          onMouseEnter(e) {
            P || "function" != typeof O || O(e),
              P &&
                o.props &&
                "function" == typeof o.props.onMouseEnter &&
                o.props.onMouseEnter(e),
              L && M && (0, m.onNavigationIntent)(e.currentTarget, !0 === A);
          },
          onTouchStart: function (e) {
            P || "function" != typeof F || F(e),
              P &&
                o.props &&
                "function" == typeof o.props.onTouchStart &&
                o.props.onTouchStart(e),
              L && M && (0, m.onNavigationIntent)(e.currentTarget, !0 === A);
          },
        };
      return (
        (0, d.isAbsoluteUrl)(D)
          ? (H.href = D)
          : (P && !S && ("a" !== o.type || "href" in o.props)) ||
            (H.href = (0, f.addBasePath)(D)),
        (i = P
          ? s.default.cloneElement(o, H)
          : (0, a.jsx)("a", { ...T, ...H, children: n })),
        (0, a.jsx)(b.Provider, { value: l, children: i })
      );
    }
    e.r(79648);
    let b = (0, s.createContext)(m.IDLE_LINK_STATUS),
      v = () => (0, s.useContext)(b);
    ("function" == typeof r.default ||
      ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  62847,
  (e, t, r) => {},
  66600,
  (e, t, r) => {
    var n = e.i(51251);
    e.r(62847);
    var o = e.r(11207),
      i = o && "object" == typeof o && "default" in o ? o : { default: o },
      a = void 0 !== n.default && n.default.env && !0,
      s = function (e) {
        return "[object String]" === Object.prototype.toString.call(e);
      },
      l = (function () {
        function e(e) {
          var t = void 0 === e ? {} : e,
            r = t.name,
            n = void 0 === r ? "stylesheet" : r,
            o = t.optimizeForSpeed,
            i = void 0 === o ? a : o;
          c(s(n), "`name` must be a string"),
            (this._name = n),
            (this._deletedRulePlaceholder = "#" + n + "-deleted-rule____{}"),
            c("boolean" == typeof i, "`optimizeForSpeed` must be a boolean"),
            (this._optimizeForSpeed = i),
            (this._serverSheet = void 0),
            (this._tags = []),
            (this._injected = !1),
            (this._rulesCount = 0);
          var l =
            "u" > typeof window &&
            document.querySelector('meta[property="csp-nonce"]');
          this._nonce = l ? l.getAttribute("content") : null;
        }
        var t,
          r = e.prototype;
        return (
          (r.setOptimizeForSpeed = function (e) {
            c("boolean" == typeof e, "`setOptimizeForSpeed` accepts a boolean"),
              c(
                0 === this._rulesCount,
                "optimizeForSpeed cannot be when rules have already been inserted"
              ),
              this.flush(),
              (this._optimizeForSpeed = e),
              this.inject();
          }),
          (r.isOptimizeForSpeed = function () {
            return this._optimizeForSpeed;
          }),
          (r.inject = function () {
            var e = this;
            if (
              (c(!this._injected, "sheet already injected"),
              (this._injected = !0),
              "u" > typeof window && this._optimizeForSpeed)
            ) {
              (this._tags[0] = this.makeStyleTag(this._name)),
                (this._optimizeForSpeed = "insertRule" in this.getSheet()),
                this._optimizeForSpeed ||
                  (a ||
                    console.warn(
                      "StyleSheet: optimizeForSpeed mode not supported falling back to standard mode."
                    ),
                  this.flush(),
                  (this._injected = !0));
              return;
            }
            this._serverSheet = {
              cssRules: [],
              insertRule: function (t, r) {
                return (
                  "number" == typeof r
                    ? (e._serverSheet.cssRules[r] = { cssText: t })
                    : e._serverSheet.cssRules.push({ cssText: t }),
                  r
                );
              },
              deleteRule: function (t) {
                e._serverSheet.cssRules[t] = null;
              },
            };
          }),
          (r.getSheetForTag = function (e) {
            if (e.sheet) return e.sheet;
            for (var t = 0; t < document.styleSheets.length; t++)
              if (document.styleSheets[t].ownerNode === e)
                return document.styleSheets[t];
          }),
          (r.getSheet = function () {
            return this.getSheetForTag(this._tags[this._tags.length - 1]);
          }),
          (r.insertRule = function (e, t) {
            if (
              (c(s(e), "`insertRule` accepts only strings"),
              "u" < typeof window)
            )
              return (
                "number" != typeof t && (t = this._serverSheet.cssRules.length),
                this._serverSheet.insertRule(e, t),
                this._rulesCount++
              );
            if (this._optimizeForSpeed) {
              var r = this.getSheet();
              "number" != typeof t && (t = r.cssRules.length);
              try {
                r.insertRule(e, t);
              } catch (t) {
                return (
                  a ||
                    console.warn(
                      "StyleSheet: illegal rule: \n\n" +
                        e +
                        "\n\nSee https://stackoverflow.com/q/20007992 for more info"
                    ),
                  -1
                );
              }
            } else {
              var n = this._tags[t];
              this._tags.push(this.makeStyleTag(this._name, e, n));
            }
            return this._rulesCount++;
          }),
          (r.replaceRule = function (e, t) {
            if (this._optimizeForSpeed || "u" < typeof window) {
              var r = "u" > typeof window ? this.getSheet() : this._serverSheet;
              if (
                (t.trim() || (t = this._deletedRulePlaceholder), !r.cssRules[e])
              )
                return e;
              r.deleteRule(e);
              try {
                r.insertRule(t, e);
              } catch (n) {
                a ||
                  console.warn(
                    "StyleSheet: illegal rule: \n\n" +
                      t +
                      "\n\nSee https://stackoverflow.com/q/20007992 for more info"
                  ),
                  r.insertRule(this._deletedRulePlaceholder, e);
              }
            } else {
              var n = this._tags[e];
              c(n, "old rule at index `" + e + "` not found"),
                (n.textContent = t);
            }
            return e;
          }),
          (r.deleteRule = function (e) {
            if ("u" < typeof window)
              return void this._serverSheet.deleteRule(e);
            if (this._optimizeForSpeed) this.replaceRule(e, "");
            else {
              var t = this._tags[e];
              c(t, "rule at index `" + e + "` not found"),
                t.parentNode.removeChild(t),
                (this._tags[e] = null);
            }
          }),
          (r.flush = function () {
            (this._injected = !1),
              (this._rulesCount = 0),
              "u" > typeof window
                ? (this._tags.forEach(function (e) {
                    return e && e.parentNode.removeChild(e);
                  }),
                  (this._tags = []))
                : (this._serverSheet.cssRules = []);
          }),
          (r.cssRules = function () {
            var e = this;
            return "u" < typeof window
              ? this._serverSheet.cssRules
              : this._tags.reduce(function (t, r) {
                  return (
                    r
                      ? (t = t.concat(
                          Array.prototype.map.call(
                            e.getSheetForTag(r).cssRules,
                            function (t) {
                              return t.cssText === e._deletedRulePlaceholder
                                ? null
                                : t;
                            }
                          )
                        ))
                      : t.push(null),
                    t
                  );
                }, []);
          }),
          (r.makeStyleTag = function (e, t, r) {
            t &&
              c(s(t), "makeStyleTag accepts only strings as second parameter");
            var n = document.createElement("style");
            this._nonce && n.setAttribute("nonce", this._nonce),
              (n.type = "text/css"),
              n.setAttribute("data-" + e, ""),
              t && n.appendChild(document.createTextNode(t));
            var o = document.head || document.getElementsByTagName("head")[0];
            return r ? o.insertBefore(n, r) : o.appendChild(n), n;
          }),
          (t = [
            {
              key: "length",
              get: function () {
                return this._rulesCount;
              },
            },
          ]),
          (function (e, t) {
            for (var r = 0; r < t.length; r++) {
              var n = t[r];
              (n.enumerable = n.enumerable || !1),
                (n.configurable = !0),
                "value" in n && (n.writable = !0),
                Object.defineProperty(e, n.key, n);
            }
          })(e.prototype, t),
          e
        );
      })();
    function c(e, t) {
      if (!e) throw Error("StyleSheet: " + t + ".");
    }
    var u = function (e) {
        for (var t = 5381, r = e.length; r; ) t = (33 * t) ^ e.charCodeAt(--r);
        return t >>> 0;
      },
      d = {};
    function f(e, t) {
      if (!t) return "jsx-" + e;
      var r = String(t),
        n = e + r;
      return d[n] || (d[n] = "jsx-" + u(e + "-" + r)), d[n];
    }
    function m(e, t) {
      "u" < typeof window && (t = t.replace(/\/style/gi, "\\/style"));
      var r = e + t;
      return (
        d[r] || (d[r] = t.replace(/__jsx-style-dynamic-selector/g, e)), d[r]
      );
    }
    var p = (function () {
        function e(e) {
          var t = void 0 === e ? {} : e,
            r = t.styleSheet,
            n = void 0 === r ? null : r,
            o = t.optimizeForSpeed,
            i = void 0 !== o && o;
          (this._sheet =
            n || new l({ name: "styled-jsx", optimizeForSpeed: i })),
            this._sheet.inject(),
            n &&
              "boolean" == typeof i &&
              (this._sheet.setOptimizeForSpeed(i),
              (this._optimizeForSpeed = this._sheet.isOptimizeForSpeed())),
            (this._fromServer = void 0),
            (this._indices = {}),
            (this._instancesCounts = {});
        }
        var t = e.prototype;
        return (
          (t.add = function (e) {
            var t = this;
            void 0 === this._optimizeForSpeed &&
              ((this._optimizeForSpeed = Array.isArray(e.children)),
              this._sheet.setOptimizeForSpeed(this._optimizeForSpeed),
              (this._optimizeForSpeed = this._sheet.isOptimizeForSpeed())),
              "u" > typeof window &&
                !this._fromServer &&
                ((this._fromServer = this.selectFromServer()),
                (this._instancesCounts = Object.keys(this._fromServer).reduce(
                  function (e, t) {
                    return (e[t] = 0), e;
                  },
                  {}
                )));
            var r = this.getIdAndRules(e),
              n = r.styleId,
              o = r.rules;
            if (n in this._instancesCounts) {
              this._instancesCounts[n] += 1;
              return;
            }
            var i = o
              .map(function (e) {
                return t._sheet.insertRule(e);
              })
              .filter(function (e) {
                return -1 !== e;
              });
            (this._indices[n] = i), (this._instancesCounts[n] = 1);
          }),
          (t.remove = function (e) {
            var t = this,
              r = this.getIdAndRules(e).styleId;
            if (
              ((function (e, t) {
                if (!e) throw Error("StyleSheetRegistry: " + t + ".");
              })(r in this._instancesCounts, "styleId: `" + r + "` not found"),
              (this._instancesCounts[r] -= 1),
              this._instancesCounts[r] < 1)
            ) {
              var n = this._fromServer && this._fromServer[r];
              n
                ? (n.parentNode.removeChild(n), delete this._fromServer[r])
                : (this._indices[r].forEach(function (e) {
                    return t._sheet.deleteRule(e);
                  }),
                  delete this._indices[r]),
                delete this._instancesCounts[r];
            }
          }),
          (t.update = function (e, t) {
            this.add(t), this.remove(e);
          }),
          (t.flush = function () {
            this._sheet.flush(),
              this._sheet.inject(),
              (this._fromServer = void 0),
              (this._indices = {}),
              (this._instancesCounts = {});
          }),
          (t.cssRules = function () {
            var e = this,
              t = this._fromServer
                ? Object.keys(this._fromServer).map(function (t) {
                    return [t, e._fromServer[t]];
                  })
                : [],
              r = this._sheet.cssRules();
            return t.concat(
              Object.keys(this._indices)
                .map(function (t) {
                  return [
                    t,
                    e._indices[t]
                      .map(function (e) {
                        return r[e].cssText;
                      })
                      .join(e._optimizeForSpeed ? "" : "\n"),
                  ];
                })
                .filter(function (e) {
                  return !!e[1];
                })
            );
          }),
          (t.styles = function (e) {
            var t, r;
            return (
              (t = this.cssRules()),
              void 0 === (r = e) && (r = {}),
              t.map(function (e) {
                var t = e[0],
                  n = e[1];
                return i.default.createElement("style", {
                  id: "__" + t,
                  key: "__" + t,
                  nonce: r.nonce ? r.nonce : void 0,
                  dangerouslySetInnerHTML: { __html: n },
                });
              })
            );
          }),
          (t.getIdAndRules = function (e) {
            var t = e.children,
              r = e.dynamic,
              n = e.id;
            if (r) {
              var o = f(n, r);
              return {
                styleId: o,
                rules: Array.isArray(t)
                  ? t.map(function (e) {
                      return m(o, e);
                    })
                  : [m(o, t)],
              };
            }
            return { styleId: f(n), rules: Array.isArray(t) ? t : [t] };
          }),
          (t.selectFromServer = function () {
            return Array.prototype.slice
              .call(document.querySelectorAll('[id^="__jsx-"]'))
              .reduce(function (e, t) {
                return (e[t.id.slice(2)] = t), e;
              }, {});
          }),
          e
        );
      })(),
      h = o.createContext(null);
    function g() {
      return new p();
    }
    function y() {
      return o.useContext(h);
    }
    h.displayName = "StyleSheetContext";
    var b = i.default.useInsertionEffect || i.default.useLayoutEffect,
      v = "u" > typeof window ? g() : void 0;
    function x(e) {
      var t = v || y();
      return (
        t &&
          ("u" < typeof window
            ? t.add(e)
            : b(
                function () {
                  return (
                    t.add(e),
                    function () {
                      t.remove(e);
                    }
                  );
                },
                [e.id, String(e.dynamic)]
              )),
        null
      );
    }
    (x.dynamic = function (e) {
      return e
        .map(function (e) {
          return f(e[0], e[1]);
        })
        .join(" ");
    }),
      (r.StyleRegistry = function (e) {
        var t = e.registry,
          r = e.children,
          n = o.useContext(h),
          a = o.useState(function () {
            return n || t || g();
          })[0];
        return i.default.createElement(h.Provider, { value: a }, r);
      }),
      (r.createStyleRegistry = g),
      (r.style = x),
      (r.useStyleRegistry = y);
  },
  33765,
  (e, t, r) => {
    t.exports = e.r(66600).style;
  },
  75215,
  (e) => {
    "use strict";
    var t = e.i(51251);
    function r(e) {
      return t.default.env.NEXT_PUBLIC_USE_BLOB, `/${e}`;
    }
    e.s([
      "blobAssets",
      0,
      {
        olio: () => r("images/olio.png"),
        footerLogo: () => r("images/Footer_Logo.png"),
        painting: (e) => r(`images/painting${e}.png`),
        jupiter: () => r("images/jupiter.svg"),
        gallerywall: () => r("images/gallerywall.png"),
        heroVideo: () => r("videos/Hero.mp4"),
      },
    ]);
  },
  86664,
  (e, t, r) => {
    "use strict";
    function n({
      widthInt: e,
      heightInt: t,
      blurWidth: r,
      blurHeight: n,
      blurDataURL: o,
      objectFit: i,
    }) {
      let a = r ? 40 * r : e,
        s = n ? 40 * n : t,
        l = a && s ? `viewBox='0 0 ${a} ${s}'` : "";
      return `%3Csvg xmlns='http://www.w3.org/2000/svg' ${l}%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='${
        l
          ? "none"
          : "contain" === i
          ? "xMidYMid"
          : "cover" === i
          ? "xMidYMid slice"
          : "none"
      }' style='filter: url(%23b);' href='${o}'/%3E%3C/svg%3E`;
    }
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "getImageBlurSvg", {
        enumerable: !0,
        get: function () {
          return n;
        },
      });
  },
  17220,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      VALID_LOADERS: function () {
        return i;
      },
      imageConfigDefault: function () {
        return a;
      },
    };
    for (var o in n) Object.defineProperty(r, o, { enumerable: !0, get: n[o] });
    let i = ["default", "imgix", "cloudinary", "akamai", "custom"],
      a = {
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [32, 48, 64, 96, 128, 256, 384],
        path: "",
        loader: "default",
        loaderFile: "",
        domains: [],
        disableStaticImages: !1,
        minimumCacheTTL: 14400,
        formats: ["image/webp"],
        maximumRedirects: 3,
        dangerouslyAllowLocalIP: !1,
        dangerouslyAllowSVG: !1,
        contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;",
        contentDispositionType: "attachment",
        localPatterns: void 0,
        remotePatterns: [],
        qualities: [75],
        unoptimized: !1,
      };
  },
  9061,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "getImgProps", {
        enumerable: !0,
        get: function () {
          return c;
        },
      }),
      e.r(15973);
    let n = e.r(89130),
      o = e.r(86664),
      i = e.r(17220),
      a = ["-moz-initial", "fill", "none", "scale-down", void 0];
    function s(e) {
      return void 0 !== e.default;
    }
    function l(e) {
      return void 0 === e
        ? e
        : "number" == typeof e
        ? Number.isFinite(e)
          ? e
          : NaN
        : "string" == typeof e && /^[0-9]+$/.test(e)
        ? parseInt(e, 10)
        : NaN;
    }
    function c(
      {
        src: e,
        sizes: t,
        unoptimized: r = !1,
        priority: c = !1,
        preload: u = !1,
        loading: d,
        className: f,
        quality: m,
        width: p,
        height: h,
        fill: g = !1,
        style: y,
        overrideSrc: b,
        onLoad: v,
        onLoadingComplete: x,
        placeholder: w = "empty",
        blurDataURL: j,
        fetchPriority: _,
        decoding: S = "async",
        layout: k,
        objectFit: C,
        objectPosition: N,
        lazyBoundary: E,
        lazyRoot: O,
        ...F
      },
      P
    ) {
      var R;
      let z,
        A,
        T,
        { imgConf: L, showAltText: M, blurComplete: I, defaultLoader: $ } = P,
        D = L || i.imageConfigDefault;
      if ("allSizes" in D) z = D;
      else {
        let e = [...D.deviceSizes, ...D.imageSizes].sort((e, t) => e - t),
          t = D.deviceSizes.sort((e, t) => e - t),
          r = D.qualities?.sort((e, t) => e - t);
        z = { ...D, allSizes: e, deviceSizes: t, qualities: r };
      }
      if (void 0 === $)
        throw Object.defineProperty(
          Error(
            "images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config"
          ),
          "__NEXT_ERROR_CODE",
          { value: "E163", enumerable: !1, configurable: !0 }
        );
      let B = F.loader || $;
      delete F.loader, delete F.srcSet;
      let q = "__next_img_default" in B;
      if (q) {
        if ("custom" === z.loader)
          throw Object.defineProperty(
            Error(`Image with src "${e}" is missing "loader" prop.
Read more: https://nextjs.org/docs/messages/next-image-missing-loader`),
            "__NEXT_ERROR_CODE",
            { value: "E252", enumerable: !1, configurable: !0 }
          );
      } else {
        let e = B;
        B = (t) => {
          let { config: r, ...n } = t;
          return e(n);
        };
      }
      if (k) {
        "fill" === k && (g = !0);
        let e = {
          intrinsic: { maxWidth: "100%", height: "auto" },
          responsive: { width: "100%", height: "auto" },
        }[k];
        e && (y = { ...y, ...e });
        let r = { responsive: "100vw", fill: "100vw" }[k];
        r && !t && (t = r);
      }
      let H = "",
        W = l(p),
        U = l(h);
      if ((R = e) && "object" == typeof R && (s(R) || void 0 !== R.src)) {
        let t = s(e) ? e.default : e;
        if (!t.src)
          throw Object.defineProperty(
            Error(
              `An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received ${JSON.stringify(
                t
              )}`
            ),
            "__NEXT_ERROR_CODE",
            { value: "E460", enumerable: !1, configurable: !0 }
          );
        if (!t.height || !t.width)
          throw Object.defineProperty(
            Error(
              `An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received ${JSON.stringify(
                t
              )}`
            ),
            "__NEXT_ERROR_CODE",
            { value: "E48", enumerable: !1, configurable: !0 }
          );
        if (
          ((A = t.blurWidth),
          (T = t.blurHeight),
          (j = j || t.blurDataURL),
          (H = t.src),
          !g)
        )
          if (W || U) {
            if (W && !U) {
              let e = W / t.width;
              U = Math.round(t.height * e);
            } else if (!W && U) {
              let e = U / t.height;
              W = Math.round(t.width * e);
            }
          } else (W = t.width), (U = t.height);
      }
      let Y = !c && !u && ("lazy" === d || void 0 === d);
      (!(e = "string" == typeof e ? e : H) ||
        e.startsWith("data:") ||
        e.startsWith("blob:")) &&
        ((r = !0), (Y = !1)),
        z.unoptimized && (r = !0),
        q &&
          !z.dangerouslyAllowSVG &&
          e.split("?", 1)[0].endsWith(".svg") &&
          (r = !0);
      let G = l(m),
        V = Object.assign(
          g
            ? {
                position: "absolute",
                height: "100%",
                width: "100%",
                left: 0,
                top: 0,
                right: 0,
                bottom: 0,
                objectFit: C,
                objectPosition: N,
              }
            : {},
          M ? {} : { color: "transparent" },
          y
        ),
        X =
          I || "empty" === w
            ? null
            : "blur" === w
            ? `url("data:image/svg+xml;charset=utf-8,${(0, o.getImageBlurSvg)({
                widthInt: W,
                heightInt: U,
                blurWidth: A,
                blurHeight: T,
                blurDataURL: j || "",
                objectFit: V.objectFit,
              })}")`
            : `url("${w}")`,
        K = a.includes(V.objectFit)
          ? "fill" === V.objectFit
            ? "100% 100%"
            : "cover"
          : V.objectFit,
        Q = X
          ? {
              backgroundSize: K,
              backgroundPosition: V.objectPosition || "50% 50%",
              backgroundRepeat: "no-repeat",
              backgroundImage: X,
            }
          : {},
        J = (function ({
          config: e,
          src: t,
          unoptimized: r,
          width: o,
          quality: i,
          sizes: a,
          loader: s,
        }) {
          if (r) {
            let e = (0, n.getDeploymentId)();
            if (t.startsWith("/") && !t.startsWith("//") && e) {
              let r = t.includes("?") ? "&" : "?";
              t = `${t}${r}dpl=${e}`;
            }
            return { src: t, srcSet: void 0, sizes: void 0 };
          }
          let { widths: l, kind: c } = (function (
              { deviceSizes: e, allSizes: t },
              r,
              n
            ) {
              if (n) {
                let r = /(^|\s)(1?\d?\d)vw/g,
                  o = [];
                for (let e; (e = r.exec(n)); ) o.push(parseInt(e[2]));
                if (o.length) {
                  let r = 0.01 * Math.min(...o);
                  return { widths: t.filter((t) => t >= e[0] * r), kind: "w" };
                }
                return { widths: t, kind: "w" };
              }
              return "number" != typeof r
                ? { widths: e, kind: "w" }
                : {
                    widths: [
                      ...new Set(
                        [r, 2 * r].map(
                          (e) => t.find((t) => t >= e) || t[t.length - 1]
                        )
                      ),
                    ],
                    kind: "x",
                  };
            })(e, o, a),
            u = l.length - 1;
          return {
            sizes: a || "w" !== c ? a : "100vw",
            srcSet: l
              .map(
                (r, n) =>
                  `${s({ config: e, src: t, quality: i, width: r })} ${
                    "w" === c ? r : n + 1
                  }${c}`
              )
              .join(", "),
            src: s({ config: e, src: t, quality: i, width: l[u] }),
          };
        })({
          config: z,
          src: e,
          unoptimized: r,
          width: W,
          quality: G,
          sizes: t,
          loader: B,
        }),
        Z = Y ? "lazy" : d;
      return {
        props: {
          ...F,
          loading: Z,
          fetchPriority: _,
          width: W,
          height: U,
          decoding: S,
          className: f,
          style: { ...V, ...Q },
          sizes: J.sizes,
          srcSet: J.srcSet,
          src: b || J.src,
        },
        meta: { unoptimized: r, preload: u || c, placeholder: w, fill: g },
      };
    }
  },
  45816,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function () {
          return s;
        },
      });
    let n = e.r(11207),
      o = "u" < typeof window,
      i = o ? () => {} : n.useLayoutEffect,
      a = o ? () => {} : n.useEffect;
    function s(e) {
      let { headManager: t, reduceComponentsToState: r } = e;
      function s() {
        if (t && t.mountedInstances) {
          let e = n.Children.toArray(
            Array.from(t.mountedInstances).filter(Boolean)
          );
          t.updateHead(r(e));
        }
      }
      return (
        o && (t?.mountedInstances?.add(e.children), s()),
        i(
          () => (
            t?.mountedInstances?.add(e.children),
            () => {
              t?.mountedInstances?.delete(e.children);
            }
          )
        ),
        i(
          () => (
            t && (t._pendingUpdate = s),
            () => {
              t && (t._pendingUpdate = s);
            }
          )
        ),
        a(
          () => (
            t &&
              t._pendingUpdate &&
              (t._pendingUpdate(), (t._pendingUpdate = null)),
            () => {
              t &&
                t._pendingUpdate &&
                (t._pendingUpdate(), (t._pendingUpdate = null));
            }
          )
        ),
        null
      );
    }
  },
  97706,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      default: function () {
        return h;
      },
      defaultHead: function () {
        return d;
      },
    };
    for (var o in n) Object.defineProperty(r, o, { enumerable: !0, get: n[o] });
    let i = e.r(81258),
      a = e.r(44066),
      s = e.r(78032),
      l = a._(e.r(11207)),
      c = i._(e.r(45816)),
      u = e.r(58006);
    function d() {
      return [
        (0, s.jsx)("meta", { charSet: "utf-8" }, "charset"),
        (0, s.jsx)(
          "meta",
          { name: "viewport", content: "width=device-width" },
          "viewport"
        ),
      ];
    }
    function f(e, t) {
      return "string" == typeof t || "number" == typeof t
        ? e
        : t.type === l.default.Fragment
        ? e.concat(
            l.default.Children.toArray(t.props.children).reduce(
              (e, t) =>
                "string" == typeof t || "number" == typeof t ? e : e.concat(t),
              []
            )
          )
        : e.concat(t);
    }
    e.r(15973);
    let m = ["name", "httpEquiv", "charSet", "itemProp"];
    function p(e) {
      let t, r, n, o;
      return e
        .reduce(f, [])
        .reverse()
        .concat(d().reverse())
        .filter(
          ((t = new Set()),
          (r = new Set()),
          (n = new Set()),
          (o = {}),
          (e) => {
            let i = !0,
              a = !1;
            if (e.key && "number" != typeof e.key && e.key.indexOf("$") > 0) {
              a = !0;
              let r = e.key.slice(e.key.indexOf("$") + 1);
              t.has(r) ? (i = !1) : t.add(r);
            }
            switch (e.type) {
              case "title":
              case "base":
                r.has(e.type) ? (i = !1) : r.add(e.type);
                break;
              case "meta":
                for (let t = 0, r = m.length; t < r; t++) {
                  let r = m[t];
                  if (e.props.hasOwnProperty(r))
                    if ("charSet" === r) n.has(r) ? (i = !1) : n.add(r);
                    else {
                      let t = e.props[r],
                        n = o[r] || new Set();
                      ("name" !== r || !a) && n.has(t)
                        ? (i = !1)
                        : (n.add(t), (o[r] = n));
                    }
                }
            }
            return i;
          })
        )
        .reverse()
        .map((e, t) => {
          let r = e.key || t;
          return l.default.cloneElement(e, { key: r });
        });
    }
    let h = function ({ children: e }) {
      let t = (0, l.useContext)(u.HeadManagerContext);
      return (0, s.jsx)(c.default, {
        reduceComponentsToState: p,
        headManager: t,
        children: e,
      });
    };
    ("function" == typeof r.default ||
      ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  57909,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "ImageConfigContext", {
        enumerable: !0,
        get: function () {
          return i;
        },
      });
    let n = e.r(81258)._(e.r(11207)),
      o = e.r(17220),
      i = n.default.createContext(o.imageConfigDefault);
  },
  96681,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "RouterContext", {
        enumerable: !0,
        get: function () {
          return n;
        },
      });
    let n = e.r(81258)._(e.r(11207)).default.createContext(null);
  },
  76934,
  (e, t, r) => {
    "use strict";
    function n(e, t) {
      let r = e || 75;
      return t?.qualities?.length
        ? t.qualities.reduce(
            (e, t) => (Math.abs(t - r) < Math.abs(e - r) ? t : e),
            0
          )
        : r;
    }
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "findClosestQuality", {
        enumerable: !0,
        get: function () {
          return n;
        },
      });
  },
  59443,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function () {
          return a;
        },
      });
    let n = e.r(76934),
      o = e.r(89130);
    function i({ config: e, src: t, width: r, quality: i }) {
      if (
        t.startsWith("/") &&
        t.includes("?") &&
        e.localPatterns?.length === 1 &&
        "**" === e.localPatterns[0].pathname &&
        "" === e.localPatterns[0].search
      )
        throw Object.defineProperty(
          Error(`Image with src "${t}" is using a query string which is not configured in images.localPatterns.
Read more: https://nextjs.org/docs/messages/next-image-unconfigured-localpatterns`),
          "__NEXT_ERROR_CODE",
          { value: "E871", enumerable: !1, configurable: !0 }
        );
      let a = (0, n.findClosestQuality)(i, e),
        s = (0, o.getDeploymentId)();
      return `${t}`;
    }
    i.__next_img_default = !0;
    let a = i;
  },
  38972,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "Image", {
        enumerable: !0,
        get: function () {
          return x;
        },
      });
    let n = e.r(81258),
      o = e.r(44066),
      i = e.r(78032),
      a = o._(e.r(11207)),
      s = n._(e.r(994)),
      l = n._(e.r(97706)),
      c = e.r(9061),
      u = e.r(17220),
      d = e.r(57909);
    e.r(15973);
    let f = e.r(96681),
      m = n._(e.r(59443)),
      p = e.r(567),
      h = {
        deviceSizes: [640, 750, 828, 1080, 1200, 1920],
        imageSizes: [16, 32, 48, 64, 96, 128, 256],
        qualities: [75],
        path: "",
        loader: "default",
        dangerouslyAllowSVG: !0,
        unoptimized: !1,
      };
    function g(e, t, r, n, o, i, a) {
      let s = e?.src;
      e &&
        e["data-loaded-src"] !== s &&
        ((e["data-loaded-src"] = s),
        ("decode" in e ? e.decode() : Promise.resolve())
          .catch(() => {})
          .then(() => {
            if (e.parentElement && e.isConnected) {
              if (("empty" !== t && o(!0), r?.current)) {
                let t = new Event("load");
                Object.defineProperty(t, "target", { writable: !1, value: e });
                let n = !1,
                  o = !1;
                r.current({
                  ...t,
                  nativeEvent: t,
                  currentTarget: e,
                  target: e,
                  isDefaultPrevented: () => n,
                  isPropagationStopped: () => o,
                  persist: () => {},
                  preventDefault: () => {
                    (n = !0), t.preventDefault();
                  },
                  stopPropagation: () => {
                    (o = !0), t.stopPropagation();
                  },
                });
              }
              n?.current && n.current(e);
            }
          }));
    }
    function y(e) {
      return a.use ? { fetchPriority: e } : { fetchpriority: e };
    }
    "u" < typeof window && (globalThis.__NEXT_IMAGE_IMPORTED = !0);
    let b = (0, a.forwardRef)(
      (
        {
          src: e,
          srcSet: t,
          sizes: r,
          height: n,
          width: o,
          decoding: s,
          className: l,
          style: c,
          fetchPriority: u,
          placeholder: d,
          loading: f,
          unoptimized: m,
          fill: h,
          onLoadRef: b,
          onLoadingCompleteRef: v,
          setBlurComplete: x,
          setShowAltText: w,
          sizesInput: j,
          onLoad: _,
          onError: S,
          ...k
        },
        C
      ) => {
        let N = (0, a.useCallback)(
            (e) => {
              e && (S && (e.src = e.src), e.complete && g(e, d, b, v, x, m, j));
            },
            [e, d, b, v, x, S, m, j]
          ),
          E = (0, p.useMergedRef)(C, N);
        return (0, i.jsx)("img", {
          ...k,
          ...y(u),
          loading: f,
          width: o,
          height: n,
          decoding: s,
          "data-nimg": h ? "fill" : "1",
          className: l,
          style: c,
          sizes: r,
          srcSet: t,
          src: e,
          ref: E,
          onLoad: (e) => {
            g(e.currentTarget, d, b, v, x, m, j);
          },
          onError: (e) => {
            w(!0), "empty" !== d && x(!0), S && S(e);
          },
        });
      }
    );
    function v({ isAppRouter: e, imgAttributes: t }) {
      let r = {
        as: "image",
        imageSrcSet: t.srcSet,
        imageSizes: t.sizes,
        crossOrigin: t.crossOrigin,
        referrerPolicy: t.referrerPolicy,
        ...y(t.fetchPriority),
      };
      return e && s.default.preload
        ? (s.default.preload(t.src, r), null)
        : (0, i.jsx)(l.default, {
            children: (0, i.jsx)(
              "link",
              { rel: "preload", href: t.srcSet ? void 0 : t.src, ...r },
              "__nimg-" + t.src + t.srcSet + t.sizes
            ),
          });
    }
    let x = (0, a.forwardRef)((e, t) => {
      let r = (0, a.useContext)(f.RouterContext),
        n = (0, a.useContext)(d.ImageConfigContext),
        o = (0, a.useMemo)(() => {
          let e = h || n || u.imageConfigDefault,
            t = [...e.deviceSizes, ...e.imageSizes].sort((e, t) => e - t),
            r = e.deviceSizes.sort((e, t) => e - t),
            o = e.qualities?.sort((e, t) => e - t);
          return {
            ...e,
            allSizes: t,
            deviceSizes: r,
            qualities: o,
            localPatterns:
              "u" < typeof window ? n?.localPatterns : e.localPatterns,
          };
        }, [n]),
        { onLoad: s, onLoadingComplete: l } = e,
        p = (0, a.useRef)(s);
      (0, a.useEffect)(() => {
        p.current = s;
      }, [s]);
      let g = (0, a.useRef)(l);
      (0, a.useEffect)(() => {
        g.current = l;
      }, [l]);
      let [y, x] = (0, a.useState)(!1),
        [w, j] = (0, a.useState)(!1),
        { props: _, meta: S } = (0, c.getImgProps)(e, {
          defaultLoader: m.default,
          imgConf: o,
          blurComplete: y,
          showAltText: w,
        });
      return (0, i.jsxs)(i.Fragment, {
        children: [
          (0, i.jsx)(b, {
            ..._,
            unoptimized: S.unoptimized,
            placeholder: S.placeholder,
            fill: S.fill,
            onLoadRef: p,
            onLoadingCompleteRef: g,
            setBlurComplete: x,
            setShowAltText: j,
            sizesInput: e.sizes,
            ref: t,
          }),
          S.preload
            ? (0, i.jsx)(v, { isAppRouter: !r, imgAttributes: _ })
            : null,
        ],
      });
    });
    ("function" == typeof r.default ||
      ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  63189,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      default: function () {
        return u;
      },
      getImageProps: function () {
        return c;
      },
    };
    for (var o in n) Object.defineProperty(r, o, { enumerable: !0, get: n[o] });
    let i = e.r(81258),
      a = e.r(9061),
      s = e.r(38972),
      l = i._(e.r(59443));
    function c(e) {
      let { props: t } = (0, a.getImgProps)(e, {
        defaultLoader: l.default,
        imgConf: {
          deviceSizes: [640, 750, 828, 1080, 1200, 1920],
          imageSizes: [16, 32, 48, 64, 96, 128, 256],
          qualities: [75],
          path: "",
          loader: "default",
          dangerouslyAllowSVG: !0,
          unoptimized: !1,
        },
      });
      for (let [e, r] of Object.entries(t)) void 0 === r && delete t[e];
      return { props: t };
    }
    let u = s.Image;
  },
  61752,
  (e, t, r) => {
    t.exports = e.r(63189);
  },
  85505,
  (e, t, r) => {
    t.exports = e.r(28299);
  },
  92498,
  (e, t, r) => {
    e.e,
      (t.exports = (function () {
        "use strict";
        var t = "u" > typeof window ? window : e.g,
          r = "Expected a function",
          n = NaN,
          o = /^\s+|\s+$/g,
          i = /^[-+]0x[0-9a-f]+$/i,
          a = /^0b[01]+$/i,
          s = /^0o[0-7]+$/i,
          l = parseInt,
          c = "object" == typeof t && t && t.Object === Object && t,
          u = "object" == typeof self && self && self.Object === Object && self,
          d = c || u || Function("return this")(),
          f = Object.prototype.toString,
          m = Math.max,
          p = Math.min,
          h = function () {
            return d.Date.now();
          };
        function g(e) {
          var t = typeof e;
          return !!e && ("object" == t || "function" == t);
        }
        function y(e) {
          if ("number" == typeof e) return e;
          if (
            "symbol" == typeof (t = e) ||
            (t && "object" == typeof t && "[object Symbol]" == f.call(t))
          )
            return n;
          if (g(e)) {
            var t,
              r = "function" == typeof e.valueOf ? e.valueOf() : e;
            e = g(r) ? r + "" : r;
          }
          if ("string" != typeof e) return 0 === e ? e : +e;
          e = e.replace(o, "");
          var c = a.test(e);
          return c || s.test(e) ? l(e.slice(2), c ? 2 : 8) : i.test(e) ? n : +e;
        }
        var b = function (e, t, n) {
            var o = !0,
              i = !0;
            if ("function" != typeof e) throw TypeError(r);
            return (
              g(n) &&
                ((o = "leading" in n ? !!n.leading : o),
                (i = "trailing" in n ? !!n.trailing : i)),
              (function (e, t, n) {
                var o,
                  i,
                  a,
                  s,
                  l,
                  c,
                  u = 0,
                  d = !1,
                  f = !1,
                  b = !0;
                if ("function" != typeof e) throw TypeError(r);
                function v(t) {
                  var r = o,
                    n = i;
                  return (o = i = void 0), (u = t), (s = e.apply(n, r));
                }
                function x(e) {
                  var r = e - c;
                  return void 0 === c || r >= t || r < 0 || (f && e - u >= a);
                }
                function w() {
                  var e,
                    r = h();
                  if (x(r)) return j(r);
                  l = setTimeout(
                    w,
                    ((e = t - (r - c)), f ? p(e, a - (r - u)) : e)
                  );
                }
                function j(e) {
                  return (l = void 0), b && o ? v(e) : ((o = i = void 0), s);
                }
                function _() {
                  var e,
                    r = h(),
                    n = x(r);
                  if (((o = arguments), (i = this), (c = r), n)) {
                    if (void 0 === l)
                      return (u = e = c), (l = setTimeout(w, t)), d ? v(e) : s;
                    if (f) return (l = setTimeout(w, t)), v(c);
                  }
                  return void 0 === l && (l = setTimeout(w, t)), s;
                }
                return (
                  (t = y(t) || 0),
                  g(n) &&
                    ((d = !!n.leading),
                    (a = (f = "maxWait" in n) ? m(y(n.maxWait) || 0, t) : a),
                    (b = "trailing" in n ? !!n.trailing : b)),
                  (_.cancel = function () {
                    void 0 !== l && clearTimeout(l),
                      (u = 0),
                      (o = c = i = l = void 0);
                  }),
                  (_.flush = function () {
                    return void 0 === l ? s : j(h());
                  }),
                  _
                );
              })(e, t, { leading: o, maxWait: t, trailing: i })
            );
          },
          v = NaN,
          x = /^\s+|\s+$/g,
          w = /^[-+]0x[0-9a-f]+$/i,
          j = /^0b[01]+$/i,
          _ = /^0o[0-7]+$/i,
          S = parseInt,
          k = "object" == typeof t && t && t.Object === Object && t,
          C = "object" == typeof self && self && self.Object === Object && self,
          N = k || C || Function("return this")(),
          E = Object.prototype.toString,
          O = Math.max,
          F = Math.min,
          P = function () {
            return N.Date.now();
          };
        function R(e) {
          var t = typeof e;
          return !!e && ("object" == t || "function" == t);
        }
        function z(e) {
          if ("number" == typeof e) return e;
          if (
            "symbol" == typeof (t = e) ||
            (t && "object" == typeof t && "[object Symbol]" == E.call(t))
          )
            return v;
          if (R(e)) {
            var t,
              r = "function" == typeof e.valueOf ? e.valueOf() : e;
            e = R(r) ? r + "" : r;
          }
          if ("string" != typeof e) return 0 === e ? e : +e;
          e = e.replace(x, "");
          var n = j.test(e);
          return n || _.test(e) ? S(e.slice(2), n ? 2 : 8) : w.test(e) ? v : +e;
        }
        var A = function (e, t, r) {
            var n,
              o,
              i,
              a,
              s,
              l,
              c = 0,
              u = !1,
              d = !1,
              f = !0;
            if ("function" != typeof e) throw TypeError("Expected a function");
            function m(t) {
              var r = n,
                i = o;
              return (n = o = void 0), (c = t), (a = e.apply(i, r));
            }
            function p(e) {
              var r = e - l;
              return void 0 === l || r >= t || r < 0 || (d && e - c >= i);
            }
            function h() {
              var e,
                r = P();
              if (p(r)) return g(r);
              s = setTimeout(h, ((e = t - (r - l)), d ? F(e, i - (r - c)) : e));
            }
            function g(e) {
              return (s = void 0), f && n ? m(e) : ((n = o = void 0), a);
            }
            function y() {
              var e,
                r = P(),
                i = p(r);
              if (((n = arguments), (o = this), (l = r), i)) {
                if (void 0 === s)
                  return (c = e = l), (s = setTimeout(h, t)), u ? m(e) : a;
                if (d) return (s = setTimeout(h, t)), m(l);
              }
              return void 0 === s && (s = setTimeout(h, t)), a;
            }
            return (
              (t = z(t) || 0),
              R(r) &&
                ((u = !!r.leading),
                (i = (d = "maxWait" in r) ? O(z(r.maxWait) || 0, t) : i),
                (f = "trailing" in r ? !!r.trailing : f)),
              (y.cancel = function () {
                void 0 !== s && clearTimeout(s),
                  (c = 0),
                  (n = l = o = s = void 0);
              }),
              (y.flush = function () {
                return void 0 === s ? a : g(P());
              }),
              y
            );
          },
          T = function () {};
        function L(e) {
          e &&
            e.forEach(function (e) {
              var t = Array.prototype.slice.call(e.addedNodes),
                r = Array.prototype.slice.call(e.removedNodes);
              if (
                (function e(t) {
                  var r = void 0,
                    n = void 0;
                  for (r = 0; r < t.length; r += 1)
                    if (
                      ((n = t[r]).dataset && n.dataset.aos) ||
                      (n.children && e(n.children))
                    )
                      return !0;
                  return !1;
                })(t.concat(r))
              )
                return T();
            });
        }
        function M() {
          return (
            window.MutationObserver ||
            window.WebKitMutationObserver ||
            window.MozMutationObserver
          );
        }
        var I = function (e, t) {
            var r = window.document,
              n = new (M())(L);
            (T = t),
              n.observe(r.documentElement, {
                childList: !0,
                subtree: !0,
                removedNodes: !0,
              });
          },
          $ = function (e, t) {
            if (!(e instanceof t))
              throw TypeError("Cannot call a class as a function");
          },
          D = (function () {
            function e(e, t) {
              for (var r = 0; r < t.length; r++) {
                var n = t[r];
                (n.enumerable = n.enumerable || !1),
                  (n.configurable = !0),
                  "value" in n && (n.writable = !0),
                  Object.defineProperty(e, n.key, n);
              }
            }
            return function (t, r, n) {
              return r && e(t.prototype, r), n && e(t, n), t;
            };
          })(),
          B =
            Object.assign ||
            function (e) {
              for (var t = 1; t < arguments.length; t++) {
                var r = arguments[t];
                for (var n in r)
                  Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
              }
              return e;
            },
          q =
            /(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i,
          H =
            /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i,
          W =
            /(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i,
          U =
            /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i;
        function Y() {
          return navigator.userAgent || navigator.vendor || window.opera || "";
        }
        var G = new ((function () {
            function e() {
              $(this, e);
            }
            return (
              D(e, [
                {
                  key: "phone",
                  value: function () {
                    var e = Y();
                    return !(!q.test(e) && !H.test(e.substr(0, 4)));
                  },
                },
                {
                  key: "mobile",
                  value: function () {
                    var e = Y();
                    return !(!W.test(e) && !U.test(e.substr(0, 4)));
                  },
                },
                {
                  key: "tablet",
                  value: function () {
                    return this.mobile() && !this.phone();
                  },
                },
                {
                  key: "ie11",
                  value: function () {
                    return (
                      "-ms-scroll-limit" in document.documentElement.style &&
                      "-ms-ime-align" in document.documentElement.style
                    );
                  },
                },
              ]),
              e
            );
          })())(),
          V = function (e, t) {
            var r = void 0;
            return (
              G.ie11()
                ? (r = document.createEvent("CustomEvent")).initCustomEvent(
                    e,
                    !0,
                    !0,
                    { detail: t }
                  )
                : (r = new CustomEvent(e, { detail: t })),
              document.dispatchEvent(r)
            );
          },
          X = function (e) {
            return e.forEach(function (e, t) {
              var r, n, o, i, a, s;
              return (
                (r = window.pageYOffset),
                (n = e.options),
                (o = e.position),
                (i = e.node),
                e.data,
                (a = function () {
                  var t;
                  e.animated &&
                    ((t = n.animatedClassNames) &&
                      t.forEach(function (e) {
                        return i.classList.remove(e);
                      }),
                    V("aos:out", i),
                    e.options.id && V("aos:in:" + e.options.id, i),
                    (e.animated = !1));
                }),
                void (n.mirror && r >= o.out && !n.once
                  ? a()
                  : r >= o.in
                  ? e.animated ||
                    ((s = n.animatedClassNames) &&
                      s.forEach(function (e) {
                        return i.classList.add(e);
                      }),
                    V("aos:in", i),
                    e.options.id && V("aos:in:" + e.options.id, i),
                    (e.animated = !0))
                  : e.animated && !n.once && a())
              );
            });
          },
          K = function (e) {
            for (
              var t = 0, r = 0;
              e && !isNaN(e.offsetLeft) && !isNaN(e.offsetTop);

            )
              (t += e.offsetLeft - ("BODY" != e.tagName ? e.scrollLeft : 0)),
                (r += e.offsetTop - ("BODY" != e.tagName ? e.scrollTop : 0)),
                (e = e.offsetParent);
            return { top: r, left: t };
          },
          Q = function (e, t, r) {
            var n = e.getAttribute("data-aos-" + t);
            if (void 0 !== n) {
              if ("true" === n) return !0;
              if ("false" === n) return !1;
            }
            return n || r;
          },
          J = function () {
            var e = document.querySelectorAll("[data-aos]");
            return Array.prototype.map.call(e, function (e) {
              return { node: e };
            });
          },
          Z = [],
          ee = !1,
          et = {
            offset: 120,
            delay: 0,
            easing: "ease",
            duration: 400,
            disable: !1,
            once: !1,
            mirror: !1,
            anchorPlacement: "top-bottom",
            startEvent: "DOMContentLoaded",
            animatedClassName: "aos-animate",
            initClassName: "aos-init",
            useClassNames: !1,
            disableMutationObserver: !1,
            throttleDelay: 99,
            debounceDelay: 50,
          },
          er = function () {
            return document.all && !window.atob;
          },
          en = function () {
            var e, t;
            arguments.length > 0 &&
              void 0 !== arguments[0] &&
              arguments[0] &&
              (ee = !0),
              ee &&
                ((e = Z),
                (t = et),
                e.forEach(function (e, r) {
                  var n,
                    o,
                    i,
                    a,
                    s,
                    l = Q(e.node, "mirror", t.mirror),
                    c = Q(e.node, "once", t.once),
                    u = Q(e.node, "id"),
                    d = t.useClassNames && e.node.getAttribute("data-aos"),
                    f = [t.animatedClassName]
                      .concat(d ? d.split(" ") : [])
                      .filter(function (e) {
                        return "string" == typeof e;
                      });
                  t.initClassName && e.node.classList.add(t.initClassName),
                    (e.position = {
                      in: (function (e, t, r) {
                        var n = window.innerHeight,
                          o = Q(e, "anchor"),
                          i = Q(e, "anchor-placement"),
                          a = Number(Q(e, "offset", i ? 0 : t)),
                          s = e;
                        o &&
                          document.querySelectorAll(o) &&
                          (s = document.querySelectorAll(o)[0]);
                        var l = K(s).top - n;
                        switch (i || r) {
                          case "top-bottom":
                            break;
                          case "center-bottom":
                            l += s.offsetHeight / 2;
                            break;
                          case "bottom-bottom":
                            l += s.offsetHeight;
                            break;
                          case "top-center":
                            l += n / 2;
                            break;
                          case "center-center":
                            l += n / 2 + s.offsetHeight / 2;
                            break;
                          case "bottom-center":
                            l += n / 2 + s.offsetHeight;
                            break;
                          case "top-top":
                            l += n;
                            break;
                          case "bottom-top":
                            l += n + s.offsetHeight;
                            break;
                          case "center-top":
                            l += n + s.offsetHeight / 2;
                        }
                        return l + a;
                      })(e.node, t.offset, t.anchorPlacement),
                      out:
                        l &&
                        ((n = e.node),
                        (o = t.offset),
                        window.innerHeight,
                        (i = Q(n, "anchor")),
                        (a = Q(n, "offset", o)),
                        (s = n),
                        i &&
                          document.querySelectorAll(i) &&
                          (s = document.querySelectorAll(i)[0]),
                        K(s).top + s.offsetHeight - a),
                    }),
                    (e.options = {
                      once: c,
                      mirror: l,
                      animatedClassNames: f,
                      id: u,
                    });
                }),
                X((Z = e)),
                window.addEventListener(
                  "scroll",
                  b(function () {
                    X(Z, et.once);
                  }, et.throttleDelay)
                ));
          },
          eo = function () {
            if (((Z = J()), ea(et.disable) || er())) return ei();
            en();
          },
          ei = function () {
            Z.forEach(function (e, t) {
              e.node.removeAttribute("data-aos"),
                e.node.removeAttribute("data-aos-easing"),
                e.node.removeAttribute("data-aos-duration"),
                e.node.removeAttribute("data-aos-delay"),
                et.initClassName && e.node.classList.remove(et.initClassName),
                et.animatedClassName &&
                  e.node.classList.remove(et.animatedClassName);
            });
          },
          ea = function (e) {
            return (
              !0 === e ||
              ("mobile" === e && G.mobile()) ||
              ("phone" === e && G.phone()) ||
              ("tablet" === e && G.tablet()) ||
              ("function" == typeof e && !0 === e())
            );
          };
        return {
          init: function (e) {
            return (
              (et = B(et, e)),
              (Z = J()),
              et.disableMutationObserver ||
                M() ||
                (console.info(
                  '\n      aos: MutationObserver is not supported on this browser,\n      code mutations observing has been disabled.\n      You may have to call "refreshHard()" by yourself.\n    '
                ),
                (et.disableMutationObserver = !0)),
              et.disableMutationObserver || I("[data-aos]", eo),
              ea(et.disable) || er()
                ? ei()
                : (document
                    .querySelector("body")
                    .setAttribute("data-aos-easing", et.easing),
                  document
                    .querySelector("body")
                    .setAttribute("data-aos-duration", et.duration),
                  document
                    .querySelector("body")
                    .setAttribute("data-aos-delay", et.delay),
                  -1 === ["DOMContentLoaded", "load"].indexOf(et.startEvent)
                    ? document.addEventListener(et.startEvent, function () {
                        en(!0);
                      })
                    : window.addEventListener("load", function () {
                        en(!0);
                      }),
                  "DOMContentLoaded" === et.startEvent &&
                    ["complete", "interactive"].indexOf(document.readyState) >
                      -1 &&
                    en(!0),
                  window.addEventListener(
                    "resize",
                    A(en, et.debounceDelay, !0)
                  ),
                  window.addEventListener(
                    "orientationchange",
                    A(en, et.debounceDelay, !0)
                  ),
                  Z)
            );
          },
          refresh: en,
          refreshHard: eo,
        };
      })());
  },
  98749,
  (e) => {
    "use strict";
    var t = e.i(78032),
      r = e.i(33765),
      n = e.i(11207),
      o = e.i(85505),
      i = e.i(51251);
    function a() {
      return false;
    }
    function s(e) {
      return RegExp(`/${e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?=[/?#]|$)`);
    }
    function l(e) {
      (0, n.useEffect)(() => {
        var t;
        e.beforeSend &&
          (null == (t = window.si) ||
            t.call(window, "beforeSend", e.beforeSend));
      }, [e.beforeSend]);
      let t = (0, n.useRef)(null);
      return (
        (0, n.useEffect)(() => {
          if (t.current) e.route && t.current(e.route);
          else {
            let r = (function (e = {}) {
              var t;
              if (!("u" > typeof window) || null === e.route) return null;
              window.si ||
                (window.si = function (...e) {
                  (window.siq = window.siq || []).push(e);
                });
              let r = e.scriptSrc
                ? e.scriptSrc
                : a()
                ? "https://va.vercel-scripts.com/v1/speed-insights/script.debug.js"
                : e.dsn
                ? "https://va.vercel-scripts.com/v1/speed-insights/script.js"
                : e.basePath
                ? `${e.basePath}/speed-insights/script.js`
                : "/_vercel/speed-insights/script.js";
              if (document.head.querySelector(`script[src*="${r}"]`))
                return null;
              e.beforeSend &&
                (null == (t = window.si) ||
                  t.call(window, "beforeSend", e.beforeSend));
              let n = document.createElement("script");
              return (
                (n.src = r),
                (n.defer = !0),
                (n.dataset.sdkn =
                  "@vercel/speed-insights" +
                  (e.framework ? `/${e.framework}` : "")),
                (n.dataset.sdkv = "1.3.1"),
                e.sampleRate &&
                  (n.dataset.sampleRate = e.sampleRate.toString()),
                e.route && (n.dataset.route = e.route),
                e.endpoint
                  ? (n.dataset.endpoint = e.endpoint)
                  : e.basePath &&
                    (n.dataset.endpoint = `${e.basePath}/speed-insights/vitals`),
                e.dsn && (n.dataset.dsn = e.dsn),
                a() && !1 === e.debug && (n.dataset.debug = "false"),
                (n.onerror = () => {
                  console.log(
                    `[Vercel Speed Insights] Failed to load script from ${r}. Please check if any content blockers are enabled and try again.`
                  );
                }),
                document.head.appendChild(n),
                {
                  setRoute: (e) => {
                    n.dataset.route = e ?? void 0;
                  },
                }
              );
            })({
              framework: e.framework ?? "react",
              basePath:
                e.basePath ??
                (function () {
                  if (void 0 !== i.default && void 0 !== i.default.env)
                    return i.default.env
                      .REACT_APP_VERCEL_OBSERVABILITY_BASEPATH;
                })(),
              ...e,
            });
            r && (t.current = r.setRoute);
          }
        }, [e.route]),
        null
      );
    }
    function c(e) {
      let t = (() => {
        let e = (0, o.useParams)(),
          t = (0, o.useSearchParams)() || new URLSearchParams(),
          r = (0, o.usePathname)();
        if (!e) return null;
        let n = Object.keys(e).length ? e : Object.fromEntries(t.entries());
        if (!r || !n) return r;
        let i = r;
        try {
          let e = Object.entries(n);
          for (let [t, r] of e)
            if (!Array.isArray(r)) {
              let e = s(r);
              e.test(i) && (i = i.replace(e, `/[${t}]`));
            }
          for (let [t, r] of e)
            if (Array.isArray(r)) {
              let e = s(r.join("/"));
              e.test(i) && (i = i.replace(e, `/[...${t}]`));
            }
          return i;
        } catch (e) {
          return r;
        }
      })();
      return n.default.createElement(l, {
        route: t,
        ...e,
        framework: "next",
        basePath: (function () {
          if (void 0 !== i.default && void 0 !== i.default.env)
            return i.default.env.NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH;
        })(),
      });
    }
    function u(e) {
      return n.default.createElement(
        n.Suspense,
        { fallback: null },
        n.default.createElement(c, { ...e })
      );
    }
    var d = e.i(92498),
      f = e.i(20946),
      m = e.i(61752),
      p = e.i(75215);
    function h() {
      return (0, t.jsx)(f.default, {
        href: "/",
        className:
          "inline-flex transition-transform duration-300 hover:scale-105",
        "aria-label": "Olio",
        children: (0, t.jsx)(m.default, {
          src: p.blobAssets.olio(),
          alt: "Olio",
          width: 120,
          height: 120,
          className: "h-28 md:h-32 w-auto",
          priority: !0,
          quality: 85,
        }),
      });
    }
    function g() {
      let [e, o] = (0, n.useState)(!1),
        [i, a] = (0, n.useState)(!1),
        [s, l] = (0, n.useState)(!0),
        [c, u] = (0, n.useState)(0),
        [d, m] = (0, n.useState)(!1),
        p = "0xcomingsoon";
      return (
        (0, n.useEffect)(
          () => (
            i
              ? ((document.body.style.overflow = "hidden"),
                (document.body.style.position = "fixed"),
                (document.body.style.width = "100%"))
              : ((document.body.style.overflow = "unset"),
                (document.body.style.position = "unset"),
                (document.body.style.width = "unset")),
            () => {
              (document.body.style.overflow = "unset"),
                (document.body.style.position = "unset"),
                (document.body.style.width = "unset");
            }
          ),
          [i]
        ),
        (0, n.useEffect)(() => {
          let e = () => {
            let e = window.scrollY,
              t = window.innerHeight;
            e < c ? l(!0) : e > c && e > t ? l(!1) : e <= t && l(!0), u(e);
          };
          return (
            window.addEventListener("scroll", e, { passive: !0 }),
            () => window.removeEventListener("scroll", e)
          );
        }, [c]),
        (0, t.jsxs)(t.Fragment, {
          children: [
            (0, t.jsx)(r.default, {
              id: "3309cb8be8c6afa2",
              children:
                '.gold-btn{appearance:none;cursor:pointer;font-family:var(--font-cormorant),serif;color:#111;background:linear-gradient(135deg,#f7dd8a 0%,#e7be4f 45%,#cfa63a 100%);border:none;border-radius:50px 45px 55px 50px/40px 45px 45px 40px;padding:14px 28px;font-size:16px;font-weight:500;transition:transform .15s,box-shadow .15s;position:relative;overflow:hidden;box-shadow:inset 0 1px #ffffff8c,inset 0 -1px #0000002e,0 6px 14px #00000040}.gold-btn:before{content:"";opacity:.35;pointer-events:none;border-radius:inherit;background:linear-gradient(120deg,#ffffff8c 0%,#ffffff26 30%,#ffffff0d 45%,#fff0 60%);position:absolute;inset:0}.gold-btn:after{content:"";opacity:.25;mix-blend-mode:overlay;pointer-events:none;border-radius:inherit;background-image:repeating-linear-gradient(0deg,#00000008,#00000008 1px,#0000 1px 2px);position:absolute;inset:0}.gold-btn:hover{transform:translateY(-1px);box-shadow:inset 0 1px #ffffffa6,inset 0 -1px #00000038,0 10px 22px #00000059}.gold-btn span{z-index:1;position:relative}@keyframes slideIn{0%{opacity:0;transform:translate(100%)}to{opacity:1;transform:translate(0)}}.mobile-menu-overlay{animation:.5s ease-out forwards mobileMenuSlideIn}.dropdown-item{opacity:0;transition:all .4s cubic-bezier(.16,1,.3,1);transform:translateY(8px)}.dropdown-item.animate-in{opacity:1;transform:translateY(0)}.dropdown-item:first-child{transition-delay:.1s}.dropdown-item:nth-child(2){transition-delay:.15s}.dropdown-item:nth-child(3){transition-delay:.2s}.dropdown-item:nth-child(4){transition-delay:.25s}@keyframes mobileMenuSlideIn{0%{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}.menu-item{animation:1s ease-out forwards menuItemFadeIn;animation-delay:calc(var(--delay)*60ms);opacity:0;transform:translateY(5px)}@keyframes menuItemFadeIn{to{opacity:1;transform:translateY(0)}}',
            }),
            (0, t.jsx)("header", {
              style: {
                fontFamily: "SingleDay, sans-serif",
                transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
              },
              className: `jsx-3309cb8be8c6afa2 fixed z-30 w-full transition-all duration-700 ease-out ${
                s
                  ? "top-4 md:top-8 opacity-100 translate-y-0"
                  : "-top-24 md:-top-28 opacity-0 -translate-y-4"
              }`,
              children: (0, t.jsxs)("div", {
                className:
                  "jsx-3309cb8be8c6afa2 mx-auto max-w-6xl px-4 sm:px-6",
                children: [
                  (0, t.jsxs)("div", {
                    className:
                      "jsx-3309cb8be8c6afa2 relative flex items-center justify-between gap-3 px-3",
                    children: [
                      (0, t.jsx)("div", {
                        className:
                          "jsx-3309cb8be8c6afa2 flex flex-1 items-center -ml-3 md:ml-0",
                        children: (0, t.jsx)(h, {}),
                      }),
                      (0, t.jsxs)("nav", {
                        className:
                          "jsx-3309cb8be8c6afa2 hidden md:hidden items-center gap-8",
                        children: [
                          (0, t.jsx)(f.default, {
                            href: "/mission",
                            className:
                              "text-lg font-medium text-gray-800 hover:text-gray-900 transition-all duration-300 px-3 py-1.5 rounded-full hover:bg-gray-100",
                            children: "Mission",
                          }),
                          (0, t.jsx)(f.default, {
                            href: "/community",
                            className:
                              "text-lg font-medium text-gray-800 hover:text-gray-900 transition-all duration-300 px-3 py-1.5 rounded-full hover:bg-gray-100",
                            children: "Community",
                          }),
                          (0, t.jsx)(f.default, {
                            href: "/content",
                            className:
                              "text-lg font-medium text-gray-800 hover:text-gray-900 transition-all duration-300 px-3 py-1.5 rounded-full hover:bg-gray-100",
                            children: "Content",
                          }),
                          (0, t.jsxs)("div", {
                            className: "jsx-3309cb8be8c6afa2 relative",
                            children: [
                              (0, t.jsxs)("button", {
                                onMouseEnter: () => o(!0),
                                onMouseLeave: () => o(!1),
                                className: `jsx-3309cb8be8c6afa2 text-lg font-medium text-gray-800 transition-all duration-300 flex items-center gap-1 px-3 py-1.5 rounded-full ${
                                  e
                                    ? "bg-gray-100 text-gray-900"
                                    : "hover:bg-gray-100 hover:text-gray-900"
                                }`,
                                children: [
                                  "Tools",
                                  (0, t.jsx)("svg", {
                                    fill: "none",
                                    stroke: "currentColor",
                                    viewBox: "0 0 24 24",
                                    className: `jsx-3309cb8be8c6afa2 w-4 h-4 transition-transform duration-300 ${
                                      e ? "rotate-180" : ""
                                    }`,
                                    children: (0, t.jsx)("path", {
                                      strokeLinecap: "round",
                                      strokeLinejoin: "round",
                                      strokeWidth: 2,
                                      d: "M19 9l-7 7-7-7",
                                      className: "jsx-3309cb8be8c6afa2",
                                    }),
                                  }),
                                ],
                              }),
                              (0, t.jsx)("div", {
                                onMouseEnter: () => o(!0),
                                onMouseLeave: () => o(!1),
                                style: {
                                  width: "200px",
                                  minWidth: "200px",
                                  maxWidth: "100vw",
                                },
                                className: `jsx-3309cb8be8c6afa2 absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-white rounded-2xl shadow-lg z-50 transition-all duration-500 ease-out ${
                                  e
                                    ? "opacity-100 visible translate-y-0 scale-100"
                                    : "opacity-0 invisible -translate-y-3 scale-95"
                                }`,
                                children: (0, t.jsxs)("div", {
                                  className: "jsx-3309cb8be8c6afa2 py-2",
                                  children: [
                                    (0, t.jsx)(f.default, {
                                      href: "/tools/how-to-buy",
                                      className:
                                        "block px-6 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-all duration-200 whitespace-nowrap text-center rounded-lg mx-2",
                                      style: {
                                        opacity: +!!e,
                                        transform: e
                                          ? "translateY(0)"
                                          : "translateY(8px)",
                                        transitionDelay: "0.1s",
                                        transition:
                                          "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                                      },
                                      children: "How to Buy",
                                    }),
                                    (0, t.jsx)(f.default, {
                                      href: "#",
                                      hidden: !0,
                                      className:
                                        "block px-6 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-all duration-200 whitespace-nowrap text-center rounded-lg mx-2",
                                      style: {
                                        opacity: +!!e,
                                        transform: e
                                          ? "translateY(0)"
                                          : "translateY(8px)",
                                        transitionDelay: "0.15s",
                                        transition:
                                          "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                                      },
                                      children: "Leaderboard",
                                    }),
                                    (0, t.jsx)(f.default, {
                                      href: "/tools/calculator",
                                      className:
                                        "block px-6 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-all duration-200 whitespace-nowrap text-center rounded-lg mx-2",
                                      style: {
                                        opacity: +!!e,
                                        transform: e
                                          ? "translateY(0)"
                                          : "translateY(8px)",
                                        transitionDelay: "0.2s",
                                        transition:
                                          "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                                      },
                                      children: "Calculator",
                                    }),
                                    (0, t.jsx)(f.default, {
                                      href: "/tools/resignation",
                                      className:
                                        "block px-6 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-all duration-200 whitespace-nowrap text-center rounded-lg mx-2",
                                      style: {
                                        opacity: +!!e,
                                        transform: e
                                          ? "translateY(0)"
                                          : "translateY(8px)",
                                        transitionDelay: "0.25s",
                                        transition:
                                          "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                                      },
                                      children: "Resignation Letter",
                                    }),
                                    (0, t.jsx)(f.default, {
                                      href: "/tools/wall-of-fame",
                                      className:
                                        "block px-6 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-all duration-200 whitespace-nowrap text-center rounded-lg mx-2",
                                      style: {
                                        opacity: +!!e,
                                        transform: e
                                          ? "translateY(0)"
                                          : "translateY(8px)",
                                        transitionDelay: "0.3s",
                                        transition:
                                          "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                                      },
                                      children: "Wall of Fame",
                                    }),
                                  ],
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className:
                          "jsx-3309cb8be8c6afa2 flex flex-1 items-center justify-end gap-3",
                        children: [
                          (0, t.jsxs)("button", {
                            onClick: async () => {
                              try {
                                await navigator.clipboard.writeText(p),
                                  m(!0),
                                  setTimeout(() => m(!1), 3e3),
                                  setTimeout(() => {
                                    window.open(
                                      `https://app.uniswap.org/swap?inputCurrency=NATIVE&outputCurrency=${p}`,
                                      "_blank"
                                    );
                                  }, 500);
                              } catch (e) {
                                console.error("Failed to copy:", e),
                                  window.open(
                                    `https://app.uniswap.org/swap?inputCurrency=NATIVE&outputCurrency=${p}`,
                                    "_blank"
                                  );
                              }
                            },
                            className:
                              "jsx-3309cb8be8c6afa2 gold-btn inline-flex items-center justify-center whitespace-nowrap",
                            children: [
                              (0, t.jsx)("span", {
                                className:
                                  "jsx-3309cb8be8c6afa2 hidden md:inline",
                                children: "Buy $XPD",
                              }),
                              (0, t.jsx)("span", {
                                className: "jsx-3309cb8be8c6afa2 md:hidden",
                                children: "Buy",
                              }),
                            ],
                          }),
                          d &&
                            (0, t.jsx)("div", {
                              style: {
                                backgroundColor: "#1B1B1B",
                                color: "#FFFDD0",
                                fontFamily: "var(--font-cormorant), serif",
                                fontSize: "0.875rem",
                                animation: "slideIn 0.3s ease-out",
                              },
                              className:
                                "jsx-3309cb8be8c6afa2 fixed top-20 right-4 z-50 px-4 py-3 rounded-lg shadow-lg transition-all duration-300",
                              children: "CA added to clipboard",
                            }),
                        ],
                      }),
                    ],
                  }),
                  i &&
                    (0, t.jsxs)("div", {
                      className:
                        "jsx-3309cb8be8c6afa2 fixed inset-0 bg-white z-50 md:hidden mobile-menu-overlay",
                      children: [
                        (0, t.jsxs)("div", {
                          className:
                            "jsx-3309cb8be8c6afa2 flex items-center justify-between p-6 border-b border-gray-100",
                          children: [
                            (0, t.jsx)(h, {}),
                            (0, t.jsx)("div", {
                              className:
                                "jsx-3309cb8be8c6afa2 flex items-center gap-3",
                              children: (0, t.jsx)("button", {
                                onClick: () => a(!1),
                                className:
                                  "jsx-3309cb8be8c6afa2 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors duration-200",
                                children: (0, t.jsx)("svg", {
                                  fill: "none",
                                  stroke: "currentColor",
                                  viewBox: "0 0 24 24",
                                  className:
                                    "jsx-3309cb8be8c6afa2 w-5 h-5 text-gray-700",
                                  children: (0, t.jsx)("path", {
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    strokeWidth: 2,
                                    d: "M6 18L18 6M6 6l12 12",
                                    className: "jsx-3309cb8be8c6afa2",
                                  }),
                                }),
                              }),
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className:
                            "jsx-3309cb8be8c6afa2 flex-1 flex flex-col p-6",
                          children: [
                            (0, t.jsxs)("div", {
                              className:
                                "jsx-3309cb8be8c6afa2 flex-1 overflow-y-auto space-y-8",
                              children: [
                                (0, t.jsxs)("div", {
                                  className: "jsx-3309cb8be8c6afa2 space-y-6",
                                  children: [
                                    (0, t.jsx)(f.default, {
                                      href: "/mission",
                                      className: "menu-item block",
                                      style: { "--delay": "1" },
                                      onClick: () => a(!1),
                                      children: (0, t.jsx)("div", {
                                        className:
                                          "jsx-3309cb8be8c6afa2 text-3xl font-bold text-gray-900",
                                        children: "Mission",
                                      }),
                                    }),
                                    (0, t.jsx)(f.default, {
                                      href: "/community",
                                      className: "menu-item block",
                                      style: { "--delay": "2" },
                                      onClick: () => a(!1),
                                      children: (0, t.jsx)("div", {
                                        className:
                                          "jsx-3309cb8be8c6afa2 text-3xl font-bold text-gray-900",
                                        children: "Community",
                                      }),
                                    }),
                                    (0, t.jsx)(f.default, {
                                      href: "/content",
                                      className: "menu-item block",
                                      style: { "--delay": "3" },
                                      onClick: () => a(!1),
                                      children: (0, t.jsx)("div", {
                                        className:
                                          "jsx-3309cb8be8c6afa2 text-3xl font-bold text-gray-900",
                                        children: "Content",
                                      }),
                                    }),
                                  ],
                                }),
                                (0, t.jsx)("div", {
                                  className:
                                    "jsx-3309cb8be8c6afa2 border-t border-gray-200 my-8",
                                }),
                                (0, t.jsxs)("div", {
                                  className: "jsx-3309cb8be8c6afa2 space-y-6",
                                  children: [
                                    (0, t.jsx)("div", {
                                      style: { "--delay": "4" },
                                      className:
                                        "jsx-3309cb8be8c6afa2 menu-item",
                                      children: (0, t.jsx)("div", {
                                        className:
                                          "jsx-3309cb8be8c6afa2 text-3xl font-bold text-gray-900 mb-4",
                                        children: "Tools",
                                      }),
                                    }),
                                    (0, t.jsxs)("div", {
                                      className:
                                        "jsx-3309cb8be8c6afa2 space-y-4 pl-2",
                                      children: [
                                        (0, t.jsx)(f.default, {
                                          href: "/tools/how-to-buy",
                                          className: "menu-item block",
                                          style: { "--delay": "5" },
                                          onClick: () => a(!1),
                                          children: (0, t.jsx)("div", {
                                            className:
                                              "jsx-3309cb8be8c6afa2 text-lg font-medium text-gray-500",
                                            children: "How to Buy",
                                          }),
                                        }),
                                        (0, t.jsx)(f.default, {
                                          href: "#",
                                          hidden: !0,
                                          className: "menu-item block",
                                          style: { "--delay": "6" },
                                          onClick: () => a(!1),
                                          children: (0, t.jsx)("div", {
                                            className:
                                              "jsx-3309cb8be8c6afa2 text-lg font-medium text-gray-500",
                                            children: "Leaderboard",
                                          }),
                                        }),
                                        (0, t.jsx)(f.default, {
                                          href: "/tools/calculator",
                                          className: "menu-item block",
                                          style: { "--delay": "7" },
                                          onClick: () => a(!1),
                                          children: (0, t.jsx)("div", {
                                            className:
                                              "jsx-3309cb8be8c6afa2 text-lg font-medium text-gray-500",
                                            children: "Calculator",
                                          }),
                                        }),
                                        (0, t.jsx)(f.default, {
                                          href: "/tools/resignation",
                                          className: "menu-item block",
                                          style: { "--delay": "8" },
                                          onClick: () => a(!1),
                                          children: (0, t.jsx)("div", {
                                            className:
                                              "jsx-3309cb8be8c6afa2 text-lg font-medium text-gray-500",
                                            children: "Resignation Letter",
                                          }),
                                        }),
                                        (0, t.jsx)(f.default, {
                                          href: "/tools/wall-of-fame",
                                          className: "menu-item block",
                                          style: { "--delay": "9" },
                                          onClick: () => a(!1),
                                          children: (0, t.jsx)("div", {
                                            className:
                                              "jsx-3309cb8be8c6afa2 text-lg font-medium text-gray-500",
                                            children: "Wall of Fame",
                                          }),
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            (0, t.jsx)("div", {
                              className: "jsx-3309cb8be8c6afa2 mt-8 space-y-6",
                              children: (0, t.jsx)("button", {
                                onClick: async () => {
                                  a(!1);
                                  try {
                                    await navigator.clipboard.writeText(p),
                                      m(!0),
                                      setTimeout(() => m(!1), 3e3),
                                      setTimeout(() => {
                                        window.open(
                                          `https://app.uniswap.org/swap?inputCurrency=NATIVE&outputCurrency=${p}`,
                                          "_blank"
                                        );
                                      }, 500);
                                  } catch (e) {
                                    console.error("Failed to copy:", e),
                                      window.open(
                                        `https://app.uniswap.org/swap?inputCurrency=NATIVE&outputCurrency=${p}`,
                                        "_blank"
                                      );
                                  }
                                },
                                style: { "--delay": "10" },
                                className:
                                  "jsx-3309cb8be8c6afa2 menu-item gold-btn w-full text-center py-3 rounded-full",
                                children: (0, t.jsx)("span", {
                                  className: "jsx-3309cb8be8c6afa2",
                                  children: "Buy",
                                }),
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                ],
              }),
            }),
          ],
        })
      );
    }
    function y({ border: e = !1, style: r }) {
      let [o, i] = (0, n.useState)(!1),
        a = "0xcomingsoon",
        s = async () => {
          try {
            await navigator.clipboard.writeText(a),
              i(!0),
              setTimeout(() => i(!1), 2e3);
          } catch (e) {
            console.error("Failed to copy:", e);
          }
        };
      return (0, t.jsx)("footer", {
        className: "relative w-full",
        style: { backgroundColor: "#1B1B1B", ...r },
        children: (0, t.jsxs)("div", {
          className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 md:py-5",
          children: [
            (0, t.jsxs)("div", {
              className: "hidden md:flex items-center justify-between",
              children: [
                (0, t.jsxs)("div", {
                  className: "flex-1 flex items-center gap-4",
                  children: [
                    (0, t.jsx)(f.default, {
                      href: "https://x.com/petrodollar_eth",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className:
                        "flex items-center justify-center w-10 h-10 rounded-full transition-all hover:opacity-80",
                      style: { backgroundColor: "#2A2A2A" },
                      children: (0, t.jsx)("svg", {
                        width: "18",
                        height: "18",
                        viewBox: "0 0 24 24",
                        fill: "currentColor",
                        style: { color: "#FFFFFF" },
                        children: (0, t.jsx)("path", {
                          d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
                        }),
                      }),
                    }),
                    (0, t.jsx)(f.default, {
                      href: "https://t.me/petrodollar_eth",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className:
                        "flex items-center justify-center w-10 h-10 rounded-full transition-all hover:opacity-80",
                      style: { backgroundColor: "#2A2A2A" },
                      children: (0, t.jsxs)("svg", {
                        width: "18",
                        height: "18",
                        viewBox: "0 0 448 512",
                        fill: "white",
                        children: [
                          (0, t.jsx)("path", {
                            d: "M446.7 98.6l-67.6 318.8c-5.1 22.5-18.4 28.1-37.3 17.5l-103-75.9-49.7 47.8c-5.5 5.5-10.1 10.1-20.7 10.1l7.4-104.9 190.9-172.5c8.3-7.4-1.8-11.5-12.9-4.1L117.8 284 16.2 252.2c-22.1-6.9-22.5-22.1 4.6-32.7L418.2 66.4c18.4-6.9 34.5 4.1 28.5 32.2z",
                          }),
                        ],
                      }),
                    }),
                    (0, t.jsx)(f.default, {
                      href: "https://dexscreener.com/ethereum/0xcomingsoon",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className:
                        "flex items-center justify-center w-10 h-10 rounded-full transition-all hover:opacity-80",
                      style: { backgroundColor: "#2A2A2A" },
                      children: (0, t.jsxs)("svg", {
                        width: "18",
                        height: "18",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        style: { color: "#FFFFFF" },
                        children: [
                          (0, t.jsx)("path", { d: "M3 3v18h18" }),
                          (0, t.jsx)("path", { d: "M18 7l-5 5-4-4-3 3" }),
                        ],
                      }),
                    }),
                  ],
                }),
                (0, t.jsx)("div", {
                  className: "flex items-center justify-center flex-1",
                  children: (0, t.jsx)(f.default, {
                    href: "/",
                    className:
                      "inline-flex transition-transform duration-300 hover:scale-105",
                    "aria-label": "Olio",
                    children: (0, t.jsx)(m.default, {
                      src: p.blobAssets.footerLogo(),
                      alt: "Olio",
                      width: 120,
                      height: 120,
                      className: "h-28 md:h-32 w-auto",
                      loading: "lazy",
                      quality: 95,
                      sizes: "(max-width: 768px) 80px, 120px",
                    }),
                  }),
                }),
                (0, t.jsx)("div", {
                  className: "flex-1 flex justify-end",
                  children: (0, t.jsxs)("button", {
                    onClick: s,
                    className:
                      "px-3 py-2 rounded-3xl flex items-center gap-2 cursor-pointer transition-all hover:opacity-90 max-w-xs",
                    style: { backgroundColor: "#2A2A2A", width: "fit-content" },
                    children: [
                      (0, t.jsxs)("svg", {
                        width: "18",
                        height: "18",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        style: { color: "#FFFFFF", flexShrink: 0 },
                        children: [
                          (0, t.jsx)("path", {
                            d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
                          }),
                          (0, t.jsx)("rect", {
                            x: "8",
                            y: "2",
                            width: "8",
                            height: "4",
                            rx: "1",
                            ry: "1",
                          }),
                        ],
                      }),
                      (0, t.jsx)("span", {
                        className: "text-xs font-mono truncate",
                        style: { color: "#FFFFFF", fontFamily: "monospace" },
                        children: o ? "Copied!" : a,
                      }),
                    ],
                  }),
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              className: "flex md:hidden flex-col items-center gap-4",
              children: [
                (0, t.jsx)(f.default, {
                  href: "/",
                  className:
                    "inline-flex transition-transform duration-300 hover:scale-105",
                  "aria-label": "Olio",
                  children: (0, t.jsx)(m.default, {
                    src: p.blobAssets.footerLogo(),
                    alt: "Olio",
                    width: 80,
                    height: 80,
                    className: "h-20 w-auto",
                    loading: "lazy",
                    quality: 95,
                    sizes: "80px",
                  }),
                }),
                (0, t.jsxs)("button", {
                  onClick: s,
                  className:
                    "px-3 py-2 rounded-3xl flex items-center gap-2 cursor-pointer transition-all hover:opacity-90",
                  style: { backgroundColor: "#2A2A2A", width: "fit-content" },
                  children: [
                    (0, t.jsxs)("svg", {
                      width: "18",
                      height: "18",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "2",
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      style: { color: "#FFFFFF", flexShrink: 0 },
                      children: [
                        (0, t.jsx)("path", {
                          d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
                        }),
                        (0, t.jsx)("rect", {
                          x: "8",
                          y: "2",
                          width: "8",
                          height: "4",
                          rx: "1",
                          ry: "1",
                        }),
                      ],
                    }),
                    (0, t.jsx)("span", {
                      className: "text-xs font-mono",
                      style: { color: "#FFFFFF", fontFamily: "monospace" },
                      children: o ? "Copied!" : a,
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: "flex items-center justify-center gap-4",
                  children: [
                    (0, t.jsx)(f.default, {
                      href: "https://x.com/petrodollar_eth",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className:
                        "flex items-center justify-center w-10 h-10 rounded-full transition-all hover:opacity-80",
                      style: { backgroundColor: "#2A2A2A" },
                      children: (0, t.jsx)("svg", {
                        width: "18",
                        height: "18",
                        viewBox: "0 0 24 24",
                        fill: "currentColor",
                        style: { color: "#FFFFFF" },
                        children: (0, t.jsx)("path", {
                          d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
                        }),
                      }),
                    }),
                    (0, t.jsx)(f.default, {
                      href: "https://dexscreener.com/ethereum/0xcomingsoon",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className:
                        "flex items-center justify-center w-10 h-10 rounded-full transition-all hover:opacity-80",
                      style: { backgroundColor: "#2A2A2A" },
                      children: (0, t.jsxs)("svg", {
                        width: "18",
                        height: "18",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        style: { color: "#FFFFFF" },
                        children: [
                          (0, t.jsx)("path", { d: "M3 3v18h18" }),
                          (0, t.jsx)("path", { d: "M18 7l-5 5-4-4-3 3" }),
                        ],
                      }),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      });
    }
    function b() {
      let [e, o] = (0, n.useState)(0),
        [i, a] = (0, n.useState)(!1);
      return ((0, n.useEffect)(() => {
        let e = 0,
          t = Date.now(),
          r = (t) => {
            o(Math.round((e = Math.min(100, Math.max(e, t)))));
          },
          n = () => {
            setTimeout(() => {
              a(!0),
                setTimeout(() => {
                  let e = document.getElementById("preloader");
                  e && e.remove();
                }, 500);
            }, Math.max(0, 2e3 - (Date.now() - t)));
          },
          i = 0,
          s = setInterval(() => {
            i < 85 && r(Math.min((i += 1.2), 85));
          }, 40);
        document.fonts && document.fonts.ready
          ? document.fonts.ready.then(() => {
              e < 20 && r(20);
            })
          : setTimeout(() => r(15), 100);
        let l = [];
        for (let e = 1; e <= 14; e++) l.push(p.blobAssets.painting(e));
        let c = 0,
          u = l.length;
        l.forEach((t, n) => {
          let o = new window.Image();
          (o.onload = () => {
            c++,
              setTimeout(() => {
                let t = 20 + (c / u) * 40;
                t > e && r(t);
              }, 15 * n);
          }),
            (o.onerror = () => {
              c++;
            }),
            (o.src = t);
        }),
          setTimeout(() => {
            let t = document.querySelector("video");
            t &&
              (t.addEventListener(
                "canplay",
                () => {
                  setTimeout(() => {
                    e < 80 && r(80);
                  }, 200);
                },
                { once: !0 }
              ),
              t.addEventListener(
                "loadeddata",
                () => {
                  setTimeout(() => {
                    e < 75 && r(75);
                  }, 100);
                },
                { once: !0 }
              ),
              t.readyState >= 2 &&
                setTimeout(() => {
                  e < 80 && r(80);
                }, 200));
          }, 500),
          setTimeout(() => {
            let t = document.querySelectorAll('img:not([src*="olio.png"])'),
              n = 0,
              o = t.length || 1;
            t.forEach((t, i) => {
              t.complete && t.naturalWidth > 0
                ? n++
                : t.addEventListener(
                    "load",
                    () => {
                      n++,
                        setTimeout(() => {
                          let t = 80 + (n / o) * 15;
                          t > e && r(t);
                        }, 20 * i);
                    },
                    { once: !0 }
                  );
            });
          }, 500),
          setTimeout(() => {
            let t = setInterval(() => {
              e < 100
                ? r(Math.min(e + 3, 100))
                : (clearInterval(t), clearInterval(s), n());
            }, 80);
            setTimeout(() => {
              clearInterval(t), clearInterval(s), r(100), n();
            }, 4e3);
          }, 2500);
        let d = setInterval(() => {
          if (e >= 90) {
            let t = setInterval(() => {
              e < 100
                ? r(Math.min(e + 2, 100))
                : (clearInterval(t), clearInterval(d), clearInterval(s), n());
            }, 100);
          }
        }, 150);
        return () => {
          clearInterval(d), clearInterval(s);
        };
      }, []),
      i)
        ? (0, t.jsxs)("div", {
            id: "preloader",
            className:
              "fixed inset-0 z-[9999] flex flex-col items-center justify-center pointer-events-none",
            style: {
              backgroundColor: "#533C2A",
              opacity: 0,
              transition: "opacity 0.5s ease-out",
            },
            children: [
              (0, t.jsx)("div", {
                className: "mb-16 logo-animate flex justify-center",
                children: (0, t.jsx)("div", {
                  style: { pointerEvents: "none" },
                  children: (0, t.jsx)(m.default, {
                    src: p.blobAssets.olio(),
                    alt: "Olio",
                    width: 400,
                    height: 400,
                    className: "w-auto h-auto",
                    style: {
                      maxWidth: "400px",
                      maxHeight: "400px",
                      filter:
                        "brightness(0) saturate(100%) invert(98%) sepia(5%) saturate(1000%) hue-rotate(10deg) brightness(104%) contrast(98%)",
                    },
                    priority: !0,
                    quality: 100,
                    sizes: "400px",
                  }),
                }),
              }),
              (0, t.jsxs)("div", {
                className: "flex flex-col items-center gap-4",
                style: { minWidth: "250px" },
                children: [
                  (0, t.jsx)("div", {
                    className: "font-light",
                    style: {
                      fontFamily:
                        "var(--font-cormorant), Georgia, 'Times New Roman', serif",
                      color: "#FFFDD0",
                      fontSize: "2rem",
                    },
                    children: "100%",
                  }),
                  (0, t.jsx)("div", {
                    className: "w-full",
                    style: {
                      height: "4px",
                      backgroundColor: "rgba(255, 253, 208, 0.2)",
                      borderRadius: "4px",
                      overflow: "hidden",
                    },
                    children: (0, t.jsx)("div", {
                      style: {
                        height: "100%",
                        width: "100%",
                        backgroundColor: "#FFFDD0",
                        borderRadius: "4px",
                      },
                    }),
                  }),
                ],
              }),
            ],
          })
        : (0, t.jsxs)("div", {
            id: "preloader",
            style: { backgroundColor: "#533C2A" },
            className:
              "jsx-1c6dc1cb0e7ac6b4 fixed inset-0 z-[9999] flex flex-col items-center justify-center",
            children: [
              (0, t.jsx)(r.default, {
                id: "1c6dc1cb0e7ac6b4",
                children:
                  "@keyframes logoFadeIn{0%{opacity:0;transform:scale(.9)translateY(-20px)}to{opacity:1;transform:scale(1)translateY(0)}}.logo-animate.jsx-1c6dc1cb0e7ac6b4{opacity:0;animation:.8s ease-out forwards logoFadeIn}",
              }),
              (0, t.jsx)("div", {
                className:
                  "jsx-1c6dc1cb0e7ac6b4 mb-16 logo-animate flex justify-center",
                children: (0, t.jsx)("div", {
                  style: { pointerEvents: "none" },
                  className: "jsx-1c6dc1cb0e7ac6b4",
                  children: (0, t.jsx)(m.default, {
                    src: "/images/olio.png",
                    alt: "Olio",
                    width: 400,
                    height: 400,
                    className: "w-auto h-auto",
                    style: {
                      maxWidth: "400px",
                      maxHeight: "400px",
                      filter:
                        "brightness(0) saturate(100%) invert(98%) sepia(5%) saturate(1000%) hue-rotate(10deg) brightness(104%) contrast(98%)",
                    },
                    priority: !0,
                    quality: 100,
                    sizes: "400px",
                  }),
                }),
              }),
              (0, t.jsxs)("div", {
                style: { minWidth: "250px" },
                className:
                  "jsx-1c6dc1cb0e7ac6b4 flex flex-col items-center gap-4",
                children: [
                  (0, t.jsxs)("div", {
                    style: {
                      fontFamily:
                        "var(--font-cormorant), Georgia, 'Times New Roman', serif",
                      color: "#FFFDD0",
                      fontSize: "2rem",
                    },
                    className: "jsx-1c6dc1cb0e7ac6b4 font-light",
                    children: [Math.round(e), "%"],
                  }),
                  (0, t.jsx)("div", {
                    style: {
                      height: "4px",
                      backgroundColor: "rgba(255, 253, 208, 0.2)",
                      borderRadius: "4px",
                      overflow: "hidden",
                    },
                    className: "jsx-1c6dc1cb0e7ac6b4 w-full",
                    children: (0, t.jsx)("div", {
                      style: {
                        height: "100%",
                        width: `${Math.round(e)}%`,
                        backgroundColor: "#FFFDD0",
                        transition: "width 0.3s ease",
                        borderRadius: "4px",
                      },
                      className: "jsx-1c6dc1cb0e7ac6b4",
                    }),
                  }),
                ],
              }),
            ],
          });
    }
    function v({ children: e }) {
      let i = "/" === (0, o.usePathname)();
      return (
        (0, n.useEffect)(() => {
          d.default.init({
            once: !0,
            disable: !1,
            duration: 700,
            easing: "ease-out-cubic",
          });
        }, []),
        (0, n.useEffect)(() => {
          i
            ? (document.documentElement.setAttribute("data-page", "home"),
              document.body.setAttribute("data-page", "home"))
            : (document.documentElement.removeAttribute("data-page"),
              document.body.removeAttribute("data-page"));
        }, [i]),
        (0, t.jsxs)(t.Fragment, {
          children: [
            (0, t.jsx)(r.default, {
              id: "8dd1a54f680d77",
              dynamic: [
                i
                  ? `
          html {
            background-color: #0C0C0C !important;
          }
          body {
            background-color: #0C0C0C !important;
          }
          html[data-page="home"] {
            background-color: #0C0C0C !important;
          }
          body[data-page="home"] {
            background-color: #0C0C0C !important;
          }
        `
                  : "",
              ],
              children: "",
            }),
            (0, t.jsxs)("div", {
              style: i
                ? {
                    backgroundColor: "#0C0C0C",
                    minHeight: "100vh",
                    position: "relative",
                    zIndex: 1,
                  }
                : {},
              className: r.default.dynamic([
                [
                  "8dd1a54f680d77",
                  [
                    i
                      ? `
          html {
            background-color: #0C0C0C !important;
          }
          body {
            background-color: #0C0C0C !important;
          }
          html[data-page="home"] {
            background-color: #0C0C0C !important;
          }
          body[data-page="home"] {
            background-color: #0C0C0C !important;
          }
        `
                      : "",
                  ],
                ],
              ]),
              children: [
                (0, t.jsx)(b, {}),
                (0, t.jsx)(g, {}),
                (0, t.jsx)("main", {
                  style: i ? { backgroundColor: "#0C0C0C" } : {},
                  className:
                    r.default.dynamic([
                      [
                        "8dd1a54f680d77",
                        [
                          i
                            ? `
          html {
            background-color: #0C0C0C !important;
          }
          body {
            background-color: #0C0C0C !important;
          }
          html[data-page="home"] {
            background-color: #0C0C0C !important;
          }
          body[data-page="home"] {
            background-color: #0C0C0C !important;
          }
        `
                            : "",
                        ],
                      ],
                    ]) + " grow",
                  children: e,
                }),
                (0, t.jsx)(y, {
                  border: !0,
                  style: i ? { backgroundColor: "#0C0C0C" } : void 0,
                }),
                (0, t.jsx)(u, {}),
              ],
            }),
          ],
        })
      );
    }
    e.s(["default", () => v], 98749);
  },
]);
