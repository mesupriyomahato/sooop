import icons, { beam } from "./icons.js";

// Bencho ToastStack, bundled with React, Framer Motion and Lucide.
var ToastUI = (() => {
  var yb = Object.create;
  var Zn = Object.defineProperty;
  var Cb = Object.getOwnPropertyDescriptor;
  var Ib = Object.getOwnPropertyNames;
  var vb = Object.getPrototypeOf,
    Ab = Object.prototype.hasOwnProperty;
  var wa = (e, t) => () => {
      try {
        return t || e((t = { exports: {} }).exports, t), t.exports;
      } catch (a) {
        throw ((t = 0), a);
      }
    },
    Tb = (e, t) => {
      for (var a in t) Zn(e, a, { get: t[a], enumerable: !0 });
    },
    yx = (e, t, a, o) => {
      if ((t && typeof t == "object") || typeof t == "function")
        for (let l of Ib(t))
          !Ab.call(e, l) &&
            l !== a &&
            Zn(e, l, {
              get: () => t[l],
              enumerable: !(o = Cb(t, l)) || o.enumerable,
            });
      return e;
    };
  var le = (e, t, a) => (
      (a = e != null ? yb(vb(e)) : {}),
      yx(
        t || !e || !e.__esModule
          ? Zn(a, "default", { value: e, enumerable: !0 })
          : a,
        e
      )
    ),
    bb = (e) => yx(Zn({}, "__esModule", { value: !0 }), e);
  var Px = wa((U) => {
    "use strict";
    var Lc = Symbol.for("react.transitional.element"),
      Db = Symbol.for("react.portal"),
      Mb = Symbol.for("react.fragment"),
      wb = Symbol.for("react.strict_mode"),
      Bb = Symbol.for("react.profiler"),
      Eb = Symbol.for("react.consumer"),
      Rb = Symbol.for("react.context"),
      Pb = Symbol.for("react.forward_ref"),
      Ob = Symbol.for("react.suspense"),
      Vb = Symbol.for("react.memo"),
      Tx = Symbol.for("react.lazy"),
      qb = Symbol.for("react.activity"),
      kb = Symbol.for("react.view_transition"),
      Cx = Symbol.iterator;
    function Ub(e) {
      return e === null || typeof e != "object"
        ? null
        : ((e = (Cx && e[Cx]) || e["@@iterator"]),
          typeof e == "function" ? e : null);
    }
    var bx = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      Dx = Object.assign,
      Mx = {};
    function vr(e, t, a) {
      (this.props = e),
        (this.context = t),
        (this.refs = Mx),
        (this.updater = a || bx);
    }
    vr.prototype.isReactComponent = {};
    vr.prototype.setState = function (e, t) {
      if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, e, t, "setState");
    };
    vr.prototype.forceUpdate = function (e) {
      this.updater.enqueueForceUpdate(this, e, "forceUpdate");
    };
    function wx() {}
    wx.prototype = vr.prototype;
    function Sc(e, t, a) {
      (this.props = e),
        (this.context = t),
        (this.refs = Mx),
        (this.updater = a || bx);
    }
    var yc = (Sc.prototype = new wx());
    yc.constructor = Sc;
    Dx(yc, vr.prototype);
    yc.isPureReactComponent = !0;
    var Ix = Array.isArray;
    function xc() {}
    var pe = { H: null, A: null, T: null, S: null },
      Bx = Object.prototype.hasOwnProperty;
    function Cc(e, t, a) {
      var o = a.ref;
      return {
        $$typeof: Lc,
        type: e,
        key: t,
        ref: o !== void 0 ? o : null,
        props: a,
      };
    }
    function Hb(e, t) {
      return Cc(e.type, t, e.props);
    }
    function Ic(e) {
      return typeof e == "object" && e !== null && e.$$typeof === Lc;
    }
    function zb(e) {
      var t = { "=": "=0", ":": "=2" };
      return (
        "$" +
        e.replace(/[=:]/g, function (a) {
          return t[a];
        })
      );
    }
    var vx = /\/+/g;
    function gc(e, t) {
      return typeof e == "object" && e !== null && e.key != null
        ? zb("" + e.key)
        : t.toString(36);
    }
    function Fb(e) {
      switch (e.status) {
        case "fulfilled":
          return e.value;
        case "rejected":
          throw e.reason;
        default:
          switch (
            (typeof e.status == "string"
              ? e.then(xc, xc)
              : ((e.status = "pending"),
                e.then(
                  function (t) {
                    e.status === "pending" &&
                      ((e.status = "fulfilled"), (e.value = t));
                  },
                  function (t) {
                    e.status === "pending" &&
                      ((e.status = "rejected"), (e.reason = t));
                  }
                )),
            e.status)
          ) {
            case "fulfilled":
              return e.value;
            case "rejected":
              throw e.reason;
          }
      }
      throw e;
    }
    function Ir(e, t, a, o, l) {
      var r = typeof e;
      (r === "undefined" || r === "boolean") && (e = null);
      var u = !1;
      if (e === null) u = !0;
      else
        switch (r) {
          case "bigint":
          case "string":
          case "number":
            u = !0;
            break;
          case "object":
            switch (e.$$typeof) {
              case Lc:
              case Db:
                u = !0;
                break;
              case Tx:
                return (u = e._init), Ir(u(e._payload), t, a, o, l);
            }
        }
      if (u)
        return (
          (l = l(e)),
          (u = o === "" ? "." + gc(e, 0) : o),
          Ix(l)
            ? ((a = ""),
              u != null && (a = u.replace(vx, "$&/") + "/"),
              Ir(l, t, a, "", function (i) {
                return i;
              }))
            : l != null &&
              (Ic(l) &&
                (l = Hb(
                  l,
                  a +
                    (l.key == null || (e && e.key === l.key)
                      ? ""
                      : ("" + l.key).replace(vx, "$&/") + "/") +
                    u
                )),
              t.push(l)),
          1
        );
      u = 0;
      var s = o === "" ? "." : o + ":";
      if (Ix(e))
        for (var n = 0; n < e.length; n++)
          (o = e[n]), (r = s + gc(o, n)), (u += Ir(o, t, a, r, l));
      else if (((n = Ub(e)), typeof n == "function"))
        for (e = n.call(e), n = 0; !(o = e.next()).done; )
          (o = o.value), (r = s + gc(o, n++)), (u += Ir(o, t, a, r, l));
      else if (r === "object") {
        if (typeof e.then == "function") return Ir(Fb(e), t, a, o, l);
        throw (
          ((t = String(e)),
          Error(
            "Objects are not valid as a React child (found: " +
              (t === "[object Object]"
                ? "object with keys {" + Object.keys(e).join(", ") + "}"
                : t) +
              "). If you meant to render a collection of children, use an array instead."
          ))
        );
      }
      return u;
    }
    function Qn(e, t, a) {
      if (e == null) return e;
      var o = [],
        l = 0;
      return (
        Ir(e, o, "", "", function (r) {
          return t.call(a, r, l++);
        }),
        o
      );
    }
    function Nb(e) {
      if (e._status === -1) {
        var t = e._result,
          a = t();
        a.then(
          function (o) {
            (e._status === 0 || e._status === -1) &&
              ((e._status = 1),
              (e._result = o),
              a.status === void 0 && ((a.status = "fulfilled"), (a.value = o)));
          },
          function (o) {
            (e._status === 0 || e._status === -1) &&
              ((e._status = 2),
              (e._result = o),
              a.status === void 0 && ((a.status = "rejected"), (a.reason = o)));
          }
        ),
          e._status === -1 && ((e._status = 0), (e._result = a));
      }
      if (e._status === 1) return e._result.default;
      throw e._result;
    }
    var Ax =
      typeof reportError == "function"
        ? reportError
        : function (e) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var t = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof e == "object" &&
                  e !== null &&
                  typeof e.message == "string"
                    ? String(e.message)
                    : String(e),
                error: e,
              });
              if (!window.dispatchEvent(t)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", e);
              return;
            }
            console.error(e);
          };
    function Ex(e) {
      var t = pe.T,
        a = {};
      (a.types = t !== null ? t.types : null), (pe.T = a);
      try {
        var o = e(),
          l = pe.S;
        l !== null && l(a, o),
          typeof o == "object" &&
            o !== null &&
            typeof o.then == "function" &&
            o.then(xc, Ax);
      } catch (r) {
        Ax(r);
      } finally {
        t !== null && a.types !== null && (t.types = a.types), (pe.T = t);
      }
    }
    function Rx(e) {
      var t = pe.T;
      if (t !== null) {
        var a = t.types;
        a === null ? (t.types = [e]) : a.indexOf(e) === -1 && a.push(e);
      } else Ex(Rx.bind(null, e));
    }
    var Gb = {
      map: Qn,
      forEach: function (e, t, a) {
        Qn(
          e,
          function () {
            t.apply(this, arguments);
          },
          a
        );
      },
      count: function (e) {
        var t = 0;
        return (
          Qn(e, function () {
            t++;
          }),
          t
        );
      },
      toArray: function (e) {
        return (
          Qn(e, function (t) {
            return t;
          }) || []
        );
      },
      only: function (e) {
        if (!Ic(e))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return e;
      },
    };
    U.Activity = qb;
    U.Children = Gb;
    U.Component = vr;
    U.Fragment = Mb;
    U.Profiler = Bb;
    U.PureComponent = Sc;
    U.StrictMode = wb;
    U.Suspense = Ob;
    U.ViewTransition = kb;
    U.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = pe;
    U.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (e) {
        return pe.H.useMemoCache(e);
      },
    };
    U.addTransitionType = Rx;
    U.cache = function (e) {
      return function () {
        return e.apply(null, arguments);
      };
    };
    U.cacheSignal = function () {
      return null;
    };
    U.cloneElement = function (e, t, a) {
      if (e == null)
        throw Error(
          "The argument must be a React element, but you passed " + e + "."
        );
      var o = Dx({}, e.props),
        l = e.key;
      if (t != null)
        for (r in (t.key !== void 0 && (l = "" + t.key), t))
          !Bx.call(t, r) ||
            r === "key" ||
            r === "__self" ||
            r === "__source" ||
            (r === "ref" && t.ref === void 0) ||
            (o[r] = t[r]);
      var r = arguments.length - 2;
      if (r === 1) o.children = a;
      else if (1 < r) {
        for (var u = Array(r), s = 0; s < r; s++) u[s] = arguments[s + 2];
        o.children = u;
      }
      return Cc(e.type, l, o);
    };
    U.createContext = function (e) {
      return (
        (e = {
          $$typeof: Rb,
          _currentValue: e,
          _currentValue2: e,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (e.Provider = e),
        (e.Consumer = { $$typeof: Eb, _context: e }),
        e
      );
    };
    U.createElement = function (e, t, a) {
      var o,
        l = {},
        r = null;
      if (t != null)
        for (o in (t.key !== void 0 && (r = "" + t.key), t))
          Bx.call(t, o) &&
            o !== "key" &&
            o !== "__self" &&
            o !== "__source" &&
            (l[o] = t[o]);
      var u = arguments.length - 2;
      if (u === 1) l.children = a;
      else if (1 < u) {
        for (var s = Array(u), n = 0; n < u; n++) s[n] = arguments[n + 2];
        l.children = s;
      }
      if (e && e.defaultProps)
        for (o in ((u = e.defaultProps), u)) l[o] === void 0 && (l[o] = u[o]);
      return Cc(e, r, l);
    };
    U.createRef = function () {
      return { current: null };
    };
    U.forwardRef = function (e) {
      return { $$typeof: Pb, render: e };
    };
    U.isValidElement = Ic;
    U.lazy = function (e) {
      return { $$typeof: Tx, _payload: { _status: -1, _result: e }, _init: Nb };
    };
    U.memo = function (e, t) {
      return { $$typeof: Vb, type: e, compare: t === void 0 ? null : t };
    };
    U.startTransition = Ex;
    U.unstable_useCacheRefresh = function () {
      return pe.H.useCacheRefresh();
    };
    U.use = function (e) {
      return pe.H.use(e);
    };
    U.useActionState = function (e, t, a) {
      return pe.H.useActionState(e, t, a);
    };
    U.useCallback = function (e, t) {
      return pe.H.useCallback(e, t);
    };
    U.useContext = function (e) {
      return pe.H.useContext(e);
    };
    U.useDebugValue = function () {};
    U.useDeferredValue = function (e, t) {
      return pe.H.useDeferredValue(e, t);
    };
    U.useEffect = function (e, t) {
      return pe.H.useEffect(e, t);
    };
    U.useEffectEvent = function (e) {
      return pe.H.useEffectEvent(e);
    };
    U.useId = function () {
      return pe.H.useId();
    };
    U.useImperativeHandle = function (e, t, a) {
      return pe.H.useImperativeHandle(e, t, a);
    };
    U.useInsertionEffect = function (e, t) {
      return pe.H.useInsertionEffect(e, t);
    };
    U.useLayoutEffect = function (e, t) {
      return pe.H.useLayoutEffect(e, t);
    };
    U.useMemo = function (e, t) {
      return pe.H.useMemo(e, t);
    };
    U.useOptimistic = function (e, t) {
      return pe.H.useOptimistic(e, t);
    };
    U.useReducer = function (e, t, a) {
      return pe.H.useReducer(e, t, a);
    };
    U.useRef = function (e) {
      return pe.H.useRef(e);
    };
    U.useState = function (e) {
      return pe.H.useState(e);
    };
    U.useSyncExternalStore = function (e, t, a) {
      return pe.H.useSyncExternalStore(e, t, a);
    };
    U.useTransition = function () {
      return pe.H.useTransition();
    };
    U.version = "19.3.1";
  });
  var fe = wa((AR, Ox) => {
    "use strict";
    Ox.exports = Px();
  });
  var _x = wa((ye) => {
    "use strict";
    function bc(e, t) {
      var a = e.length;
      e.push(t);
      e: for (; 0 < a; ) {
        var o = (a - 1) >>> 1,
          l = e[o];
        if (0 < Wn(l, t)) (e[o] = t), (e[a] = l), (a = o);
        else break e;
      }
    }
    function Ba(e) {
      return e.length === 0 ? null : e[0];
    }
    function $n(e) {
      if (e.length === 0) return null;
      var t = e[0],
        a = e.pop();
      if (a !== t) {
        e[0] = a;
        e: for (var o = 0, l = e.length, r = l >>> 1; o < r; ) {
          var u = 2 * (o + 1) - 1,
            s = e[u],
            n = u + 1,
            i = e[n];
          if (0 > Wn(s, a))
            n < l && 0 > Wn(i, s)
              ? ((e[o] = i), (e[n] = a), (o = n))
              : ((e[o] = s), (e[u] = a), (o = u));
          else if (n < l && 0 > Wn(i, a)) (e[o] = i), (e[n] = a), (o = n);
          else break e;
        }
      }
      return t;
    }
    function Wn(e, t) {
      var a = e.sortIndex - t.sortIndex;
      return a !== 0 ? a : e.id - t.id;
    }
    ye.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function"
      ? ((Vx = performance),
        (ye.unstable_now = function () {
          return Vx.now();
        }))
      : ((vc = Date),
        (qx = vc.now()),
        (ye.unstable_now = function () {
          return vc.now() - qx;
        }));
    var Vx,
      vc,
      qx,
      eo = [],
      Mo = [],
      _b = 1,
      Wt = null,
      nt = 3,
      Dc = !1,
      Ku = !1,
      Zu = !1,
      Mc = !1,
      Hx = typeof setTimeout == "function" ? setTimeout : null,
      zx = typeof clearTimeout == "function" ? clearTimeout : null,
      kx = typeof setImmediate < "u" ? setImmediate : null;
    function Jn(e) {
      for (var t = Ba(Mo); t !== null; ) {
        if (t.callback === null) $n(Mo);
        else if (t.startTime <= e)
          $n(Mo), (t.sortIndex = t.expirationTime), bc(eo, t);
        else break;
        t = Ba(Mo);
      }
    }
    function wc(e) {
      if (((Zu = !1), Jn(e), !Ku))
        if (Ba(eo) !== null) (Ku = !0), Tr || ((Tr = !0), Ar());
        else {
          var t = Ba(Mo);
          t !== null && Bc(wc, t.startTime - e);
        }
    }
    var Tr = !1,
      Qu = -1,
      Fx = 5,
      Nx = -1;
    function Gx() {
      return Mc ? !0 : !(ye.unstable_now() - Nx < Fx);
    }
    function Ac() {
      if (((Mc = !1), Tr)) {
        var e = ye.unstable_now();
        Nx = e;
        var t = !0;
        try {
          e: {
            (Ku = !1), Zu && ((Zu = !1), zx(Qu), (Qu = -1)), (Dc = !0);
            var a = nt;
            try {
              t: {
                for (
                  Jn(e), Wt = Ba(eo);
                  Wt !== null && !(Wt.expirationTime > e && Gx());

                ) {
                  var o = Wt.callback;
                  if (typeof o == "function") {
                    (Wt.callback = null), (nt = Wt.priorityLevel);
                    var l = o(Wt.expirationTime <= e);
                    if (((e = ye.unstable_now()), typeof l == "function")) {
                      (Wt.callback = l), Jn(e), (t = !0);
                      break t;
                    }
                    Wt === Ba(eo) && $n(eo), Jn(e);
                  } else $n(eo);
                  Wt = Ba(eo);
                }
                if (Wt !== null) t = !0;
                else {
                  var r = Ba(Mo);
                  r !== null && Bc(wc, r.startTime - e), (t = !1);
                }
              }
              break e;
            } finally {
              (Wt = null), (nt = a), (Dc = !1);
            }
            t = void 0;
          }
        } finally {
          t ? Ar() : (Tr = !1);
        }
      }
    }
    var Ar;
    typeof kx == "function"
      ? (Ar = function () {
          kx(Ac);
        })
      : typeof MessageChannel < "u"
      ? ((Tc = new MessageChannel()),
        (Ux = Tc.port2),
        (Tc.port1.onmessage = Ac),
        (Ar = function () {
          Ux.postMessage(null);
        }))
      : (Ar = function () {
          Hx(Ac, 0);
        });
    var Tc, Ux;
    function Bc(e, t) {
      Qu = Hx(function () {
        e(ye.unstable_now());
      }, t);
    }
    ye.unstable_IdlePriority = 5;
    ye.unstable_ImmediatePriority = 1;
    ye.unstable_LowPriority = 4;
    ye.unstable_NormalPriority = 3;
    ye.unstable_Profiling = null;
    ye.unstable_UserBlockingPriority = 2;
    ye.unstable_cancelCallback = function (e) {
      e.callback = null;
    };
    ye.unstable_forceFrameRate = function (e) {
      0 > e || 125 < e
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
          )
        : (Fx = 0 < e ? Math.floor(1e3 / e) : 5);
    };
    ye.unstable_getCurrentPriorityLevel = function () {
      return nt;
    };
    ye.unstable_next = function (e) {
      switch (nt) {
        case 1:
        case 2:
        case 3:
          var t = 3;
          break;
        default:
          t = nt;
      }
      var a = nt;
      nt = t;
      try {
        return e();
      } finally {
        nt = a;
      }
    };
    ye.unstable_requestPaint = function () {
      Mc = !0;
    };
    ye.unstable_runWithPriority = function (e, t) {
      switch (e) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          e = 3;
      }
      var a = nt;
      nt = e;
      try {
        return t();
      } finally {
        nt = a;
      }
    };
    ye.unstable_scheduleCallback = function (e, t, a) {
      var o = ye.unstable_now();
      switch (
        (typeof a == "object" && a !== null
          ? ((a = a.delay), (a = typeof a == "number" && 0 < a ? o + a : o))
          : (a = o),
        e)
      ) {
        case 1:
          var l = -1;
          break;
        case 2:
          l = 250;
          break;
        case 5:
          l = 1073741823;
          break;
        case 4:
          l = 1e4;
          break;
        default:
          l = 5e3;
      }
      return (
        (l = a + l),
        (e = {
          id: _b++,
          callback: t,
          priorityLevel: e,
          startTime: a,
          expirationTime: l,
          sortIndex: -1,
        }),
        a > o
          ? ((e.sortIndex = a),
            bc(Mo, e),
            Ba(eo) === null &&
              e === Ba(Mo) &&
              (Zu ? (zx(Qu), (Qu = -1)) : (Zu = !0), Bc(wc, a - o)))
          : ((e.sortIndex = l),
            bc(eo, e),
            Ku || Dc || ((Ku = !0), Tr || ((Tr = !0), Ar()))),
        e
      );
    };
    ye.unstable_shouldYield = Gx;
    ye.unstable_wrapCallback = function (e) {
      var t = nt;
      return function () {
        var a = nt;
        nt = t;
        try {
          return e.apply(this, arguments);
        } finally {
          nt = a;
        }
      };
    };
  });
  var jx = wa((bR, Xx) => {
    "use strict";
    Xx.exports = _x();
  });
  var Zx = wa((it) => {
    "use strict";
    var Xb = fe();
    function Kx(e) {
      var t = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        t += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var a = 2; a < arguments.length; a++)
          t += "&args[]=" + encodeURIComponent(arguments[a]);
      }
      return (
        "Minified React error #" +
        e +
        "; visit " +
        t +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function wo() {}
    var pt = {
        d: {
          f: wo,
          r: function () {
            throw Error(Kx(522));
          },
          D: wo,
          C: wo,
          L: wo,
          m: wo,
          X: wo,
          S: wo,
          M: wo,
        },
        p: 0,
        findDOMNode: null,
      },
      jb = Symbol.for("react.portal"),
      Yb = Symbol.for("react.recoverable"),
      Yx = Symbol.for("react.optimistic_key");
    function Kb(e, t, a) {
      var o =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: jb,
        key: o == null ? null : o === Yx ? Yx : "" + o,
        children: e,
        containerInfo: t,
        implementation: a,
      };
    }
    var Wu = Xb.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function ei(e, t) {
      if (e === "font") return "";
      if (typeof t == "string") return t === "use-credentials" ? t : "";
    }
    it.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = pt;
    it.browser = function (e) {
      return { $$typeof: Yb, _reason: e };
    };
    it.createPortal = function (e, t) {
      var a =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11))
        throw Error(Kx(299));
      return Kb(e, t, null, a);
    };
    it.flushSync = function (e) {
      var t = Wu.T,
        a = pt.p;
      try {
        if (((Wu.T = null), (pt.p = 2), e)) return e();
      } finally {
        (Wu.T = t), (pt.p = a), pt.d.f();
      }
    };
    it.preconnect = function (e, t) {
      typeof e == "string" &&
        (t
          ? ((t = t.crossOrigin),
            (t =
              typeof t == "string"
                ? t === "use-credentials"
                  ? t
                  : ""
                : void 0))
          : (t = null),
        pt.d.C(e, t));
    };
    it.prefetchDNS = function (e) {
      typeof e == "string" && pt.d.D(e);
    };
    it.preinit = function (e, t) {
      if (typeof e == "string" && t && typeof t.as == "string") {
        var a = t.as,
          o = ei(a, t.crossOrigin),
          l = typeof t.integrity == "string" ? t.integrity : void 0,
          r = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
        a === "style"
          ? pt.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
              crossOrigin: o,
              integrity: l,
              fetchPriority: r,
            })
          : a === "script" &&
            pt.d.X(e, {
              crossOrigin: o,
              integrity: l,
              fetchPriority: r,
              nonce: typeof t.nonce == "string" ? t.nonce : void 0,
            });
      }
    };
    it.preinitModule = function (e, t) {
      if (typeof e == "string")
        if (typeof t == "object" && t !== null) {
          if (t.as == null || t.as === "script") {
            var a = ei(t.as, t.crossOrigin);
            pt.d.M(e, {
              crossOrigin: a,
              integrity: typeof t.integrity == "string" ? t.integrity : void 0,
              nonce: typeof t.nonce == "string" ? t.nonce : void 0,
              fetchPriority:
                typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
            });
          }
        } else t == null && pt.d.M(e);
    };
    it.preload = function (e, t) {
      if (
        typeof e == "string" &&
        typeof t == "object" &&
        t !== null &&
        typeof t.as == "string"
      ) {
        var a = t.as,
          o = ei(a, t.crossOrigin);
        pt.d.L(e, a, {
          crossOrigin: o,
          integrity: typeof t.integrity == "string" ? t.integrity : void 0,
          nonce: typeof t.nonce == "string" ? t.nonce : void 0,
          type: typeof t.type == "string" ? t.type : void 0,
          fetchPriority:
            typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
          referrerPolicy:
            typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
          imageSrcSet:
            typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
          imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
          media: typeof t.media == "string" ? t.media : void 0,
        });
      }
    };
    it.preloadModule = function (e, t) {
      if (typeof e == "string")
        if (t) {
          var a = ei(t.as, t.crossOrigin);
          pt.d.m(e, {
            as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
            crossOrigin: a,
            integrity: typeof t.integrity == "string" ? t.integrity : void 0,
            nonce: typeof t.nonce == "string" ? t.nonce : void 0,
            fetchPriority:
              typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
          });
        } else pt.d.m(e);
    };
    it.requestFormReset = function (e) {
      pt.d.r(e);
    };
    it.unstable_batchedUpdates = function (e, t) {
      return e(t);
    };
    it.useFormState = function (e, t, a) {
      return Wu.H.useFormState(e, t, a);
    };
    it.useFormStatus = function () {
      return Wu.H.useHostTransitionStatus();
    };
    it.version = "19.3.1";
  });
  var Jx = wa((MR, Wx) => {
    "use strict";
    function Qx() {
      if (
        !(
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
        )
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Qx);
        } catch (e) {
          console.error(e);
        }
    }
    Qx(), (Wx.exports = Zx());
  });
  var UI = wa((qf) => {
    "use strict";
    var ze = jx(),
      kS = fe(),
      Zb = Jx();
    function A(e) {
      var t = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        t += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var a = 2; a < arguments.length; a++)
          t += "&args[]=" + encodeURIComponent(arguments[a]);
      }
      return (
        "Minified React error #" +
        e +
        "; visit " +
        t +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function US(e) {
      return !(
        !e ||
        (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
      );
    }
    function Us(e) {
      for (var t = e, a = t; a && !a.alternate; )
        (t = a), (t.flags & 4098) !== 0 && (e = t.return), (a = t.return);
      for (; t.return; ) t = t.return;
      return t.tag === 3 ? e : null;
    }
    function HS(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function zS(e) {
      if (e.tag === 31) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function $x(e) {
      if (Us(e) !== e) throw Error(A(188));
    }
    function Qb(e) {
      var t = e.alternate;
      if (!t) {
        if (((t = Us(e)), t === null)) throw Error(A(188));
        return t !== e ? null : e;
      }
      for (var a = e, o = t; ; ) {
        var l = a.return;
        if (l === null) break;
        var r = l.alternate;
        if (r === null) {
          if (((o = l.return), o !== null)) {
            a = o;
            continue;
          }
          break;
        }
        if (l.child === r.child) {
          for (r = l.child; r; ) {
            if (r === a) return $x(l), e;
            if (r === o) return $x(l), t;
            r = r.sibling;
          }
          throw Error(A(188));
        }
        if (a.return !== o.return) (a = l), (o = r);
        else {
          for (var u = !1, s = l.child; s; ) {
            if (s === a) {
              (u = !0), (a = l), (o = r);
              break;
            }
            if (s === o) {
              (u = !0), (o = l), (a = r);
              break;
            }
            s = s.sibling;
          }
          if (!u) {
            for (s = r.child; s; ) {
              if (s === a) {
                (u = !0), (a = r), (o = l);
                break;
              }
              if (s === o) {
                (u = !0), (o = r), (a = l);
                break;
              }
              s = s.sibling;
            }
            if (!u) throw Error(A(189));
          }
        }
        if (a.alternate !== o) throw Error(A(190));
      }
      if (a.tag !== 3) throw Error(A(188));
      return a.stateNode.current === a ? e : t;
    }
    function FS(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e;
      for (e = e.child; e !== null; ) {
        if (((t = FS(e)), t !== null)) return t;
        e = e.sibling;
      }
      return null;
    }
    function bt(e, t, a, o, l, r) {
      for (; e !== null; ) {
        if (
          ((e.tag === 5 || e.tag === 27 || e.tag === 6) && a(e, o, l, r)) ||
          ((e.tag !== 22 || e.memoizedState === null) &&
            (t || (e.tag !== 5 && e.tag !== 27)) &&
            bt(e.child, t, a, o, l, r))
        )
          return !0;
        e = e.sibling;
      }
      return !1;
    }
    function Xl(e) {
      for (e = e.return; e !== null; ) {
        if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
        e = e.return;
      }
      return null;
    }
    function eL(e) {
      var t = !1;
      for (
        e = e.return;
        e !== null &&
        (e.tag === 4 && (t = !0),
        !(e.tag === 3 || e.tag === 5 || e.tag === 27));

      )
        e = e.return;
      return t;
    }
    function NS(e) {
      var t = [null, null],
        a = Xl(e);
      return a === null || GS(t, e, a.child, { foundSelf: !1 }), t;
    }
    function GS(e, t, a, o) {
      for (; a !== null; ) {
        if (a === t) o.foundSelf = !0;
        else if (a.tag === 5 || a.tag === 27 || a.tag === 6) {
          if (o.foundSelf) return (e[1] = a), !0;
          e[0] = a;
        } else if (
          (a.tag !== 22 || a.memoizedState === null) &&
          GS(e, t, a.child, o)
        )
          return !0;
        a = a.sibling;
      }
      return !1;
    }
    function He(e) {
      switch (e.tag) {
        case 5:
        case 27:
        case 6:
          return e.stateNode;
        case 3:
          return e.stateNode.containerInfo;
        default:
          throw Error(A(559));
      }
    }
    var Rr = null,
      nm = null;
    function Wb(e, t, a) {
      return e === a ? !0 : e === t ? ((Rr = e), !0) : !1;
    }
    function Jb(e, t, a) {
      return e === a
        ? ((nm = e), !1)
        : e === t
        ? (nm !== null && (Rr = e), !0)
        : !1;
    }
    function tL(e) {
      if (e === null) return null;
      do e = e === null ? null : e.return;
      while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
      return e || null;
    }
    function im(e, t, a) {
      for (var o = 0, l = e; l; l = a(l)) o++;
      l = 0;
      for (var r = t; r; r = a(r)) l++;
      for (; 0 < o - l; ) (e = a(e)), o--;
      for (; 0 < l - o; ) (t = a(t)), l--;
      for (; o--; ) {
        if (e === t || (t !== null && e === t.alternate)) return e;
        (e = a(e)), (t = a(t));
      }
      return null;
    }
    var ce = Object.assign,
      $b = Symbol.for("react.element"),
      ti = Symbol.for("react.transitional.element"),
      ls = Symbol.for("react.portal"),
      Pr = Symbol.for("react.fragment"),
      _S = Symbol.for("react.strict_mode"),
      fm = Symbol.for("react.profiler"),
      XS = Symbol.for("react.consumer"),
      qa = Symbol.for("react.context"),
      Sp = Symbol.for("react.forward_ref"),
      dm = Symbol.for("react.suspense"),
      cm = Symbol.for("react.suspense_list"),
      yp = Symbol.for("react.memo"),
      Po = Symbol.for("react.lazy"),
      mm = Symbol.for("react.activity"),
      eD = Symbol.for("react.legacy_hidden"),
      tD = Symbol.for("react.memo_cache_sentinel"),
      pm = Symbol.for("react.view_transition"),
      aD = Symbol.for("react.recoverable"),
      aL = Symbol.iterator;
    function Ju(e) {
      return e === null || typeof e != "object"
        ? null
        : ((e = (aL && e[aL]) || e["@@iterator"]),
          typeof e == "function" ? e : null);
    }
    var oD = Symbol.for("react.client.reference");
    function hm(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === oD ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case Pr:
          return "Fragment";
        case fm:
          return "Profiler";
        case _S:
          return "StrictMode";
        case dm:
          return "Suspense";
        case cm:
          return "SuspenseList";
        case mm:
          return "Activity";
        case pm:
          return "ViewTransition";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case ls:
            return "Portal";
          case qa:
            return e.displayName || "Context";
          case XS:
            return (e._context.displayName || "Context") + ".Consumer";
          case Sp:
            var t = e.render;
            return (
              (e = e.displayName),
              e ||
                ((e = t.displayName || t.name || ""),
                (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
              e
            );
          case yp:
            return (
              (t = e.displayName || null), t !== null ? t : hm(e.type) || "Memo"
            );
          case Po:
            (t = e._payload), (e = e._init);
            try {
              return hm(e(t));
            } catch {}
        }
      return null;
    }
    var rs = Array.isArray,
      V = kS.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      $ = Zb.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      Rl = { pending: !1, data: null, method: null, action: null },
      gm = [],
      Or = -1;
    function Ga(e) {
      return { current: e };
    }
    function ot(e) {
      0 > Or || ((e.current = gm[Or]), (gm[Or] = null), Or--);
    }
    function xe(e, t) {
      Or++, (gm[Or] = e.current), (e.current = t);
    }
    var za = Ga(null),
      Is = Ga(null),
      No = Ga(null),
      Fi = Ga(null);
    function Ni(e, t) {
      switch ((xe(No, t), xe(Is, e), xe(za, null), t.nodeType)) {
        case 9:
        case 11:
          e = (e = t.documentElement) && (e = e.namespaceURI) ? gS(e) : 0;
          break;
        default:
          if (((e = t.tagName), (t = t.namespaceURI)))
            (t = gS(t)), (e = mI(t, e));
          else
            switch (e) {
              case "svg":
                e = 1;
                break;
              case "math":
                e = 2;
                break;
              default:
                e = 0;
            }
      }
      ot(za), xe(za, e);
    }
    function eu() {
      ot(za), ot(Is), ot(No);
    }
    function xm(e) {
      var t = e.memoizedState;
      t !== null && ((fu._currentValue = t.memoizedState), xe(Fi, e)),
        (t = za.current);
      var a = mI(t, e.type);
      t !== a && (xe(Is, e), xe(za, a));
    }
    function Gi(e) {
      Is.current === e && (ot(za), ot(Is)),
        Fi.current === e && (ot(Fi), (fu._currentValue = Rl));
    }
    var Ec, oL;
    function Eo(e) {
      if (Ec === void 0)
        try {
          throw Error();
        } catch (a) {
          var t = a.stack.trim().match(/\n( *(at )?)/);
          (Ec = (t && t[1]) || ""),
            (oL =
              -1 <
              a.stack.indexOf(`
    at`)
                ? " (<anonymous>)"
                : -1 < a.stack.indexOf("@")
                ? "@unknown:0:0"
                : "");
        }
      return (
        `
` +
        Ec +
        e +
        oL
      );
    }
    var Rc = !1;
    function Pc(e, t) {
      if (!e || Rc) return "";
      Rc = !0;
      var a = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var o = {
          DetermineComponentFrameRoot: function () {
            try {
              if (t) {
                var c = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(c.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  typeof Reflect == "object" && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(c, []);
                  } catch (S) {
                    var f = S;
                  }
                  Reflect.construct(e, [], c);
                } else {
                  try {
                    c.call();
                  } catch (S) {
                    f = S;
                  }
                  c = !1;
                  try {
                    var m = Object.getOwnPropertyDescriptor(
                      e.prototype,
                      "props"
                    );
                    Object.defineProperty(e.prototype, "props", {
                      configurable: !0,
                      set: function () {
                        throw Error();
                      },
                    }),
                      (c = !0),
                      new e();
                  } finally {
                    c &&
                      (m !== void 0
                        ? Object.defineProperty(e.prototype, "props", m)
                        : delete e.prototype.props);
                  }
                }
              } else {
                try {
                  throw Error();
                } catch (S) {
                  f = S;
                }
                (c = e()) &&
                  typeof c.catch == "function" &&
                  c.catch(function () {});
              }
            } catch (S) {
              if (S && f && typeof S.stack == "string")
                return [S.stack, f.stack];
            }
            return [null, null];
          },
        };
        o.DetermineComponentFrameRoot.displayName =
          "DetermineComponentFrameRoot";
        var l = Object.getOwnPropertyDescriptor(
          o.DetermineComponentFrameRoot,
          "name"
        );
        l &&
          l.configurable &&
          Object.defineProperty(o.DetermineComponentFrameRoot, "name", {
            value: "DetermineComponentFrameRoot",
          });
        var r = o.DetermineComponentFrameRoot(),
          u = r[0],
          s = r[1];
        if (u && s) {
          var n = u.split(`
`),
            i = s.split(`
`);
          for (
            l = o = 0;
            o < n.length && !n[o].includes("DetermineComponentFrameRoot");

          )
            o++;
          for (
            ;
            l < i.length && !i[l].includes("DetermineComponentFrameRoot");

          )
            l++;
          if (o === n.length || l === i.length)
            for (
              o = n.length - 1, l = i.length - 1;
              1 <= o && 0 <= l && n[o] !== i[l];

            )
              l--;
          for (; 1 <= o && 0 <= l; o--, l--)
            if (n[o] !== i[l]) {
              if (o !== 1 || l !== 1)
                do
                  if ((o--, l--, 0 > l || n[o] !== i[l])) {
                    var d =
                      `
` + n[o].replace(" at new ", " at ");
                    return (
                      e.displayName &&
                        d.includes("<anonymous>") &&
                        (d = d.replace("<anonymous>", e.displayName)),
                      d
                    );
                  }
                while (1 <= o && 0 <= l);
              break;
            }
        }
      } finally {
        (Rc = !1), (Error.prepareStackTrace = a);
      }
      return (a = e ? e.displayName || e.name : "") ? Eo(a) : "";
    }
    function lD(e, t) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return Eo(e.type);
        case 16:
          return Eo("Lazy");
        case 13:
          return e.child !== t && t !== null
            ? Eo("Suspense Fallback")
            : Eo("Suspense");
        case 19:
          return Eo("SuspenseList");
        case 0:
        case 15:
          return Pc(e.type, !1);
        case 11:
          return Pc(e.type.render, !1);
        case 1:
          return Pc(e.type, !0);
        case 31:
          return Eo("Activity");
        case 30:
          return Eo("ViewTransition");
        default:
          return "";
      }
    }
    function lL(e) {
      try {
        var t = "",
          a = null;
        do (t += lD(e, a)), (a = e), (e = e.return);
        while (e);
        return t;
      } catch (o) {
        return (
          `
Error generating stack: ` +
          o.message +
          `
` +
          o.stack
        );
      }
    }
    var Lm = Object.prototype.hasOwnProperty,
      Cp = ze.unstable_scheduleCallback,
      Oc = ze.unstable_cancelCallback,
      rD = ze.unstable_shouldYield,
      uD = ze.unstable_requestPaint,
      Ut = ze.unstable_now,
      sD = ze.unstable_getCurrentPriorityLevel,
      jS = ze.unstable_ImmediatePriority,
      YS = ze.unstable_UserBlockingPriority,
      _i = ze.unstable_NormalPriority,
      nD = ze.unstable_LowPriority,
      KS = ze.unstable_IdlePriority,
      iD = ze.log,
      fD = ze.unstable_setDisableYieldValue,
      Hs = null,
      Ht = null;
    function qo(e) {
      if (
        (typeof iD == "function" && fD(e),
        Ht && typeof Ht.setStrictMode == "function")
      )
        try {
          Ht.setStrictMode(Hs, e);
        } catch {}
    }
    var zt = Math.clz32 ? Math.clz32 : mD,
      dD = Math.log,
      cD = Math.LN2;
    function mD(e) {
      return (e >>>= 0), e === 0 ? 32 : (31 - ((dD(e) / cD) | 0)) | 0;
    }
    var ai = 256,
      oi = 262144,
      li = 4194304;
    function Dl(e) {
      var t = e & 42;
      if (t !== 0) return t;
      switch (e & -e) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return e & -e;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return e & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return e & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return e;
      }
    }
    function xf(e, t, a) {
      var o = e.pendingLanes;
      if (o === 0) return 0;
      var l = 0,
        r = e.suspendedLanes,
        u = e.pingedLanes;
      e = e.warmLanes;
      var s = o & 134217727;
      return (
        s !== 0
          ? ((o = s & ~r),
            o !== 0
              ? (l = Dl(o))
              : ((u &= s),
                u !== 0
                  ? (l = Dl(u))
                  : a || ((a = s & ~e), a !== 0 && (l = Dl(a)))))
          : ((s = o & ~r),
            s !== 0
              ? (l = Dl(s))
              : u !== 0
              ? (l = Dl(u))
              : a || ((a = o & ~e), a !== 0 && (l = Dl(a)))),
        l === 0
          ? 0
          : t !== 0 &&
            t !== l &&
            (t & r) === 0 &&
            ((r = l & -l),
            (a = t & -t),
            r >= a || (r === 32 && (a & 4194048) !== 0))
          ? t
          : l
      );
    }
    function zs(e, t) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
    }
    function ZS(e, t) {
      (t & 8) !== 0 && (t |= t & 32);
      var a = e.entangledLanes;
      if (a !== 0)
        for (e = e.entanglements, a &= t; 0 < a; ) {
          var o = 31 - zt(a),
            l = 1 << o;
          (t |= e[o]), (a &= ~l);
        }
      return t;
    }
    function pD(e, t) {
      switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return t + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function QS() {
      var e = li;
      return (li <<= 1), (li & 62914560) === 0 && (li = 4194304), e;
    }
    function Vc(e) {
      for (var t = [], a = 0; 31 > a; a++) t.push(e);
      return t;
    }
    function Fs(e, t) {
      (e.pendingLanes |= t),
        t !== 268435456 &&
          ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0));
    }
    function hD(e, t, a, o, l, r) {
      var u = e.pendingLanes;
      (e.pendingLanes = a),
        (e.suspendedLanes = 0),
        (e.pingedLanes = 0),
        (e.warmLanes = 0),
        (e.expiredLanes &= a),
        (e.entangledLanes &= a),
        (e.errorRecoveryDisabledLanes &= a),
        (e.shellSuspendCounter = 0);
      var s = e.entanglements,
        n = e.expirationTimes,
        i = e.hiddenUpdates;
      for (a = u & ~a; 0 < a; ) {
        var d = 31 - zt(a),
          c = 1 << d;
        (s[d] = 0), (n[d] = -1);
        var f = i[d];
        if (f !== null)
          for (i[d] = null, d = 0; d < f.length; d++) {
            var m = f[d];
            m !== null && (m.lane &= -536870913);
          }
        a &= ~c;
      }
      o !== 0 && WS(e, o, 0),
        r !== 0 &&
          l === 0 &&
          e.tag !== 0 &&
          (e.suspendedLanes |= r & ~(u & ~t));
    }
    function WS(e, t, a) {
      (e.pendingLanes |= t), (e.suspendedLanes &= ~t);
      var o = 31 - zt(t);
      (e.entangledLanes |= t),
        (e.entanglements[o] = e.entanglements[o] | 1073741824 | (a & 261930));
    }
    function JS(e, t) {
      var a = (e.entangledLanes |= t);
      for (e = e.entanglements; a; ) {
        var o = 31 - zt(a),
          l = 1 << o;
        (l & t) | (e[o] & t) && (e[o] |= t), (a &= ~l);
      }
    }
    function $S(e, t) {
      var a = t & -t;
      return (
        (a = (a & 42) !== 0 ? 1 : Ip(a)),
        (a & (e.suspendedLanes | t)) !== 0 ? 0 : a
      );
    }
    function Ip(e) {
      switch (e) {
        case 2:
          e = 1;
          break;
        case 8:
          e = 4;
          break;
        case 32:
          e = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          e = 128;
          break;
        case 268435456:
          e = 134217728;
          break;
        default:
          e = 0;
      }
      return e;
    }
    function vp(e) {
      return (
        (e &= -e),
        2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
      );
    }
    function ey() {
      var e = $.p;
      return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : VI(e.type));
    }
    function rL(e, t) {
      var a = $.p;
      try {
        return ($.p = e), t();
      } finally {
        $.p = a;
      }
    }
    var po = Math.random().toString(36).slice(2),
      tt = "__reactFiber$" + po,
      Dt = "__reactProps$" + po,
      mu = "__reactContainer$" + po,
      uL = "__reactEvents$" + po,
      gD = "__reactListeners$" + po,
      xD = "__reactHandles$" + po,
      sL = "__reactResources$" + po,
      Ns = "__reactMarker$" + po,
      Xi = "__reactLoad$" + po;
    function Lf(e) {
      delete e[tt], delete e[Dt], delete e[gD], delete e[xD];
    }
    function Bl(e) {
      var t;
      if ((t = e[tt])) return t;
      for (var a = e.parentNode; a; ) {
        if ((t = a[mu] || a[tt])) {
          if (
            ((a = t.alternate),
            t.child !== null || (a !== null && a.child !== null))
          )
            for (e = AS(e); e !== null; ) {
              if ((a = e[tt])) return a;
              e = AS(e);
            }
          return t;
        }
        (e = a), (a = e.parentNode);
      }
      return null;
    }
    function pu(e) {
      if ((e = e[tt] || e[mu])) {
        var t = e.tag;
        if (
          t === 5 ||
          t === 6 ||
          t === 13 ||
          t === 31 ||
          t === 26 ||
          t === 27 ||
          t === 3
        )
          return e;
      }
      return null;
    }
    function us(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
      throw Error(A(33));
    }
    function _r(e) {
      var t = e[sL];
      return (
        t ||
          (t = e[sL] =
            { hoistableStyles: new Map(), hoistableScripts: new Map() }),
        t
      );
    }
    function Qe(e) {
      e[Ns] = !0;
    }
    function ty(e) {
      e[Xi] = void 0;
    }
    var ay = new Set(),
      oy = {};
    function jl(e, t) {
      tu(e, t), tu(e + "Capture", t);
    }
    function tu(e, t) {
      for (oy[e] = t, e = 0; e < t.length; e++) ay.add(t[e]);
    }
    var LD = RegExp(
        "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
      ),
      nL = {},
      iL = {};
    function SD(e) {
      return Lm.call(iL, e)
        ? !0
        : Lm.call(nL, e)
        ? !1
        : LD.test(e)
        ? (iL[e] = !0)
        : ((nL[e] = !0), !1);
    }
    var W = !1;
    function fL() {
      var e = W;
      return (W = !1), e;
    }
    function Ii(e, t, a) {
      if (SD(t))
        if (a === null) e.removeAttribute(t);
        else {
          switch (typeof a) {
            case "undefined":
            case "function":
            case "symbol":
              e.removeAttribute(t);
              return;
            case "boolean":
              var o = t.toLowerCase().slice(0, 5);
              if (o !== "data-" && o !== "aria-") {
                e.removeAttribute(t);
                return;
              }
          }
          e.setAttribute(t, a);
        }
    }
    function ri(e, t, a) {
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            e.removeAttribute(t);
            return;
        }
        e.setAttribute(t, a);
      }
    }
    function to(e, t, a, o) {
      if (o === null) e.removeAttribute(a);
      else {
        switch (typeof o) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            e.removeAttribute(a);
            return;
        }
        e.setAttributeNS(t, a, o);
      }
    }
    function Ot(e) {
      switch (typeof e) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return e;
        case "object":
          return e;
        default:
          return "";
      }
    }
    function ly(e) {
      var t = e.type;
      return (
        (e = e.nodeName) &&
        e.toLowerCase() === "input" &&
        (t === "checkbox" || t === "radio")
      );
    }
    function yD(e, t, a) {
      var o = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
      if (
        !e.hasOwnProperty(t) &&
        typeof o < "u" &&
        typeof o.get == "function" &&
        typeof o.set == "function"
      ) {
        var l = o.get,
          r = o.set;
        return (
          Object.defineProperty(e, t, {
            configurable: !0,
            get: function () {
              return l.call(this);
            },
            set: function (u) {
              (a = "" + u), r.call(this, u);
            },
          }),
          Object.defineProperty(e, t, { enumerable: o.enumerable }),
          {
            getValue: function () {
              return a;
            },
            setValue: function (u) {
              a = "" + u;
            },
            stopTracking: function () {
              (e._valueTracker = null), delete e[t];
            },
          }
        );
      }
    }
    function Sm(e) {
      if (!e._valueTracker) {
        var t = ly(e) ? "checked" : "value";
        e._valueTracker = yD(e, t, "" + e[t]);
      }
    }
    function ry(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var a = t.getValue(),
        o = "";
      return (
        e && (o = ly(e) ? (e.checked ? "true" : "false") : e.value),
        (e = o),
        e !== a ? (t.setValue(e), !0) : !1
      );
    }
    var CD = /[\n"\\]/g;
    function aa(e) {
      return e.replace(CD, function (t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      });
    }
    function ym(e, t, a, o, l, r, u, s) {
      (e.name = ""),
        u != null &&
        typeof u != "function" &&
        typeof u != "symbol" &&
        typeof u != "boolean"
          ? (e.type = u)
          : e.removeAttribute("type"),
        t != null
          ? u === "number"
            ? ((t === 0 && e.value === "") || e.value != t) &&
              (e.value = "" + Ot(t))
            : e.value !== "" + Ot(t) && (e.value = "" + Ot(t))
          : (u !== "submit" && u !== "reset") || e.removeAttribute("value"),
        t != null
          ? u === "number" && e.value == t
            ? qc(e, Ot(e.value))
            : qc(e, Ot(t))
          : a != null
          ? qc(e, Ot(a))
          : o != null && e.removeAttribute("value"),
        l == null && r != null && (e.defaultChecked = !!r),
        l != null &&
          (e.checked = l && typeof l != "function" && typeof l != "symbol"),
        s != null &&
        typeof s != "function" &&
        typeof s != "symbol" &&
        typeof s != "boolean"
          ? (e.name = "" + Ot(s))
          : e.removeAttribute("name");
    }
    function uy(e, t, a, o, l, r, u, s) {
      if (
        (r != null &&
          typeof r != "function" &&
          typeof r != "symbol" &&
          typeof r != "boolean" &&
          (e.type = r),
        t != null || a != null)
      ) {
        if (!((r !== "submit" && r !== "reset") || t != null)) {
          Sm(e);
          return;
        }
        (a = a != null ? "" + Ot(a) : ""),
          (t = t != null ? "" + Ot(t) : a),
          s || t === e.value || (e.value = t),
          (e.defaultValue = t);
      }
      (o = o ?? l),
        (o = typeof o != "function" && typeof o != "symbol" && !!o),
        (e.checked = s ? e.checked : !!o),
        (e.defaultChecked = !!o),
        u != null &&
          typeof u != "function" &&
          typeof u != "symbol" &&
          typeof u != "boolean" &&
          (e.name = u),
        Sm(e);
    }
    function qc(e, t) {
      e.defaultValue !== "" + t && (e.defaultValue = "" + t);
    }
    function Xr(e, t, a, o) {
      if (((e = e.options), t)) {
        t = {};
        for (var l = 0; l < a.length; l++) t["$" + a[l]] = !0;
        for (a = 0; a < e.length; a++)
          (l = t.hasOwnProperty("$" + e[a].value)),
            e[a].selected !== l && (e[a].selected = l),
            l && o && (e[a].defaultSelected = !0);
      } else {
        for (a = "" + Ot(a), t = null, l = 0; l < e.length; l++) {
          if (e[l].value === a) {
            (e[l].selected = !0), o && (e[l].defaultSelected = !0);
            return;
          }
          t !== null || e[l].disabled || (t = e[l]);
        }
        t !== null && (t.selected = !0);
      }
    }
    function sy(e, t, a) {
      if (
        t != null &&
        ((t = "" + Ot(t)), t !== e.value && (e.value = t), a == null)
      ) {
        e.defaultValue !== t && (e.defaultValue = t);
        return;
      }
      e.defaultValue = a != null ? "" + Ot(a) : "";
    }
    function ny(e, t, a, o) {
      if (t == null) {
        if (o != null) {
          if (a != null) throw Error(A(92));
          if (rs(o)) {
            if (1 < o.length) throw Error(A(93));
            o = o[0];
          }
          a = o;
        }
        a == null && (a = ""), (t = a);
      }
      (a = Ot(t)),
        (e.defaultValue = a),
        (o = e.textContent),
        o === a && o !== "" && o !== null && (e.value = o),
        Sm(e);
    }
    function au(e, t) {
      if (t) {
        var a = e.firstChild;
        if (a && a === e.lastChild && a.nodeType === 3) {
          a.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }
    var ID = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " "
      )
    );
    function dL(e, t, a) {
      var o = t.indexOf("--") === 0;
      a == null || typeof a == "boolean" || a === ""
        ? o
          ? e.setProperty(t, "")
          : t === "float"
          ? (e.cssFloat = "")
          : (e[t] = "")
        : o
        ? e.setProperty(t, a)
        : typeof a != "number" || a === 0 || ID.has(t)
        ? t === "float"
          ? (e.cssFloat = a)
          : (e[t] = ("" + a).trim())
        : (e[t] = a + "px");
    }
    function iy(e, t, a) {
      if (t != null && typeof t != "object") throw Error(A(62));
      if (((e = e.style), a != null)) {
        for (var o in a)
          !a.hasOwnProperty(o) ||
            (t != null && t.hasOwnProperty(o)) ||
            (o.indexOf("--") === 0
              ? e.setProperty(o, "")
              : o === "float"
              ? (e.cssFloat = "")
              : (e[o] = ""),
            (W = !0));
        for (var l in t)
          (o = t[l]),
            t.hasOwnProperty(l) && a[l] !== o && (dL(e, l, o), (W = !0));
      } else for (var r in t) t.hasOwnProperty(r) && dL(e, r, t[r]);
    }
    function Ap(e) {
      if (e.indexOf("-") === -1) return !1;
      switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return !1;
        default:
          return !0;
      }
    }
    var vD = new Map([
        ["acceptCharset", "accept-charset"],
        ["htmlFor", "for"],
        ["httpEquiv", "http-equiv"],
        ["crossOrigin", "crossorigin"],
        ["accentHeight", "accent-height"],
        ["alignmentBaseline", "alignment-baseline"],
        ["arabicForm", "arabic-form"],
        ["baselineShift", "baseline-shift"],
        ["capHeight", "cap-height"],
        ["clipPath", "clip-path"],
        ["clipRule", "clip-rule"],
        ["colorInterpolation", "color-interpolation"],
        ["colorInterpolationFilters", "color-interpolation-filters"],
        ["colorProfile", "color-profile"],
        ["colorRendering", "color-rendering"],
        ["dominantBaseline", "dominant-baseline"],
        ["enableBackground", "enable-background"],
        ["fillOpacity", "fill-opacity"],
        ["fillRule", "fill-rule"],
        ["floodColor", "flood-color"],
        ["floodOpacity", "flood-opacity"],
        ["fontFamily", "font-family"],
        ["fontSize", "font-size"],
        ["fontSizeAdjust", "font-size-adjust"],
        ["fontStretch", "font-stretch"],
        ["fontStyle", "font-style"],
        ["fontVariant", "font-variant"],
        ["fontWeight", "font-weight"],
        ["glyphName", "glyph-name"],
        ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
        ["glyphOrientationVertical", "glyph-orientation-vertical"],
        ["horizAdvX", "horiz-adv-x"],
        ["horizOriginX", "horiz-origin-x"],
        ["imageRendering", "image-rendering"],
        ["letterSpacing", "letter-spacing"],
        ["lightingColor", "lighting-color"],
        ["markerEnd", "marker-end"],
        ["markerMid", "marker-mid"],
        ["markerStart", "marker-start"],
        ["maskType", "mask-type"],
        ["overlinePosition", "overline-position"],
        ["overlineThickness", "overline-thickness"],
        ["paintOrder", "paint-order"],
        ["panose-1", "panose-1"],
        ["pointerEvents", "pointer-events"],
        ["renderingIntent", "rendering-intent"],
        ["shapeRendering", "shape-rendering"],
        ["stopColor", "stop-color"],
        ["stopOpacity", "stop-opacity"],
        ["strikethroughPosition", "strikethrough-position"],
        ["strikethroughThickness", "strikethrough-thickness"],
        ["strokeDasharray", "stroke-dasharray"],
        ["strokeDashoffset", "stroke-dashoffset"],
        ["strokeLinecap", "stroke-linecap"],
        ["strokeLinejoin", "stroke-linejoin"],
        ["strokeMiterlimit", "stroke-miterlimit"],
        ["strokeOpacity", "stroke-opacity"],
        ["strokeWidth", "stroke-width"],
        ["textAnchor", "text-anchor"],
        ["textDecoration", "text-decoration"],
        ["textRendering", "text-rendering"],
        ["transformOrigin", "transform-origin"],
        ["underlinePosition", "underline-position"],
        ["underlineThickness", "underline-thickness"],
        ["unicodeBidi", "unicode-bidi"],
        ["unicodeRange", "unicode-range"],
        ["unitsPerEm", "units-per-em"],
        ["vAlphabetic", "v-alphabetic"],
        ["vHanging", "v-hanging"],
        ["vIdeographic", "v-ideographic"],
        ["vMathematical", "v-mathematical"],
        ["vectorEffect", "vector-effect"],
        ["vertAdvY", "vert-adv-y"],
        ["vertOriginX", "vert-origin-x"],
        ["vertOriginY", "vert-origin-y"],
        ["wordSpacing", "word-spacing"],
        ["writingMode", "writing-mode"],
        ["xmlnsXlink", "xmlns:xlink"],
        ["xHeight", "x-height"],
      ]),
      AD =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function vi(e) {
      return AD.test("" + e)
        ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
        : e;
    }
    function ka() {}
    var Cm = null;
    function Tp(e) {
      return (
        (e = e.target || e.srcElement || window),
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
      );
    }
    var Vr = null,
      jr = null;
    function cL(e) {
      var t = pu(e);
      if (t && (e = t.stateNode)) {
        var a = e[Dt] || null;
        e: switch (((e = t.stateNode), t.type)) {
          case "input":
            if (
              (ym(
                e,
                a.value,
                a.defaultValue,
                a.defaultValue,
                a.checked,
                a.defaultChecked,
                a.type,
                a.name
              ),
              (t = a.name),
              a.type === "radio" && t != null)
            ) {
              for (a = e; a.parentNode; ) a = a.parentNode;
              for (
                a = a.querySelectorAll(
                  'input[name="' + aa("" + t) + '"][type="radio"]'
                ),
                  t = 0;
                t < a.length;
                t++
              ) {
                var o = a[t];
                if (o !== e && o.form === e.form) {
                  var l = o[Dt] || null;
                  if (!l) throw Error(A(90));
                  ym(
                    o,
                    l.value,
                    l.defaultValue,
                    l.defaultValue,
                    l.checked,
                    l.defaultChecked,
                    l.type,
                    l.name
                  );
                }
              }
              for (t = 0; t < a.length; t++)
                (o = a[t]), o.form === e.form && ry(o);
            }
            break e;
          case "textarea":
            sy(e, a.value, a.defaultValue);
            break e;
          case "select":
            (t = a.value), t != null && Xr(e, !!a.multiple, t, !1);
        }
      }
    }
    var kc = !1;
    function fy(e, t, a) {
      if (kc) return e(t, a);
      kc = !0;
      try {
        var o = e(t);
        return o;
      } finally {
        if (
          ((kc = !1),
          (Vr !== null || jr !== null) &&
            (Rf(), Vr && ((t = Vr), (e = jr), (jr = Vr = null), cL(t), e)))
        )
          for (t = 0; t < e.length; t++) cL(e[t]);
      }
    }
    function vs(e, t) {
      var a = e.stateNode;
      if (a === null) return null;
      var o = a[Dt] || null;
      if (o === null) return null;
      a = o[t];
      e: switch (t) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
          (o = !o.disabled) ||
            ((e = e.type),
            (o = !(
              e === "button" ||
              e === "input" ||
              e === "select" ||
              e === "textarea"
            ))),
            (e = !o);
          break e;
        default:
          e = !1;
      }
      if (e) return null;
      if (a && typeof a != "function") throw Error(A(231, t, typeof a));
      return a;
    }
    var so = !(
        typeof window > "u" ||
        typeof window.document > "u" ||
        typeof window.document.createElement > "u"
      ),
      Im = !1;
    if (so)
      try {
        (br = {}),
          Object.defineProperty(br, "passive", {
            get: function () {
              Im = !0;
            },
          }),
          window.addEventListener("test", br, br),
          window.removeEventListener("test", br, br);
      } catch {
        Im = !1;
      }
    var br,
      ko = null,
      bp = null,
      Ai = null;
    function dy() {
      if (Ai) return Ai;
      var e,
        t = bp,
        a = t.length,
        o,
        l = "value" in ko ? ko.value : ko.textContent,
        r = l.length;
      for (e = 0; e < a && t[e] === l[e]; e++);
      var u = a - e;
      for (o = 1; o <= u && t[a - o] === l[r - o]; o++);
      return (Ai = l.slice(e, 1 < o ? 1 - o : void 0));
    }
    function Ti(e) {
      var t = e.keyCode;
      return (
        "charCode" in e
          ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
          : (e = t),
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
      );
    }
    function ui() {
      return !0;
    }
    function mL() {
      return !1;
    }
    function Lt(e) {
      function t(a, o, l, r, u) {
        (this._reactName = a),
          (this._targetInst = l),
          (this.type = o),
          (this.nativeEvent = r),
          (this.target = u),
          (this.currentTarget = null);
        for (var s in e)
          e.hasOwnProperty(s) && ((a = e[s]), (this[s] = a ? a(r) : r[s]));
        return (
          (this.isDefaultPrevented = (
            r.defaultPrevented != null
              ? r.defaultPrevented
              : r.returnValue === !1
          )
            ? ui
            : mL),
          (this.isPropagationStopped = mL),
          this
        );
      }
      return (
        ce(t.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var a = this.nativeEvent;
            a &&
              (a.preventDefault
                ? a.preventDefault()
                : typeof a.returnValue != "unknown" && (a.returnValue = !1),
              (this.isDefaultPrevented = ui));
          },
          stopPropagation: function () {
            var a = this.nativeEvent;
            a &&
              (a.stopPropagation
                ? a.stopPropagation()
                : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0),
              (this.isPropagationStopped = ui));
          },
          persist: function () {},
          isPersistent: ui,
        }),
        t
      );
    }
    var ol = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (e) {
          return e.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      Sf = Lt(ol),
      Gs = ce({}, ol, { view: 0, detail: 0 }),
      TD = Lt(Gs),
      Uc,
      Hc,
      $u,
      yf = ce({}, Gs, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: Dp,
        button: 0,
        buttons: 0,
        relatedTarget: function (e) {
          return e.relatedTarget === void 0
            ? e.fromElement === e.srcElement
              ? e.toElement
              : e.fromElement
            : e.relatedTarget;
        },
        movementX: function (e) {
          return "movementX" in e
            ? e.movementX
            : (e !== $u &&
                ($u && e.type === "mousemove"
                  ? ((Uc = e.screenX - $u.screenX),
                    (Hc = e.screenY - $u.screenY))
                  : (Hc = Uc = 0),
                ($u = e)),
              Uc);
        },
        movementY: function (e) {
          return "movementY" in e ? e.movementY : Hc;
        },
      }),
      pL = Lt(yf),
      bD = ce({}, yf, { dataTransfer: 0 }),
      DD = Lt(bD),
      MD = ce({}, Gs, { relatedTarget: 0 }),
      zc = Lt(MD),
      wD = ce({}, ol, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
      BD = Lt(wD),
      ED = ce({}, ol, {
        clipboardData: function (e) {
          return "clipboardData" in e ? e.clipboardData : window.clipboardData;
        },
      }),
      RD = Lt(ED),
      PD = ce({}, ol, { data: 0 }),
      hL = Lt(PD),
      OD = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified",
      },
      VD = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta",
      },
      qD = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey",
      };
    function kD(e) {
      var t = this.nativeEvent;
      return t.getModifierState
        ? t.getModifierState(e)
        : (e = qD[e])
        ? !!t[e]
        : !1;
    }
    function Dp() {
      return kD;
    }
    var UD = ce({}, Gs, {
        key: function (e) {
          if (e.key) {
            var t = OD[e.key] || e.key;
            if (t !== "Unidentified") return t;
          }
          return e.type === "keypress"
            ? ((e = Ti(e)), e === 13 ? "Enter" : String.fromCharCode(e))
            : e.type === "keydown" || e.type === "keyup"
            ? VD[e.keyCode] || "Unidentified"
            : "";
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: Dp,
        charCode: function (e) {
          return e.type === "keypress" ? Ti(e) : 0;
        },
        keyCode: function (e) {
          return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
        },
        which: function (e) {
          return e.type === "keypress"
            ? Ti(e)
            : e.type === "keydown" || e.type === "keyup"
            ? e.keyCode
            : 0;
        },
      }),
      HD = Lt(UD),
      zD = ce({}, yf, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0,
      }),
      gL = Lt(zD),
      FD = ce({}, ol, { submitter: 0 }),
      ND = Lt(FD),
      GD = ce({}, Gs, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: Dp,
      }),
      _D = Lt(GD),
      XD = ce({}, ol, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
      jD = Lt(XD),
      YD = ce({}, yf, {
        deltaX: function (e) {
          return "deltaX" in e
            ? e.deltaX
            : "wheelDeltaX" in e
            ? -e.wheelDeltaX
            : 0;
        },
        deltaY: function (e) {
          return "deltaY" in e
            ? e.deltaY
            : "wheelDeltaY" in e
            ? -e.wheelDeltaY
            : "wheelDelta" in e
            ? -e.wheelDelta
            : 0;
        },
        deltaZ: 0,
        deltaMode: 0,
      }),
      KD = Lt(YD),
      ZD = ce({}, ol, { newState: 0, oldState: 0, source: 0 }),
      QD = Lt(ZD),
      WD = [9, 13, 27, 32],
      Mp = so && "CompositionEvent" in window,
      is = null;
    so && "documentMode" in document && (is = document.documentMode);
    var JD = so && "TextEvent" in window && !is,
      cy = so && (!Mp || (is && 8 < is && 11 >= is)),
      xL = " ",
      LL = !1;
    function my(e, t) {
      switch (e) {
        case "keyup":
          return WD.indexOf(t.keyCode) !== -1;
        case "keydown":
          return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1;
      }
    }
    function py(e) {
      return (
        (e = e.detail), typeof e == "object" && "data" in e ? e.data : null
      );
    }
    var qr = !1;
    function $D(e, t) {
      switch (e) {
        case "compositionend":
          return py(t);
        case "keypress":
          return t.which !== 32 ? null : ((LL = !0), xL);
        case "textInput":
          return (e = t.data), e === xL && LL ? null : e;
        default:
          return null;
      }
    }
    function e1(e, t) {
      if (qr)
        return e === "compositionend" || (!Mp && my(e, t))
          ? ((e = dy()), (Ai = bp = ko = null), (qr = !1), e)
          : null;
      switch (e) {
        case "paste":
          return null;
        case "keypress":
          if (
            !(t.ctrlKey || t.altKey || t.metaKey) ||
            (t.ctrlKey && t.altKey)
          ) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which);
          }
          return null;
        case "compositionend":
          return cy && t.locale !== "ko" ? null : t.data;
        default:
          return null;
      }
    }
    var t1 = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0,
    };
    function SL(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === "input" ? !!t1[e.type] : t === "textarea";
    }
    function hy(e, t, a, o) {
      Vr ? (jr ? jr.push(o) : (jr = [o])) : (Vr = o),
        (t = pf(t, "onChange")),
        0 < t.length &&
          ((a = new Sf("onChange", "change", null, a, o)),
          e.push({ event: a, listeners: t }));
    }
    var fs = null,
      As = null;
    function a1(e) {
      fI(e, 0);
    }
    function Cf(e) {
      var t = us(e);
      if (ry(t)) return e;
    }
    function yL(e, t) {
      if (e === "change") return t;
    }
    var gy = !1;
    so &&
      (so
        ? ((ni = "oninput" in document),
          ni ||
            ((Fc = document.createElement("div")),
            Fc.setAttribute("oninput", "return;"),
            (ni = typeof Fc.oninput == "function")),
          (si = ni))
        : (si = !1),
      (gy = si && (!document.documentMode || 9 < document.documentMode)));
    var si, ni, Fc;
    function CL() {
      fs && (fs.detachEvent("onpropertychange", xy), (As = fs = null));
    }
    function xy(e) {
      if (e.propertyName === "value" && Cf(As)) {
        var t = [];
        hy(t, As, e, Tp(e)), fy(a1, t);
      }
    }
    function o1(e, t, a) {
      e === "focusin"
        ? (CL(), (fs = t), (As = a), fs.attachEvent("onpropertychange", xy))
        : e === "focusout" && CL();
    }
    function l1(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return Cf(As);
    }
    function r1(e, t) {
      if (e === "click") return Cf(t);
    }
    function u1(e, t) {
      if (e === "input" || e === "change") return Cf(t);
    }
    function s1(e, t) {
      return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
    }
    var Nt = typeof Object.is == "function" ? Object.is : s1;
    function Ts(e, t) {
      if (Nt(e, t)) return !0;
      if (
        typeof e != "object" ||
        e === null ||
        typeof t != "object" ||
        t === null
      )
        return !1;
      var a = Object.keys(e),
        o = Object.keys(t);
      if (a.length !== o.length) return !1;
      for (o = 0; o < a.length; o++) {
        var l = a[o];
        if (!Lm.call(t, l) || !Nt(e[l], t[l])) return !1;
      }
      return !0;
    }
    function vm(e) {
      if (
        ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
      )
        return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    function IL(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function vL(e, t) {
      var a = IL(e);
      e = 0;
      for (var o; a; ) {
        if (a.nodeType === 3) {
          if (((o = e + a.textContent.length), e <= t && o >= t))
            return { node: a, offset: t - e };
          e = o;
        }
        e: {
          for (; a; ) {
            if (a.nextSibling) {
              a = a.nextSibling;
              break e;
            }
            a = a.parentNode;
          }
          a = void 0;
        }
        a = IL(a);
      }
    }
    function Ly(e, t) {
      return e && t
        ? e === t
          ? !0
          : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
          ? Ly(e, t.parentNode)
          : "contains" in e
          ? e.contains(t)
          : e.compareDocumentPosition
          ? !!(e.compareDocumentPosition(t) & 16)
          : !1
        : !1;
    }
    function Sy(e) {
      e =
        e != null &&
        e.ownerDocument != null &&
        e.ownerDocument.defaultView != null
          ? e.ownerDocument.defaultView
          : window;
      for (var t = vm(e.document); t instanceof e.HTMLIFrameElement; ) {
        try {
          var a = typeof t.contentWindow.location.href == "string";
        } catch {
          a = !1;
        }
        if (a) e = t.contentWindow;
        else break;
        t = vm(e.document);
      }
      return t;
    }
    function wp(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return (
        t &&
        ((t === "input" &&
          (e.type === "text" ||
            e.type === "search" ||
            e.type === "tel" ||
            e.type === "url" ||
            e.type === "password")) ||
          t === "textarea" ||
          e.contentEditable === "true")
      );
    }
    var n1 = so && "documentMode" in document && 11 >= document.documentMode,
      kr = null,
      Am = null,
      ds = null,
      Tm = !1;
    function AL(e, t, a) {
      var o =
        a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
      Tm ||
        kr == null ||
        kr !== vm(o) ||
        ((o = kr),
        "selectionStart" in o && wp(o)
          ? (o = { start: o.selectionStart, end: o.selectionEnd })
          : ((o = (
              (o.ownerDocument && o.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (o = {
              anchorNode: o.anchorNode,
              anchorOffset: o.anchorOffset,
              focusNode: o.focusNode,
              focusOffset: o.focusOffset,
            })),
        (ds && Ts(ds, o)) ||
          ((ds = o),
          (o = pf(Am, "onSelect")),
          0 < o.length &&
            ((t = new Sf("onSelect", "select", null, t, a)),
            e.push({ event: t, listeners: o }),
            (t.target = kr))));
    }
    function Tl(e, t) {
      var a = {};
      return (
        (a[e.toLowerCase()] = t.toLowerCase()),
        (a["Webkit" + e] = "webkit" + t),
        (a["Moz" + e] = "moz" + t),
        a
      );
    }
    var Ur = {
        animationend: Tl("Animation", "AnimationEnd"),
        animationiteration: Tl("Animation", "AnimationIteration"),
        animationstart: Tl("Animation", "AnimationStart"),
        transitionrun: Tl("Transition", "TransitionRun"),
        transitionstart: Tl("Transition", "TransitionStart"),
        transitioncancel: Tl("Transition", "TransitionCancel"),
        transitionend: Tl("Transition", "TransitionEnd"),
      },
      Nc = {},
      yy = {};
    so &&
      ((yy = document.createElement("div").style),
      "AnimationEvent" in window ||
        (delete Ur.animationend.animation,
        delete Ur.animationiteration.animation,
        delete Ur.animationstart.animation),
      "TransitionEvent" in window || delete Ur.transitionend.transition);
    function Yl(e) {
      if (Nc[e]) return Nc[e];
      if (!Ur[e]) return e;
      var t = Ur[e],
        a;
      for (a in t) if (t.hasOwnProperty(a) && a in yy) return (Nc[e] = t[a]);
      return e;
    }
    var Cy = Yl("animationend"),
      Iy = Yl("animationiteration"),
      vy = Yl("animationstart"),
      i1 = Yl("transitionrun"),
      f1 = Yl("transitionstart"),
      d1 = Yl("transitioncancel"),
      Ay = Yl("transitionend"),
      Ty = new Map(),
      bm =
        "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
          " "
        );
    bm.push("scrollEnd");
    function Ca(e, t) {
      Ty.set(e, t), jl(t, [e]);
    }
    var c1 = 0;
    function no(e, t) {
      if (e.name != null && e.name !== "auto") return e.name;
      if (t.autoName !== null) return t.autoName;
      e = ya.identifierPrefix;
      var a = c1++;
      return (e = "_" + e + "t_" + a.toString(32) + "_"), (t.autoName = e);
    }
    function TL(e) {
      if (e == null || typeof e == "string") return e;
      var t = null,
        a = $r;
      if (a !== null)
        for (var o = 0; o < a.length; o++) {
          var l = e[a[o]];
          if (l != null) {
            if (l === "none") return "none";
            t = t == null ? l : t + (" " + l);
          }
        }
      return t ?? e.default;
    }
    function ho(e, t) {
      return (
        (e = TL(e)),
        (t = TL(t)),
        t == null ? (e === "auto" ? null : e) : t === "auto" ? null : t
      );
    }
    var ji =
        typeof reportError == "function"
          ? reportError
          : function (e) {
              if (
                typeof window == "object" &&
                typeof window.ErrorEvent == "function"
              ) {
                var t = new window.ErrorEvent("error", {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof e == "object" &&
                    e !== null &&
                    typeof e.message == "string"
                      ? String(e.message)
                      : String(e),
                  error: e,
                });
                if (!window.dispatchEvent(t)) return;
              } else if (
                typeof process == "object" &&
                typeof process.emit == "function"
              ) {
                process.emit("uncaughtException", e);
                return;
              }
              console.error(e);
            },
      $t = [],
      Hr = 0,
      Bp = 0;
    function If() {
      for (var e = Hr, t = (Bp = Hr = 0); t < e; ) {
        var a = $t[t];
        $t[t++] = null;
        var o = $t[t];
        $t[t++] = null;
        var l = $t[t];
        $t[t++] = null;
        var r = $t[t];
        if ((($t[t++] = null), o !== null && l !== null)) {
          var u = o.pending;
          u === null ? (l.next = l) : ((l.next = u.next), (u.next = l)),
            (o.pending = l);
        }
        r !== 0 && by(a, l, r);
      }
    }
    function vf(e, t, a, o) {
      ($t[Hr++] = e),
        ($t[Hr++] = t),
        ($t[Hr++] = a),
        ($t[Hr++] = o),
        (Bp |= o),
        (e.lanes |= o),
        (e = e.alternate),
        e !== null && (e.lanes |= o);
    }
    function Ep(e, t, a, o) {
      return vf(e, t, a, o), Yi(e);
    }
    function Kl(e, t) {
      return vf(e, null, null, t), Yi(e);
    }
    function by(e, t, a) {
      e.lanes |= a;
      var o = e.alternate;
      o !== null && (o.lanes |= a);
      for (var l = !1, r = e.return; r !== null; )
        (r.childLanes |= a),
          (o = r.alternate),
          o !== null && (o.childLanes |= a),
          r.tag === 22 &&
            ((e = r.stateNode), e === null || e._visibility & 1 || (l = !0)),
          (e = r),
          (r = r.return);
      return e.tag === 3
        ? ((r = e.stateNode),
          l &&
            t !== null &&
            ((l = 31 - zt(a)),
            (e = r.hiddenUpdates),
            (o = e[l]),
            o === null ? (e[l] = [t]) : o.push(t),
            (t.lane = a | 536870912)),
          r)
        : null;
    }
    function Yi(e) {
      if (50 < Cs) throw ((Cs = 0), (Vi = null), Error(A(185)));
      for (var t = e.return; t !== null; ) (e = t), (t = e.return);
      return e.tag === 3 ? e.stateNode : null;
    }
    var zr = {};
    function m1(e, t, a, o) {
      (this.tag = e),
        (this.key = a),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = t),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = o),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null);
    }
    function At(e, t, a, o) {
      return new m1(e, t, a, o);
    }
    function Rp(e) {
      return (e = e.prototype), !(!e || !e.isReactComponent);
    }
    function ro(e, t) {
      var a = e.alternate;
      return (
        a === null
          ? ((a = At(e.tag, t, e.key, e.mode)),
            (a.elementType = e.elementType),
            (a.type = e.type),
            (a.stateNode = e.stateNode),
            (a.alternate = e),
            (e.alternate = a))
          : ((a.pendingProps = t),
            (a.type = e.type),
            (a.flags = 0),
            (a.subtreeFlags = 0),
            (a.deletions = null)),
        (a.flags = e.flags & 1206910976),
        (a.childLanes = e.childLanes),
        (a.lanes = e.lanes),
        (a.child = e.child),
        (a.memoizedProps = e.memoizedProps),
        (a.memoizedState = e.memoizedState),
        (a.updateQueue = e.updateQueue),
        (t = e.dependencies),
        (a.dependencies =
          t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
        (a.sibling = e.sibling),
        (a.index = e.index),
        (a.ref = e.ref),
        (a.refCleanup = e.refCleanup),
        a
      );
    }
    function Dy(e, t) {
      e.flags &= 1206910978;
      var a = e.alternate;
      return (
        a === null
          ? ((e.childLanes = 0),
            (e.lanes = t),
            (e.child = null),
            (e.subtreeFlags = 0),
            (e.memoizedProps = null),
            (e.memoizedState = null),
            (e.updateQueue = null),
            (e.dependencies = null),
            (e.stateNode = null))
          : ((e.childLanes = a.childLanes),
            (e.lanes = a.lanes),
            (e.child = a.child),
            (e.subtreeFlags = 0),
            (e.deletions = null),
            (e.memoizedProps = a.memoizedProps),
            (e.memoizedState = a.memoizedState),
            (e.updateQueue = a.updateQueue),
            (e.type = a.type),
            (t = a.dependencies),
            (e.dependencies =
              t === null
                ? null
                : { lanes: t.lanes, firstContext: t.firstContext })),
        e
      );
    }
    function bi(e, t, a, o, l, r) {
      var u = 0;
      if (((o = e), typeof o == "function")) Rp(o) && (u = 1);
      else if (typeof o == "string")
        u = HM(e, a, za.current)
          ? 26
          : e === "html" || e === "head" || e === "body"
          ? 27
          : 5;
      else
        e: switch (o) {
          case mm:
            return (
              (e = At(31, a, t, l)), (e.elementType = mm), (e.lanes = r), e
            );
          case Pr:
            return Pl(a.children, l, r, t);
          case _S:
            (u = 8), (l |= 24);
            break;
          case fm:
            return (
              (e = At(12, a, t, l | 2)), (e.elementType = fm), (e.lanes = r), e
            );
          case dm:
            return (
              (e = At(13, a, t, l)), (e.elementType = dm), (e.lanes = r), e
            );
          case cm:
            return (
              (e = At(19, a, t, l)), (e.elementType = cm), (e.lanes = r), e
            );
          case eD:
          case pm:
            return (
              (e = l | 32),
              (e = At(30, a, t, e)),
              (e.elementType = pm),
              (e.lanes = r),
              (e.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
              e
            );
          default:
            if (typeof o == "object" && o !== null)
              switch (o.$$typeof) {
                case qa:
                  u = 10;
                  break e;
                case XS:
                  u = 9;
                  break e;
                case Sp:
                  u = 11;
                  break e;
                case yp:
                  u = 14;
                  break e;
                case Po:
                  (u = 16), (o = null);
                  break e;
              }
            (u = 29),
              (a = Error(A(130, e === null ? "null" : typeof e, ""))),
              (o = null);
        }
      return (
        (t = At(u, a, t, l)),
        (t.elementType = e),
        (t.type = o),
        (t.lanes = r),
        t
      );
    }
    function Pl(e, t, a, o) {
      return (e = At(7, e, o, t)), (e.lanes = a), e;
    }
    function Gc(e, t, a) {
      return (e = At(6, e, null, t)), (e.lanes = a), e;
    }
    function My(e) {
      var t = At(18, null, null, 0);
      return (t.stateNode = e), t;
    }
    function _c(e, t, a) {
      return (
        (t = At(4, e.children !== null ? e.children : [], e.key, t)),
        (t.lanes = a),
        (t.stateNode = {
          containerInfo: e.containerInfo,
          pendingChildren: null,
          implementation: e.implementation,
        }),
        t
      );
    }
    var bL = new WeakMap();
    function oa(e, t) {
      if (typeof e == "object" && e !== null) {
        var a = bL.get(e);
        return a !== void 0
          ? a
          : ((t = { value: e, source: t, stack: lL(t) }), bL.set(e, t), t);
      }
      return { value: e, source: t, stack: lL(t) };
    }
    var Fr = [],
      Nr = 0,
      Ki = null,
      bs = 0,
      ea = [],
      ta = 0,
      Jo = null,
      Ua = 1,
      Ha = "";
    function oo(e, t) {
      (Fr[Nr++] = bs), (Fr[Nr++] = Ki), (Ki = e), (bs = t);
    }
    function wy(e, t, a) {
      (ea[ta++] = Ua), (ea[ta++] = Ha), (ea[ta++] = Jo), (Jo = e);
      var o = Ua;
      e = Ha;
      var l = 32 - zt(o) - 1;
      (o &= ~(1 << l)), (a += 1);
      var r = 32 - zt(t) + l;
      if (30 < r) {
        var u = l - (l % 5);
        (r = (o & ((1 << u) - 1)).toString(32)),
          (o >>= u),
          (l -= u),
          (Ua = (1 << (32 - zt(t) + l)) | (a << l) | o),
          (Ha = r + e);
      } else (Ua = (1 << r) | (a << l) | o), (Ha = e);
    }
    function Af(e) {
      e.return !== null && (oo(e, 1), wy(e, 1, 0));
    }
    function Pp(e) {
      for (; e === Ki; )
        (Ki = Fr[--Nr]), (Fr[Nr] = null), (bs = Fr[--Nr]), (Fr[Nr] = null);
      for (; e === Jo; )
        (Jo = ea[--ta]),
          (ea[ta] = null),
          (Ha = ea[--ta]),
          (ea[ta] = null),
          (Ua = ea[--ta]),
          (ea[ta] = null);
    }
    function By(e, t) {
      (ea[ta++] = Ua),
        (ea[ta++] = Ha),
        (ea[ta++] = Jo),
        (Ua = t.id),
        (Ha = t.overflow),
        (Jo = e);
    }
    var We = null,
      ge = null,
      z = !1,
      Go = null,
      la = !1,
      Dm = Error(A(519));
    function $o(e) {
      var t = Error(
        A(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1]
            ? "text"
            : "HTML",
          ""
        )
      );
      throw (Ds(oa(t, e)), Dm);
    }
    function DL(e) {
      var t = e.stateNode,
        a = e.type,
        o = e.memoizedProps;
      switch (((t[tt] = e), (t[Dt] = o), a)) {
        case "dialog":
          N("cancel", t), N("close", t);
          break;
        case "iframe":
        case "object":
        case "embed":
          N("load", t);
          break;
        case "video":
        case "audio":
          for (a = 0; a < Es.length; a++) N(Es[a], t);
          break;
        case "source":
          N("error", t);
          break;
        case "img":
        case "image":
        case "link":
          N("error", t), N("load", t);
          break;
        case "details":
          N("toggle", t);
          break;
        case "input":
          N("invalid", t),
            uy(
              t,
              o.value,
              o.defaultValue,
              o.checked,
              o.defaultChecked,
              o.type,
              o.name,
              !0
            );
          break;
        case "select":
          N("invalid", t);
          break;
        case "textarea":
          N("invalid", t), ny(t, o.value, o.defaultValue, o.children);
      }
      (a = o.children),
        (typeof a != "string" &&
          typeof a != "number" &&
          typeof a != "bigint") ||
        t.textContent === "" + a ||
        o.suppressHydrationWarning === !0 ||
        cI(t.textContent, a)
          ? (o.popover != null && (N("beforetoggle", t), N("toggle", t)),
            o.onScroll != null && N("scroll", t),
            o.onScrollEnd != null && N("scrollend", t),
            o.onClick != null && (t.onclick = ka),
            (t = !0))
          : (t = !1),
        t || $o(e, !0);
    }
    function Zi(e) {
      for (We = e.return; We; )
        switch (We.tag) {
          case 5:
          case 31:
          case 13:
            la = !1;
            return;
          case 27:
          case 3:
            la = !0;
            return;
          default:
            We = We.return;
        }
    }
    function Dr(e) {
      if (e !== We) return !1;
      if (!z) return Zi(e), (z = !0), !1;
      var t = e.tag,
        a;
      if (
        ((a = t !== 3 && t !== 27) &&
          ((a = t === 5) &&
            ((a = e.type),
            (a =
              !(a !== "form" && a !== "button") ||
              dp(e.type, e.memoizedProps))),
          (a = !a)),
        a && ge && $o(e),
        Zi(e),
        t === 13)
      ) {
        if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
          throw Error(A(317));
        ge = vS(e);
      } else if (t === 31) {
        if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
          throw Error(A(317));
        ge = vS(e);
      } else
        t === 27
          ? ((t = ge),
            ll(e.type) ? ((e = hp), (hp = null), (ge = e)) : (ge = t))
          : (ge = We ? ra(e.stateNode.nextSibling) : null);
      return !0;
    }
    function kl() {
      (ge = We = null), (z = !1);
    }
    function Xc() {
      var e = Go;
      return (
        e !== null &&
          (It === null ? (It = e) : It.push.apply(It, e), (Go = null)),
        e
      );
    }
    function Ds(e) {
      Go === null ? (Go = [e]) : Go.push(e);
    }
    var Mm = Ga(null),
      Zl = null,
      lo = null;
    function Uo(e, t, a) {
      xe(Mm, t._currentValue), (t._currentValue = a);
    }
    function uo(e) {
      (e._currentValue = Mm.current), ot(Mm);
    }
    function Di(e, t, a) {
      for (; e !== null; ) {
        var o = e.alternate;
        if (
          ((e.childLanes & t) !== t
            ? ((e.childLanes |= t), o !== null && (o.childLanes |= t))
            : o !== null && (o.childLanes & t) !== t && (o.childLanes |= t),
          e === a)
        )
          break;
        e = e.return;
      }
    }
    function wm(e, t, a, o) {
      var l = e.child;
      for (l !== null && (l.return = e); l !== null; ) {
        var r = l.dependencies;
        if (r !== null) {
          var u = l.child;
          r = r.firstContext;
          e: for (; r !== null; ) {
            var s = r;
            r = l;
            for (var n = 0; n < t.length; n++)
              if (s.context === t[n]) {
                (r.lanes |= a),
                  (s = r.alternate),
                  s !== null && (s.lanes |= a),
                  Di(r.return, a, e),
                  o || (u = null);
                break e;
              }
            r = s.next;
          }
        } else if (l.tag === 18) {
          if (((u = l.return), u === null)) throw Error(A(341));
          (u.lanes |= a),
            (r = u.alternate),
            r !== null && (r.lanes |= a),
            Di(u, a, e),
            (u = null);
        } else
          l.tag === 13 &&
          l.memoizedState !== null &&
          l.memoizedState.dehydrated === null
            ? ((l.lanes |= a),
              (u = l.alternate),
              u !== null && (u.lanes |= a),
              Di(l.return, a, e),
              (u = l.child),
              (u = u !== null ? u.sibling : null))
            : (u = l.child);
        if (u !== null) u.return = l;
        else
          for (u = l; u !== null; ) {
            if (u === e) {
              u = null;
              break;
            }
            if (((l = u.sibling), l !== null)) {
              (l.return = u.return), (u = l);
              break;
            }
            u = u.return;
          }
        l = u;
      }
    }
    function Ul(e, t, a, o) {
      e = null;
      for (var l = t, r = !1; l !== null; ) {
        if (!r) {
          if ((l.flags & 524288) !== 0) r = !0;
          else if ((l.flags & 262144) !== 0) break;
        }
        if (l.tag === 10) {
          var u = l.alternate;
          if (u === null) throw Error(A(387));
          if (((u = u.memoizedProps), u !== null)) {
            var s = l.type;
            Nt(l.pendingProps.value, u.value) ||
              (e !== null ? e.push(s) : (e = [s]));
          }
        } else if (l === Fi.current) {
          if (((u = l.alternate), u === null)) throw Error(A(387));
          u.memoizedState.memoizedState !== l.memoizedState.memoizedState &&
            (e !== null ? e.push(fu) : (e = [fu]));
        }
        l = l.return;
      }
      return e !== null && wm(t, e, a, o), (t.flags |= 262144), e !== null;
    }
    function Qi(e) {
      for (e = e.firstContext; e !== null; ) {
        if (!Nt(e.context._currentValue, e.memoizedValue)) return !0;
        e = e.next;
      }
      return !1;
    }
    function Hl(e) {
      (Zl = e),
        (lo = null),
        (e = e.dependencies),
        e !== null && (e.firstContext = null);
    }
    function at(e) {
      return Ey(Zl, e);
    }
    function ii(e, t) {
      return Zl === null && Hl(e), Ey(e, t);
    }
    function Ey(e, t) {
      var a = t._currentValue;
      if (((t = { context: t, memoizedValue: a, next: null }), lo === null)) {
        if (e === null) throw Error(A(308));
        (lo = t),
          (e.dependencies = { lanes: 0, firstContext: t }),
          (e.flags |= 524288);
      } else lo = lo.next = t;
      return a;
    }
    var p1 =
        typeof AbortController < "u"
          ? AbortController
          : function () {
              var e = [],
                t = (this.signal = {
                  aborted: !1,
                  addEventListener: function (a, o) {
                    e.push(o);
                  },
                });
              this.abort = function () {
                (t.aborted = !0),
                  e.forEach(function (a) {
                    return a();
                  });
              };
            },
      h1 = ze.unstable_scheduleCallback,
      g1 = ze.unstable_NormalPriority,
      Re = {
        $$typeof: qa,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function Op() {
      return { controller: new p1(), data: new Map(), refCount: 0 };
    }
    function _s(e) {
      e.refCount--,
        e.refCount === 0 &&
          h1(g1, function () {
            e.controller.abort();
          });
    }
    function ML(e, t) {
      if ((e.pendingLanes & 4194048) !== 0) {
        var a = e.transitionTypes;
        for (
          a === null && (a = e.transitionTypes = []), e = 0;
          e < t.length;
          e++
        ) {
          var o = t[e];
          a.indexOf(o) === -1 && a.push(o);
        }
      }
    }
    var ss = null;
    function x1(e) {
      var t = e.transitionTypes;
      return (e.transitionTypes = null), t;
    }
    var cs = null,
      Bm = 0,
      zl = 0,
      Yr = null;
    function L1(e, t) {
      if (cs === null) {
        var a = (cs = []);
        (Bm = 0),
          (zl = nh()),
          (Yr = {
            status: "pending",
            value: void 0,
            then: function (o) {
              a.push(o);
            },
          });
      }
      return Bm++, t.then(wL, wL), t;
    }
    function wL() {
      if (--Bm === 0 && ((ss = null), cs !== null)) {
        Yr !== null && (Yr.status = "fulfilled");
        var e = cs;
        (cs = null), (zl = 0), (Yr = null);
        for (var t = 0; t < e.length; t++) (0, e[t])();
      }
    }
    function S1(e, t) {
      var a = [],
        o = {
          status: "pending",
          value: null,
          reason: null,
          then: function (l) {
            a.push(l);
          },
        };
      return (
        e.then(
          function () {
            (o.status = "fulfilled"), (o.value = t);
            for (var l = 0; l < a.length; l++) (0, a[l])(t);
          },
          function (l) {
            for (o.status = "rejected", o.reason = l, l = 0; l < a.length; l++)
              (0, a[l])(void 0);
          }
        ),
        o
      );
    }
    var BL = V.S;
    V.S = function (e, t) {
      if (
        ((ZC = Ut()),
        typeof t == "object" &&
          t !== null &&
          typeof t.then == "function" &&
          L1(e, t),
        ss !== null)
      )
        for (var a = su; a !== null; ) ML(a, ss), (a = a.next);
      if (((a = e.types), a !== null)) {
        for (var o = su; o !== null; ) ML(o, a), (o = o.next);
        if (zl !== 0) {
          (o = ss), o === null && (o = ss = []);
          for (var l = 0; l < a.length; l++) {
            var r = a[l];
            o.indexOf(r) === -1 && o.push(r);
          }
        }
      }
      BL !== null && BL(e, t);
    };
    var Ol = Ga(null);
    function Vp() {
      var e = Ol.current;
      return e !== null ? e : de.pooledCache;
    }
    function Mi(e, t) {
      t === null ? xe(Ol, Ol.current) : xe(Ol, t.pool);
    }
    function Ry() {
      var e = Vp();
      return e === null ? null : { parent: Re._currentValue, pool: e };
    }
    var hu = Error(A(460)),
      qp = Error(A(474)),
      Tf = Error(A(542)),
      Wi = { then: function () {} };
    function EL(e) {
      return (e = e.status), e === "fulfilled" || e === "rejected";
    }
    function Py(e, t, a) {
      switch (
        ((a = e[a]),
        a === void 0 ? e.push(t) : a !== t && (t.then(ka, ka), (t = a)),
        t.status)
      ) {
        case "fulfilled":
          return t.value;
        case "rejected":
          throw (
            ((e = t.reason),
            PL(e),
            e === void 0 && !("reason" in t) ? Error(A(600)) : e)
          );
        default:
          if (typeof t.status == "string") t.then(ka, ka);
          else {
            if (((e = de), e !== null && 100 < e.shellSuspendCounter))
              throw Error(A(482));
            (e = t),
              (e.status = "pending"),
              e.then(
                function (o) {
                  if (t.status === "pending") {
                    var l = t;
                    (l.status = "fulfilled"), (l.value = o);
                  }
                },
                function (o) {
                  if (t.status === "pending") {
                    var l = t;
                    (l.status = "rejected"), (l.reason = o);
                  }
                }
              );
          }
          switch (t.status) {
            case "fulfilled":
              return t.value;
            case "rejected":
              throw ((e = t.reason), PL(e), e);
          }
          throw ((Vl = t), hu);
      }
    }
    function Ml(e) {
      try {
        var t = e._init;
        return t(e._payload);
      } catch (a) {
        throw a !== null && typeof a == "object" && typeof a.then == "function"
          ? ((Vl = a), hu)
          : a;
      }
    }
    var Vl = null;
    function RL() {
      if (Vl === null) throw Error(A(459));
      var e = Vl;
      return (Vl = null), e;
    }
    function PL(e) {
      if (e === hu || e === Tf) throw Error(A(483));
    }
    var Kr = null,
      Ms = 0;
    function fi(e) {
      var t = Ms;
      return (Ms += 1), Kr === null && (Kr = []), Py(Kr, e, t);
    }
    function Bo(e, t) {
      (t = t.props.ref), (e.ref = t !== void 0 ? t : null);
    }
    function di(e, t) {
      throw t.$$typeof === $b
        ? Error(A(525))
        : ((e = Object.prototype.toString.call(t)),
          Error(
            A(
              31,
              e === "[object Object]"
                ? "object with keys {" + Object.keys(t).join(", ") + "}"
                : e
            )
          ));
    }
    function Oy(e) {
      function t(h, p) {
        if (e) {
          var g = h.deletions;
          g === null ? ((h.deletions = [p]), (h.flags |= 16)) : g.push(p);
        }
      }
      function a(h, p) {
        if (!e) return null;
        for (; p !== null; ) t(h, p), (p = p.sibling);
        return null;
      }
      function o(h) {
        for (var p = new Map(); h !== null; )
          h.key === null ? p.set(h.index, h) : p.set(h.key, h), (h = h.sibling);
        return p;
      }
      function l(h, p) {
        return (h = ro(h, p)), (h.index = 0), (h.sibling = null), h;
      }
      function r(h, p, g) {
        return (
          (h.index = g),
          e
            ? ((g = h.alternate),
              g !== null
                ? ((g = g.index), g < p ? ((h.flags |= 2), p) : g)
                : ((h.flags |= 134217730), p))
            : ((h.flags |= 1048576), p)
        );
      }
      function u(h) {
        return e && h.alternate === null && (h.flags |= 134217730), h;
      }
      function s(h, p, g, y) {
        return p === null || p.tag !== 6
          ? ((p = Gc(g, h.mode, y)), (p.return = h), p)
          : ((p = l(p, g)), (p.return = h), p);
      }
      function n(h, p, g, y) {
        var I = g.type;
        return I === Pr
          ? ((h = d(h, p, g.props.children, y, g.key)), Bo(h, g), h)
          : p !== null &&
            (p.elementType === I ||
              (typeof I == "object" &&
                I !== null &&
                I.$$typeof === Po &&
                Ml(I) === p.type))
          ? ((p = l(p, g.props)), Bo(p, g), (p.return = h), p)
          : ((p = bi(g.type, g.key, g.props, null, h.mode, y)),
            Bo(p, g),
            (p.return = h),
            p);
      }
      function i(h, p, g, y) {
        return p === null ||
          p.tag !== 4 ||
          p.stateNode.containerInfo !== g.containerInfo ||
          p.stateNode.implementation !== g.implementation
          ? ((p = _c(g, h.mode, y)), (p.return = h), p)
          : ((p = l(p, g.children || [])), (p.return = h), p);
      }
      function d(h, p, g, y, I) {
        return p === null || p.tag !== 7
          ? ((p = Pl(g, h.mode, y, I)), (p.return = h), p)
          : ((p = l(p, g)), (p.return = h), p);
      }
      function c(h, p, g) {
        if (
          (typeof p == "string" && p !== "") ||
          typeof p == "number" ||
          typeof p == "bigint"
        )
          return (p = Gc("" + p, h.mode, g)), (p.return = h), p;
        if (typeof p == "object" && p !== null) {
          switch (p.$$typeof) {
            case ti:
              return (
                (g = bi(p.type, p.key, p.props, null, h.mode, g)),
                Bo(g, p),
                (g.return = h),
                g
              );
            case ls:
              return (p = _c(p, h.mode, g)), (p.return = h), p;
            case Po:
              return (p = Ml(p)), c(h, p, g);
          }
          if (rs(p) || Ju(p))
            return (p = Pl(p, h.mode, g, null)), (p.return = h), p;
          if (typeof p.then == "function") return c(h, fi(p), g);
          if (p.$$typeof === qa) return c(h, ii(h, p), g);
          di(h, p);
        }
        return null;
      }
      function f(h, p, g, y) {
        var I = p !== null ? p.key : null;
        if (
          (typeof g == "string" && g !== "") ||
          typeof g == "number" ||
          typeof g == "bigint"
        )
          return I !== null ? null : s(h, p, "" + g, y);
        if (typeof g == "object" && g !== null) {
          switch (g.$$typeof) {
            case ti:
              return g.key === I ? n(h, p, g, y) : null;
            case ls:
              return g.key === I ? i(h, p, g, y) : null;
            case Po:
              return (g = Ml(g)), f(h, p, g, y);
          }
          if (rs(g) || Ju(g)) return I !== null ? null : d(h, p, g, y, null);
          if (typeof g.then == "function") return f(h, p, fi(g), y);
          if (g.$$typeof === qa) return f(h, p, ii(h, g), y);
          di(h, g);
        }
        return null;
      }
      function m(h, p, g, y, I) {
        if (
          (typeof y == "string" && y !== "") ||
          typeof y == "number" ||
          typeof y == "bigint"
        )
          return (h = h.get(g) || null), s(p, h, "" + y, I);
        if (typeof y == "object" && y !== null) {
          switch (y.$$typeof) {
            case ti:
              return (
                (h = h.get(y.key === null ? g : y.key) || null), n(p, h, y, I)
              );
            case ls:
              return (
                (h = h.get(y.key === null ? g : y.key) || null), i(p, h, y, I)
              );
            case Po:
              return (y = Ml(y)), m(h, p, g, y, I);
          }
          if (rs(y) || Ju(y))
            return (h = h.get(g) || null), d(p, h, y, I, null);
          if (typeof y.then == "function") return m(h, p, g, fi(y), I);
          if (y.$$typeof === qa) return m(h, p, g, ii(p, y), I);
          di(p, y);
        }
        return null;
      }
      function S(h, p, g, y) {
        for (
          var I = null, b = null, C = p, v = (p = 0), D = null;
          C !== null && v < g.length;
          v++
        ) {
          C.index > v ? ((D = C), (C = null)) : (D = C.sibling);
          var T = f(h, C, g[v], y);
          if (T === null) {
            C === null && (C = D);
            break;
          }
          e && C && T.alternate === null && t(h, C),
            (p = r(T, p, v)),
            b === null ? (I = T) : (b.sibling = T),
            (b = T),
            (C = D);
        }
        if (v === g.length) return a(h, C), z && oo(h, v), I;
        if (C === null) {
          for (; v < g.length; v++)
            (C = c(h, g[v], y)),
              C !== null &&
                ((p = r(C, p, v)),
                b === null ? (I = C) : (b.sibling = C),
                (b = C));
          return z && oo(h, v), I;
        }
        for (C = o(C); v < g.length; v++)
          (D = m(C, h, v, g[v], y)),
            D !== null &&
              (e &&
                ((T = D.alternate),
                T !== null && C.delete(T.key === null ? v : T.key)),
              (p = r(D, p, v)),
              b === null ? (I = D) : (b.sibling = D),
              (b = D));
        return (
          e &&
            C.forEach(function (F) {
              return t(h, F);
            }),
          z && oo(h, v),
          I
        );
      }
      function x(h, p, g, y) {
        if (g == null) throw Error(A(151));
        for (
          var I = null, b = null, C = p, v = (p = 0), D = null, T = g.next();
          C !== null && !T.done;
          v++, T = g.next()
        ) {
          C.index > v ? ((D = C), (C = null)) : (D = C.sibling);
          var F = f(h, C, T.value, y);
          if (F === null) {
            C === null && (C = D);
            break;
          }
          e && C && F.alternate === null && t(h, C),
            (p = r(F, p, v)),
            b === null ? (I = F) : (b.sibling = F),
            (b = F),
            (C = D);
        }
        if (T.done) return a(h, C), z && oo(h, v), I;
        if (C === null) {
          for (; !T.done; v++, T = g.next())
            (T = c(h, T.value, y)),
              T !== null &&
                ((p = r(T, p, v)),
                b === null ? (I = T) : (b.sibling = T),
                (b = T));
          return z && oo(h, v), I;
        }
        for (C = o(C); !T.done; v++, T = g.next())
          (T = m(C, h, v, T.value, y)),
            T !== null &&
              (e &&
                ((D = T.alternate),
                D !== null && C.delete(D.key === null ? v : D.key)),
              (p = r(T, p, v)),
              b === null ? (I = T) : (b.sibling = T),
              (b = T));
        return (
          e &&
            C.forEach(function (X) {
              return t(h, X);
            }),
          z && oo(h, v),
          I
        );
      }
      function L(h, p, g, y) {
        if (
          (typeof g == "object" &&
            g !== null &&
            g.type === Pr &&
            g.key === null &&
            g.props.ref === void 0 &&
            (g = g.props.children),
          typeof g == "object" && g !== null)
        ) {
          switch (g.$$typeof) {
            case ti:
              e: {
                for (var I = g.key; p !== null; ) {
                  if (p.key === I) {
                    if (((I = g.type), I === Pr)) {
                      if (p.tag === 7) {
                        a(h, p.sibling),
                          (y = l(p, g.props.children)),
                          Bo(y, g),
                          (y.return = h),
                          (h = y);
                        break e;
                      }
                    } else if (
                      p.elementType === I ||
                      (typeof I == "object" &&
                        I !== null &&
                        I.$$typeof === Po &&
                        Ml(I) === p.type)
                    ) {
                      a(h, p.sibling),
                        (y = l(p, g.props)),
                        Bo(y, g),
                        (y.return = h),
                        (h = y);
                      break e;
                    }
                    a(h, p);
                    break;
                  } else t(h, p);
                  p = p.sibling;
                }
                g.type === Pr
                  ? ((y = Pl(g.props.children, h.mode, y, g.key)),
                    Bo(y, g),
                    (y.return = h),
                    (h = y))
                  : ((y = bi(g.type, g.key, g.props, null, h.mode, y)),
                    Bo(y, g),
                    (y.return = h),
                    (h = y));
              }
              return u(h);
            case ls:
              e: {
                for (I = g.key; p !== null; ) {
                  if (p.key === I)
                    if (
                      p.tag === 4 &&
                      p.stateNode.containerInfo === g.containerInfo &&
                      p.stateNode.implementation === g.implementation
                    ) {
                      a(h, p.sibling),
                        (y = l(p, g.children || [])),
                        (y.return = h),
                        (h = y);
                      break e;
                    } else {
                      a(h, p);
                      break;
                    }
                  else t(h, p);
                  p = p.sibling;
                }
                (y = _c(g, h.mode, y)), (y.return = h), (h = y);
              }
              return u(h);
            case Po:
              return (g = Ml(g)), L(h, p, g, y);
          }
          if (rs(g)) return S(h, p, g, y);
          if (Ju(g)) {
            if (((I = Ju(g)), typeof I != "function")) throw Error(A(150));
            return (g = I.call(g)), x(h, p, g, y);
          }
          if (typeof g.then == "function") return L(h, p, fi(g), y);
          if (g.$$typeof === qa) return L(h, p, ii(h, g), y);
          di(h, g);
        }
        return (typeof g == "string" && g !== "") ||
          typeof g == "number" ||
          typeof g == "bigint"
          ? ((g = "" + g),
            p !== null && p.tag === 6
              ? (a(h, p.sibling), (y = l(p, g)), (y.return = h), (h = y))
              : (a(h, p), (y = Gc(g, h.mode, y)), (y.return = h), (h = y)),
            u(h))
          : a(h, p);
      }
      return function (h, p, g, y) {
        try {
          Ms = 0;
          var I = L(h, p, g, y);
          return (Kr = null), I;
        } catch (C) {
          if (C === hu || C === Tf) throw C;
          var b = At(29, C, null, h.mode);
          return (b.lanes = y), (b.return = h), b;
        }
      };
    }
    var Fl = Oy(!0),
      Vy = Oy(!1),
      Oo = !1;
    function kp(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function Em(e, t) {
      (e = e.updateQueue),
        t.updateQueue === e &&
          (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            callbacks: null,
          });
    }
    function _o(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function Xo(e, t, a) {
      var o = e.updateQueue;
      if (o === null) return null;
      if (((o = o.shared), (J & 2) !== 0)) {
        var l = o.pending;
        return (
          l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
          (o.pending = t),
          (t = Yi(e)),
          by(e, null, a),
          t
        );
      }
      return vf(e, o, t, a), Yi(e);
    }
    function ms(e, t, a) {
      if (
        ((t = t.updateQueue),
        t !== null && ((t = t.shared), (a & 4194048) !== 0))
      ) {
        var o = t.lanes;
        (o &= e.pendingLanes), (a |= o), (t.lanes = a), JS(e, a);
      }
    }
    function jc(e, t) {
      var a = e.updateQueue,
        o = e.alternate;
      if (o !== null && ((o = o.updateQueue), a === o)) {
        var l = null,
          r = null;
        if (((a = a.firstBaseUpdate), a !== null)) {
          do {
            var u = {
              lane: a.lane,
              tag: a.tag,
              payload: a.payload,
              callback: null,
              next: null,
            };
            r === null ? (l = r = u) : (r = r.next = u), (a = a.next);
          } while (a !== null);
          r === null ? (l = r = t) : (r = r.next = t);
        } else l = r = t;
        (a = {
          baseState: o.baseState,
          firstBaseUpdate: l,
          lastBaseUpdate: r,
          shared: o.shared,
          callbacks: o.callbacks,
        }),
          (e.updateQueue = a);
        return;
      }
      (e = a.lastBaseUpdate),
        e === null ? (a.firstBaseUpdate = t) : (e.next = t),
        (a.lastBaseUpdate = t);
    }
    var Rm = !1;
    function ps() {
      if (Rm) {
        var e = Yr;
        if (e !== null) throw e;
      }
    }
    function hs(e, t, a, o) {
      Rm = !1;
      var l = e.updateQueue;
      Oo = !1;
      var r = l.firstBaseUpdate,
        u = l.lastBaseUpdate,
        s = l.shared.pending;
      if (s !== null) {
        l.shared.pending = null;
        var n = s,
          i = n.next;
        (n.next = null), u === null ? (r = i) : (u.next = i), (u = n);
        var d = e.alternate;
        d !== null &&
          ((d = d.updateQueue),
          (s = d.lastBaseUpdate),
          s !== u &&
            (s === null ? (d.firstBaseUpdate = i) : (s.next = i),
            (d.lastBaseUpdate = n)));
      }
      if (r !== null) {
        var c = l.baseState;
        (u = 0), (d = i = n = null), (s = r);
        do {
          var f = s.lane & -536870913,
            m = f !== s.lane;
          if (m ? (j & f) === f : (o & f) === f) {
            f !== 0 && f === zl && (Rm = !0),
              d !== null &&
                (d = d.next =
                  {
                    lane: 0,
                    tag: s.tag,
                    payload: s.payload,
                    callback: null,
                    next: null,
                  });
            e: {
              var S = e,
                x = s;
              f = t;
              var L = a;
              switch (x.tag) {
                case 1:
                  if (((S = x.payload), typeof S == "function")) {
                    c = S.call(L, c, f);
                    break e;
                  }
                  c = S;
                  break e;
                case 3:
                  S.flags = (S.flags & -65537) | 128;
                case 0:
                  if (
                    ((S = x.payload),
                    (f = typeof S == "function" ? S.call(L, c, f) : S),
                    f == null)
                  )
                    break e;
                  c = ce({}, c, f);
                  break e;
                case 2:
                  Oo = !0;
              }
            }
            (f = s.callback),
              f !== null &&
                ((e.flags |= 64),
                m && (e.flags |= 8192),
                (m = l.callbacks),
                m === null ? (l.callbacks = [f]) : m.push(f));
          } else
            (m = {
              lane: f,
              tag: s.tag,
              payload: s.payload,
              callback: s.callback,
              next: null,
            }),
              d === null ? ((i = d = m), (n = c)) : (d = d.next = m),
              (u |= f);
          if (((s = s.next), s === null)) {
            if (((s = l.shared.pending), s === null)) break;
            (m = s),
              (s = m.next),
              (m.next = null),
              (l.lastBaseUpdate = m),
              (l.shared.pending = null);
          }
        } while (!0);
        d === null && (n = c),
          (l.baseState = n),
          (l.firstBaseUpdate = i),
          (l.lastBaseUpdate = d),
          r === null && (l.shared.lanes = 0),
          (al |= u),
          (e.lanes = u),
          (e.memoizedState = c);
      }
    }
    function qy(e, t) {
      if (typeof e != "function") throw Error(A(191, e));
      e.call(t);
    }
    function ky(e, t) {
      var a = e.callbacks;
      if (a !== null)
        for (e.callbacks = null, e = 0; e < a.length; e++) qy(a[e], t);
    }
    var el = Ga(null),
      Ji = Ga(0);
    function OL(e, t) {
      (e = mo), xe(Ji, e), xe(el, t), (mo = e | t.baseLanes);
    }
    function Pm() {
      xe(Ji, mo), xe(el, el.current);
    }
    function Up() {
      (mo = Ji.current), ot(el), ot(Ji);
    }
    var ut = Ga(null),
      ft = null;
    function jo(e) {
      var t = e.alternate;
      xe(lt, lt.current & 1),
        xe(ut, e),
        ft === null &&
          (t === null || el.current !== null || t.memoizedState !== null) &&
          (ft = e);
    }
    function Om(e) {
      xe(lt, lt.current), xe(ut, e), ft === null && (ft = e);
    }
    function Uy(e) {
      e.tag === 22
        ? (xe(lt, lt.current), xe(ut, e), ft === null && (ft = e))
        : Yo();
    }
    function Yo() {
      xe(lt, lt.current), xe(ut, ut.current);
    }
    function Vt(e) {
      ot(ut), ft === e && (ft = null), ot(lt);
    }
    var lt = Ga(0);
    function ws(e, t) {
      xe(ut, ut.current), xe(lt, t);
    }
    function Hp(e) {
      ot(lt), ot(ut), ft === e && (ft = null);
    }
    function $i(e) {
      for (var t = e; t !== null; ) {
        if (t.tag === 13) {
          var a = t.memoizedState;
          if (a !== null && ((a = a.dehydrated), a === null || pp(a) || ch(a)))
            return t;
        } else if (
          t.tag === 19 &&
          t.memoizedProps.revealOrder !== "independent"
        ) {
          if ((t.flags & 128) !== 0) return t;
        } else if (t.child !== null) {
          (t.child.return = t), (t = t.child);
          continue;
        }
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return null;
          t = t.return;
        }
        (t.sibling.return = t.return), (t = t.sibling);
      }
      return null;
    }
    var io = 0,
      H = null,
      ie = null,
      Ee = null,
      ef = !1,
      Zr = !1,
      Nl = !1,
      tf = 0,
      Bs = 0,
      Qr = null,
      y1 = 0;
    function be() {
      throw Error(A(321));
    }
    function zp(e, t) {
      if (t === null) return !1;
      for (var a = 0; a < t.length && a < e.length; a++)
        if (!Nt(e[a], t[a])) return !1;
      return !0;
    }
    function Fp(e, t, a, o, l, r) {
      return (
        (io = r),
        (H = t),
        (t.memoizedState = null),
        (t.updateQueue = null),
        (t.lanes = 0),
        (V.H = e === null || e.memoizedState === null ? hC : gC),
        (Nl = !1),
        (r = a(o, l)),
        (Nl = !1),
        Zr && (r = zy(t, a, o, l)),
        Hy(e),
        r
      );
    }
    function Hy(e) {
      V.H = af;
      var t = ie !== null && ie.next !== null;
      if (((io = 0), (Ee = ie = H = null), (ef = !1), (Bs = 0), (Qr = null), t))
        throw Error(A(300));
      e === null ||
        Pe ||
        ((e = e.dependencies), e !== null && Qi(e) && (Pe = !0));
    }
    function zy(e, t, a, o) {
      H = e;
      var l = 0;
      do {
        if ((Zr && (Qr = null), (Bs = 0), (Zr = !1), 25 <= l))
          throw Error(A(301));
        if (((l += 1), (Ee = ie = null), e.updateQueue != null)) {
          var r = e.updateQueue;
          (r.lastEffect = null),
            (r.events = null),
            (r.stores = null),
            r.memoCache != null && (r.memoCache.index = 0);
        }
        (V.H = M1), (r = t(a, o));
      } while (Zr);
      return r;
    }
    function C1() {
      var e = V.H,
        t = e.useState()[0];
      return (
        (t = typeof t.then == "function" ? Xs(t) : t),
        (e = e.useState()[0]),
        (ie !== null ? ie.memoizedState : null) !== e && (H.flags |= 1024),
        t
      );
    }
    function Np() {
      var e = tf !== 0;
      return (tf = 0), e;
    }
    function Gp(e, t, a) {
      (t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~a);
    }
    function _p(e) {
      if (ef) {
        for (e = e.memoizedState; e !== null; ) {
          var t = e.queue;
          t !== null && (t.pending = null), (e = e.next);
        }
        ef = !1;
      }
      (io = 0), (Ee = ie = H = null), (Zr = !1), (Bs = tf = 0), (Qr = null);
    }
    function xt() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return Ee === null ? (H.memoizedState = Ee = e) : (Ee = Ee.next = e), Ee;
    }
    function Be() {
      if (ie === null) {
        var e = H.alternate;
        e = e !== null ? e.memoizedState : null;
      } else e = ie.next;
      var t = Ee === null ? H.memoizedState : Ee.next;
      if (t !== null) (Ee = t), (ie = e);
      else {
        if (e === null)
          throw H.alternate === null ? Error(A(467)) : Error(A(310));
        (ie = e),
          (e = {
            memoizedState: ie.memoizedState,
            baseState: ie.baseState,
            baseQueue: ie.baseQueue,
            queue: ie.queue,
            next: null,
          }),
          Ee === null ? (H.memoizedState = Ee = e) : (Ee = Ee.next = e);
      }
      return Ee;
    }
    function bf() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function Xs(e) {
      var t = Bs;
      return (
        (Bs += 1),
        Qr === null && (Qr = []),
        (e = Py(Qr, e, t)),
        (t = H),
        (Ee === null ? t.memoizedState : Ee.next) === null &&
          ((t = t.alternate),
          (V.H = t === null || t.memoizedState === null ? hC : gC)),
        e
      );
    }
    function Df(e) {
      if (e !== null && typeof e == "object") {
        if (typeof e.then == "function") return Xs(e);
        if (e.$$typeof === aD) return;
        if (e.$$typeof === qa) return at(e);
      }
      throw Error(A(438, String(e)));
    }
    function Xp(e) {
      var t = null,
        a = H.updateQueue;
      if ((a !== null && (t = a.memoCache), t == null)) {
        var o = H.alternate;
        o !== null &&
          ((o = o.updateQueue),
          o !== null &&
            ((o = o.memoCache),
            o != null &&
              (t = {
                data: o.data.map(function (l) {
                  return l.slice();
                }),
                index: 0,
              })));
      }
      if (
        (t == null && (t = { data: [], index: 0 }),
        a === null && ((a = bf()), (H.updateQueue = a)),
        (a.memoCache = t),
        (a = t.data[t.index]),
        a === void 0)
      )
        for (a = t.data[t.index] = Array(e), o = 0; o < e; o++) a[o] = tD;
      return t.index++, a;
    }
    function fo(e, t) {
      return typeof t == "function" ? t(e) : t;
    }
    function wi(e) {
      var t = Be();
      return jp(t, ie, e);
    }
    function jp(e, t, a) {
      var o = e.queue;
      if (o === null) throw Error(A(311));
      o.lastRenderedReducer = a;
      var l = e.baseQueue,
        r = o.pending;
      if (r !== null) {
        if (l !== null) {
          var u = l.next;
          (l.next = r.next), (r.next = u);
        }
        (t.baseQueue = l = r), (o.pending = null);
      }
      if (((r = e.baseState), l === null)) e.memoizedState = r;
      else {
        t = l.next;
        var s = (u = null),
          n = null,
          i = t,
          d = !1;
        do {
          var c = i.lane & -536870913;
          if (c !== i.lane ? (j & c) === c : (io & c) === c) {
            var f = i.revertLane;
            if (f === 0)
              n !== null &&
                (n = n.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: i.action,
                    hasEagerState: i.hasEagerState,
                    eagerState: i.eagerState,
                    next: null,
                  }),
                c === zl && (d = !0);
            else if ((io & f) === f) {
              (i = i.next), f === zl && (d = !0);
              continue;
            } else
              (c = {
                lane: 0,
                revertLane: i.revertLane,
                gesture: null,
                action: i.action,
                hasEagerState: i.hasEagerState,
                eagerState: i.eagerState,
                next: null,
              }),
                n === null ? ((s = n = c), (u = r)) : (n = n.next = c),
                (H.lanes |= f),
                (al |= f);
            (c = i.action),
              Nl && a(r, c),
              (r = i.hasEagerState ? i.eagerState : a(r, c));
          } else
            (f = {
              lane: c,
              revertLane: i.revertLane,
              gesture: i.gesture,
              action: i.action,
              hasEagerState: i.hasEagerState,
              eagerState: i.eagerState,
              next: null,
            }),
              n === null ? ((s = n = f), (u = r)) : (n = n.next = f),
              (H.lanes |= c),
              (al |= c);
          i = i.next;
        } while (i !== null && i !== t);
        if (
          (n === null ? (u = r) : (n.next = s),
          !Nt(r, e.memoizedState) && ((Pe = !0), d && ((a = Yr), a !== null)))
        )
          throw a;
        (e.memoizedState = r),
          (e.baseState = u),
          (e.baseQueue = n),
          (o.lastRenderedState = r);
      }
      return l === null && (o.lanes = 0), [e.memoizedState, o.dispatch];
    }
    function Yc(e) {
      var t = Be(),
        a = t.queue;
      if (a === null) throw Error(A(311));
      a.lastRenderedReducer = e;
      var o = a.dispatch,
        l = a.pending,
        r = t.memoizedState;
      if (l !== null) {
        a.pending = null;
        var u = (l = l.next);
        do (r = e(r, u.action)), (u = u.next);
        while (u !== l);
        Nt(r, t.memoizedState) || (Pe = !0),
          (t.memoizedState = r),
          t.baseQueue === null && (t.baseState = r),
          (a.lastRenderedState = r);
      }
      return [r, o];
    }
    function Fy(e, t, a) {
      var o = H,
        l = Be(),
        r = z;
      if (r) {
        if (a === void 0) throw Error(A(407));
        a = a();
      } else a = t();
      var u = !Nt((ie || l).memoizedState, a);
      if (
        (u && ((l.memoizedState = a), (Pe = !0)),
        (l = l.queue),
        Yp(_y.bind(null, o, l, e), [e]),
        (e =
          l.getSnapshot !== t ||
          u ||
          (Ee !== null && (Ee.memoizedState.tag & 1) !== 0)),
        ou(e ? 9 : 8, { destroy: void 0 }, Gy.bind(null, o, l, a, t), null),
        e)
      ) {
        if (((o.flags |= 2048), de === null)) throw Error(A(349));
        r || (io & 127) !== 0 || Ny(o, t, a);
      }
      return a;
    }
    function Ny(e, t, a) {
      (e.flags |= 16384),
        (e = { getSnapshot: t, value: a }),
        (t = H.updateQueue),
        t === null
          ? ((t = bf()), (H.updateQueue = t), (t.stores = [e]))
          : ((a = t.stores), a === null ? (t.stores = [e]) : a.push(e));
    }
    function Gy(e, t, a, o) {
      (t.value = a), (t.getSnapshot = o), Xy(t) && jy(e);
    }
    function _y(e, t, a) {
      return a(function () {
        Xy(t) && jy(e);
      });
    }
    function Xy(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var a = t();
        return !Nt(e, a);
      } catch {
        return !0;
      }
    }
    function jy(e) {
      var t = Kl(e, 2);
      t !== null && Tt(t, e, 2);
    }
    function Vm(e) {
      var t = xt();
      if (typeof e == "function") {
        var a = e;
        if (((e = a()), Nl)) {
          qo(!0);
          try {
            a();
          } finally {
            qo(!1);
          }
        }
      }
      return (
        (t.memoizedState = t.baseState = e),
        (t.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: fo,
          lastRenderedState: e,
        }),
        t
      );
    }
    function Yy(e, t, a, o) {
      return (e.baseState = a), jp(e, ie, typeof o == "function" ? o : fo);
    }
    function I1(e, t, a, o, l) {
      if (wf(e)) throw Error(A(485));
      if (((e = t.action), e !== null)) {
        var r = {
          payload: l,
          action: e,
          next: null,
          isTransition: !0,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function (u) {
            r.listeners.push(u);
          },
        };
        V.T !== null ? a(!0) : (r.isTransition = !1),
          o(r),
          (a = t.pending),
          a === null
            ? ((r.next = t.pending = r), Ky(t, r))
            : ((r.next = a.next), (t.pending = a.next = r));
      }
    }
    function Ky(e, t) {
      var a = t.action,
        o = t.payload,
        l = e.state;
      if (t.isTransition) {
        var r = V.T,
          u = {};
        (u.types = r !== null ? r.types : null), (V.T = u);
        try {
          var s = a(l, o),
            n = V.S;
          n !== null && n(u, s), VL(e, t, s);
        } catch (i) {
          qm(e, t, i);
        } finally {
          r !== null && u.types !== null && (r.types = u.types), (V.T = r);
        }
      } else
        try {
          (r = a(l, o)), VL(e, t, r);
        } catch (i) {
          qm(e, t, i);
        }
    }
    function VL(e, t, a) {
      a !== null && typeof a == "object" && typeof a.then == "function"
        ? a.then(
            function (o) {
              qL(e, t, o);
            },
            function (o) {
              return qm(e, t, o);
            }
          )
        : qL(e, t, a);
    }
    function qL(e, t, a) {
      (t.status = "fulfilled"),
        (t.value = a),
        Zy(t),
        (e.state = a),
        (t = e.pending),
        t !== null &&
          ((a = t.next),
          a === t
            ? (e.pending = null)
            : ((a = a.next), (t.next = a), Ky(e, a)));
    }
    function qm(e, t, a) {
      var o = e.pending;
      if (((e.pending = null), o !== null)) {
        o = o.next;
        do (t.status = "rejected"), (t.reason = a), Zy(t), (t = t.next);
        while (t !== o);
      }
      e.action = null;
    }
    function Zy(e) {
      e = e.listeners;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
    function Qy(e, t) {
      return t;
    }
    function kL(e, t) {
      if (z) {
        var a = de.formState;
        if (a !== null) {
          e: {
            var o = H;
            if (z) {
              if (ge) {
                t: {
                  for (var l = ge, r = la; l.nodeType !== 8; ) {
                    if (!r) {
                      l = null;
                      break t;
                    }
                    if (((l = ra(l.nextSibling)), l === null)) {
                      l = null;
                      break t;
                    }
                  }
                  (r = l.data), (l = r === "F!" || r === "F" ? l : null);
                }
                if (l) {
                  (ge = ra(l.nextSibling)), (o = l.data === "F!");
                  break e;
                }
              }
              $o(o);
            }
            o = !1;
          }
          o && (t = a[0]);
        }
      }
      return (
        (a = xt()),
        (a.memoizedState = a.baseState = t),
        (o = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Qy,
          lastRenderedState: t,
        }),
        (a.queue = o),
        (a = cC.bind(null, H, o)),
        (o.dispatch = a),
        (o = Vm(!1)),
        (r = Wp.bind(null, H, !1, o.queue)),
        (o = xt()),
        (l = { state: t, dispatch: null, action: e, pending: null }),
        (o.queue = l),
        (a = I1.bind(null, H, l, r, a)),
        (l.dispatch = a),
        (o.memoizedState = e),
        [t, a, !1]
      );
    }
    function UL(e) {
      var t = Be();
      return Wy(t, ie, e);
    }
    function Wy(e, t, a) {
      if (
        ((t = jp(e, t, Qy)[0]),
        (e = wi(fo)[0]),
        typeof t == "object" && t !== null && typeof t.then == "function")
      )
        try {
          var o = Xs(t);
        } catch (u) {
          throw u === hu ? Tf : u;
        }
      else o = t;
      t = Be();
      var l = t.queue,
        r = l.dispatch;
      return (
        a !== t.memoizedState &&
          ((H.flags |= 2048),
          ou(9, { destroy: void 0 }, v1.bind(null, l, a), null)),
        [o, r, e]
      );
    }
    function v1(e, t) {
      e.action = t;
    }
    function HL(e) {
      var t = Be(),
        a = ie;
      if (a !== null) return Wy(t, a, e);
      Be(), (t = t.memoizedState), (a = Be());
      var o = a.queue.dispatch;
      return (a.memoizedState = e), [t, o, !1];
    }
    function ou(e, t, a, o) {
      return (
        (e = { tag: e, create: a, deps: o, inst: t, next: null }),
        (t = H.updateQueue),
        t === null && ((t = bf()), (H.updateQueue = t)),
        (a = t.lastEffect),
        a === null
          ? (t.lastEffect = e.next = e)
          : ((o = a.next), (a.next = e), (e.next = o), (t.lastEffect = e)),
        e
      );
    }
    function Jy() {
      return Be().memoizedState;
    }
    function Bi(e, t, a, o) {
      var l = xt();
      (H.flags |= e),
        (l.memoizedState = ou(
          1 | t,
          { destroy: void 0 },
          a,
          o === void 0 ? null : o
        ));
    }
    function Mf(e, t, a, o) {
      var l = Be();
      o = o === void 0 ? null : o;
      var r = l.memoizedState.inst;
      ie !== null && o !== null && zp(o, ie.memoizedState.deps)
        ? (l.memoizedState = ou(t, r, a, o))
        : ((H.flags |= e), (l.memoizedState = ou(1 | t, r, a, o)));
    }
    function zL(e, t) {
      Bi(8390656, 8, e, t);
    }
    function Yp(e, t) {
      Mf(2048, 8, e, t);
    }
    function A1(e) {
      H.flags |= 4;
      var t = H.updateQueue;
      if (t === null) (t = bf()), (H.updateQueue = t), (t.events = [e]);
      else {
        var a = t.events;
        a === null ? (t.events = [e]) : a.push(e);
      }
    }
    function $y(e) {
      var t = Be().memoizedState;
      return (
        A1({ ref: t, nextImpl: e }),
        function () {
          if ((J & 2) !== 0) throw Error(A(440));
          return t.impl.apply(void 0, arguments);
        }
      );
    }
    function eC(e, t) {
      return Mf(4, 2, e, t);
    }
    function tC(e, t) {
      return Mf(4, 4, e, t);
    }
    function aC(e, t) {
      if (typeof t == "function") {
        e = e();
        var a = t(e);
        return function () {
          typeof a == "function" ? a() : t(null);
        };
      }
      if (t != null)
        return (
          (e = e()),
          (t.current = e),
          function () {
            t.current = null;
          }
        );
    }
    function oC(e, t, a) {
      (a = a != null ? a.concat([e]) : null), Mf(4, 4, aC.bind(null, t, e), a);
    }
    function Kp() {}
    function lC(e, t) {
      var a = Be();
      t = t === void 0 ? null : t;
      var o = a.memoizedState;
      return t !== null && zp(t, o[1]) ? o[0] : ((a.memoizedState = [e, t]), e);
    }
    function rC(e, t) {
      var a = Be();
      t = t === void 0 ? null : t;
      var o = a.memoizedState;
      if (t !== null && zp(t, o[1])) return o[0];
      if (((o = e()), Nl)) {
        qo(!0);
        try {
          e();
        } finally {
          qo(!1);
        }
      }
      return (a.memoizedState = [o, t]), o;
    }
    function Zp(e, t, a) {
      return a === void 0 || ((io & 1073741824) !== 0 && (j & 261930) === 0)
        ? (e.memoizedState = t)
        : ((e.memoizedState = a), (e = WC()), (H.lanes |= e), (al |= e), a);
    }
    function uC(e, t, a, o) {
      return Nt(a, t)
        ? a
        : el.current !== null
        ? ((e = Zp(e, a, o)), Nt(e, t) || (Pe = !0), e)
        : (io & 106) === 0 || ((io & 1073741824) !== 0 && (j & 261930) === 0)
        ? ((Pe = !0), (e.memoizedState = a))
        : ((e = WC()), (H.lanes |= e), (al |= e), t);
    }
    function sC(e, t, a, o, l) {
      var r = $.p;
      $.p = r !== 0 && 8 > r ? r : 8;
      var u = V.T,
        s = {};
      (s.types = u !== null ? u.types : null), (V.T = s), Wp(e, !1, t, a);
      try {
        var n = l(),
          i = V.S;
        if (
          (i !== null && i(s, n),
          n !== null && typeof n == "object" && typeof n.then == "function")
        ) {
          var d = S1(n, o);
          gs(e, t, d, Ft(e));
        } else gs(e, t, o, Ft(e));
      } catch (c) {
        gs(e, t, { then: function () {}, status: "rejected", reason: c }, Ft());
      } finally {
        ($.p = r),
          u !== null && s.types !== null && (u.types = s.types),
          (V.T = u);
      }
    }
    function T1() {}
    function km(e, t, a, o) {
      if (e.tag !== 5) throw Error(A(476));
      var l = nC(e).queue;
      sC(
        e,
        l,
        t,
        Rl,
        a === null
          ? T1
          : function () {
              return iC(e), a(o);
            }
      );
    }
    function nC(e) {
      var t = e.memoizedState;
      if (t !== null) return t;
      t = {
        memoizedState: Rl,
        baseState: Rl,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: fo,
          lastRenderedState: Rl,
        },
        next: null,
      };
      var a = {};
      return (
        (t.next = {
          memoizedState: a,
          baseState: a,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: fo,
            lastRenderedState: a,
          },
          next: null,
        }),
        (e.memoizedState = t),
        (e = e.alternate),
        e !== null && (e.memoizedState = t),
        t
      );
    }
    function iC(e) {
      var t = nC(e);
      t.next === null && (t = e.alternate.memoizedState),
        gs(e, t.next.queue, {}, Ft());
    }
    function Qp() {
      return at(fu);
    }
    function fC() {
      return Be().memoizedState;
    }
    function dC() {
      return Be().memoizedState;
    }
    function b1(e) {
      for (var t = e.return; t !== null; ) {
        switch (t.tag) {
          case 24:
          case 3:
            var a = Ft();
            e = _o(a);
            var o = Xo(t, e, a);
            o !== null && (Tt(o, t, a), ms(o, t, a)),
              (t = { cache: Op() }),
              (e.payload = t);
            return;
        }
        t = t.return;
      }
    }
    function D1(e, t, a) {
      var o = Ft();
      (a = {
        lane: o,
        revertLane: 0,
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        wf(e)
          ? mC(t, a)
          : ((a = Ep(e, t, a, o)), a !== null && (Tt(a, e, o), pC(a, t, o)));
    }
    function cC(e, t, a) {
      var o = Ft();
      gs(e, t, a, o);
    }
    function gs(e, t, a, o) {
      var l = {
        lane: o,
        revertLane: 0,
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (wf(e)) mC(t, l);
      else {
        var r = e.alternate;
        if (
          e.lanes === 0 &&
          (r === null || r.lanes === 0) &&
          ((r = t.lastRenderedReducer), r !== null)
        )
          try {
            var u = t.lastRenderedState,
              s = r(u, a);
            if (((l.hasEagerState = !0), (l.eagerState = s), Nt(s, u)))
              return vf(e, t, l, 0), de === null && If(), !1;
          } catch {}
        if (((a = Ep(e, t, l, o)), a !== null))
          return Tt(a, e, o), pC(a, t, o), !0;
      }
      return !1;
    }
    function Wp(e, t, a, o) {
      if (
        ((o = {
          lane: 2,
          revertLane: nh(),
          gesture: null,
          action: o,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        wf(e))
      ) {
        if (t) throw Error(A(479));
      } else (t = Ep(e, a, o, 2)), t !== null && Tt(t, e, 2);
    }
    function wf(e) {
      var t = e.alternate;
      return e === H || (t !== null && t === H);
    }
    function mC(e, t) {
      Zr = ef = !0;
      var a = e.pending;
      a === null ? (t.next = t) : ((t.next = a.next), (a.next = t)),
        (e.pending = t);
    }
    function pC(e, t, a) {
      if ((a & 4194048) !== 0) {
        var o = t.lanes;
        (o &= e.pendingLanes), (a |= o), (t.lanes = a), JS(e, a);
      }
    }
    var af = {
        readContext: at,
        use: Df,
        useCallback: be,
        useContext: be,
        useEffect: be,
        useImperativeHandle: be,
        useLayoutEffect: be,
        useInsertionEffect: be,
        useMemo: be,
        useReducer: be,
        useRef: be,
        useState: be,
        useDebugValue: be,
        useDeferredValue: be,
        useTransition: be,
        useSyncExternalStore: be,
        useId: be,
        useHostTransitionStatus: be,
        useFormState: be,
        useActionState: be,
        useOptimistic: be,
        useMemoCache: be,
        useCacheRefresh: be,
        useEffectEvent: be,
      },
      hC = {
        readContext: at,
        use: Df,
        useCallback: function (e, t) {
          return (xt().memoizedState = [e, t === void 0 ? null : t]), e;
        },
        useContext: at,
        useEffect: zL,
        useImperativeHandle: function (e, t, a) {
          (a = a != null ? a.concat([e]) : null),
            Bi(4194308, 4, aC.bind(null, t, e), a);
        },
        useLayoutEffect: function (e, t) {
          return Bi(4194308, 4, e, t);
        },
        useInsertionEffect: function (e, t) {
          Bi(4, 2, e, t);
        },
        useMemo: function (e, t) {
          var a = xt();
          t = t === void 0 ? null : t;
          var o = e();
          if (Nl) {
            qo(!0);
            try {
              e();
            } finally {
              qo(!1);
            }
          }
          return (a.memoizedState = [o, t]), o;
        },
        useReducer: function (e, t, a) {
          var o = xt();
          if (a !== void 0) {
            var l = a(t);
            if (Nl) {
              qo(!0);
              try {
                a(t);
              } finally {
                qo(!1);
              }
            }
          } else l = t;
          return (
            (o.memoizedState = o.baseState = l),
            (e = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: e,
              lastRenderedState: l,
            }),
            (o.queue = e),
            (e = e.dispatch = D1.bind(null, H, e)),
            [o.memoizedState, e]
          );
        },
        useRef: function (e) {
          var t = xt();
          return (e = { current: e }), (t.memoizedState = e);
        },
        useState: function (e) {
          e = Vm(e);
          var t = e.queue,
            a = cC.bind(null, H, t);
          return (t.dispatch = a), [e.memoizedState, a];
        },
        useDebugValue: Kp,
        useDeferredValue: function (e, t) {
          var a = xt();
          return Zp(a, e, t);
        },
        useTransition: function () {
          var e = Vm(!1);
          return (
            (e = sC.bind(null, H, e.queue, !0, !1)),
            (xt().memoizedState = e),
            [!1, e]
          );
        },
        useSyncExternalStore: function (e, t, a) {
          var o = H,
            l = xt();
          if (z) {
            if (a === void 0) throw Error(A(407));
            a = a();
          } else {
            if (((a = t()), de === null)) throw Error(A(349));
            (j & 127) !== 0 || Ny(o, t, a);
          }
          l.memoizedState = a;
          var r = { value: a, getSnapshot: t };
          return (
            (l.queue = r),
            zL(_y.bind(null, o, r, e), [e]),
            (o.flags |= 2048),
            ou(9, { destroy: void 0 }, Gy.bind(null, o, r, a, t), null),
            a
          );
        },
        useId: function () {
          var e = xt(),
            t = de.identifierPrefix;
          if (z) {
            var a = Ha,
              o = Ua;
            (a = (o & ~(1 << (32 - zt(o) - 1))).toString(32) + a),
              (t = "_" + t + "R_" + a),
              (a = tf++),
              0 < a && (t += "H" + a.toString(32)),
              (t += "_");
          } else (a = y1++), (t = "_" + t + "r_" + a.toString(32) + "_");
          return (e.memoizedState = t);
        },
        useHostTransitionStatus: Qp,
        useFormState: kL,
        useActionState: kL,
        useOptimistic: function (e) {
          var t = xt();
          t.memoizedState = t.baseState = e;
          var a = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (t.queue = a),
            (t = Wp.bind(null, H, !0, a)),
            (a.dispatch = t),
            [e, t]
          );
        },
        useMemoCache: Xp,
        useCacheRefresh: function () {
          return (xt().memoizedState = b1.bind(null, H));
        },
        useEffectEvent: function (e) {
          var t = xt(),
            a = { impl: e };
          return (
            (t.memoizedState = a),
            function () {
              if ((J & 2) !== 0) throw Error(A(440));
              return a.impl.apply(void 0, arguments);
            }
          );
        },
      },
      gC = {
        readContext: at,
        use: Df,
        useCallback: lC,
        useContext: at,
        useEffect: Yp,
        useImperativeHandle: oC,
        useInsertionEffect: eC,
        useLayoutEffect: tC,
        useMemo: rC,
        useReducer: wi,
        useRef: Jy,
        useState: function () {
          return wi(fo);
        },
        useDebugValue: Kp,
        useDeferredValue: function (e, t) {
          var a = Be();
          return uC(a, ie.memoizedState, e, t);
        },
        useTransition: function () {
          var e = wi(fo)[0],
            t = Be().memoizedState;
          return [typeof e == "boolean" ? e : Xs(e), t];
        },
        useSyncExternalStore: Fy,
        useId: fC,
        useHostTransitionStatus: Qp,
        useFormState: UL,
        useActionState: UL,
        useOptimistic: function (e, t) {
          var a = Be();
          return Yy(a, ie, e, t);
        },
        useMemoCache: Xp,
        useCacheRefresh: dC,
        useEffectEvent: $y,
      },
      M1 = {
        readContext: at,
        use: Df,
        useCallback: lC,
        useContext: at,
        useEffect: Yp,
        useImperativeHandle: oC,
        useInsertionEffect: eC,
        useLayoutEffect: tC,
        useMemo: rC,
        useReducer: Yc,
        useRef: Jy,
        useState: function () {
          return Yc(fo);
        },
        useDebugValue: Kp,
        useDeferredValue: function (e, t) {
          var a = Be();
          return ie === null ? Zp(a, e, t) : uC(a, ie.memoizedState, e, t);
        },
        useTransition: function () {
          var e = Yc(fo)[0],
            t = Be().memoizedState;
          return [typeof e == "boolean" ? e : Xs(e), t];
        },
        useSyncExternalStore: Fy,
        useId: fC,
        useHostTransitionStatus: Qp,
        useFormState: HL,
        useActionState: HL,
        useOptimistic: function (e, t) {
          var a = Be();
          return ie !== null
            ? Yy(a, ie, e, t)
            : ((a.baseState = e), [e, a.queue.dispatch]);
        },
        useMemoCache: Xp,
        useCacheRefresh: dC,
        useEffectEvent: $y,
      };
    function Kc(e, t, a, o) {
      (t = e.memoizedState),
        (a = a(o, t)),
        (a = a == null ? t : ce({}, t, a)),
        (e.memoizedState = a),
        e.lanes === 0 && (e.updateQueue.baseState = a);
    }
    var Um = {
      enqueueSetState: function (e, t, a) {
        e = e._reactInternals;
        var o = Ft(),
          l = _o(o);
        (l.payload = t),
          a != null && (l.callback = a),
          (t = Xo(e, l, o)),
          t !== null && (Tt(t, e, o), ms(t, e, o));
      },
      enqueueReplaceState: function (e, t, a) {
        e = e._reactInternals;
        var o = Ft(),
          l = _o(o);
        (l.tag = 1),
          (l.payload = t),
          a != null && (l.callback = a),
          (t = Xo(e, l, o)),
          t !== null && (Tt(t, e, o), ms(t, e, o));
      },
      enqueueForceUpdate: function (e, t) {
        e = e._reactInternals;
        var a = Ft(),
          o = _o(a);
        (o.tag = 2),
          t != null && (o.callback = t),
          (t = Xo(e, o, a)),
          t !== null && (Tt(t, e, a), ms(t, e, a));
      },
    };
    function FL(e, t, a, o, l, r, u) {
      return (
        (e = e.stateNode),
        typeof e.shouldComponentUpdate == "function"
          ? e.shouldComponentUpdate(o, r, u)
          : t.prototype && t.prototype.isPureReactComponent
          ? !Ts(a, o) || !Ts(l, r)
          : !0
      );
    }
    function NL(e, t, a, o) {
      (e = t.state),
        typeof t.componentWillReceiveProps == "function" &&
          t.componentWillReceiveProps(a, o),
        typeof t.UNSAFE_componentWillReceiveProps == "function" &&
          t.UNSAFE_componentWillReceiveProps(a, o),
        t.state !== e && Um.enqueueReplaceState(t, t.state, null);
    }
    function Gl(e, t) {
      var a = t;
      if ("ref" in t) {
        a = {};
        for (var o in t) o !== "ref" && (a[o] = t[o]);
      }
      if ((e = e.defaultProps)) {
        a === t && (a = ce({}, a));
        for (var l in e) a[l] === void 0 && (a[l] = e[l]);
      }
      return a;
    }
    function xC(e) {
      ji(e);
    }
    function LC(e) {
      console.error(e);
    }
    function SC(e) {
      ji(e);
    }
    function of(e, t) {
      try {
        var a = e.onUncaughtError;
        a(t.value, { componentStack: t.stack });
      } catch (o) {
        setTimeout(function () {
          throw o;
        });
      }
    }
    function GL(e, t, a) {
      try {
        var o = e.onCaughtError;
        o(a.value, {
          componentStack: a.stack,
          errorBoundary: t.tag === 1 ? t.stateNode : null,
        });
      } catch (l) {
        setTimeout(function () {
          throw l;
        });
      }
    }
    function Hm(e, t, a) {
      return (
        (a = _o(a)),
        (a.tag = 3),
        (a.payload = { element: null }),
        (a.callback = function () {
          of(e, t);
        }),
        a
      );
    }
    function yC(e) {
      return (e = _o(e)), (e.tag = 3), e;
    }
    function CC(e, t, a, o) {
      var l = a.type.getDerivedStateFromError;
      if (typeof l == "function") {
        var r = o.value;
        (e.payload = function () {
          return l(r);
        }),
          (e.callback = function () {
            GL(t, a, o);
          });
      }
      var u = a.stateNode;
      u !== null &&
        typeof u.componentDidCatch == "function" &&
        (e.callback = function () {
          GL(t, a, o),
            typeof l != "function" &&
              (Ko === null ? (Ko = new Set([this])) : Ko.add(this));
          var s = o.stack;
          this.componentDidCatch(o.value, {
            componentStack: s !== null ? s : "",
          });
        });
    }
    function w1(e, t, a, o, l) {
      if (
        ((a.flags |= 32768),
        o !== null && typeof o == "object" && typeof o.then == "function")
      ) {
        if (
          ((t = a.alternate),
          t !== null && Ul(t, a, l, !0),
          (a = ut.current),
          a !== null)
        ) {
          switch (a.tag) {
            case 31:
            case 13:
            case 19:
              return (
                ft === null
                  ? cf()
                  : a.alternate === null && De === 0 && (De = 3),
                (a.flags &= -257),
                (a.flags |= 65536),
                (a.lanes = l),
                o === Wi
                  ? (a.flags |= 16384)
                  : ((t = a.updateQueue),
                    t === null ? (a.updateQueue = new Set([o])) : t.add(o),
                    tm(e, o, l)),
                !1
              );
            case 22:
              return (
                (a.flags |= 65536),
                o === Wi
                  ? (a.flags |= 16384)
                  : ((t = a.updateQueue),
                    t === null
                      ? ((t = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([o]),
                        }),
                        (a.updateQueue = t))
                      : ((a = t.retryQueue),
                        a === null ? (t.retryQueue = new Set([o])) : a.add(o)),
                    tm(e, o, l)),
                !1
              );
          }
          throw Error(A(435, a.tag));
        }
        return tm(e, o, l), cf(), !1;
      }
      if (z)
        return (
          (t = ut.current),
          t !== null
            ? ((t.flags & 65536) === 0 && (t.flags |= 256),
              (t.flags |= 65536),
              (t.lanes = l),
              o !== Dm && ((e = Error(A(422), { cause: o })), Ds(oa(e, a))))
            : (o !== Dm && ((t = Error(A(423), { cause: o })), Ds(oa(t, a))),
              (e = e.current.alternate),
              (e.flags |= 65536),
              (l &= -l),
              (e.lanes |= l),
              (o = oa(o, a)),
              (l = Hm(e.stateNode, o, l)),
              jc(e, l),
              De !== 4 && (De = 2)),
          !1
        );
      var r = Error(A(520), { cause: o });
      if (
        ((r = oa(r, a)),
        ys === null ? (ys = [r]) : ys.push(r),
        De !== 4 && (De = 2),
        t === null)
      )
        return !0;
      (o = oa(o, a)), (a = t);
      do {
        switch (a.tag) {
          case 3:
            return (
              (a.flags |= 65536),
              (e = l & -l),
              (a.lanes |= e),
              (e = Hm(a.stateNode, o, e)),
              jc(a, e),
              !1
            );
          case 1:
            if (
              ((t = a.type),
              (r = a.stateNode),
              (a.flags & 128) === 0 &&
                (typeof t.getDerivedStateFromError == "function" ||
                  (r !== null &&
                    typeof r.componentDidCatch == "function" &&
                    (Ko === null || !Ko.has(r)))))
            )
              return (
                (a.flags |= 65536),
                (l &= -l),
                (a.lanes |= l),
                (l = yC(l)),
                CC(l, e, a, o),
                jc(a, l),
                !1
              );
            break;
          case 22:
            if (a.memoizedState !== null) return (a.flags |= 65536), !1;
        }
        a = a.return;
      } while (a !== null);
      return !1;
    }
    var Jp = Error(A(461)),
      Pe = !1;
    function Ue(e, t, a, o) {
      t.child = e === null ? Vy(t, null, a, o) : Fl(t, e.child, a, o);
    }
    function _L(e, t, a, o, l) {
      a = a.render;
      var r = t.ref;
      if ("ref" in o) {
        var u = {};
        for (var s in o) s !== "ref" && (u[s] = o[s]);
      } else u = o;
      return (
        Hl(t),
        (o = Fp(e, t, a, u, r, l)),
        (s = Np()),
        e !== null && !Pe
          ? (Gp(e, t, l), co(e, t, l))
          : (z && s && Af(t), (t.flags |= 1), Ue(e, t, o, l), t.child)
      );
    }
    function XL(e, t, a, o, l) {
      if (e === null) {
        var r = a.type;
        return typeof r == "function" &&
          !Rp(r) &&
          r.defaultProps === void 0 &&
          a.compare === null
          ? ((t.tag = 15), (t.type = r), IC(e, t, r, o, l))
          : ((e = bi(a.type, null, o, t, t.mode, l)),
            (e.ref = t.ref),
            (e.return = t),
            (t.child = e));
      }
      if (((r = e.child), !eh(e, l))) {
        var u = r.memoizedProps;
        if (
          ((a = a.compare),
          (a = a !== null ? a : Ts),
          a(u, o) && e.ref === t.ref)
        )
          return co(e, t, l);
      }
      return (
        (t.flags |= 1),
        (e = ro(r, o)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e)
      );
    }
    function IC(e, t, a, o, l) {
      if (e !== null) {
        var r = e.memoizedProps;
        if (Ts(r, o) && e.ref === t.ref)
          if (((Pe = !1), (t.pendingProps = o = r), eh(e, l)))
            (e.flags & 131072) !== 0 && (Pe = !0);
          else return (t.lanes = e.lanes), co(e, t, l);
      }
      return zm(e, t, a, o, l);
    }
    function vC(e, t, a, o) {
      var l = o.children,
        r = e !== null ? e.memoizedState : null;
      if (
        (e === null &&
          t.stateNode === null &&
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        o.mode === "hidden")
      ) {
        if ((t.flags & 128) !== 0) {
          if (((r = r !== null ? r.baseLanes | a : a), e !== null)) {
            for (o = t.child = e.child, l = 0; o !== null; )
              (l = l | o.lanes | o.childLanes), (o = o.sibling);
            o = l & ~r;
          } else (o = 0), (t.child = null);
          return jL(e, t, r, a, o);
        }
        if ((a & 536870912) !== 0)
          (t.memoizedState = { baseLanes: 0, cachePool: null }),
            e !== null && Mi(t, r !== null ? r.cachePool : null),
            r !== null ? OL(t, r) : Pm(),
            Uy(t);
        else
          return (
            (o = t.lanes = 536870912),
            jL(e, t, r !== null ? r.baseLanes | a : a, a, o)
          );
      } else
        r !== null
          ? (Mi(t, r.cachePool), OL(t, r), Yo(), (t.memoizedState = null))
          : (e !== null && Mi(t, null), Pm(), Yo());
      return Ue(e, t, l, a), t.child;
    }
    function xs(e, t) {
      return (
        (e !== null && e.tag === 22) ||
          t.stateNode !== null ||
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        t.sibling
      );
    }
    function jL(e, t, a, o, l) {
      var r = Vp();
      return (
        (r = r === null ? null : { parent: Re._currentValue, pool: r }),
        (t.memoizedState = { baseLanes: a, cachePool: r }),
        e !== null && Mi(t, null),
        Pm(),
        Uy(t),
        e !== null && Ul(e, t, o, !0),
        (t.childLanes = l),
        null
      );
    }
    function Ei(e, t) {
      return (
        (t = Bf({ mode: t.mode, children: t.children }, e.mode)),
        (t.ref = e.ref),
        (e.child = t),
        (t.return = e),
        t
      );
    }
    function YL(e, t, a) {
      return (
        Fl(t, e.child, null, a),
        (e = Ei(t, t.pendingProps)),
        (e.flags |= 2),
        Vt(t),
        (t.memoizedState = null),
        e
      );
    }
    function B1(e, t, a) {
      var o = t.pendingProps,
        l = (t.flags & 128) !== 0;
      if (((t.flags &= -129), e === null)) {
        if (z) {
          if (o.mode === "hidden")
            return (
              (e = Ei(t, o)),
              (t.lanes = 536870912),
              (e.memoizedState = { baseLanes: 0, cachePool: null }),
              xs(null, e)
            );
          if (
            (Om(t),
            (e = ge)
              ? ((e = vI(e, la)),
                (e = e !== null && e.data === "&" ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: Jo !== null ? { id: Ua, overflow: Ha } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (a = My(e)),
                  (a.return = t),
                  (t.child = a),
                  (We = t),
                  (ge = null)))
              : (e = null),
            e === null)
          )
            throw $o(t);
          return (t.lanes = 536870912), null;
        }
        return Ei(t, o);
      }
      var r = e.memoizedState;
      if (r !== null) {
        var u = r.dehydrated;
        if ((Om(t), l))
          if (t.flags & 256) (t.flags &= -257), (t = YL(e, t, a));
          else if (t.memoizedState !== null)
            (t.child = e.child), (t.flags |= 128), (t = null);
          else throw Error(A(558));
        else if (
          (Pe || Ul(e, t, a, !1), (l = (a & e.childLanes) !== 0), Pe || l)
        ) {
          if (el.current === null) {
            if (
              ((o = de),
              o !== null && ((u = $S(o, a)), u !== 0 && u !== r.retryLane))
            )
              throw ((r.retryLane = u), Kl(e, u), Tt(o, e, u), Jp);
            cf();
          }
          t = YL(e, t, a);
        } else
          (e = r.treeContext),
            (ge = ra(u.nextSibling)),
            (We = t),
            (z = !0),
            (Go = null),
            (la = !1),
            e !== null && By(t, e),
            (t = Ei(t, o)),
            (t.flags |= 134221824);
        return t;
      }
      return (
        (e = ro(e.child, { mode: o.mode, children: o.children })),
        (e.ref = t.ref),
        (t.child = e),
        (e.return = t),
        e
      );
    }
    function wr(e, t) {
      var a = t.ref;
      if (a === null) e !== null && e.ref !== null && (t.flags |= 4194816);
      else {
        if (typeof a != "function" && typeof a != "object") throw Error(A(284));
        (e === null || e.ref !== a) && (t.flags |= 4194816);
      }
    }
    function zm(e, t, a, o, l) {
      return (
        Hl(t),
        (a = Fp(e, t, a, o, void 0, l)),
        (o = Np()),
        e !== null && !Pe
          ? (Gp(e, t, l), co(e, t, l))
          : (z && o && Af(t), (t.flags |= 1), Ue(e, t, a, l), t.child)
      );
    }
    function KL(e, t, a, o, l, r) {
      return (
        Hl(t),
        (t.updateQueue = null),
        (a = zy(t, o, a, l)),
        Hy(e),
        (o = Np()),
        e !== null && !Pe
          ? (Gp(e, t, r), co(e, t, r))
          : (z && o && Af(t), (t.flags |= 1), Ue(e, t, a, r), t.child)
      );
    }
    function ZL(e, t, a, o, l) {
      if ((Hl(t), t.stateNode === null)) {
        var r = zr,
          u = a.contextType;
        typeof u == "object" && u !== null && (r = at(u)),
          (r = new a(o, r)),
          (t.memoizedState =
            r.state !== null && r.state !== void 0 ? r.state : null),
          (r.updater = Um),
          (t.stateNode = r),
          (r._reactInternals = t),
          (r = t.stateNode),
          (r.props = o),
          (r.state = t.memoizedState),
          (r.refs = {}),
          kp(t),
          (u = a.contextType),
          (r.context = typeof u == "object" && u !== null ? at(u) : zr),
          (r.state = t.memoizedState),
          (u = a.getDerivedStateFromProps),
          typeof u == "function" &&
            (Kc(t, a, u, o), (r.state = t.memoizedState)),
          typeof a.getDerivedStateFromProps == "function" ||
            typeof r.getSnapshotBeforeUpdate == "function" ||
            (typeof r.UNSAFE_componentWillMount != "function" &&
              typeof r.componentWillMount != "function") ||
            ((u = r.state),
            typeof r.componentWillMount == "function" && r.componentWillMount(),
            typeof r.UNSAFE_componentWillMount == "function" &&
              r.UNSAFE_componentWillMount(),
            u !== r.state && Um.enqueueReplaceState(r, r.state, null),
            hs(t, o, r, l),
            ps(),
            (r.state = t.memoizedState)),
          typeof r.componentDidMount == "function" && (t.flags |= 4194308),
          (o = !0);
      } else if (e === null) {
        r = t.stateNode;
        var s = t.memoizedProps,
          n = Gl(a, s);
        r.props = n;
        var i = r.context,
          d = a.contextType;
        (u = zr), typeof d == "object" && d !== null && (u = at(d));
        var c = a.getDerivedStateFromProps;
        (d =
          typeof c == "function" ||
          typeof r.getSnapshotBeforeUpdate == "function"),
          (s = t.pendingProps !== s),
          d ||
            (typeof r.UNSAFE_componentWillReceiveProps != "function" &&
              typeof r.componentWillReceiveProps != "function") ||
            ((s || i !== u) && NL(t, r, o, u)),
          (Oo = !1);
        var f = t.memoizedState;
        (r.state = f),
          hs(t, o, r, l),
          ps(),
          (i = t.memoizedState),
          s || f !== i || Oo
            ? (typeof c == "function" &&
                (Kc(t, a, c, o), (i = t.memoizedState)),
              (n = Oo || FL(t, a, n, o, f, i, u))
                ? (d ||
                    (typeof r.UNSAFE_componentWillMount != "function" &&
                      typeof r.componentWillMount != "function") ||
                    (typeof r.componentWillMount == "function" &&
                      r.componentWillMount(),
                    typeof r.UNSAFE_componentWillMount == "function" &&
                      r.UNSAFE_componentWillMount()),
                  typeof r.componentDidMount == "function" &&
                    (t.flags |= 4194308))
                : (typeof r.componentDidMount == "function" &&
                    (t.flags |= 4194308),
                  (t.memoizedProps = o),
                  (t.memoizedState = i)),
              (r.props = o),
              (r.state = i),
              (r.context = u),
              (o = n))
            : (typeof r.componentDidMount == "function" && (t.flags |= 4194308),
              (o = !1));
      } else {
        (r = t.stateNode),
          Em(e, t),
          (u = t.memoizedProps),
          (d = Gl(a, u)),
          (r.props = d),
          (c = t.pendingProps),
          (f = r.context),
          (i = a.contextType),
          (n = zr),
          typeof i == "object" && i !== null && (n = at(i)),
          (s = a.getDerivedStateFromProps),
          (i =
            typeof s == "function" ||
            typeof r.getSnapshotBeforeUpdate == "function") ||
            (typeof r.UNSAFE_componentWillReceiveProps != "function" &&
              typeof r.componentWillReceiveProps != "function") ||
            ((u !== c || f !== n) && NL(t, r, o, n)),
          (Oo = !1),
          (f = t.memoizedState),
          (r.state = f),
          hs(t, o, r, l),
          ps();
        var m = t.memoizedState;
        u !== c ||
        f !== m ||
        Oo ||
        (e !== null && e.dependencies !== null && Qi(e.dependencies))
          ? (typeof s == "function" && (Kc(t, a, s, o), (m = t.memoizedState)),
            (d =
              Oo ||
              FL(t, a, d, o, f, m, n) ||
              (e !== null && e.dependencies !== null && Qi(e.dependencies)))
              ? (i ||
                  (typeof r.UNSAFE_componentWillUpdate != "function" &&
                    typeof r.componentWillUpdate != "function") ||
                  (typeof r.componentWillUpdate == "function" &&
                    r.componentWillUpdate(o, m, n),
                  typeof r.UNSAFE_componentWillUpdate == "function" &&
                    r.UNSAFE_componentWillUpdate(o, m, n)),
                typeof r.componentDidUpdate == "function" && (t.flags |= 4),
                typeof r.getSnapshotBeforeUpdate == "function" &&
                  (t.flags |= 1024))
              : (typeof r.componentDidUpdate != "function" ||
                  (u === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 4),
                typeof r.getSnapshotBeforeUpdate != "function" ||
                  (u === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 1024),
                (t.memoizedProps = o),
                (t.memoizedState = m)),
            (r.props = o),
            (r.state = m),
            (r.context = n),
            (o = d))
          : (typeof r.componentDidUpdate != "function" ||
              (u === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 4),
            typeof r.getSnapshotBeforeUpdate != "function" ||
              (u === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 1024),
            (o = !1));
      }
      return (
        (r = o),
        wr(e, t),
        (o = (t.flags & 128) !== 0),
        r || o
          ? ((r = t.stateNode),
            (a =
              o && typeof a.getDerivedStateFromError != "function"
                ? null
                : r.render()),
            (t.flags |= 1),
            e !== null && o
              ? ((t.child = Fl(t, e.child, null, l)),
                (t.child = Fl(t, null, a, l)))
              : Ue(e, t, a, l),
            (t.memoizedState = r.state),
            (e = t.child))
          : (e = co(e, t, l)),
        e
      );
    }
    function QL(e, t, a, o) {
      return kl(), (t.flags |= 256), Ue(e, t, a, o), t.child;
    }
    var Fm = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function Nm(e) {
      return { baseLanes: e, cachePool: Ry() };
    }
    function Gm(e, t, a) {
      return (e = e !== null ? e.childLanes & ~a : 0), t && (e |= kt), e;
    }
    function AC(e, t, a) {
      var o = t.pendingProps,
        l = !1,
        r = (t.flags & 128) !== 0,
        u;
      if (
        ((u = r) ||
          (u =
            e !== null && e.memoizedState === null
              ? !1
              : (lt.current & 2) !== 0),
        u && ((l = !0), (t.flags &= -129)),
        (u = (t.flags & 32) !== 0),
        (t.flags &= -33),
        e === null)
      ) {
        if (z) {
          if (
            (l ? jo(t) : Yo(),
            (e = ge)
              ? ((e = vI(e, la)),
                (e = e !== null && e.data !== "&" ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: Jo !== null ? { id: Ua, overflow: Ha } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (a = My(e)),
                  (a.return = t),
                  (t.child = a),
                  (We = t),
                  (ge = null)))
              : (e = null),
            e === null)
          )
            throw $o(t);
          return ch(e) ? (t.lanes = 32) : (t.lanes = 536870912), null;
        }
        return (
          (r = o.children),
          (o = o.fallback),
          l
            ? (Yo(),
              (l = t.mode),
              (r = Bf({ mode: "hidden", children: r }, l)),
              (o = Pl(o, l, a, null)),
              (r.return = t),
              (o.return = t),
              (r.sibling = o),
              (t.child = r),
              (o = t.child),
              (o.memoizedState = Nm(a)),
              (o.childLanes = Gm(e, u, a)),
              (t.memoizedState = Fm),
              xs(null, o))
            : (jo(t), $p(t, r))
        );
      }
      var s = e.memoizedState;
      if (s !== null) {
        var n = s.dehydrated;
        if (n !== null) return E1(e, t, r, u, o, n, s, a);
      }
      return l
        ? (Yo(),
          (l = o.fallback),
          (r = t.mode),
          (s = e.child),
          (n = s.sibling),
          (o = ro(s, { mode: "hidden", children: o.children })),
          (o.subtreeFlags = s.subtreeFlags & 1206910976),
          n !== null
            ? (l = ro(n, l))
            : ((l = Pl(l, r, a, null)), (l.flags |= 2)),
          (l.return = t),
          (o.return = t),
          (o.sibling = l),
          (t.child = o),
          xs(null, o),
          (o = t.child),
          (l = e.child.memoizedState),
          l === null
            ? (l = Nm(a))
            : ((r = l.cachePool),
              r !== null
                ? ((s = Re._currentValue),
                  (r = r.parent !== s ? { parent: s, pool: s } : r))
                : (r = Ry()),
              (l = { baseLanes: l.baseLanes | a, cachePool: r })),
          (o.memoizedState = l),
          (o.childLanes = Gm(e, u, a)),
          (t.memoizedState = Fm),
          xs(e.child, o))
        : (jo(t),
          (a = e.child),
          (e = a.sibling),
          (a = ro(a, { mode: "visible", children: o.children })),
          (a.return = t),
          (a.sibling = null),
          e !== null &&
            ((u = t.deletions),
            u === null ? ((t.deletions = [e]), (t.flags |= 16)) : u.push(e)),
          (t.child = a),
          (t.memoizedState = null),
          a);
    }
    function $p(e, t) {
      return (
        (t = Bf({ mode: "visible", children: t }, e.mode)),
        (t.return = e),
        (e.child = t)
      );
    }
    function Bf(e, t) {
      return (e = At(22, e, null, t)), (e.lanes = 0), e;
    }
    function ci(e, t, a) {
      return (
        Fl(t, e.child, null, a),
        (e = $p(t, t.pendingProps.children)),
        (e.flags |= 2),
        (t.memoizedState = null),
        e
      );
    }
    function E1(e, t, a, o, l, r, u, s) {
      if (a)
        return t.flags & 256
          ? (jo(t), (t.flags &= -257), ci(e, t, s))
          : t.memoizedState !== null
          ? (Yo(), (t.child = e.child), (t.flags |= 128), null)
          : (Yo(),
            (r = l.fallback),
            (u = t.mode),
            (l = Bf({ mode: "visible", children: l.children }, u)),
            (r = Pl(r, u, s, null)),
            (r.flags |= 2),
            (l.return = t),
            (r.return = t),
            (l.sibling = r),
            (t.child = l),
            Fl(t, e.child, null, s),
            (l = t.child),
            (l.memoizedState = Nm(s)),
            (l.childLanes = Gm(e, o, s)),
            (t.memoizedState = Fm),
            xs(null, l));
      if ((jo(t), ch(r))) {
        if (((o = r.nextSibling && r.nextSibling.dataset), o)) var n = o.dgst;
        return (
          (o = n),
          o !== "" &&
            ((l = Error(A(419))),
            (l.stack = ""),
            (l.digest = o),
            Ds({ value: l, source: null, stack: null })),
          ci(e, t, s)
        );
      }
      if ((Pe || Ul(e, t, s, !1), (o = (s & e.childLanes) !== 0), Pe || o)) {
        if (el.current !== null) return ci(e, t, s);
        if (
          ((o = de),
          o !== null && ((l = $S(o, s)), l !== 0 && l !== u.retryLane))
        )
          throw ((u.retryLane = l), Kl(e, l), Tt(o, e, l), Jp);
        return pp(r) || cf(), ci(e, t, s);
      }
      return pp(r)
        ? ((t.flags |= 192), (t.child = e.child), null)
        : ((e = u.treeContext),
          (ge = ra(r.nextSibling)),
          (We = t),
          (z = !0),
          (Go = null),
          (la = !1),
          e !== null && By(t, e),
          (t = $p(t, l.children)),
          (t.flags |= 134221824),
          t);
    }
    function WL(e, t, a) {
      e.lanes |= t;
      var o = e.alternate;
      o !== null && (o.lanes |= t), Di(e.return, t, a);
    }
    function JL(e) {
      for (var t = null; e !== null; ) {
        var a = e.alternate;
        a !== null && $i(a) === null && (t = e), (e = e.sibling);
      }
      return t;
    }
    function mi(e, t, a, o, l, r) {
      var u = e.memoizedState;
      u === null
        ? (e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: o,
            tail: a,
            tailMode: l,
            treeForkCount: r,
          })
        : ((u.isBackwards = t),
          (u.rendering = null),
          (u.renderingStartTime = 0),
          (u.last = o),
          (u.tail = a),
          (u.tailMode = l),
          (u.treeForkCount = r));
    }
    function Zc(e) {
      var t = e.child;
      for (e.child = null; t !== null; ) {
        var a = t.sibling;
        (t.sibling = e.child), (e.child = t), (t = a);
      }
    }
    function _m(e, t, a) {
      var o = t.pendingProps,
        l = o.revealOrder,
        r = o.tail;
      o = o.children;
      var u = lt.current;
      if (t.flags & 128) return ws(t, u), null;
      var s = (u & 2) !== 0;
      if (
        (s ? ((u = (u & 1) | 2), (t.flags |= 128)) : (u &= 1),
        ws(t, u),
        l === "backwards" && e !== null
          ? (Zc(e), Ue(e, t, o, a), Zc(e))
          : Ue(e, t, o, a),
        (o = z ? bs : 0),
        !s && e !== null && (e.flags & 128) !== 0)
      )
        e: for (e = t.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && WL(e, a, t);
          else if (e.tag === 19) WL(e, a, t);
          else if (e.child !== null) {
            (e.child.return = e), (e = e.child);
            continue;
          }
          if (e === t) break e;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) break e;
            e = e.return;
          }
          (e.sibling.return = e.return), (e = e.sibling);
        }
      switch (l) {
        case "backwards":
          (a = JL(t.child)),
            a === null
              ? ((l = t.child), (t.child = null))
              : ((l = a.sibling), (a.sibling = null), Zc(t)),
            mi(t, !0, l, null, r, o);
          break;
        case "unstable_legacy-backwards":
          for (a = null, l = t.child, t.child = null; l !== null; ) {
            if (((e = l.alternate), e !== null && $i(e) === null)) {
              t.child = l;
              break;
            }
            (e = l.sibling), (l.sibling = a), (a = l), (l = e);
          }
          mi(t, !0, a, null, r, o);
          break;
        case "together":
          mi(t, !1, null, null, void 0, o);
          break;
        case "independent":
          t.memoizedState = null;
          break;
        default:
          (a = JL(t.child)),
            a === null
              ? ((l = t.child), (t.child = null))
              : ((l = a.sibling), (a.sibling = null)),
            mi(t, !1, l, a, r, o);
      }
      return t.child;
    }
    function $L(e, t, a) {
      var o = t.pendingProps;
      return Uo(t, t.type, o.value), Ue(e, t, o.children, a), t.child;
    }
    function co(e, t, a) {
      if (
        (e !== null && (t.dependencies = e.dependencies),
        (al |= t.lanes),
        (a & t.childLanes) === 0)
      )
        if (e !== null) {
          if ((Ul(e, t, a, !1), (a & t.childLanes) === 0)) return null;
        } else return null;
      if (e !== null && t.child !== e.child) throw Error(A(153));
      if (t.child !== null) {
        for (
          e = t.child, a = ro(e, e.pendingProps), t.child = a, a.return = t;
          e.sibling !== null;

        )
          (e = e.sibling),
            (a = a.sibling = ro(e, e.pendingProps)),
            (a.return = t);
        a.sibling = null;
      }
      return t.child;
    }
    function eh(e, t) {
      return (e.lanes & t) !== 0
        ? !0
        : ((e = e.dependencies), !!(e !== null && Qi(e)));
    }
    function R1(e, t, a) {
      switch (t.tag) {
        case 3:
          Ni(t, t.stateNode.containerInfo),
            Uo(t, Re, e.memoizedState.cache),
            kl();
          break;
        case 27:
        case 5:
          xm(t);
          break;
        case 4:
          Ni(t, t.stateNode.containerInfo);
          break;
        case 10:
          Uo(t, t.type, t.memoizedProps.value);
          break;
        case 31:
          if (t.memoizedState !== null) return (t.flags |= 128), Om(t), null;
          break;
        case 13:
          var o = t.memoizedState;
          if (o !== null) {
            if (o.dehydrated !== null) return jo(t), (t.flags |= 128), null;
            o = Ul(e, t, a, !1);
            var l = t.child.childLanes;
            return o || (a & l) !== 0
              ? AC(e, t, a)
              : (jo(t), (e = co(e, t, a)), e !== null ? e.sibling : null);
          }
          jo(t);
          break;
        case 19:
          if (t.flags & 128) return _m(e, t, a);
          if (
            ((l = (e.flags & 128) !== 0),
            (o = (a & t.childLanes) !== 0),
            o || (Ul(e, t, a, !1), (o = (a & t.childLanes) !== 0)),
            l)
          ) {
            if (o) return _m(e, t, a);
            t.flags |= 128;
          }
          if (
            ((l = t.memoizedState),
            l !== null &&
              ((l.rendering = null), (l.tail = null), (l.lastEffect = null)),
            ws(t, lt.current),
            o)
          )
            break;
          return null;
        case 22:
          return (t.lanes = 0), vC(e, t, a, t.pendingProps);
        case 24:
          Uo(t, Re, e.memoizedState.cache);
      }
      return co(e, t, a);
    }
    function TC(e, t, a) {
      if (e !== null)
        if (e.memoizedProps !== t.pendingProps) Pe = !0;
        else {
          if (!eh(e, a) && (t.flags & 128) === 0) return (Pe = !1), R1(e, t, a);
          Pe = (e.flags & 131072) !== 0;
        }
      else (Pe = !1), z && (t.flags & 1048576) !== 0 && wy(t, bs, t.index);
      switch (((t.lanes = 0), t.tag)) {
        case 16:
          e: {
            var o = t.pendingProps;
            if (((e = Ml(t.elementType)), (t.type = e), typeof e == "function"))
              Rp(e)
                ? ((o = Gl(e, o)), (t.tag = 1), (t = ZL(null, t, e, o, a)))
                : ((t.tag = 0), (t = zm(null, t, e, o, a)));
            else {
              if (e != null) {
                var l = e.$$typeof;
                if (l === Sp) {
                  (t.tag = 11), (t = _L(null, t, e, o, a));
                  break e;
                } else if (l === yp) {
                  (t.tag = 14), (t = XL(null, t, e, o, a));
                  break e;
                } else if (l === qa) {
                  (t.tag = 10), (t.type = e), (t = $L(null, t, a));
                  break e;
                }
              }
              throw ((t = hm(e) || e), Error(A(306, t, "")));
            }
          }
          return t;
        case 0:
          return zm(e, t, t.type, t.pendingProps, a);
        case 1:
          return (o = t.type), (l = Gl(o, t.pendingProps)), ZL(e, t, o, l, a);
        case 3:
          e: {
            if ((Ni(t, t.stateNode.containerInfo), e === null))
              throw Error(A(387));
            o = t.pendingProps;
            var r = t.memoizedState;
            (l = r.element), Em(e, t), hs(t, o, null, a);
            var u = t.memoizedState;
            if (
              ((o = u.cache),
              Uo(t, Re, o),
              o !== r.cache && wm(t, [Re], a, !0),
              ps(),
              (o = u.element),
              r.isDehydrated)
            )
              if (
                ((r = { element: o, isDehydrated: !1, cache: u.cache }),
                (t.updateQueue.baseState = r),
                (t.memoizedState = r),
                t.flags & 256)
              ) {
                t = QL(e, t, o, a);
                break e;
              } else if (o !== l) {
                (l = oa(Error(A(424)), t)), Ds(l), (t = QL(e, t, o, a));
                break e;
              } else
                for (
                  e = t.stateNode.containerInfo,
                    e.nodeType === 9
                      ? (e = e.body)
                      : (e = e.nodeName === "HTML" ? e.ownerDocument.body : e),
                    ge = ra(e.firstChild),
                    We = t,
                    z = !0,
                    Go = null,
                    la = !0,
                    a = Vy(t, null, o, a),
                    t.child = a;
                  a;

                )
                  (a.flags = (a.flags & -3) | 134221824), (a = a.sibling);
            else {
              if ((kl(), o === l)) {
                t = co(e, t, a);
                break e;
              }
              Ue(e, t, o, a);
            }
            t = t.child;
          }
          return t;
        case 26:
          return (
            wr(e, t),
            e === null
              ? (a = bS(t.type, null, t.pendingProps, null))
                ? (t.memoizedState = a)
                : z || (t.stateNode = pI(t.type, t.pendingProps, No.current, t))
              : (t.memoizedState = bS(
                  t.type,
                  e.memoizedProps,
                  t.pendingProps,
                  e.memoizedState
                )),
            null
          );
        case 27:
          return (
            xm(t),
            e === null &&
              z &&
              ((o = t.stateNode = AI(t.type, t.pendingProps, No.current)),
              (We = t),
              (la = !0),
              (l = ge),
              ll(t.type) ? ((hp = l), (ge = ra(o.firstChild))) : (ge = l)),
            Ue(e, t, t.pendingProps.children, a),
            wr(e, t),
            e === null && (t.flags |= 4194304),
            t.child
          );
        case 5:
          return (
            e === null &&
              z &&
              ((l = o = ge) &&
                ((o = AM(o, t.type, t.pendingProps, la)),
                o !== null
                  ? ((t.stateNode = o),
                    (We = t),
                    (ge = ra(o.firstChild)),
                    (la = !1),
                    (l = !0))
                  : (l = !1)),
              l || $o(t)),
            xm(t),
            (l = t.type),
            (r = t.pendingProps),
            (u = e !== null ? e.memoizedProps : null),
            (o = r.children),
            dp(l, r) ? (o = null) : u !== null && dp(l, u) && (t.flags |= 32),
            t.memoizedState !== null &&
              ((l = Fp(e, t, C1, null, null, a)), (fu._currentValue = l)),
            wr(e, t),
            Ue(e, t, o, a),
            t.child
          );
        case 6:
          return (
            e === null &&
              z &&
              ((e = a = ge) &&
                ((a = TM(a, t.pendingProps, la)),
                a !== null
                  ? ((t.stateNode = a), (We = t), (ge = null), (e = !0))
                  : (e = !1)),
              e || $o(t)),
            null
          );
        case 13:
          return AC(e, t, a);
        case 4:
          return (
            Ni(t, t.stateNode.containerInfo),
            (o = t.pendingProps),
            e === null ? (t.child = Fl(t, null, o, a)) : Ue(e, t, o, a),
            t.child
          );
        case 11:
          return _L(e, t, t.type, t.pendingProps, a);
        case 7:
          return (o = t.pendingProps), wr(e, t), Ue(e, t, o, a), t.child;
        case 8:
          return Ue(e, t, t.pendingProps.children, a), t.child;
        case 12:
          return Ue(e, t, t.pendingProps.children, a), t.child;
        case 10:
          return $L(e, t, a);
        case 9:
          return (
            (l = t.type._context),
            (o = t.pendingProps.children),
            Hl(t),
            (l = at(l)),
            (o = o(l)),
            (t.flags |= 1),
            Ue(e, t, o, a),
            t.child
          );
        case 14:
          return XL(e, t, t.type, t.pendingProps, a);
        case 15:
          return IC(e, t, t.type, t.pendingProps, a);
        case 19:
          return _m(e, t, a);
        case 31:
          return B1(e, t, a);
        case 22:
          return vC(e, t, a, t.pendingProps);
        case 24:
          return (
            Hl(t),
            (o = at(Re)),
            e === null
              ? ((l = Vp()),
                l === null &&
                  ((l = de),
                  (r = Op()),
                  (l.pooledCache = r),
                  r.refCount++,
                  r !== null && (l.pooledCacheLanes |= a),
                  (l = r)),
                (t.memoizedState = { parent: o, cache: l }),
                kp(t),
                Uo(t, Re, l))
              : ((e.lanes & a) !== 0 && (Em(e, t), hs(t, null, null, a), ps()),
                (l = e.memoizedState),
                (r = t.memoizedState),
                l.parent !== o
                  ? ((l = { parent: o, cache: o }),
                    (t.memoizedState = l),
                    t.lanes === 0 &&
                      (t.memoizedState = t.updateQueue.baseState = l),
                    Uo(t, Re, o))
                  : ((o = r.cache),
                    Uo(t, Re, o),
                    o !== l.cache && wm(t, [Re], a, !0))),
            Ue(e, t, t.pendingProps.children, a),
            t.child
          );
        case 30:
          return (
            t.stateNode === null &&
              (t.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
            (o = t.pendingProps),
            o.name != null && o.name !== "auto"
              ? (t.flags |= e === null ? 18882560 : 18874368)
              : z && Af(t),
            e !== null && e.memoizedProps.name !== o.name
              ? (t.flags |= 4194816)
              : wr(e, t),
            Ue(e, t, o.children, a),
            t.child
          );
        case 29:
          throw t.pendingProps;
      }
      throw Error(A(156, t.tag));
    }
    function ao(e) {
      e.flags |= 4;
    }
    function Qc(e, t, a, o, l) {
      var r;
      if (
        ((r = (e.mode & 32) !== 0) &&
          (r =
            a === null
              ? wS(t, o)
              : wS(t, o) && (o.src !== a.src || o.srcSet !== a.srcSet)),
        r)
      ) {
        if (((e.flags |= 16777216), (l & 335544128) === l))
          if (e.stateNode.complete) e.flags |= 8192;
          else if (eI()) e.flags |= 8192;
          else throw ((Vl = Wi), qp);
      } else e.flags &= -16777217;
    }
    function eS(e, t) {
      if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
        e.flags &= -16777217;
      else if (((e.flags |= 16777216), !MI(t)))
        if (eI()) e.flags |= 8192;
        else throw ((Vl = Wi), qp);
    }
    function pi(e, t) {
      t !== null && (e.flags |= 4),
        e.flags & 16384 &&
          ((t = e.tag !== 22 ? QS() : 536870912), (e.lanes |= t), (lu |= t));
    }
    function es(e, t) {
      if (!z)
        switch (e.tailMode) {
          case "visible":
            break;
          case "collapsed":
            for (var a = e.tail, o = null; a !== null; )
              a.alternate !== null && (o = a), (a = a.sibling);
            o === null
              ? t || e.tail === null
                ? (e.tail = null)
                : (e.tail.sibling = null)
              : (o.sibling = null);
            break;
          default:
            for (t = e.tail, a = null; t !== null; )
              t.alternate !== null && (a = t), (t = t.sibling);
            a === null ? (e.tail = null) : (a.sibling = null);
        }
    }
    function he(e) {
      var t = e.alternate !== null && e.alternate.child === e.child,
        a = 0,
        o = 0;
      if (t)
        for (var l = e.child; l !== null; )
          (a |= l.lanes | l.childLanes),
            (o |= l.subtreeFlags & 1206910976),
            (o |= l.flags & 1206910976),
            (l.return = e),
            (l = l.sibling);
      else
        for (l = e.child; l !== null; )
          (a |= l.lanes | l.childLanes),
            (o |= l.subtreeFlags),
            (o |= l.flags),
            (l.return = e),
            (l = l.sibling);
      return (e.subtreeFlags |= o), (e.childLanes = a), t;
    }
    function P1(e, t, a) {
      var o = t.pendingProps;
      switch ((Pp(t), t.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return he(t), null;
        case 1:
          return he(t), null;
        case 3:
          return (
            (a = t.stateNode),
            (o = null),
            e !== null && (o = e.memoizedState.cache),
            t.memoizedState.cache !== o && (t.flags |= 2048),
            uo(Re),
            eu(),
            a.pendingContext &&
              ((a.context = a.pendingContext), (a.pendingContext = null)),
            (e === null || e.child === null) &&
              (Dr(t)
                ? ao(t)
                : e === null ||
                  (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                  ((t.flags |= 1024), Xc())),
            he(t),
            null
          );
        case 26:
          var l = t.type,
            r = t.memoizedState;
          return (
            e === null
              ? (ao(t),
                r !== null ? (he(t), eS(t, r)) : (he(t), Qc(t, l, null, o, a)))
              : r
              ? r !== e.memoizedState
                ? (ao(t), he(t), eS(t, r))
                : (he(t), (t.flags &= -16777217))
              : ((e = e.memoizedProps),
                e !== o && ao(t),
                he(t),
                Qc(t, l, e, o, a)),
            null
          );
        case 27:
          if (
            (Gi(t),
            (a = No.current),
            (l = t.type),
            e !== null && t.stateNode != null)
          )
            e.memoizedProps !== o && ao(t);
          else {
            if (!o) {
              if (t.stateNode === null) throw Error(A(166));
              return he(t), (t.subtreeFlags &= -33554433), null;
            }
            (e = za.current),
              Dr(t) ? DL(t, e) : ((e = AI(l, o, a)), (t.stateNode = e), ao(t));
          }
          return he(t), (t.subtreeFlags &= -33554433), null;
        case 5:
          if ((Gi(t), (l = t.type), e !== null && t.stateNode != null))
            e.memoizedProps !== o && ao(t);
          else {
            if (!o) {
              if (t.stateNode === null) throw Error(A(166));
              return he(t), (t.subtreeFlags &= -33554433), null;
            }
            if (((r = za.current), Dr(t))) DL(t, r);
            else {
              var u = Ps(No.current);
              switch (r) {
                case 1:
                  r = u.createElementNS("http://www.w3.org/2000/svg", l);
                  break;
                case 2:
                  r = u.createElementNS(
                    "http://www.w3.org/1998/Math/MathML",
                    l
                  );
                  break;
                default:
                  switch (l) {
                    case "svg":
                      r = u.createElementNS("http://www.w3.org/2000/svg", l);
                      break;
                    case "math":
                      r = u.createElementNS(
                        "http://www.w3.org/1998/Math/MathML",
                        l
                      );
                      break;
                    case "script":
                      (r = u.createElement("div")),
                        (r.innerHTML = "<script></script>"),
                        (r = r.removeChild(r.firstChild));
                      break;
                    case "select":
                      (r =
                        typeof o.is == "string"
                          ? u.createElement("select", { is: o.is })
                          : u.createElement("select")),
                        o.multiple
                          ? (r.multiple = !0)
                          : o.size && (r.size = o.size);
                      break;
                    default:
                      r =
                        typeof o.is == "string"
                          ? u.createElement(l, { is: o.is })
                          : u.createElement(l);
                  }
              }
              (r[tt] = t), (r[Dt] = o);
              e: for (u = t.child; u !== null; ) {
                if (u.tag === 5 || u.tag === 6) r.appendChild(u.stateNode);
                else if (u.tag !== 4 && u.tag !== 27 && u.child !== null) {
                  (u.child.return = u), (u = u.child);
                  continue;
                }
                if (u === t) break e;
                for (; u.sibling === null; ) {
                  if (u.return === null || u.return === t) break e;
                  u = u.return;
                }
                (u.sibling.return = u.return), (u = u.sibling);
              }
              t.stateNode = r;
              e: switch ((rt(r, l, o), l)) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  o = !!o.autoFocus;
                  break e;
                case "img":
                  o = !0;
                  break e;
                default:
                  o = !1;
              }
              o && ao(t);
            }
          }
          return (
            he(t),
            (t.subtreeFlags &= -33554433),
            Qc(
              t,
              t.type,
              e === null ? null : e.memoizedProps,
              t.pendingProps,
              a
            ),
            null
          );
        case 6:
          if (e && t.stateNode != null) e.memoizedProps !== o && ao(t);
          else {
            if (typeof o != "string" && t.stateNode === null)
              throw Error(A(166));
            if (((e = No.current), Dr(t))) {
              if (
                ((e = t.stateNode),
                (a = t.memoizedProps),
                (o = null),
                (l = We),
                l !== null)
              )
                switch (l.tag) {
                  case 27:
                  case 5:
                    o = l.memoizedProps;
                }
              (e[tt] = t),
                (e = !!(
                  e.nodeValue === a ||
                  (o !== null && o.suppressHydrationWarning === !0) ||
                  cI(e.nodeValue, a)
                )),
                e || $o(t, !0);
            } else
              (e = Ps(e).createTextNode(o)), (e[tt] = t), (t.stateNode = e);
          }
          return he(t), null;
        case 31:
          if (((a = t.memoizedState), e === null || e.memoizedState !== null)) {
            if (((o = Dr(t)), a !== null)) {
              if (e === null) {
                if (!o) throw Error(A(318));
                if (
                  ((e = t.memoizedState),
                  (e = e !== null ? e.dehydrated : null),
                  !e)
                )
                  throw Error(A(557));
                e[tt] = t;
              } else
                kl(),
                  (t.flags & 128) === 0 && (t.memoizedState = null),
                  (t.flags |= 4);
              he(t), (e = !1);
            } else
              (a = Xc()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = a),
                (e = !0);
            if (!e) return t.flags & 256 ? (Vt(t), t) : (Vt(t), null);
            if ((t.flags & 128) !== 0) throw Error(A(558));
          }
          return he(t), null;
        case 13:
          if (
            ((o = t.memoizedState),
            e === null ||
              (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
          ) {
            if (((l = Dr(t)), o !== null && o.dehydrated !== null)) {
              if (e === null) {
                if (!l) throw Error(A(318));
                if (
                  ((l = t.memoizedState),
                  (l = l !== null ? l.dehydrated : null),
                  !l)
                )
                  throw Error(A(317));
                l[tt] = t;
              } else
                kl(),
                  (t.flags & 128) === 0 && (t.memoizedState = null),
                  (t.flags |= 4);
              he(t), (l = !1);
            } else
              (l = Xc()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = l),
                (l = !0);
            if (!l) return t.flags & 256 ? (Vt(t), t) : (Vt(t), null);
          }
          return (
            Vt(t),
            (t.flags & 128) !== 0
              ? ((t.lanes = a), t)
              : ((a = o !== null),
                (e = e !== null && e.memoizedState !== null),
                a &&
                  ((o = t.child),
                  (l = null),
                  o.alternate !== null &&
                    o.alternate.memoizedState !== null &&
                    o.alternate.memoizedState.cachePool !== null &&
                    (l = o.alternate.memoizedState.cachePool.pool),
                  (r = null),
                  o.memoizedState !== null &&
                    o.memoizedState.cachePool !== null &&
                    (r = o.memoizedState.cachePool.pool),
                  r !== l && (o.flags |= 2048)),
                a !== e && a && (t.child.flags |= 8192),
                pi(t, t.updateQueue),
                he(t),
                null)
          );
        case 4:
          return (
            eu(),
            e === null && ih(t.stateNode.containerInfo),
            (t.flags |= 67108864),
            he(t),
            null
          );
        case 10:
          return uo(t.type), he(t), null;
        case 19:
          if ((Hp(t), (o = t.memoizedState), o === null)) return he(t), null;
          if (((l = (t.flags & 128) !== 0), (r = o.rendering), r === null))
            if (l) es(o, !1);
            else {
              if (De !== 0 || (e !== null && (e.flags & 128) !== 0))
                for (e = t.child; e !== null; ) {
                  if (((r = $i(e)), r !== null)) {
                    for (
                      t.flags |= 128,
                        es(o, !1),
                        e = r.updateQueue,
                        t.updateQueue = e,
                        pi(t, e),
                        t.subtreeFlags = 0,
                        e = a,
                        a = t.child;
                      a !== null;

                    )
                      Dy(a, e), (a = a.sibling);
                    return (
                      ws(t, (lt.current & 1) | 2),
                      z && oo(t, o.treeForkCount),
                      t.child
                    );
                  }
                  e = e.sibling;
                }
              o.tail !== null &&
                Ut() > ff &&
                ((t.flags |= 128), (l = !0), es(o, !1), (t.lanes = 4194304));
            }
          else {
            if (!l)
              if (((e = $i(r)), e !== null)) {
                if (
                  ((t.flags |= 128),
                  (l = !0),
                  (e = e.updateQueue),
                  (t.updateQueue = e),
                  pi(t, e),
                  es(o, !0),
                  o.tail === null &&
                    o.tailMode !== "collapsed" &&
                    o.tailMode !== "visible" &&
                    !r.alternate &&
                    !z)
                )
                  return he(t), null;
              } else
                2 * Ut() - o.renderingStartTime > ff &&
                  a !== 536870912 &&
                  ((t.flags |= 128), (l = !0), es(o, !1), (t.lanes = 4194304));
            o.isBackwards
              ? ((r.sibling = t.child), (t.child = r))
              : ((e = o.last),
                e !== null ? (e.sibling = r) : (t.child = r),
                (o.last = r));
          }
          if (o.tail !== null) {
            e = o.tail;
            e: {
              for (a = e; a !== null; ) {
                if (a.alternate !== null) {
                  a = !1;
                  break e;
                }
                a = a.sibling;
              }
              a = !0;
            }
            return (
              (o.rendering = e),
              (o.tail = e.sibling),
              (o.renderingStartTime = Ut()),
              (e.sibling = null),
              (r = lt.current),
              (r = l ? (r & 1) | 2 : r & 1),
              o.tailMode === "visible" || o.tailMode === "collapsed" || !a || z
                ? ws(t, r)
                : ((a = r), xe(ut, t), xe(lt, a), ft === null && (ft = t)),
              z && oo(t, o.treeForkCount),
              e
            );
          }
          return he(t), null;
        case 22:
        case 23:
          return (
            Vt(t),
            Up(),
            (o = t.memoizedState !== null),
            e !== null
              ? (e.memoizedState !== null) !== o && (t.flags |= 8192)
              : o && (t.flags |= 8192),
            o
              ? (a & 536870912) !== 0 &&
                (t.flags & 128) === 0 &&
                (he(t), t.subtreeFlags & 6 && (t.flags |= 8192))
              : he(t),
            (a = t.updateQueue),
            a !== null && pi(t, a.retryQueue),
            (a = null),
            e !== null &&
              e.memoizedState !== null &&
              e.memoizedState.cachePool !== null &&
              (a = e.memoizedState.cachePool.pool),
            (o = null),
            t.memoizedState !== null &&
              t.memoizedState.cachePool !== null &&
              (o = t.memoizedState.cachePool.pool),
            o !== a && (t.flags |= 2048),
            e !== null && ot(Ol),
            null
          );
        case 24:
          return (
            (a = null),
            e !== null && (a = e.memoizedState.cache),
            t.memoizedState.cache !== a && (t.flags |= 2048),
            uo(Re),
            he(t),
            null
          );
        case 25:
          return null;
        case 30:
          return (t.flags |= 33554432), he(t), null;
      }
      throw Error(A(156, t.tag));
    }
    function O1(e, t) {
      switch ((Pp(t), t.tag)) {
        case 1:
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 3:
          return (
            uo(Re),
            eu(),
            (e = t.flags),
            (e & 65536) !== 0 && (e & 128) === 0
              ? ((t.flags = (e & -65537) | 128), t)
              : null
          );
        case 26:
        case 27:
        case 5:
          return Gi(t), null;
        case 31:
          if (t.memoizedState !== null) {
            if ((Vt(t), t.alternate === null)) throw Error(A(340));
            kl();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 13:
          if (
            (Vt(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
          ) {
            if (t.alternate === null) throw Error(A(340));
            kl();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 19:
          return (
            Hp(t),
            (e = t.flags),
            e & 65536
              ? ((t.flags = (e & -65537) | 128),
                (e = t.memoizedState),
                e !== null && ((e.rendering = null), (e.tail = null)),
                (t.flags |= 4),
                t)
              : null
          );
        case 4:
          return eu(), null;
        case 10:
          return uo(t.type), null;
        case 22:
        case 23:
          return (
            Vt(t),
            Up(),
            e !== null && ot(Ol),
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 24:
          return uo(Re), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function bC(e, t) {
      switch ((Pp(t), t.tag)) {
        case 3:
          uo(Re), eu();
          break;
        case 26:
        case 27:
        case 5:
          Gi(t);
          break;
        case 4:
          eu();
          break;
        case 31:
          t.memoizedState !== null && Vt(t);
          break;
        case 13:
          Vt(t);
          break;
        case 19:
          Hp(t);
          break;
        case 10:
          uo(t.type);
          break;
        case 22:
        case 23:
          Vt(t), Up(), e !== null && ot(Ol);
          break;
        case 24:
          uo(Re);
      }
    }
    function js(e, t) {
      try {
        var a = t.updateQueue,
          o = a !== null ? a.lastEffect : null;
        if (o !== null) {
          var l = o.next;
          a = l;
          do {
            if ((a.tag & e) === e) {
              o = void 0;
              var r = a.create,
                u = a.inst;
              (o = r()), (u.destroy = o);
            }
            a = a.next;
          } while (a !== l);
        }
      } catch (s) {
        se(t, t.return, s);
      }
    }
    function tl(e, t, a) {
      try {
        var o = t.updateQueue,
          l = o !== null ? o.lastEffect : null;
        if (l !== null) {
          var r = l.next;
          o = r;
          do {
            if ((o.tag & e) === e) {
              var u = o.inst,
                s = u.destroy;
              if (s !== void 0) {
                (u.destroy = void 0), (l = t);
                var n = a,
                  i = s;
                try {
                  i();
                } catch (d) {
                  se(l, n, d);
                }
              }
            }
            o = o.next;
          } while (o !== r);
        }
      } catch (d) {
        se(t, t.return, d);
      }
    }
    function DC(e) {
      var t = e.updateQueue;
      if (t !== null) {
        var a = e.stateNode;
        try {
          ky(t, a);
        } catch (o) {
          se(e, e.return, o);
        }
      }
    }
    function MC(e, t, a) {
      (a.props = Gl(e.type, e.memoizedProps)), (a.state = e.memoizedState);
      try {
        a.componentWillUnmount();
      } catch (o) {
        se(e, t, o);
      }
    }
    function Oa(e, t) {
      try {
        var a = e.ref;
        if (a !== null) {
          switch (e.tag) {
            case 26:
            case 27:
            case 5:
              var o = e.stateNode;
              break;
            case 30:
              var l = e.stateNode,
                r = no(e.memoizedProps, l);
              (l.ref === null || l.ref.name !== r) && (l.ref = LI(r)),
                (o = l.ref);
              break;
            case 7:
              if (e.stateNode === null) {
                var u = new Gt(e);
                bt(e.child, !1, IM, u, void 0, void 0), (e.stateNode = u);
              }
              o = e.stateNode;
              break;
            default:
              o = e.stateNode;
          }
          typeof a == "function" ? (e.refCleanup = a(o)) : (a.current = o);
        }
      } catch (s) {
        se(e, t, s);
      }
    }
    function et(e, t) {
      var a = e.ref,
        o = e.refCleanup;
      if (a !== null)
        if (typeof o == "function")
          try {
            o();
          } catch (l) {
            se(e, t, l);
          } finally {
            (e.refCleanup = null),
              (e = e.alternate),
              e != null && (e.refCleanup = null);
          }
        else if (typeof a == "function")
          try {
            a(null);
          } catch (l) {
            se(e, t, l);
          }
        else a.current = null;
    }
    function lf(e, t) {
      if (
        (e.tag === 5 || e.tag === 27 || e.tag === 6) &&
        e.alternate === null &&
        t !== null
      )
        for (var a = 0; a < t.length; a++) II(e.stateNode, t[a]);
    }
    function tS(e) {
      for (
        var t = e.return;
        t !== null && (ah(t) && II(e.stateNode, t.stateNode), !th(t));

      )
        t = t.return;
    }
    function Ls(e) {
      for (
        var t = e.return;
        t !== null && (ah(t) && vM(e.stateNode, t.stateNode), !th(t));

      )
        t = t.return;
    }
    function th(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 27;
    }
    function ah(e) {
      return e && e.tag === 7 && e.stateNode !== null;
    }
    function Xm(e) {
      var t = e.type,
        a = e.memoizedProps,
        o = e.stateNode;
      try {
        e: switch (t) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            a.autoFocus && o.focus();
            break e;
          case "img":
            a.src ? (o.src = a.src) : a.srcSet && (o.srcset = a.srcSet);
        }
      } catch (l) {
        se(e, e.return, l);
      }
    }
    function Wc(e, t, a) {
      try {
        var o = e.stateNode;
        lM(o, e.type, a, t), (o[Dt] = t);
      } catch (l) {
        se(e, e.return, l);
      }
    }
    function wC(e) {
      return (
        e.tag === 5 ||
        e.tag === 3 ||
        e.tag === 26 ||
        (e.tag === 27 && ll(e.type)) ||
        e.tag === 4
      );
    }
    function Jc(e) {
      e: for (;;) {
        for (; e.sibling === null; ) {
          if (e.return === null || wC(e.return)) return null;
          e = e.return;
        }
        for (
          e.sibling.return = e.return, e = e.sibling;
          e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

        ) {
          if (
            (e.tag === 27 && ll(e.type)) ||
            e.flags & 2 ||
            e.child === null ||
            e.tag === 4
          )
            continue e;
          (e.child.return = e), (e = e.child);
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function jm(e, t, a, o) {
      var l = e.tag;
      if (l === 5 || l === 6)
        (l = e.stateNode),
          t
            ? (a.nodeType === 9
                ? a.body
                : a.nodeName === "HTML"
                ? a.ownerDocument.body
                : a
              ).insertBefore(l, t)
            : ((t =
                a.nodeType === 9
                  ? a.body
                  : a.nodeName === "HTML"
                  ? a.ownerDocument.body
                  : a),
              t.appendChild(l),
              (a = a._reactRootContainer),
              a != null || t.onclick !== null || (t.onclick = ka)),
          lf(e, o),
          (W = !0);
      else if (
        l !== 4 &&
        (l === 27 &&
          (lf(e, o), (o = null), ll(e.type) && ((a = e.stateNode), (t = null))),
        (e = e.child),
        e !== null)
      )
        for (jm(e, t, a, o), e = e.sibling; e !== null; )
          jm(e, t, a, o), (e = e.sibling);
    }
    function rf(e, t, a, o) {
      var l = e.tag;
      if (l === 5 || l === 6)
        (l = e.stateNode),
          t ? a.insertBefore(l, t) : a.appendChild(l),
          lf(e, o),
          (W = !0);
      else if (
        l !== 4 &&
        (l === 27 && (lf(e, o), (o = null), ll(e.type) && (a = e.stateNode)),
        (e = e.child),
        e !== null)
      )
        for (rf(e, t, a, o), e = e.sibling; e !== null; )
          rf(e, t, a, o), (e = e.sibling);
    }
    function BC(e) {
      var t = e.stateNode,
        a = e.memoizedProps;
      try {
        for (var o = e.type, l = t.attributes; l.length; )
          t.removeAttributeNode(l[0]);
        rt(t, o, a), (t[tt] = e), (t[Dt] = a);
      } catch (r) {
        se(e, e.return, r);
      }
    }
    var uf = !1,
      qt = null;
    function aS(e) {
      (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (uf = !0);
    }
    var Va = null;
    function oS() {
      var e = Va;
      return (Va = null), e;
    }
    var vt = 0;
    function gu(e, t, a, o, l) {
      return (vt = 0), EC(e.child, t, a, o, l);
    }
    function EC(e, t, a, o, l) {
      for (var r = !1; e !== null; ) {
        if (e.tag === 5) {
          var u = e.stateNode;
          if (o !== null) {
            var s = cp(u);
            o.push(s), s.view && (r = !0);
          } else r || (cp(u).view && (r = !0));
          (uf = !0), hI(u, vt === 0 ? t : t + "_" + vt, a), vt++;
        } else
          (e.tag !== 22 || e.memoizedState === null) &&
            ((e.tag === 30 && l) || (EC(e.child, t, a, o, l) && (r = !0)));
        e = e.sibling;
      }
      return r;
    }
    function Na(e, t) {
      for (; e !== null; )
        e.tag === 5
          ? gI(e.stateNode, e.memoizedProps)
          : (e.tag !== 22 || e.memoizedState === null) &&
            ((e.tag === 30 && t) || Na(e.child, t)),
          (e = e.sibling);
    }
    function Ri(e) {
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (
            (e.tag !== 22 || e.memoizedState === null) &&
            (Ri(e),
            e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)
          ) {
            var t = e.memoizedProps;
            if (t.name == null || t.name === "auto") throw Error(A(544));
            var a = t.name;
            (t = ho(t.default, t.share)),
              t !== "none" && (gu(e, a, t, null, !1) || Na(e.child, !1));
          }
          e = e.sibling;
        }
    }
    function Ym(e, t) {
      if (e.tag === 30) {
        var a = e.stateNode,
          o = e.memoizedProps,
          l = no(o, a),
          r = ho(o.default, a.paired ? o.share : o.enter);
        r !== "none"
          ? gu(e, l, r, null, !1)
            ? (Ri(e), a.paired || t || ru(e, o.onEnter))
            : Na(e.child, !1)
          : Ri(e);
      } else if ((e.subtreeFlags & 33554432) !== 0)
        for (e = e.child; e !== null; ) Ym(e, t), (e = e.sibling);
      else Ri(e);
    }
    function Km(e) {
      if (qt !== null && qt.size !== 0) {
        var t = qt;
        if ((e.subtreeFlags & 18874368) !== 0)
          for (e = e.child; e !== null; ) {
            if (e.tag !== 22 || e.memoizedState === null) {
              if (e.tag === 30 && (e.flags & 18874368) !== 0) {
                var a = e.memoizedProps,
                  o = a.name;
                if (o != null && o !== "auto") {
                  var l = t.get(o);
                  if (l !== void 0) {
                    var r = ho(a.default, a.share);
                    if (
                      (r !== "none" &&
                        (gu(e, o, r, null, !1)
                          ? ((r = e.stateNode),
                            (l.paired = r),
                            (r.paired = l),
                            ru(e, a.onShare))
                          : Na(e.child, !1)),
                      t.delete(o),
                      t.size === 0)
                    )
                      break;
                  }
                }
              }
              Km(e);
            }
            e = e.sibling;
          }
      }
    }
    function Zm(e) {
      if (e.tag === 30) {
        var t = e.memoizedProps,
          a = no(t, e.stateNode),
          o = qt !== null ? qt.get(a) : void 0,
          l = ho(t.default, o !== void 0 ? t.share : t.exit);
        l !== "none" &&
          (gu(e, a, l, null, !1)
            ? o !== void 0
              ? ((l = e.stateNode),
                (o.paired = l),
                (l.paired = o),
                qt.delete(a),
                ru(e, t.onShare))
              : ru(e, t.onExit)
            : Na(e.child, !1)),
          qt !== null && Km(e);
      } else if ((e.subtreeFlags & 33554432) !== 0)
        for (e = e.child; e !== null; ) Zm(e), (e = e.sibling);
      else qt !== null && Km(e);
    }
    function RC(e) {
      for (e = e.child; e !== null; ) {
        if (e.tag === 30) {
          var t = e.memoizedProps,
            a = no(t, e.stateNode);
          (t = ho(t.default, t.update)),
            (e.flags &= -5),
            t !== "none" && gu(e, a, t, (e.memoizedState = []), !1);
        } else (e.subtreeFlags & 33554432) !== 0 && RC(e);
        e = e.sibling;
      }
    }
    function Qm(e) {
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var t = e.stateNode;
              t.paired !== null && ((t.paired = null), Na(e.child, !1));
            }
            Qm(e);
          }
          e = e.sibling;
        }
    }
    function Pi(e) {
      if (e.tag === 30) (e.stateNode.paired = null), Na(e.child, !1), Qm(e);
      else if ((e.subtreeFlags & 33554432) !== 0)
        for (e = e.child; e !== null; ) Pi(e), (e = e.sibling);
      else Qm(e);
    }
    function PC(e) {
      for (e = e.child; e !== null; )
        e.tag === 30
          ? Na(e.child, !1)
          : (e.subtreeFlags & 33554432) !== 0 && PC(e),
          (e = e.sibling);
    }
    function oh(e, t, a, o, l, r, u) {
      for (var s = !1; t !== null; ) {
        if (t.tag === 5) {
          var n = t.stateNode;
          if (r !== null && vt < r.length) {
            var i = r[vt],
              d = cp(n);
            (i.view || d.view) && (s = !0);
            var c;
            if ((c = (e.flags & 4) === 0))
              if (d.clip) c = !0;
              else {
                c = i.rect;
                var f = d.rect;
                c =
                  c.y !== f.y ||
                  c.x !== f.x ||
                  c.height !== f.height ||
                  c.width !== f.width;
              }
            c && (e.flags |= 4),
              d.abs
                ? (d = !i.abs)
                : ((i = i.rect),
                  (d = d.rect),
                  (d = i.height !== d.height || i.width !== d.width)),
              d && (e.flags |= 32);
          } else e.flags |= 32;
          (e.flags & 4) !== 0 && hI(n, vt === 0 ? a : a + "_" + vt, l),
            (s && (e.flags & 4) !== 0) ||
              (Va === null && (Va = []),
              Va.push(n, vt === 0 ? o : o + "_" + vt, t.memoizedProps)),
            vt++;
        } else
          (t.tag !== 22 || t.memoizedState === null) &&
            (t.tag === 30 && u
              ? (e.flags |= t.flags & 32)
              : oh(e, t.child, a, o, l, r, u) && (s = !0));
        t = t.sibling;
      }
      return s;
    }
    function OC(e, t) {
      for (e = e.child; e !== null; ) {
        if (e.tag === 30) {
          var a = e.memoizedProps,
            o = e.stateNode,
            l = no(a, o),
            r = ho(a.default, a.update);
          if (t) {
            o = o.clones;
            var u = o === null ? null : o.map(fM);
          } else (u = e.memoizedState), (e.memoizedState = null);
          o = e;
          var s = e.child;
          (vt = 0),
            (l = oh(o, s, l, l, r, u, !1)),
            (e.flags & 4) !== 0 && l && (t || ru(e, a.onUpdate));
        } else (e.subtreeFlags & 33554432) !== 0 && OC(e, t);
        e = e.sibling;
      }
    }
    var Ke = !1,
      ee = !1,
      Ea = !1,
      $c = !1,
      lS = typeof WeakSet == "function" ? WeakSet : Set,
      Ze = null,
      Ra = !1,
      ns = !1,
      sf = !1,
      Wm = !1;
    function V1(e, t, a) {
      if (((e = e.containerInfo), (ip = du), (e = Sy(e)), wp(e))) {
        if ("selectionStart" in e)
          var o = { start: e.selectionStart, end: e.selectionEnd };
        else
          e: {
            o = ((o = e.ownerDocument) && o.defaultView) || window;
            var l = o.getSelection && o.getSelection();
            if (l && l.rangeCount !== 0) {
              o = l.anchorNode;
              var r = l.anchorOffset,
                u = l.focusNode;
              l = l.focusOffset;
              try {
                o.nodeType, u.nodeType;
              } catch {
                o = null;
                break e;
              }
              var s = 0,
                n = -1,
                i = -1,
                d = 0,
                c = 0,
                f = e,
                m = null;
              t: for (;;) {
                for (
                  var S;
                  f !== o || (r !== 0 && f.nodeType !== 3) || (n = s + r),
                    f !== u || (l !== 0 && f.nodeType !== 3) || (i = s + l),
                    f.nodeType === 3 && (s += f.nodeValue.length),
                    (S = f.firstChild) !== null;

                )
                  (m = f), (f = S);
                for (;;) {
                  if (f === e) break t;
                  if (
                    (m === o && ++d === r && (n = s),
                    m === u && ++c === l && (i = s),
                    (S = f.nextSibling) !== null)
                  )
                    break;
                  (f = m), (m = f.parentNode);
                }
                f = S;
              }
              o = n === -1 || i === -1 ? null : { start: n, end: i };
            } else o = null;
          }
        o = o || { start: 0, end: 0 };
      } else o = null;
      for (
        fp = { focusedElem: e, selectionRange: o },
          du = !1,
          a = (a & 335544064) === a,
          Ze = t,
          t = a ? 9270 : 1024;
        Ze !== null;

      ) {
        if (((e = Ze), a && ((o = e.deletions), o !== null)))
          for (r = 0; r < o.length; r++) a && Zm(o[r]);
        if (e.alternate === null && (e.flags & 2) !== 0) a && aS(e), hi(a);
        else {
          if (e.tag === 22) {
            if (((o = e.alternate), e.memoizedState !== null)) {
              o !== null && o.memoizedState === null && a && Zm(o), hi(a);
              continue;
            } else if (o !== null && o.memoizedState !== null) {
              a && aS(e), hi(a);
              continue;
            }
          }
          (o = e.child),
            (e.subtreeFlags & t) !== 0 && o !== null
              ? ((o.return = e), (Ze = o))
              : (a && RC(e), hi(a));
        }
      }
      qt = null;
    }
    function hi(e) {
      for (; Ze !== null; ) {
        var t = Ze,
          a = e,
          o = t.alternate,
          l = t.flags;
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if ((l & 1024) !== 0 && o !== null) {
              (a = void 0), (l = o.memoizedProps), (o = o.memoizedState);
              var r = t.stateNode;
              try {
                var u = Gl(t.type, l);
                (a = r.getSnapshotBeforeUpdate(u, o)),
                  (r.__reactInternalSnapshotBeforeUpdate = a);
              } catch (s) {
                se(t, t.return, s);
              }
            }
            break;
          case 3:
            if ((l & 1024) !== 0) {
              if (((o = t.stateNode.containerInfo), (a = o.nodeType), a === 9))
                mp(o);
              else if (a === 1)
                switch (o.nodeName) {
                  case "HEAD":
                  case "HTML":
                  case "BODY":
                    mp(o);
                    break;
                  default:
                    o.textContent = "";
                }
            }
            break;
          case 5:
          case 26:
          case 27:
          case 6:
          case 4:
          case 17:
            break;
          case 30:
            a &&
              o !== null &&
              ((a = no(o.memoizedProps, o.stateNode)),
              (l = t.memoizedProps),
              (l = ho(l.default, l.update)),
              l !== "none" && gu(o, a, l, (o.memoizedState = []), !0));
            break;
          default:
            if ((l & 1024) !== 0) throw Error(A(163));
        }
        if (((o = t.sibling), o !== null)) {
          (o.return = t.return), (Ze = o);
          break;
        }
        Ze = t.return;
      }
    }
    function VC(e, t, a) {
      var o = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Pa(e, a), o & 4 && js(5, a);
          break;
        case 1:
          if ((Pa(e, a), o & 4))
            if (((e = a.stateNode), t === null))
              try {
                e.componentDidMount();
              } catch (u) {
                se(a, a.return, u);
              }
            else {
              var l = Gl(a.type, t.memoizedProps);
              t = t.memoizedState;
              try {
                e.componentDidUpdate(
                  l,
                  t,
                  e.__reactInternalSnapshotBeforeUpdate
                );
              } catch (u) {
                se(a, a.return, u);
              }
            }
          o & 64 && DC(a), o & 512 && Oa(a, a.return);
          break;
        case 3:
          if ((Pa(e, a), o & 64 && ((e = a.updateQueue), e !== null))) {
            if (((t = null), a.child !== null))
              switch (a.child.tag) {
                case 27:
                case 5:
                  t = a.child.stateNode;
                  break;
                case 1:
                  t = a.child.stateNode;
              }
            try {
              ky(e, t);
            } catch (u) {
              se(a, a.return, u);
            }
          }
          break;
        case 27:
          t === null && o & 4 && BC(a);
        case 26:
        case 5:
          Pa(e, a), t === null && o & 4 && Xm(a), o & 512 && Oa(a, a.return);
          break;
        case 12:
          Pa(e, a);
          break;
        case 31:
          Pa(e, a), o & 4 && HC(e, a);
          break;
        case 13:
          Pa(e, a),
            o & 4 && zC(e, a),
            o & 64 &&
              ((e = a.memoizedState),
              e !== null &&
                ((e = e.dehydrated),
                e !== null && ((a = Y1.bind(null, a)), bM(e, a))));
          break;
        case 22:
          if (((o = a.memoizedState !== null || Ke), !o)) {
            var r = (t !== null && t.memoizedState !== null) || ee;
            (t = Ke),
              (l = ee),
              (Ke = o),
              (ee = r) && !l
                ? ((o = 2),
                  (a.subtreeFlags & 8772) !== 0 && (o |= 1),
                  xa(e, a, o))
                : Pa(e, a),
              (Ke = t),
              (ee = l);
          }
          break;
        case 30:
          Pa(e, a), o & 512 && Oa(a, a.return);
          break;
        case 7:
          o & 512 && Oa(a, a.return);
        default:
          Pa(e, a);
      }
    }
    function Jm(e, t) {
      for (e = e.child; e !== null; ) qC(e, t), (e = e.sibling);
    }
    function qC(e, t) {
      switch (e.tag) {
        case 5:
        case 26:
          try {
            var a = e.stateNode;
            if (t) {
              var o = a.style;
              typeof o.setProperty == "function"
                ? o.setProperty("display", "none", "important")
                : (o.display = "none");
            } else {
              var l = e.stateNode,
                r = e.memoizedProps.style,
                u = r != null && r.hasOwnProperty("display") ? r.display : null;
              l.style.display =
                u == null || typeof u == "boolean" ? "" : ("" + u).trim();
            }
          } catch (n) {
            se(e, e.return, n);
          }
          $m(e, t);
          break;
        case 6:
          try {
            (e.stateNode.nodeValue = t ? "" : e.memoizedProps), (W = !0);
          } catch (n) {
            se(e, e.return, n);
          }
          break;
        case 18:
          try {
            var s = e.stateNode;
            t ? yS(s, !0) : yS(e.stateNode, !1);
          } catch (n) {
            se(e, e.return, n);
          }
          break;
        case 22:
        case 23:
          e.memoizedState === null && Jm(e, t);
          break;
        default:
          Jm(e, t);
      }
    }
    function $m(e, t) {
      if (e.subtreeFlags & 67108864)
        for (e = e.child; e !== null; ) {
          e: {
            var a = e,
              o = t;
            switch (a.tag) {
              case 4:
                qC(a, o);
                break e;
              case 22:
                a.memoizedState === null && $m(a, o);
                break e;
              default:
                $m(a, o);
            }
          }
          e = e.sibling;
        }
    }
    function kC(e) {
      var t = e.alternate;
      t !== null && ((e.alternate = null), kC(t)),
        (e.child = null),
        (e.deletions = null),
        (e.sibling = null),
        e.tag === 5 && ((t = e.stateNode), t !== null && Lf(t)),
        (e.stateNode = null),
        (e.return = null),
        (e.dependencies = null),
        (e.memoizedProps = null),
        (e.memoizedState = null),
        (e.pendingProps = null),
        (e.stateNode = null),
        (e.updateQueue = null);
    }
    var Ce = null,
      Ct = !1;
    function ga(e, t, a) {
      for (a = a.child; a !== null; ) UC(e, t, a), (a = a.sibling);
    }
    function UC(e, t, a) {
      if (Ht && typeof Ht.onCommitFiberUnmount == "function")
        try {
          Ht.onCommitFiberUnmount(Hs, a);
        } catch {}
      switch (a.tag) {
        case 26:
          ee || et(a, t),
            ga(e, t, a),
            a.memoizedState
              ? a.memoizedState.count--
              : a.stateNode &&
                !ee &&
                ((a = a.stateNode), a.parentNode.removeChild(a));
          break;
        case 27:
          ee || et(a, t), Ls(a);
          var o = Ce,
            l = Ct;
          ll(a.type) && ((Ce = a.stateNode), (Ct = !1)),
            ga(e, t, a),
            TI(a.stateNode, a.type, a.memoizedProps),
            (Ce = o),
            (Ct = l);
          break;
        case 5:
          ee || et(a, t), Ls(a);
        case 6:
          if (
            (a.tag === 6 && Ls(a),
            (o = Ce),
            (l = Ct),
            (Ce = null),
            ga(e, t, a),
            (Ce = o),
            (Ct = l),
            Ce !== null)
          )
            if (Ct)
              try {
                (Ce.nodeType === 9
                  ? Ce.body
                  : Ce.nodeName === "HTML"
                  ? Ce.ownerDocument.body
                  : Ce
                ).removeChild(a.stateNode),
                  (W = !0);
              } catch (r) {
                se(a, t, r);
              }
            else
              try {
                Ce.removeChild(a.stateNode), (W = !0);
              } catch (r) {
                se(a, t, r);
              }
          break;
        case 18:
          Ce !== null &&
            (Ct
              ? ((e = Ce),
                SS(
                  e.nodeType === 9
                    ? e.body
                    : e.nodeName === "HTML"
                    ? e.ownerDocument.body
                    : e,
                  a.stateNode
                ),
                cu(e))
              : SS(Ce, a.stateNode));
          break;
        case 4:
          (o = Ce),
            (l = Ct),
            (Ce = a.stateNode.containerInfo),
            (Ct = !0),
            ga(e, t, a),
            (Ce = o),
            (Ct = l);
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          tl(2, a, t), ee || tl(4, a, t), ga(e, t, a);
          break;
        case 1:
          ee ||
            (et(a, t),
            (o = a.stateNode),
            typeof o.componentWillUnmount == "function" && MC(a, t, o)),
            ga(e, t, a);
          break;
        case 21:
          ga(e, t, a);
          break;
        case 22:
          (ee = (o = ee) || a.memoizedState !== null), ga(e, t, a), (ee = o);
          break;
        case 30:
          et(a, t), ga(e, t, a);
          break;
        case 7:
          ee || et(a, t), ga(e, t, a);
          break;
        default:
          ga(e, t, a);
      }
    }
    function HC(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
      ) {
        e = e.dehydrated;
        try {
          cu(e);
        } catch (a) {
          se(t, t.return, a);
        }
      }
    }
    function zC(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate),
        e !== null &&
          ((e = e.memoizedState),
          e !== null && ((e = e.dehydrated), e !== null)))
      )
        try {
          cu(e);
        } catch (a) {
          se(t, t.return, a);
        }
    }
    function q1(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var t = e.stateNode;
          return t === null && (t = e.stateNode = new lS()), t;
        case 22:
          return (
            (e = e.stateNode),
            (t = e._retryCache),
            t === null && (t = e._retryCache = new lS()),
            t
          );
        default:
          throw Error(A(435, e.tag));
      }
    }
    function gi(e, t) {
      var a = q1(e);
      t.forEach(function (o) {
        if (!a.has(o)) {
          a.add(o);
          var l = K1.bind(null, e, o);
          o.then(l, l);
        }
      });
    }
    function ht(e, t, a) {
      var o = t.deletions;
      if (o !== null)
        for (var l = 0; l < o.length; l++) {
          var r = o[l],
            u = e,
            s = t,
            n = s;
          e: for (; n !== null; ) {
            switch (n.tag) {
              case 27:
                if (ll(n.type)) {
                  (Ce = n.stateNode), (Ct = !1);
                  break e;
                }
                break;
              case 5:
                (Ce = n.stateNode), (Ct = !1);
                break e;
              case 3:
              case 4:
                (Ce = n.stateNode.containerInfo), (Ct = !0);
                break e;
            }
            n = n.return;
          }
          if (Ce === null) throw Error(A(160));
          UC(u, s, r),
            (Ce = null),
            (Ct = !1),
            (u = r.alternate),
            u !== null && (u.return = null),
            (r.return = null);
        }
      if (t.subtreeFlags & 13886)
        for (t = t.child; t !== null; ) FC(t, e, a), (t = t.sibling);
    }
    var La = null;
    function FC(e, t, a) {
      var o = e.alternate,
        l = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          if (
            l & 4 &&
            ((o = e.updateQueue),
            (o = o !== null ? o.events : null),
            o !== null)
          )
            for (var r = 0; r < o.length; r++) {
              var u = o[r];
              u.ref.impl = u.nextImpl;
            }
          ht(t, e, a),
            gt(e),
            l & 4 && (tl(3, e, e.return), js(3, e), tl(5, e, e.return));
          break;
        case 1:
          ht(t, e, a),
            gt(e),
            l & 512 && (ee || o === null || et(o, o.return)),
            l & 64 &&
              Ke &&
              ((e = e.updateQueue),
              e !== null &&
                ((t = e.callbacks),
                t !== null &&
                  ((a = e.shared.hiddenCallbacks),
                  (e.shared.hiddenCallbacks = a === null ? t : a.concat(t)))));
          break;
        case 26:
          if (
            ((r = La),
            ht(t, e, a),
            gt(e),
            l & 512 && (ee || o === null || et(o, o.return)),
            l & 4)
          )
            if (
              ((l = o !== null ? o.memoizedState : null),
              (a = e.memoizedState),
              o === null)
            )
              if (a === null)
                if (e.stateNode === null)
                  if (Ke)
                    e.stateNode = pI(
                      e.type,
                      e.memoizedProps,
                      t.containerInfo,
                      e
                    );
                  else {
                    e: {
                      (t = e.type),
                        (a = e.memoizedProps),
                        (l = r.ownerDocument || r);
                      t: switch (t) {
                        case "title":
                          (o = l.getElementsByTagName("title")[0]),
                            (!o ||
                              o[Ns] ||
                              o[tt] ||
                              o.namespaceURI === "http://www.w3.org/2000/svg" ||
                              o.hasAttribute("itemprop")) &&
                              ((o = l.createElement(t)),
                              l.head.insertBefore(
                                o,
                                l.querySelector("head > title")
                              )),
                            rt(o, t, a),
                            (o[tt] = e),
                            Qe(o),
                            (t = o);
                          break e;
                        case "link":
                          if (
                            (r = MS("link", "href", l).get(t + (a.href || "")))
                          ) {
                            for (u = 0; u < r.length; u++)
                              if (
                                ((o = r[u]),
                                o.getAttribute("href") ===
                                  (a.href == null || a.href === ""
                                    ? null
                                    : a.href) &&
                                  o.getAttribute("rel") ===
                                    (a.rel == null ? null : a.rel) &&
                                  o.getAttribute("title") ===
                                    (a.title == null ? null : a.title) &&
                                  o.getAttribute("crossorigin") ===
                                    (a.crossOrigin == null
                                      ? null
                                      : a.crossOrigin))
                              ) {
                                r.splice(u, 1);
                                break t;
                              }
                          }
                          (o = l.createElement(t)),
                            rt(o, t, a),
                            l.head.appendChild(o);
                          break;
                        case "meta":
                          if (
                            (r = MS("meta", "content", l).get(
                              t + (a.content || "")
                            ))
                          ) {
                            for (u = 0; u < r.length; u++)
                              if (
                                ((o = r[u]),
                                o.getAttribute("content") ===
                                  (a.content == null ? null : "" + a.content) &&
                                  o.getAttribute("name") ===
                                    (a.name == null ? null : a.name) &&
                                  o.getAttribute("property") ===
                                    (a.property == null ? null : a.property) &&
                                  o.getAttribute("http-equiv") ===
                                    (a.httpEquiv == null
                                      ? null
                                      : a.httpEquiv) &&
                                  o.getAttribute("charset") ===
                                    (a.charSet == null ? null : a.charSet))
                              ) {
                                r.splice(u, 1);
                                break t;
                              }
                          }
                          (o = l.createElement(t)),
                            rt(o, t, a),
                            l.head.appendChild(o);
                          break;
                        default:
                          throw Error(A(468, t));
                      }
                      (o[tt] = e), Qe(o), (t = o);
                    }
                    e.stateNode = t;
                  }
                else Ke || gp(r, e.type, e.stateNode);
              else e.stateNode = DS(r, a, e.memoizedProps);
            else
              l !== a
                ? (l === null
                    ? ((t = o.stateNode),
                      t === null || ee || t.parentNode.removeChild(t))
                    : l.count--,
                  a === null
                    ? Ke || gp(r, e.type, e.stateNode)
                    : DS(r, a, e.memoizedProps))
                : a === null &&
                  e.stateNode !== null &&
                  Wc(e, e.memoizedProps, o.memoizedProps);
          break;
        case 27:
          ht(t, e, a),
            gt(e),
            l & 512 && (ee || o === null || et(o, o.return)),
            o !== null && l & 4 && Wc(e, e.memoizedProps, o.memoizedProps);
          break;
        case 5:
          if (
            ((r = Ea),
            (Ea = !1),
            ht(t, e, a),
            (Ea = r),
            gt(e),
            l & 512 && (ee || o === null || et(o, o.return)),
            e.flags & 32)
          ) {
            t = e.stateNode;
            try {
              au(t, ""), (W = !0);
            } catch (d) {
              se(e, e.return, d);
            }
          }
          l & 4 &&
            e.stateNode != null &&
            ((t = e.memoizedProps), Wc(e, t, o !== null ? o.memoizedProps : t)),
            l & 1024 && ($c = !0);
          break;
        case 6:
          if ((ht(t, e, a), gt(e), l & 4)) {
            if (e.stateNode === null) throw Error(A(162));
            (t = e.memoizedProps), (a = e.stateNode);
            try {
              (a.nodeValue = t), (W = !0);
            } catch (d) {
              se(e, e.return, d);
            }
          }
          break;
        case 3:
          if (
            ((W = !1),
            (ki = null),
            (r = La),
            (La = Os(t.containerInfo)),
            ht(t, e, a),
            (La = r),
            gt(e),
            l & 4 && o !== null && o.memoizedState.isDehydrated)
          )
            try {
              cu(t.containerInfo);
            } catch (d) {
              se(e, e.return, d);
            }
          $c && (($c = !1), NC(e)), (W = !1);
          break;
        case 4:
          (l = Ea),
            (Ea = Ke),
            (o = fL()),
            (r = La),
            (La = Os(e.stateNode.containerInfo)),
            ht(t, e, a),
            gt(e),
            (La = r),
            W && ns && (sf = !0),
            (W = o),
            (Ea = l);
          break;
        case 12:
          ht(t, e, a), gt(e);
          break;
        case 31:
          ht(t, e, a),
            gt(e),
            l & 4 &&
              ((t = e.updateQueue),
              t !== null && ((e.updateQueue = null), gi(e, t)));
          break;
        case 13:
          ht(t, e, a),
            gt(e),
            e.child.flags & 8192 &&
              (e.memoizedState !== null) !=
                (o !== null && o.memoizedState !== null) &&
              (Ef = Ut()),
            l & 4 &&
              ((t = e.updateQueue),
              t !== null && ((e.updateQueue = null), gi(e, t)));
          break;
        case 22:
          (r = e.memoizedState !== null),
            (u = o !== null && o.memoizedState !== null);
          var s = Ke,
            n = ee,
            i = Ea;
          (Ke = s || r),
            (Ea = i || r),
            (ee = n || u),
            ht(t, e, a),
            (ee = n),
            (Ea = i),
            (Ke = s),
            gt(e),
            l & 8192 &&
              ((t = e.stateNode),
              (t._visibility = r ? t._visibility & -2 : t._visibility | 1),
              !r ||
                o === null ||
                u ||
                Ke ||
                ee ||
                ((t = u || ee),
                (a = Ke),
                (o = ee),
                (Ke = r || Ke),
                (ee = t),
                Ro(e, 2),
                (Ke = a),
                (ee = o)),
              (!r && Ea) || Jm(e, r)),
            l & 4 &&
              ((t = e.updateQueue),
              t !== null &&
                ((a = t.retryQueue),
                a !== null && ((t.retryQueue = null), gi(e, a))));
          break;
        case 19:
          ht(t, e, a),
            gt(e),
            l & 4 &&
              ((t = e.updateQueue),
              t !== null && ((e.updateQueue = null), gi(e, t)));
          break;
        case 30:
          l & 512 && (ee || o === null || et(o, o.return)),
            (l = fL()),
            (r = ns),
            (u = (a & 335544064) === a),
            (s = e.memoizedProps),
            (ns = u && ho(s.default, s.update) !== "none"),
            ht(t, e, a),
            gt(e),
            u && o !== null && W && (e.flags |= 4),
            (ns = r),
            (W = l);
          break;
        case 21:
          break;
        case 7:
          l & 512 && (ee || o === null || et(o, o.return)),
            o && o.stateNode !== null && (o.stateNode._fragmentFiber = e);
        default:
          ht(t, e, a), gt(e);
      }
    }
    function gt(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          for (var a, o = e.return; o !== null; ) {
            if (wC(o)) {
              a = o;
              break;
            }
            o = o.return;
          }
          o = null;
          for (var l = e.return; l !== null; ) {
            if (ah(l)) {
              var r = l.stateNode;
              o === null ? (o = [r]) : o.push(r);
            }
            if (th(l)) break;
            l = l.return;
          }
          var u = o;
          if (a == null) throw Error(A(160));
          switch (a.tag) {
            case 27:
              var s = a.stateNode,
                n = Jc(e);
              rf(e, n, s, u);
              break;
            case 5:
              var i = a.stateNode;
              a.flags & 32 && (au(i, ""), (a.flags &= -33));
              var d = Jc(e);
              rf(e, d, i, u);
              break;
            case 3:
            case 4:
              var c = a.stateNode.containerInfo,
                f = Jc(e);
              jm(e, f, c, u);
              break;
            default:
              throw Error(A(161));
          }
        } catch (m) {
          se(e, e.return, m);
        }
        e.flags &= -3;
      }
      t & 4096 && (e.flags &= -4097);
    }
    function NC(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null; ) {
          var t = e;
          NC(t),
            t.tag === 5 &&
              t.flags & 1024 &&
              ((t = t.stateNode), (du = !0), t.reset(), (du = !1)),
            (e = e.sibling);
        }
    }
    function Mr(e, t) {
      if (t.subtreeFlags & 9270)
        for (t = t.child; t !== null; ) GC(t, e), (t = t.sibling);
      else OC(t, !1);
    }
    function GC(e, t) {
      var a = e.alternate;
      if (a === null) Ym(e, !1);
      else
        switch (e.tag) {
          case 3:
            if (((Wm = Ra = !1), oS(), Mr(t, e), !Ra && !sf)) {
              if (((e = Va), e !== null))
                for (var o = 0; o < e.length; o += 3) {
                  a = e[o];
                  var l = e[o + 1];
                  gI(a, e[o + 2]),
                    (a = a.ownerDocument.documentElement),
                    a !== null &&
                      a.animate(
                        { opacity: [0, 0], pointerEvents: ["none", "none"] },
                        {
                          duration: 0,
                          fill: "forwards",
                          pseudoElement: "::view-transition-group(" + l + ")",
                        }
                      );
                }
              (e = t.containerInfo),
                (e =
                  e.nodeType === 9
                    ? e.documentElement
                    : e.ownerDocument.documentElement),
                e !== null &&
                  e.style.viewTransitionName === "" &&
                  ((e.style.viewTransitionName = "none"),
                  e.animate(
                    { opacity: [0, 0], pointerEvents: ["none", "none"] },
                    {
                      duration: 0,
                      fill: "forwards",
                      pseudoElement: "::view-transition-group(root)",
                    }
                  ),
                  e.animate(
                    { width: [0, 0], height: [0, 0] },
                    {
                      duration: 0,
                      fill: "forwards",
                      pseudoElement: "::view-transition",
                    }
                  )),
                (Wm = !0);
            }
            Va = null;
            break;
          case 5:
            Mr(t, e);
            break;
          case 4:
            (o = Ra), (Ra = !1), Mr(t, e), Ra && (sf = !0), (Ra = o);
            break;
          case 22:
            e.memoizedState === null &&
              (a.memoizedState !== null ? Ym(e, !1) : Mr(t, e));
            break;
          case 30:
            (o = Ra), (l = oS()), (Ra = !1), Mr(t, e), Ra && (e.flags |= 4);
            var r = e.memoizedProps,
              u = e.stateNode;
            (t = no(r, u)), (u = no(a.memoizedProps, u));
            var s = ho(r.default, r.update);
            s === "none"
              ? (t = !1)
              : ((r = a.memoizedState),
                (a.memoizedState = null),
                (a = e.child),
                (vt = 0),
                (t = oh(e, a, t, u, s, r, !0)),
                vt !== (r === null ? 0 : r.length) && (e.flags |= 32)),
              (e.flags & 4) !== 0 && t
                ? (ru(e, e.memoizedProps.onUpdate), (Va = l))
                : l !== null && (l.push.apply(l, Va), (Va = l)),
              (Ra = (e.flags & 32) !== 0 ? !0 : o);
            break;
          default:
            Mr(t, e);
        }
    }
    function Pa(e, t) {
      if (t.subtreeFlags & 8772)
        for (t = t.child; t !== null; ) VC(e, t.alternate, t), (t = t.sibling);
    }
    function Ro(e, t) {
      for (e = e.child; e !== null; ) {
        var a = e,
          o = t;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            tl(4, a, a.return), Ro(a, o);
            break;
          case 1:
            et(a, a.return);
            var l = a.stateNode;
            typeof l.componentWillUnmount == "function" && MC(a, a.return, l),
              Ro(a, o);
            break;
          case 27:
            (o & 2) !== 0 && TI(a.stateNode, a.type, a.memoizedProps);
          case 5:
            et(a, a.return), (a.tag !== 5 && a.tag !== 27) || Ls(a), Ro(a, o);
            break;
          case 6:
            Ls(a);
            break;
          case 26:
            et(a, a.return),
              (l = a.stateNode),
              a.memoizedState !== null ||
                l === null ||
                ee ||
                l.parentNode.removeChild(l),
              Ro(a, o);
            break;
          case 22:
            a.memoizedState === null && Ro(a, o);
            break;
          case 30:
            et(a, a.return), Ro(a, o);
            break;
          case 7:
            et(a, a.return);
          default:
            Ro(a, o);
        }
        e = e.sibling;
      }
    }
    function xa(e, t, a) {
      for (
        a = (t.subtreeFlags & 8772) !== 0 ? a : a & -2, t = t.child;
        t !== null;

      ) {
        var o = t.alternate,
          l = e,
          r = t,
          u = r.flags,
          s = (a & 1) !== 0;
        switch (r.tag) {
          case 0:
          case 11:
          case 15:
            xa(l, r, a), js(4, r);
            break;
          case 1:
            if (
              (xa(l, r, a),
              (o = r),
              (l = o.stateNode),
              typeof l.componentDidMount == "function")
            )
              try {
                l.componentDidMount();
              } catch (d) {
                se(o, o.return, d);
              }
            if (((o = r), (l = o.updateQueue), l !== null)) {
              var n = o.stateNode;
              try {
                var i = l.shared.hiddenCallbacks;
                if (i !== null)
                  for (
                    l.shared.hiddenCallbacks = null, l = 0;
                    l < i.length;
                    l++
                  )
                    qy(i[l], n);
              } catch (d) {
                se(o, o.return, d);
              }
            }
            s && u & 64 && DC(r), Oa(r, r.return);
            break;
          case 27:
            (a & 2) !== 0 && BC(r);
          case 5:
            (r.tag !== 5 && r.tag !== 27) || tS(r),
              xa(l, r, a),
              s && o === null && u & 4 && Xm(r),
              Oa(r, r.return);
            break;
          case 6:
            tS(r);
            break;
          case 26:
            (n = r.stateNode),
              r.memoizedState !== null ||
                n === null ||
                Ke ||
                gp(Os(n.ownerDocument), r.type, n),
              xa(l, r, a),
              s && o === null && u & 4 && Xm(r),
              Oa(r, r.return);
            break;
          case 12:
            xa(l, r, a);
            break;
          case 31:
            xa(l, r, a), s && u & 4 && HC(l, r);
            break;
          case 13:
            xa(l, r, a), s && u & 4 && zC(l, r);
            break;
          case 22:
            r.memoizedState === null && xa(l, r, a), Oa(r, r.return);
            break;
          case 30:
            xa(l, r, a), Oa(r, r.return);
            break;
          case 7:
            Oa(r, r.return);
          default:
            xa(l, r, a);
        }
        t = t.sibling;
      }
    }
    function lh(e, t) {
      var a = null;
      e !== null &&
        e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (a = e.memoizedState.cachePool.pool),
        (e = null),
        t.memoizedState !== null &&
          t.memoizedState.cachePool !== null &&
          (e = t.memoizedState.cachePool.pool),
        e !== a && (e != null && e.refCount++, a != null && _s(a));
    }
    function rh(e, t) {
      (e = null),
        t.alternate !== null && (e = t.alternate.memoizedState.cache),
        (t = t.memoizedState.cache),
        t !== e && (t.refCount++, e != null && _s(e));
    }
    function Jt(e, t, a, o) {
      var l = (a & 335544064) === a;
      if (t.subtreeFlags & (l ? 10262 : 10256))
        for (t = t.child; t !== null; ) _C(e, t, a, o), (t = t.sibling);
      else l && PC(t);
    }
    function _C(e, t, a, o) {
      var l = (a & 335544064) === a;
      l &&
        t.alternate === null &&
        t.return !== null &&
        t.return.alternate !== null &&
        Pi(t);
      var r = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          Jt(e, t, a, o), r & 2048 && js(9, t);
          break;
        case 1:
          Jt(e, t, a, o);
          break;
        case 3:
          Jt(e, t, a, o),
            l &&
              Wm &&
              ((e = e.containerInfo),
              (e =
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === "HTML"
                  ? e.ownerDocument.body
                  : e),
              e.style.viewTransitionName === "root" &&
                (e.style.viewTransitionName = ""),
              (e = e.ownerDocument.documentElement),
              e !== null &&
                e.style.viewTransitionName === "none" &&
                (e.style.viewTransitionName = "")),
            r & 2048 &&
              ((r = null),
              t.alternate !== null && (r = t.alternate.memoizedState.cache),
              (t = t.memoizedState.cache),
              t !== r && (t.refCount++, r != null && _s(r)));
          break;
        case 12:
          if (r & 2048) {
            Jt(e, t, a, o), (r = t.stateNode);
            try {
              var u = t.memoizedProps,
                s = u.id,
                n = u.onPostCommit;
              typeof n == "function" &&
                n(
                  s,
                  t.alternate === null ? "mount" : "update",
                  r.passiveEffectDuration,
                  -0
                );
            } catch (i) {
              se(t, t.return, i);
            }
          } else Jt(e, t, a, o);
          break;
        case 31:
          Jt(e, t, a, o);
          break;
        case 13:
          Jt(e, t, a, o);
          break;
        case 23:
          break;
        case 22:
          (u = t.stateNode),
            (s = t.alternate),
            t.memoizedState !== null
              ? (l && s !== null && s.memoizedState === null && Pi(s),
                u._visibility & 2 ? Jt(e, t, a, o) : Ss(e, t))
              : (l && s !== null && s.memoizedState !== null && Pi(t),
                u._visibility & 2
                  ? Jt(e, t, a, o)
                  : ((u._visibility |= 2),
                    Br(e, t, a, o, (t.subtreeFlags & 10256) !== 0 || !1))),
            r & 2048 && lh(s, t);
          break;
        case 24:
          Jt(e, t, a, o), r & 2048 && rh(t.alternate, t);
          break;
        case 30:
          l &&
            ((r = t.alternate),
            r !== null && (Na(r.child, !0), Na(t.child, !0))),
            Jt(e, t, a, o);
          break;
        default:
          Jt(e, t, a, o);
      }
    }
    function Br(e, t, a, o, l) {
      for (
        l = l && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
        t !== null;

      ) {
        var r = e,
          u = t,
          s = a,
          n = o,
          i = u.flags;
        switch (u.tag) {
          case 0:
          case 11:
          case 15:
            Br(r, u, s, n, l), js(8, u);
            break;
          case 23:
            break;
          case 22:
            var d = u.stateNode;
            u.memoizedState !== null
              ? d._visibility & 2
                ? Br(r, u, s, n, l)
                : Ss(r, u)
              : ((d._visibility |= 2), Br(r, u, s, n, l)),
              l && i & 2048 && lh(u.alternate, u);
            break;
          case 24:
            Br(r, u, s, n, l), l && i & 2048 && rh(u.alternate, u);
            break;
          default:
            Br(r, u, s, n, l);
        }
        t = t.sibling;
      }
    }
    function Ss(e, t) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null; ) {
          var a = e,
            o = t,
            l = o.flags;
          switch (o.tag) {
            case 22:
              Ss(a, o), l & 2048 && lh(o.alternate, o);
              break;
            case 24:
              Ss(a, o), l & 2048 && rh(o.alternate, o);
              break;
            default:
              Ss(a, o);
          }
          t = t.sibling;
        }
    }
    var wl = 8192;
    function bl(e, t, a) {
      if (e.subtreeFlags & wl)
        for (e = e.child; e !== null; ) XC(e, t, a), (e = e.sibling);
    }
    function XC(e, t, a) {
      switch (e.tag) {
        case 26:
          bl(e, t, a),
            e.flags & wl &&
              (e.memoizedState !== null
                ? zM(a, La, e.memoizedState, e.memoizedProps)
                : ((e = e.stateNode), (t & 335544128) === t && BS(a, e)));
          break;
        case 5:
          bl(e, t, a),
            e.flags & wl &&
              ((e = e.stateNode), (t & 335544128) === t && BS(a, e));
          break;
        case 3:
        case 4:
          var o = La;
          (La = Os(e.stateNode.containerInfo)), bl(e, t, a), (La = o);
          break;
        case 22:
          e.memoizedState === null &&
            ((o = e.alternate),
            o !== null && o.memoizedState !== null
              ? ((o = wl), (wl = 16777216), bl(e, t, a), (wl = o))
              : bl(e, t, a));
          break;
        case 30:
          if (
            (e.flags & wl) !== 0 &&
            ((o = e.memoizedProps.name), o != null && o !== "auto")
          ) {
            var l = e.stateNode;
            (l.paired = null), qt === null && (qt = new Map()), qt.set(o, l);
          }
          bl(e, t, a);
          break;
        default:
          bl(e, t, a);
      }
    }
    function jC(e) {
      var t = e.alternate;
      if (t !== null && ((e = t.child), e !== null)) {
        t.child = null;
        do (t = e.sibling), (e.sibling = null), (e = t);
        while (e !== null);
      }
    }
    function ts(e) {
      var t = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (t !== null)
          for (var a = 0; a < t.length; a++) {
            var o = t[a];
            (Ze = o), KC(o, e);
          }
        jC(e);
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null; ) YC(e), (e = e.sibling);
    }
    function YC(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          ts(e), e.flags & 2048 && tl(9, e, e.return);
          break;
        case 3:
          ts(e);
          break;
        case 12:
          ts(e);
          break;
        case 22:
          var t = e.stateNode;
          e.memoizedState !== null &&
          t._visibility & 2 &&
          (e.return === null || e.return.tag !== 13)
            ? ((t._visibility &= -3), Oi(e))
            : ts(e);
          break;
        default:
          ts(e);
      }
    }
    function Oi(e) {
      var t = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (t !== null)
          for (var a = 0; a < t.length; a++) {
            var o = t[a];
            (Ze = o), KC(o, e);
          }
        jC(e);
      }
      for (e = e.child; e !== null; ) {
        switch (((t = e), t.tag)) {
          case 0:
          case 11:
          case 15:
            tl(8, t, t.return), Oi(t);
            break;
          case 22:
            (a = t.stateNode),
              a._visibility & 2 && ((a._visibility &= -3), Oi(t));
            break;
          default:
            Oi(t);
        }
        e = e.sibling;
      }
    }
    function KC(e, t) {
      for (; Ze !== null; ) {
        var a = Ze;
        switch (a.tag) {
          case 0:
          case 11:
          case 15:
            tl(8, a, t);
            break;
          case 23:
          case 22:
            if (
              a.memoizedState !== null &&
              a.memoizedState.cachePool !== null
            ) {
              var o = a.memoizedState.cachePool.pool;
              o != null && o.refCount++;
            }
            break;
          case 24:
            _s(a.memoizedState.cache);
        }
        if (((o = a.child), o !== null)) (o.return = a), (Ze = o);
        else
          e: for (a = e; Ze !== null; ) {
            o = Ze;
            var l = o.sibling,
              r = o.return;
            if ((kC(o), o === a)) {
              Ze = null;
              break e;
            }
            if (l !== null) {
              (l.return = r), (Ze = l);
              break e;
            }
            Ze = r;
          }
      }
    }
    var k1 = {
        getCacheForType: function (e) {
          var t = at(Re),
            a = t.data.get(e);
          return a === void 0 && ((a = e()), t.data.set(e, a)), a;
        },
        cacheSignal: function () {
          return at(Re).controller.signal;
        },
      },
      U1 = typeof WeakMap == "function" ? WeakMap : Map,
      J = 0,
      de = null,
      G = null,
      j = 0,
      re = 0,
      Pt = null,
      Ho = !1,
      xu = !1,
      uh = !1,
      mo = 0,
      De = 0,
      al = 0,
      ql = 0,
      nf = 0,
      kt = 0,
      lu = 0,
      ys = null,
      It = null,
      ep = !1,
      Ef = 0,
      ZC = 0,
      ff = 1 / 0,
      df = null,
      Ko = null,
      Ae = 0,
      ya = null,
      _l = null,
      Fa = 0,
      tp = 0,
      ap = null,
      QC = null,
      Wr = null,
      Jr = null,
      $r = null,
      Cs = 0,
      Vi = null;
    function Ft() {
      return (J & 2) !== 0 && j !== 0 ? j & -j : V.T !== null ? nh() : ey();
    }
    function WC() {
      if (kt === 0)
        if ((j & 536870912) === 0 || z) {
          var e = oi;
          (oi <<= 1), (oi & 3932160) === 0 && (oi = 262144), (kt = e);
        } else kt = 536870912;
      return (e = ut.current), e !== null && (e.flags |= 32), kt;
    }
    function ru(e, t) {
      if (t != null) {
        var a = e.stateNode,
          o = a.ref;
        o === null && (o = a.ref = LI(no(e.memoizedProps, a))),
          Jr === null && (Jr = []),
          Jr.push(t.bind(null, o));
      }
    }
    function Tt(e, t, a) {
      ((e === de && (re === 2 || re === 9)) ||
        e.cancelPendingCommit !== null) &&
        (uu(e, 0), zo(e, j, kt, !1)),
        Fs(e, a),
        ((J & 2) === 0 || e !== de) &&
          (e === de &&
            ((J & 2) === 0 && (ql |= a), De === 4 && zo(e, j, kt, !1)),
          _a(e));
    }
    function JC(e, t, a) {
      if ((J & 6) !== 0) throw Error(A(327));
      var o = (!a && (t & 127) === 0 && (t & e.expiredLanes) === 0) || zs(e, t),
        l = o ? F1(e, t) : em(e, t, !0),
        r = o;
      do {
        if (l === 0) {
          xu && !o && zo(e, t, 0, !1);
          break;
        } else {
          if (((a = e.current.alternate), r && !H1(a))) {
            (l = em(e, t, !1)), (r = !1);
            continue;
          }
          if (l === 2) {
            if (((r = t), e.errorRecoveryDisabledLanes & r)) var u = 0;
            else
              (u = e.pendingLanes & -536870913),
                (u = u !== 0 ? u : u & 536870912 ? 536870912 : 0);
            if (u !== 0) {
              t = u;
              e: {
                var s = e;
                l = ys;
                var n = s.current.memoizedState.isDehydrated;
                if (
                  (n && (uu(s, u).flags |= 256),
                  (u = em(s, u, !1)),
                  u !== 2 && u !== 6)
                ) {
                  if (uh && !n) {
                    (s.errorRecoveryDisabledLanes |= r), (ql |= r), (l = 4);
                    break e;
                  }
                  (r = It),
                    (It = l),
                    r !== null &&
                      (It === null ? (It = r) : It.push.apply(It, r));
                }
                l = u;
              }
              if (((r = !1), l !== 2)) continue;
            }
          }
          if (l === 1) {
            uu(e, 0), zo(e, t, 0, !0);
            break;
          }
          e: {
            switch (((o = e), (r = l), r)) {
              case 0:
              case 1:
                throw Error(A(345));
              case 4:
                if ((t & 4194048) !== t && (t & 62914560) !== t) break;
              case 6:
                zo(o, t, kt, !Ho);
                break e;
              case 2:
                It = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(A(329));
            }
            if ((t & 62914560) === t && ((l = Ef + 300 - Ut()), 10 < l)) {
              if ((zo(o, t, kt, !Ho), xf(o, 0, !0) !== 0)) break e;
              (Fa = t),
                (o.timeoutHandle = fh(
                  rS.bind(
                    null,
                    o,
                    a,
                    It,
                    df,
                    ep,
                    t,
                    kt,
                    ql,
                    lu,
                    Ho,
                    r,
                    "Throttled",
                    -0,
                    0
                  ),
                  l
                ));
              break e;
            }
            rS(o, a, It, df, ep, t, kt, ql, lu, Ho, r, null, -0, 0);
          }
        }
        break;
      } while (!0);
      _a(e);
    }
    function rS(e, t, a, o, l, r, u, s, n, i, d, c, f, m) {
      e.timeoutHandle = -1;
      var S = t.subtreeFlags,
        x = (r & 335544064) === r;
      if (
        ((c = null),
        (x || S & 8192 || (S & 16785408) === 16785408) &&
          ((c = {
            stylesheets: null,
            count: 0,
            imgCount: 0,
            imgBytes: 0,
            suspenseyImages: [],
            waitingForImages: !0,
            waitingForViewTransition: !1,
            unsuspend: ka,
          }),
          (qt = null),
          XC(t, r, c),
          x &&
            ((S = c),
            (x = e.containerInfo),
            (x = (x.nodeType === 9 ? x : x.ownerDocument)
              .__reactViewTransition),
            x != null &&
              (S.count++,
              (S.waitingForViewTransition = !0),
              (S = Vs.bind(S)),
              x.finished.then(S, S))),
          (S =
            (r & 62914560) === r
              ? Ef - Ut()
              : (r & 4194048) === r
              ? ZC - Ut()
              : 0),
          (S = FM(c, S)),
          S !== null))
      ) {
        (Fa = r),
          (e.cancelPendingCommit = S(
            sS.bind(null, e, t, r, a, o, l, u, s, n, i, d, c, null, f, m)
          )),
          zo(e, r, u, !i);
        return;
      }
      sS(e, t, r, a, o, l, u, s, n, i, d, c);
    }
    function H1(e) {
      for (var t = e; ; ) {
        var a = t.tag;
        if (
          (a === 0 || a === 11 || a === 15) &&
          t.flags & 16384 &&
          ((a = t.updateQueue), a !== null && ((a = a.stores), a !== null))
        )
          for (var o = 0; o < a.length; o++) {
            var l = a[o],
              r = l.getSnapshot;
            l = l.value;
            try {
              if (!Nt(r(), l)) return !1;
            } catch {
              return !1;
            }
          }
        if (((a = t.child), t.subtreeFlags & 16384 && a !== null))
          (a.return = t), (t = a);
        else {
          if (t === e) break;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === e) return !0;
            t = t.return;
          }
          (t.sibling.return = t.return), (t = t.sibling);
        }
      }
      return !0;
    }
    function zo(e, t, a, o) {
      (t = ZS(e, t)),
        (t &= ~nf),
        (t &= ~ql),
        (e.suspendedLanes |= t),
        (e.pingedLanes &= ~t),
        o && (e.warmLanes |= t),
        (o = e.expirationTimes);
      for (var l = t; 0 < l; ) {
        var r = 31 - zt(l),
          u = 1 << r;
        (o[r] = -1), (l &= ~u);
      }
      a !== 0 && WS(e, a, t);
    }
    function Rf() {
      return (J & 6) === 0 ? (Ys(0, !1), !1) : !0;
    }
    function sh() {
      if (G !== null) {
        if (re === 0) var e = G.return;
        else (e = G), (lo = Zl = null), _p(e), (Kr = null), (Ms = 0), (e = G);
        for (; e !== null; ) bC(e.alternate, e), (e = e.return);
        G = null;
      }
    }
    function uu(e, t) {
      var a = e.timeoutHandle;
      return (
        a !== -1 && ((e.timeoutHandle = -1), sM(a)),
        (a = e.cancelPendingCommit),
        a !== null && ((e.cancelPendingCommit = null), a()),
        (Fa = 0),
        sh(),
        (de = e),
        (G = a = ro(e.current, null)),
        (j = t),
        (re = 0),
        (Pt = null),
        (Ho = !1),
        (xu = zs(e, t)),
        (uh = !1),
        (lu = kt = nf = ql = al = De = 0),
        (It = ys = null),
        (ep = !1),
        (mo = ZS(e, t)),
        If(),
        a
      );
    }
    function $C(e, t) {
      (H = null),
        (V.H = af),
        t === hu || t === Tf
          ? ((t = RL()), (re = 3))
          : t === qp
          ? ((t = RL()), (re = 4))
          : (re =
              t === Jp
                ? 8
                : t !== null &&
                  typeof t == "object" &&
                  typeof t.then == "function"
                ? 6
                : 1),
        (Pt = t),
        G === null && ((De = 1), of(e, oa(t, e.current)));
    }
    function eI() {
      var e = ut.current;
      return e === null
        ? !0
        : (j & 4194048) === j
        ? ft === null
        : (j & 62914560) === j || (j & 536870912) !== 0
        ? e === ft
        : !1;
    }
    function tI() {
      var e = V.H;
      return (V.H = af), e === null ? af : e;
    }
    function aI() {
      var e = V.A;
      return (V.A = k1), e;
    }
    function cf() {
      (De = 4),
        Ho || ((j & 4194048) !== j && ut.current !== null) || (xu = !0),
        ((al & 134217727) === 0 && (ql & 134217727) === 0) ||
          de === null ||
          zo(de, j, kt, !1);
    }
    function em(e, t, a) {
      var o = J;
      J |= 2;
      var l = tI(),
        r = aI();
      (de !== e || j !== t) && ((df = null), uu(e, t)), (t = !1);
      var u = De;
      e: do
        try {
          if (re !== 0 && G !== null) {
            var s = G,
              n = Pt;
            switch (re) {
              case 8:
                sh(), (u = 6);
                break e;
              case 3:
              case 2:
              case 9:
              case 6:
                ut.current === null && (t = !0);
                var i = re;
                if (((re = 0), (Pt = null), Gr(e, s, n, i), a && xu)) {
                  u = 0;
                  break e;
                }
                break;
              default:
                (i = re), (re = 0), (Pt = null), Gr(e, s, n, i);
            }
          }
          z1(), (u = De);
          break;
        } catch (d) {
          $C(e, d);
        }
      while (!0);
      return (
        t && e.shellSuspendCounter++,
        (lo = Zl = null),
        (J = o),
        (V.H = l),
        (V.A = r),
        G === null && ((de = null), (j = 0), If()),
        u
      );
    }
    function z1() {
      for (; G !== null; ) oI(G);
    }
    function F1(e, t) {
      var a = J;
      J |= 2;
      var o = tI(),
        l = aI();
      de !== e || j !== t
        ? ((df = null), (ff = Ut() + 500), uu(e, t))
        : (xu = zs(e, t));
      e: do
        try {
          if (re !== 0 && G !== null) {
            t = G;
            var r = Pt;
            t: switch (re) {
              case 1:
                (re = 0), (Pt = null), Gr(e, t, r, 1);
                break;
              case 2:
              case 9:
                if (EL(r)) {
                  (re = 0), (Pt = null), uS(t);
                  break;
                }
                (t = function () {
                  (re !== 2 && re !== 9) || de !== e || (re = 7), _a(e);
                }),
                  r.then(t, t);
                break e;
              case 3:
                re = 7;
                break e;
              case 4:
                re = 5;
                break e;
              case 7:
                EL(r)
                  ? ((re = 0), (Pt = null), uS(t))
                  : ((re = 0), (Pt = null), Gr(e, t, r, 7));
                break;
              case 5:
                var u = null;
                switch (G.tag) {
                  case 26:
                    u = G.memoizedState;
                  case 5:
                  case 27:
                    var s = G;
                    if (u ? MI(u) : s.stateNode.complete) {
                      (re = 0), (Pt = null);
                      var n = s.sibling;
                      if (n !== null) G = n;
                      else {
                        var i = s.return;
                        i !== null ? ((G = i), Pf(i)) : (G = null);
                      }
                      break t;
                    }
                }
                (re = 0), (Pt = null), Gr(e, t, r, 5);
                break;
              case 6:
                (re = 0), (Pt = null), Gr(e, t, r, 6);
                break;
              case 8:
                sh(), (De = 6);
                break e;
              default:
                throw Error(A(462));
            }
          }
          N1();
          break;
        } catch (d) {
          $C(e, d);
        }
      while (!0);
      return (
        (lo = Zl = null),
        (V.H = o),
        (V.A = l),
        (J = a),
        G !== null ? 0 : ((de = null), (j = 0), If(), De)
      );
    }
    function N1() {
      for (; G !== null && !rD(); ) oI(G);
    }
    function oI(e) {
      var t = TC(e.alternate, e, mo);
      (e.memoizedProps = e.pendingProps), t === null ? Pf(e) : (G = t);
    }
    function uS(e) {
      var t = e,
        a = t.alternate;
      switch (t.tag) {
        case 15:
        case 0:
          t = KL(a, t, t.pendingProps, t.type, void 0, j);
          break;
        case 11:
          t = KL(a, t, t.pendingProps, t.type.render, t.ref, j);
          break;
        case 5:
          _p(t);
          var o = t;
          o === We &&
            (z
              ? (Zi(o),
                o.tag === 5 && o.stateNode != null && (ge = o.stateNode))
              : (Zi(o), (z = !0)));
        default:
          bC(a, t), (t = G = Dy(t, mo)), (t = TC(a, t, mo));
      }
      (e.memoizedProps = e.pendingProps), t === null ? Pf(e) : (G = t);
    }
    function Gr(e, t, a, o) {
      (lo = Zl = null), _p(t), (Kr = null), (Ms = 0);
      var l = t.return;
      try {
        if (w1(e, l, t, a, j)) {
          (De = 1), of(e, oa(a, e.current)), (G = null);
          return;
        }
      } catch (r) {
        if (l !== null) throw ((G = l), r);
        (De = 1), of(e, oa(a, e.current)), (G = null);
        return;
      }
      t.flags & 32768
        ? (z || o === 1
            ? (e = !0)
            : xu || (j & 536870912) !== 0
            ? (e = !1)
            : ((Ho = e = !0),
              (o === 2 || o === 9 || o === 3 || o === 6) &&
                ((o = ut.current),
                o !== null && o.tag === 13 && (o.flags |= 16384))),
          lI(t, e))
        : Pf(t);
    }
    function Pf(e) {
      var t = e;
      do {
        if ((t.flags & 32768) !== 0) {
          lI(t, Ho);
          return;
        }
        e = t.return;
        var a = P1(t.alternate, t, mo);
        if (a !== null) {
          G = a;
          return;
        }
        if (((t = t.sibling), t !== null)) {
          G = t;
          return;
        }
        G = t = e;
      } while (t !== null);
      De === 0 && (De = 5);
    }
    function lI(e, t) {
      do {
        var a = O1(e.alternate, e);
        if (a !== null) {
          (a.flags &= 32767), (G = a);
          return;
        }
        if (
          ((a = e.return),
          a !== null &&
            ((a.flags |= 32768), (a.subtreeFlags = 0), (a.deletions = null)),
          !t && ((e = e.sibling), e !== null))
        ) {
          G = e;
          return;
        }
        G = e = a;
      } while (e !== null);
      (De = 6), (G = null);
    }
    function sS(e, t, a, o, l, r, u, s, n, i, d, c) {
      e.cancelPendingCommit = null;
      do Of();
      while (Ae !== 0);
      if ((J & 6) !== 0) throw Error(A(327));
      if (t !== null) {
        if (t === e.current) throw Error(A(177));
        e === de && ((G = de = null), (j = 0)),
          (_l = t),
          (ya = e),
          (Fa = a),
          (ap = l),
          (QC = o),
          G1(e, t, a, u, s, n, c);
      }
    }
    function G1(e, t, a, o, l, r, u) {
      var s = t.lanes | t.childLanes;
      if (
        ((tp = s),
        (s |= Bp),
        hD(e, a, s, o, l, r),
        (Jr = null),
        (a & 335544064) === a
          ? (($r = x1(e)), (o = 10262))
          : (($r = null), (o = 10256)),
        (t.subtreeFlags & o) !== 0 || (t.flags & o) !== 0
          ? ((e.callbackNode = null),
            (e.callbackPriority = 0),
            Z1(_i, function () {
              return up(), null;
            }))
          : ((e.callbackNode = null), (e.callbackPriority = 0)),
        (uf = !1),
        (o = (t.flags & 13878) !== 0),
        (t.subtreeFlags & 13878) !== 0 || o)
      ) {
        (o = V.T), (V.T = null), (l = $.p), ($.p = 2), (r = J), (J |= 4);
        try {
          V1(e, t, a);
        } finally {
          (J = r), ($.p = l), (V.T = o);
        }
      }
      (Ae = 1),
        uf
          ? (Wr = mM(
              u,
              e.containerInfo,
              $r,
              op,
              lp,
              X1,
              rp,
              up,
              _1,
              null,
              null
            ))
          : (op(), lp(), rp());
    }
    function _1(e) {
      if (Ae !== 0) {
        var t = ya.onRecoverableError;
        t(e, { componentStack: null });
      }
    }
    function X1() {
      Ae === 3 && ((Ae = 0), GC(_l, ya), (Ae = 4));
    }
    function op() {
      if (Ae === 1) {
        Ae = 0;
        var e = ya,
          t = _l,
          a = Fa,
          o = (t.flags & 13878) !== 0;
        if ((t.subtreeFlags & 13878) !== 0 || o) {
          (o = V.T), (V.T = null);
          var l = $.p;
          $.p = 2;
          var r = J;
          J |= 4;
          try {
            (ns = sf = !1), FC(t, e, a), (a = fp);
            var u = Sy(e.containerInfo),
              s = a.focusedElem,
              n = a.selectionRange;
            if (
              u !== s &&
              s &&
              s.ownerDocument &&
              Ly(s.ownerDocument.documentElement, s)
            ) {
              if (n !== null && wp(s)) {
                var i = n.start,
                  d = n.end;
                if ((d === void 0 && (d = i), "selectionStart" in s))
                  (s.selectionStart = i),
                    (s.selectionEnd = Math.min(d, s.value.length));
                else {
                  var c = s.ownerDocument || document,
                    f = (c && c.defaultView) || window;
                  if (f.getSelection) {
                    var m = f.getSelection(),
                      S = s.textContent.length,
                      x = Math.min(n.start, S),
                      L = n.end === void 0 ? x : Math.min(n.end, S);
                    !m.extend && x > L && ((u = L), (L = x), (x = u));
                    var h = vL(s, x),
                      p = vL(s, L);
                    if (
                      h &&
                      p &&
                      (m.rangeCount !== 1 ||
                        m.anchorNode !== h.node ||
                        m.anchorOffset !== h.offset ||
                        m.focusNode !== p.node ||
                        m.focusOffset !== p.offset)
                    ) {
                      var g = c.createRange();
                      g.setStart(h.node, h.offset),
                        m.removeAllRanges(),
                        x > L
                          ? (m.addRange(g), m.extend(p.node, p.offset))
                          : (g.setEnd(p.node, p.offset), m.addRange(g));
                    }
                  }
                }
              }
              for (c = [], m = s; (m = m.parentNode); )
                m.nodeType === 1 &&
                  c.push({ element: m, left: m.scrollLeft, top: m.scrollTop });
              for (
                typeof s.focus == "function" && s.focus(), s = 0;
                s < c.length;
                s++
              ) {
                var y = c[s];
                (y.element.scrollLeft = y.left), (y.element.scrollTop = y.top);
              }
            }
            (du = !!ip), (fp = ip = null);
          } finally {
            (J = r), ($.p = l), (V.T = o);
          }
        }
        (e.current = t), (Ae = 2);
      }
    }
    function lp() {
      if (Ae === 2) {
        Ae = 0;
        var e = ya,
          t = _l,
          a = (t.flags & 8772) !== 0;
        if ((t.subtreeFlags & 8772) !== 0 || a) {
          (a = V.T), (V.T = null);
          var o = $.p;
          $.p = 2;
          var l = J;
          J |= 4;
          try {
            VC(e, t.alternate, t);
          } finally {
            (J = l), ($.p = o), (V.T = a);
          }
        }
        Ae = 3;
      }
    }
    function rp() {
      if (Ae === 4 || Ae === 3) {
        Ae = 0;
        var e = Wr;
        (Wr = null), uD();
        var t = ya,
          a = _l,
          o = Fa,
          l = QC,
          r = (o & 335544064) === o ? 10262 : 10256;
        if (
          ((a.subtreeFlags & r) !== 0 || (a.flags & r) !== 0
            ? (Ae = 5)
            : ((Ae = 0), (_l = ya = null), rI(t, t.pendingLanes)),
          (r = t.pendingLanes),
          r === 0 && (Ko = null),
          vp(o),
          (a = a.stateNode),
          Ht && typeof Ht.onCommitFiberRoot == "function")
        )
          try {
            Ht.onCommitFiberRoot(
              Hs,
              a,
              void 0,
              (a.current.flags & 128) === 128
            );
          } catch {}
        if (l !== null) {
          (a = V.T), (r = $.p), ($.p = 2), (V.T = null);
          try {
            for (var u = t.onRecoverableError, s = 0; s < l.length; s++) {
              var n = l[s];
              u(n.value, { componentStack: n.stack });
            }
          } finally {
            (V.T = a), ($.p = r);
          }
        }
        if (
          ((l = Jr),
          (u = $r),
          ($r = null),
          l !== null && ((Jr = null), u === null && (u = []), e !== null))
        )
          for (n = 0; n < l.length; n++)
            (a = (0, l[n])(u)), a !== void 0 && e.finished.finally(a);
        (Fa & 3) !== 0 && Of(),
          _a(t),
          (r = t.pendingLanes),
          (o & 261930) !== 0 && (r & 42) !== 0
            ? t === Vi
              ? Cs++
              : ((Cs = 0), (Vi = t))
            : ((Cs = 0), (Vi = null)),
          Ys(0, !1);
      }
    }
    function rI(e, t) {
      (e.pooledCacheLanes &= t) === 0 &&
        ((t = e.pooledCache), t != null && ((e.pooledCache = null), _s(t)));
    }
    function Of() {
      return (
        Wr !== null && (Wr.skipTransition(), (Wr = null)),
        op(),
        lp(),
        rp(),
        up()
      );
    }
    function up() {
      if (Ae !== 5) return !1;
      var e = ya,
        t = tp;
      tp = 0;
      var a = vp(Fa),
        o = V.T,
        l = $.p;
      try {
        ($.p = 32 > a ? 32 : a), (V.T = null), (a = ap), (ap = null);
        var r = ya,
          u = Fa;
        if (((Ae = 0), (_l = ya = null), (Fa = 0), (J & 6) !== 0))
          throw Error(A(331));
        var s = J;
        if (
          ((J |= 4),
          YC(r.current),
          _C(r, r.current, u, a),
          (J = s),
          Ys(0, !1),
          Ht && typeof Ht.onPostCommitFiberRoot == "function")
        )
          try {
            Ht.onPostCommitFiberRoot(Hs, r);
          } catch {}
        return !0;
      } finally {
        ($.p = l), (V.T = o), rI(e, t);
      }
    }
    function nS(e, t, a) {
      (t = oa(a, t)),
        (t = Hm(e.stateNode, t, 2)),
        (e = Xo(e, t, 2)),
        e !== null && (Fs(e, 2), _a(e));
    }
    function se(e, t, a) {
      if (e.tag === 3) nS(e, e, a);
      else
        for (; t !== null; ) {
          if (t.tag === 3) {
            nS(t, e, a);
            break;
          } else if (t.tag === 1) {
            var o = t.stateNode;
            if (
              typeof t.type.getDerivedStateFromError == "function" ||
              (typeof o.componentDidCatch == "function" &&
                (Ko === null || !Ko.has(o)))
            ) {
              (e = oa(a, e)),
                (a = yC(2)),
                (o = Xo(t, a, 2)),
                o !== null && (CC(a, o, t, e), Fs(o, 2), _a(o));
              break;
            }
          }
          t = t.return;
        }
    }
    function tm(e, t, a) {
      var o = e.pingCache;
      if (o === null) {
        o = e.pingCache = new U1();
        var l = new Set();
        o.set(t, l);
      } else (l = o.get(t)), l === void 0 && ((l = new Set()), o.set(t, l));
      l.has(a) ||
        ((uh = !0), l.add(a), (e = j1.bind(null, e, t, a)), t.then(e, e));
    }
    function j1(e, t, a) {
      var o = e.pingCache;
      o !== null && o.delete(t),
        (e.pingedLanes |= e.suspendedLanes & a),
        (e.warmLanes &= ~a),
        de === e &&
          (j & a) === a &&
          ((De === 4 ||
            (De === 3 && (j & 62914560) === j && 300 > Ut() - Ef)) &&
          (J & 2) === 0
            ? uu(e, 0)
            : (nf |= a),
          lu === j && (lu = 0)),
        _a(e);
    }
    function uI(e, t) {
      t === 0 && (t = QS()), (e = Kl(e, t)), e !== null && (Fs(e, t), _a(e));
    }
    function Y1(e) {
      var t = e.memoizedState,
        a = 0;
      t !== null && (a = t.retryLane), uI(e, a);
    }
    function K1(e, t) {
      var a = 0;
      switch (e.tag) {
        case 31:
        case 13:
          var o = e.stateNode,
            l = e.memoizedState;
          l !== null && (a = l.retryLane);
          break;
        case 19:
          o = e.stateNode;
          break;
        case 22:
          o = e.stateNode._retryCache;
          break;
        default:
          throw Error(A(314));
      }
      o !== null && o.delete(t), uI(e, a);
    }
    function Z1(e, t) {
      return Cp(e, t);
    }
    var su = null,
      Er = null,
      sp = !1,
      mf = !1,
      am = !1,
      Fo = 0;
    function _a(e) {
      e !== Er &&
        e.next === null &&
        (Er === null ? (su = Er = e) : (Er = Er.next = e)),
        (mf = !0),
        sp || ((sp = !0), W1());
    }
    function Ys(e, t) {
      if (!am && mf) {
        am = !0;
        do
          for (var a = !1, o = su; o !== null; ) {
            if (!t)
              if (e !== 0) {
                var l = o.pendingLanes;
                if (l === 0) var r = 0;
                else {
                  var u = o.suspendedLanes,
                    s = o.pingedLanes;
                  (r = (1 << (31 - zt(42 | e) + 1)) - 1),
                    (r &= l & ~(u & ~s)),
                    (r = r & 201326741 ? (r & 201326741) | 1 : r ? r | 2 : 0);
                }
                r !== 0 && ((a = !0), iS(o, r));
              } else
                (r = j),
                  (r = xf(
                    o,
                    o === de ? r : 0,
                    o.cancelPendingCommit !== null || o.timeoutHandle !== -1
                  )),
                  (r & 3) === 0 || zs(o, r) || ((a = !0), iS(o, r));
            o = o.next;
          }
        while (a);
        am = !1;
      }
    }
    function Q1() {
      sI();
    }
    function sI() {
      mf = sp = !1;
      var e = 0;
      Fo !== 0 && uM() && (e = Fo);
      for (var t = Ut(), a = null, o = su; o !== null; ) {
        var l = o.next,
          r = nI(o, t);
        r === 0
          ? ((o.next = null),
            a === null ? (su = l) : (a.next = l),
            l === null && (Er = a))
          : ((a = o), (e !== 0 || (r & 3) !== 0) && (mf = !0)),
          (o = l);
      }
      (Ae !== 0 && Ae !== 5) || Ys(e, !1), Fo !== 0 && (Fo = 0);
    }
    function nI(e, t) {
      for (
        var a = e.suspendedLanes,
          o = e.pingedLanes,
          l = e.expirationTimes,
          r = e.pendingLanes & -62914561;
        0 < r;

      ) {
        var u = 31 - zt(r),
          s = 1 << u,
          n = l[u];
        n === -1
          ? ((s & a) === 0 || (s & o) !== 0) && (l[u] = pD(s, t))
          : n <= t && (e.expiredLanes |= s),
          (r &= ~s);
      }
      if (
        ((t = de),
        (a = j),
        (a = xf(
          e,
          e === t ? a : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1
        )),
        (o = e.callbackNode),
        a === 0 ||
          (e === t && (re === 2 || re === 9)) ||
          e.cancelPendingCommit !== null)
      )
        return (
          o !== null && o !== null && Oc(o),
          (e.callbackNode = null),
          (e.callbackPriority = 0)
        );
      if ((a & 3) === 0 || zs(e, a)) {
        if (((t = a & -a), t === e.callbackPriority)) return t;
        switch ((o !== null && Oc(o), vp(a))) {
          case 2:
          case 8:
            a = YS;
            break;
          case 32:
            a = _i;
            break;
          case 268435456:
            a = KS;
            break;
          default:
            a = _i;
        }
        return (
          (o = iI.bind(null, e)),
          (a = Cp(a, o)),
          (e.callbackPriority = t),
          (e.callbackNode = a),
          t
        );
      }
      return (
        o !== null && o !== null && Oc(o),
        (e.callbackPriority = 2),
        (e.callbackNode = null),
        2
      );
    }
    function iI(e, t) {
      if (Ae !== 0 && Ae !== 5)
        return (e.callbackNode = null), (e.callbackPriority = 0), null;
      var a = e.callbackNode;
      if (Of() && e.callbackNode !== a) return null;
      var o = j;
      return (
        (o = xf(
          e,
          e === de ? o : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1
        )),
        o === 0
          ? null
          : (JC(e, o, t),
            nI(e, Ut()),
            e.callbackNode != null && e.callbackNode === a
              ? iI.bind(null, e)
              : null)
      );
    }
    function iS(e, t) {
      if (Of()) return null;
      JC(e, t, !0);
    }
    function W1() {
      nM(function () {
        (J & 6) !== 0 ? Cp(jS, Q1) : sI();
      });
    }
    function nh() {
      if (Fo === 0) {
        var e = zl;
        e === 0 && ((e = ai), (ai <<= 1), (ai & 261888) === 0 && (ai = 256)),
          (Fo = e);
      }
      return Fo;
    }
    function fS(e) {
      return e == null || typeof e == "symbol" || typeof e == "boolean"
        ? null
        : typeof e == "function"
        ? e
        : vi(e);
    }
    function J1(e, t, a, o, l) {
      if (t === "submit" && a && a.stateNode === l) {
        var r = fS((l[Dt] || null).action),
          u = o.submitter;
        u &&
          ((t = (t = u[Dt] || null)
            ? fS(t.formAction)
            : u.getAttribute("formAction")),
          t !== null && ((r = t), (u = null)));
        var s = new Sf("action", "action", null, o, l);
        e.push({
          event: s,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (o.defaultPrevented) {
                  if (Fo !== 0) {
                    var n = new FormData(l, u);
                    km(
                      a,
                      { pending: !0, data: n, method: l.method, action: r },
                      null,
                      n
                    );
                  }
                } else
                  typeof r == "function" &&
                    (s.preventDefault(),
                    (n = new FormData(l, u)),
                    km(
                      a,
                      { pending: !0, data: n, method: l.method, action: r },
                      r,
                      n
                    ));
              },
              currentTarget: l,
            },
          ],
        });
      }
    }
    for (xi = 0; xi < bm.length; xi++)
      (Li = bm[xi]),
        (dS = Li.toLowerCase()),
        (cS = Li[0].toUpperCase() + Li.slice(1)),
        Ca(dS, "on" + cS);
    var Li, dS, cS, xi;
    Ca(Cy, "onAnimationEnd");
    Ca(Iy, "onAnimationIteration");
    Ca(vy, "onAnimationStart");
    Ca("dblclick", "onDoubleClick");
    Ca("focusin", "onFocus");
    Ca("focusout", "onBlur");
    Ca(i1, "onTransitionRun");
    Ca(f1, "onTransitionStart");
    Ca(d1, "onTransitionCancel");
    Ca(Ay, "onTransitionEnd");
    tu("onMouseEnter", ["mouseout", "mouseover"]);
    tu("onMouseLeave", ["mouseout", "mouseover"]);
    tu("onPointerEnter", ["pointerout", "pointerover"]);
    tu("onPointerLeave", ["pointerout", "pointerover"]);
    jl(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " "
      )
    );
    jl(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    );
    jl("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
    jl(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    );
    jl(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    );
    jl(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
    var Es =
        "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
          " "
        ),
      $1 = new Set(
        "beforetoggle cancel close invalid load scroll scrollend toggle"
          .split(" ")
          .concat(Es)
      );
    function fI(e, t) {
      t = (t & 4) !== 0;
      for (var a = 0; a < e.length; a++) {
        var o = e[a],
          l = o.event;
        o = o.listeners;
        e: {
          var r = void 0;
          if (t)
            for (var u = o.length - 1; 0 <= u; u--) {
              var s = o[u],
                n = s.instance,
                i = s.currentTarget;
              if (((s = s.listener), n !== r && l.isPropagationStopped()))
                break e;
              (r = s), (l.currentTarget = i);
              try {
                r(l);
              } catch (d) {
                ji(d);
              }
              (l.currentTarget = null), (r = n);
            }
          else
            for (u = 0; u < o.length; u++) {
              if (
                ((s = o[u]),
                (n = s.instance),
                (i = s.currentTarget),
                (s = s.listener),
                n !== r && l.isPropagationStopped())
              )
                break e;
              (r = s), (l.currentTarget = i);
              try {
                r(l);
              } catch (d) {
                ji(d);
              }
              (l.currentTarget = null), (r = n);
            }
        }
      }
    }
    function N(e, t) {
      var a = t[uL];
      a === void 0 && (a = t[uL] = new Set());
      var o = e + "__bubble";
      a.has(o) || (dI(t, e, 2, !1), a.add(o));
    }
    function om(e, t, a) {
      var o = 0;
      t && (o |= 4), dI(a, e, o, t);
    }
    var Si = "_reactListening" + Math.random().toString(36).slice(2);
    function ih(e) {
      if (!e[Si]) {
        (e[Si] = !0),
          ay.forEach(function (a) {
            a !== "selectionchange" &&
              ($1.has(a) || om(a, !1, e), om(a, !0, e));
          });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Si] || ((t[Si] = !0), om("selectionchange", !1, t));
      }
    }
    function dI(e, t, a, o) {
      switch (VI(t)) {
        case 2:
          var l = XM;
          break;
        case 8:
          l = jM;
          break;
        default:
          l = gh;
      }
      (a = l.bind(null, t, a, e)),
        (l = void 0),
        !Im ||
          (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
          (l = !0),
        o
          ? l !== void 0
            ? e.addEventListener(t, a, { capture: !0, passive: l })
            : e.addEventListener(t, a, !0)
          : l !== void 0
          ? e.addEventListener(t, a, { passive: l })
          : e.addEventListener(t, a, !1);
    }
    function lm(e, t, a, o, l) {
      var r = o;
      if ((t & 1) === 0 && (t & 2) === 0 && o !== null)
        e: for (;;) {
          if (o === null) return;
          var u = o.tag;
          if (u === 3 || u === 4) {
            var s = o.stateNode.containerInfo;
            if (s === l) break;
            if (u === 4)
              for (u = o.return; u !== null; ) {
                var n = u.tag;
                if ((n === 3 || n === 4) && u.stateNode.containerInfo === l)
                  return;
                u = u.return;
              }
            for (; s !== null; ) {
              if (((u = Bl(s)), u === null)) return;
              if (((n = u.tag), n === 5 || n === 6 || n === 26 || n === 27)) {
                o = r = u;
                continue e;
              }
              s = s.parentNode;
            }
          }
          o = o.return;
        }
      fy(function () {
        var i = r,
          d = Tp(a),
          c = [];
        e: {
          var f = Ty.get(e);
          if (f !== void 0) {
            var m = Sf,
              S = e;
            switch (e) {
              case "keypress":
                if (Ti(a) === 0) break e;
              case "keydown":
              case "keyup":
                m = HD;
                break;
              case "focusin":
                (S = "focus"), (m = zc);
                break;
              case "focusout":
                (S = "blur"), (m = zc);
                break;
              case "beforeblur":
              case "afterblur":
                m = zc;
                break;
              case "click":
                if (a.button === 2) break e;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                m = pL;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                m = DD;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                m = _D;
                break;
              case Cy:
              case Iy:
              case vy:
                m = BD;
                break;
              case Ay:
                m = jD;
                break;
              case "scroll":
              case "scrollend":
                m = TD;
                break;
              case "wheel":
                m = KD;
                break;
              case "copy":
              case "cut":
              case "paste":
                m = RD;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                m = gL;
                break;
              case "submit":
                m = ND;
                break;
              case "toggle":
              case "beforetoggle":
                m = QD;
            }
            var x = (t & 4) !== 0,
              L = !x && (e === "scroll" || e === "scrollend"),
              h = x ? (f !== null ? f + "Capture" : null) : f;
            x = [];
            for (var p = i, g; p !== null; ) {
              var y = p;
              if (
                ((g = y.stateNode),
                (y = y.tag),
                (y !== 5 && y !== 26 && y !== 27) ||
                  g === null ||
                  h === null ||
                  ((y = vs(p, h)), y != null && x.push(Rs(p, y, g))),
                L)
              )
                break;
              p = p.return;
            }
            0 < x.length &&
              ((f = new m(f, S, null, a, d)),
              c.push({ event: f, listeners: x }));
          }
        }
        if ((t & 7) === 0) {
          e: {
            if (
              ((m = e === "mouseover" || e === "pointerover"),
              (f = e === "mouseout" || e === "pointerout"),
              m &&
                a !== Cm &&
                (S = a.relatedTarget || a.fromElement) &&
                (Bl(S) || S[mu]))
            )
              break e;
            (f || m) &&
              ((S =
                d.window === d
                  ? d
                  : (m = d.ownerDocument)
                  ? m.defaultView || m.parentWindow
                  : window),
              f
                ? ((m = a.relatedTarget || a.toElement),
                  (f = i),
                  (m = m ? Bl(m) : null),
                  m !== null &&
                    ((L = Us(m)),
                    (x = m.tag),
                    m !== L || (x !== 5 && x !== 27 && x !== 6)) &&
                    (m = null))
                : ((f = null), (m = i)),
              f !== m &&
                ((x = pL),
                (y = "onMouseLeave"),
                (h = "onMouseEnter"),
                (p = "mouse"),
                (e === "pointerout" || e === "pointerover") &&
                  ((x = gL),
                  (y = "onPointerLeave"),
                  (h = "onPointerEnter"),
                  (p = "pointer")),
                (L = f == null ? S : us(f)),
                (g = m == null ? S : us(m)),
                (S = new x(y, p + "leave", f, a, d)),
                (S.target = L),
                (S.relatedTarget = g),
                (y = null),
                Bl(d) === i &&
                  ((x = new x(h, p + "enter", m, a, d)),
                  (x.target = g),
                  (x.relatedTarget = L),
                  (y = x)),
                (L = y),
                (x = f && m ? im(f, m, eM) : null),
                f !== null && mS(c, S, f, x, !1),
                m !== null && L !== null && mS(c, L, m, x, !0)));
          }
          e: {
            if (
              ((f = i ? us(i) : window),
              (m = f.nodeName && f.nodeName.toLowerCase()),
              m === "select" || (m === "input" && f.type === "file"))
            )
              var I = yL;
            else if (SL(f))
              if (gy) I = u1;
              else {
                I = l1;
                var b = o1;
              }
            else
              (m = f.nodeName),
                !m ||
                m.toLowerCase() !== "input" ||
                (f.type !== "checkbox" && f.type !== "radio")
                  ? i && Ap(i.elementType) && (I = yL)
                  : (I = r1);
            if (I && (I = I(e, i))) {
              hy(c, I, a, d);
              break e;
            }
            b && b(e, f, i);
          }
          switch (((b = i ? us(i) : window), e)) {
            case "focusin":
              (SL(b) || b.contentEditable === "true") &&
                ((kr = b), (Am = i), (ds = null));
              break;
            case "focusout":
              ds = Am = kr = null;
              break;
            case "mousedown":
              Tm = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              (Tm = !1), AL(c, a, d);
              break;
            case "selectionchange":
              if (n1) break;
            case "keydown":
            case "keyup":
              AL(c, a, d);
          }
          var C;
          if (Mp)
            e: {
              switch (e) {
                case "compositionstart":
                  var v = "onCompositionStart";
                  break e;
                case "compositionend":
                  v = "onCompositionEnd";
                  break e;
                case "compositionupdate":
                  v = "onCompositionUpdate";
                  break e;
              }
              v = void 0;
            }
          else
            qr
              ? my(e, a) && (v = "onCompositionEnd")
              : e === "keydown" &&
                a.keyCode === 229 &&
                (v = "onCompositionStart");
          v &&
            (cy &&
              a.locale !== "ko" &&
              (qr || v !== "onCompositionStart"
                ? v === "onCompositionEnd" && qr && (C = dy())
                : ((ko = d),
                  (bp = "value" in ko ? ko.value : ko.textContent),
                  (qr = !0))),
            (b = pf(i, v)),
            0 < b.length &&
              ((v = new hL(v, e, null, a, d)),
              c.push({ event: v, listeners: b }),
              C ? (v.data = C) : ((C = py(a)), C !== null && (v.data = C)))),
            (C = JD ? $D(e, a) : e1(e, a)) &&
              ((v = pf(i, "onBeforeInput")),
              0 < v.length &&
                ((b = new hL("onBeforeInput", "beforeinput", null, a, d)),
                c.push({ event: b, listeners: v }),
                (b.data = C))),
            J1(c, e, i, a, d);
        }
        fI(c, t);
      });
    }
    function Rs(e, t, a) {
      return { instance: e, listener: t, currentTarget: a };
    }
    function pf(e, t) {
      for (var a = t + "Capture", o = []; e !== null; ) {
        var l = e,
          r = l.stateNode;
        if (
          ((l = l.tag),
          (l !== 5 && l !== 26 && l !== 27) ||
            r === null ||
            ((l = vs(e, a)),
            l != null && o.unshift(Rs(e, l, r)),
            (l = vs(e, t)),
            l != null && o.push(Rs(e, l, r))),
          e.tag === 3)
        )
          return o;
        e = e.return;
      }
      return [];
    }
    function eM(e) {
      if (e === null) return null;
      do e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function mS(e, t, a, o, l) {
      for (var r = t._reactName, u = []; a !== null && a !== o; ) {
        var s = a,
          n = s.alternate,
          i = s.stateNode;
        if (((s = s.tag), n !== null && n === o)) break;
        (s !== 5 && s !== 26 && s !== 27) ||
          i === null ||
          ((n = i),
          l
            ? ((i = vs(a, r)), i != null && u.unshift(Rs(a, i, n)))
            : l || ((i = vs(a, r)), i != null && u.push(Rs(a, i, n)))),
          (a = a.return);
      }
      u.length !== 0 && e.push({ event: t, listeners: u });
    }
    var tM = /\r\n?/g,
      aM = /\u0000|\uFFFD/g;
    function pS(e) {
      return (typeof e == "string" ? e : "" + e)
        .replace(
          tM,
          `
`
        )
        .replace(aM, "");
    }
    function cI(e, t) {
      return (t = pS(t)), pS(e) === t;
    }
    function ue(e, t, a, o, l, r) {
      switch (a) {
        case "children":
          if (typeof o == "string")
            t === "body" || (t === "textarea" && o === "") || au(e, o);
          else if (typeof o == "number" || typeof o == "bigint")
            t !== "body" && au(e, "" + o);
          else return;
          break;
        case "className":
          ri(e, "class", o);
          break;
        case "tabIndex":
          ri(e, "tabindex", o);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          ri(e, a, o);
          break;
        case "style":
          iy(e, o, r);
          return;
        case "data":
          if (t !== "object") {
            ri(e, "data", o);
            break;
          }
        case "src":
        case "href":
          if (o === "" && (t !== "a" || a !== "href")) {
            e.removeAttribute(a);
            break;
          }
          if (
            o == null ||
            typeof o == "function" ||
            typeof o == "symbol" ||
            typeof o == "boolean"
          ) {
            e.removeAttribute(a);
            break;
          }
          (o = vi(o)), e.setAttribute(a, o);
          break;
        case "action":
        case "formAction":
          if (typeof o == "function") {
            e.setAttribute(
              a,
              "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
            );
            break;
          } else
            typeof r == "function" &&
              (a === "formAction"
                ? (t !== "input" && ue(e, t, "name", l.name, l, null),
                  ue(e, t, "formEncType", l.formEncType, l, null),
                  ue(e, t, "formMethod", l.formMethod, l, null),
                  ue(e, t, "formTarget", l.formTarget, l, null))
                : (ue(e, t, "encType", l.encType, l, null),
                  ue(e, t, "method", l.method, l, null),
                  ue(e, t, "target", l.target, l, null)));
          if (o == null || typeof o == "symbol" || typeof o == "boolean") {
            e.removeAttribute(a);
            break;
          }
          (o = vi(o)), e.setAttribute(a, o);
          break;
        case "onClick":
          o != null && (e.onclick = ka);
          return;
        case "onScroll":
          o != null && N("scroll", e);
          return;
        case "onScrollEnd":
          o != null && N("scrollend", e);
          return;
        case "dangerouslySetInnerHTML":
          if (o != null) {
            if (typeof o != "object" || !("__html" in o)) throw Error(A(61));
            if (((a = o.__html), a != null)) {
              if (l.children != null) throw Error(A(60));
              r?.__html !== a && (e.innerHTML = a);
            }
          }
          break;
        case "multiple":
          e.multiple = o && typeof o != "function" && typeof o != "symbol";
          break;
        case "muted":
          e.muted = o && typeof o != "function" && typeof o != "symbol";
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
          break;
        case "autoFocus":
          break;
        case "xlinkHref":
          if (
            o == null ||
            typeof o == "function" ||
            typeof o == "boolean" ||
            typeof o == "symbol"
          ) {
            e.removeAttribute("xlink:href");
            break;
          }
          (a = vi(o)),
            e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a);
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          o != null && typeof o != "function" && typeof o != "symbol"
            ? e.setAttribute(a, o)
            : e.removeAttribute(a);
          break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "credentialless":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
          o && typeof o != "function" && typeof o != "symbol"
            ? e.setAttribute(a, "")
            : e.removeAttribute(a);
          break;
        case "capture":
        case "download":
          o === !0
            ? e.setAttribute(a, "")
            : o !== !1 &&
              o != null &&
              typeof o != "function" &&
              typeof o != "symbol"
            ? e.setAttribute(a, o)
            : e.removeAttribute(a);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          o != null &&
          typeof o != "function" &&
          typeof o != "symbol" &&
          !isNaN(o) &&
          1 <= o
            ? e.setAttribute(a, o)
            : e.removeAttribute(a);
          break;
        case "rowSpan":
        case "start":
          o == null ||
          typeof o == "function" ||
          typeof o == "symbol" ||
          isNaN(o)
            ? e.removeAttribute(a)
            : e.setAttribute(a, o);
          break;
        case "popover":
          N("beforetoggle", e), N("toggle", e), Ii(e, "popover", o);
          break;
        case "xlinkActuate":
          to(e, "http://www.w3.org/1999/xlink", "xlink:actuate", o);
          break;
        case "xlinkArcrole":
          to(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", o);
          break;
        case "xlinkRole":
          to(e, "http://www.w3.org/1999/xlink", "xlink:role", o);
          break;
        case "xlinkShow":
          to(e, "http://www.w3.org/1999/xlink", "xlink:show", o);
          break;
        case "xlinkTitle":
          to(e, "http://www.w3.org/1999/xlink", "xlink:title", o);
          break;
        case "xlinkType":
          to(e, "http://www.w3.org/1999/xlink", "xlink:type", o);
          break;
        case "xmlBase":
          to(e, "http://www.w3.org/XML/1998/namespace", "xml:base", o);
          break;
        case "xmlLang":
          to(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", o);
          break;
        case "xmlSpace":
          to(e, "http://www.w3.org/XML/1998/namespace", "xml:space", o);
          break;
        case "is":
          Ii(e, "is", o);
          break;
        case "innerText":
        case "textContent":
          return;
        default:
          if (
            !(2 < a.length) ||
            (a[0] !== "o" && a[0] !== "O") ||
            (a[1] !== "n" && a[1] !== "N")
          )
            (a = vD.get(a) || a), Ii(e, a, o);
          else return;
      }
      W = !0;
    }
    function np(e, t, a, o, l, r) {
      switch (a) {
        case "style":
          iy(e, o, r);
          return;
        case "dangerouslySetInnerHTML":
          if (o != null) {
            if (typeof o != "object" || !("__html" in o)) throw Error(A(61));
            if (((a = o.__html), a != null)) {
              if (l.children != null) throw Error(A(60));
              r?.__html !== a && (e.innerHTML = a);
            }
          }
          break;
        case "children":
          if (typeof o == "string") au(e, o);
          else if (typeof o == "number" || typeof o == "bigint") au(e, "" + o);
          else return;
          break;
        case "onScroll":
          o != null && N("scroll", e);
          return;
        case "onScrollEnd":
          o != null && N("scrollend", e);
          return;
        case "onClick":
          o != null && (e.onclick = ka);
          return;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
          return;
        case "innerText":
        case "textContent":
          return;
        default:
          if (!oy.hasOwnProperty(a))
            e: {
              if (
                a[0] === "o" &&
                a[1] === "n" &&
                ((l = a.endsWith("Capture")),
                (r = a.slice(2, l ? a.length - 7 : void 0)),
                (t = e[Dt] || null),
                (t = t != null ? t[a] : null),
                typeof t == "function" && e.removeEventListener(r, t, l),
                typeof o == "function")
              ) {
                typeof t != "function" &&
                  t !== null &&
                  (a in e
                    ? (e[a] = null)
                    : e.hasAttribute(a) && e.removeAttribute(a)),
                  e.addEventListener(r, o, l);
                break e;
              }
              (W = !0),
                a in e
                  ? (e[a] = o)
                  : o === !0
                  ? e.setAttribute(a, "")
                  : Ii(e, a, o);
            }
          return;
      }
      W = !0;
    }
    function rt(e, t, a) {
      switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "img":
          N("error", e), N("load", e);
          var o = !1,
            l = !1,
            r;
          for (r in a)
            if (a.hasOwnProperty(r)) {
              var u = a[r];
              if (u != null)
                switch (r) {
                  case "src":
                    o = !0;
                    break;
                  case "srcSet":
                    l = !0;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    throw Error(A(137, t));
                  default:
                    ue(e, t, r, u, a, null);
                }
            }
          l && ue(e, t, "srcSet", a.srcSet, a, null),
            o && ue(e, t, "src", a.src, a, null);
          return;
        case "input":
          N("invalid", e);
          var s = (r = u = l = null),
            n = null,
            i = null;
          for (o in a)
            if (a.hasOwnProperty(o)) {
              var d = a[o];
              if (d != null)
                switch (o) {
                  case "name":
                    l = d;
                    break;
                  case "type":
                    u = d;
                    break;
                  case "checked":
                    n = d;
                    break;
                  case "defaultChecked":
                    i = d;
                    break;
                  case "value":
                    r = d;
                    break;
                  case "defaultValue":
                    s = d;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (d != null) throw Error(A(137, t));
                    break;
                  default:
                    ue(e, t, o, d, a, null);
                }
            }
          uy(e, r, s, n, i, u, l, !1);
          return;
        case "select":
          N("invalid", e), (o = u = r = null);
          for (l in a)
            if (a.hasOwnProperty(l) && ((s = a[l]), s != null))
              switch (l) {
                case "value":
                  r = s;
                  break;
                case "defaultValue":
                  u = s;
                  break;
                case "multiple":
                  o = s;
                default:
                  ue(e, t, l, s, a, null);
              }
          (t = r),
            (a = u),
            (e.multiple = !!o),
            t != null ? Xr(e, !!o, t, !1) : a != null && Xr(e, !!o, a, !0);
          return;
        case "textarea":
          N("invalid", e), (r = l = o = null);
          for (u in a)
            if (a.hasOwnProperty(u) && ((s = a[u]), s != null))
              switch (u) {
                case "value":
                  o = s;
                  break;
                case "defaultValue":
                  l = s;
                  break;
                case "children":
                  r = s;
                  break;
                case "dangerouslySetInnerHTML":
                  if (s != null) throw Error(A(91));
                  break;
                default:
                  ue(e, t, u, s, a, null);
              }
          ny(e, o, l, r);
          return;
        case "option":
          for (n in a)
            a.hasOwnProperty(n) &&
              ((o = a[n]), o != null) &&
              (n === "selected"
                ? (e.selected =
                    o && typeof o != "function" && typeof o != "symbol")
                : ue(e, t, n, o, a, null));
          return;
        case "dialog":
          N("beforetoggle", e), N("toggle", e), N("cancel", e), N("close", e);
          break;
        case "iframe":
        case "object":
          N("load", e);
          break;
        case "video":
        case "audio":
          for (o = 0; o < Es.length; o++) N(Es[o], e);
          break;
        case "image":
          N("error", e), N("load", e);
          break;
        case "details":
          N("toggle", e);
          break;
        case "embed":
        case "source":
        case "link":
          N("error", e), N("load", e);
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
          for (i in a)
            if (a.hasOwnProperty(i) && ((o = a[i]), o != null))
              switch (i) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(A(137, t));
                default:
                  ue(e, t, i, o, a, null);
              }
          return;
        default:
          if (Ap(t)) {
            for (d in a)
              a.hasOwnProperty(d) &&
                ((o = a[d]), o !== void 0 && np(e, t, d, o, a, void 0));
            return;
          }
      }
      for (s in a)
        a.hasOwnProperty(s) &&
          ((o = a[s]), o != null && ue(e, t, s, o, a, null));
    }
    var oM = {};
    function lM(e, t, a, o) {
      switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "input":
          var l = null,
            r = null,
            u = null,
            s = null,
            n = null,
            i = null,
            d = null;
          for (m in a) {
            var c = a[m];
            if (a.hasOwnProperty(m) && c != null)
              switch (m) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  n = c;
                default:
                  o.hasOwnProperty(m) || ue(e, t, m, null, o, c);
              }
          }
          for (var f in o) {
            var m = o[f];
            if (((c = a[f]), o.hasOwnProperty(f) && (m != null || c != null)))
              switch (f) {
                case "type":
                  m !== c && (W = !0), (r = m);
                  break;
                case "name":
                  m !== c && (W = !0), (l = m);
                  break;
                case "checked":
                  m !== c && (W = !0), (i = m);
                  break;
                case "defaultChecked":
                  m !== c && (W = !0), (d = m);
                  break;
                case "value":
                  m !== c && (W = !0), (u = m);
                  break;
                case "defaultValue":
                  m !== c && (W = !0), (s = m);
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (m != null) throw Error(A(137, t));
                  break;
                default:
                  m !== c && ue(e, t, f, m, o, c);
              }
          }
          ym(e, u, s, n, i, d, r, l);
          return;
        case "select":
          m = u = s = f = null;
          for (r in a)
            if (((n = a[r]), a.hasOwnProperty(r) && n != null))
              switch (r) {
                case "value":
                  break;
                case "multiple":
                  m = n;
                default:
                  o.hasOwnProperty(r) || ue(e, t, r, null, o, n);
              }
          for (l in o)
            if (
              ((r = o[l]),
              (n = a[l]),
              o.hasOwnProperty(l) && (r != null || n != null))
            )
              switch (l) {
                case "value":
                  r !== n && (W = !0), (f = r);
                  break;
                case "defaultValue":
                  r !== n && (W = !0), (s = r);
                  break;
                case "multiple":
                  r !== n && (W = !0), (u = r);
                default:
                  r !== n && ue(e, t, l, r, o, n);
              }
          (t = s),
            (a = u),
            (o = m),
            f != null
              ? Xr(e, !!a, f, !1)
              : !!o != !!a &&
                (t != null ? Xr(e, !!a, t, !0) : Xr(e, !!a, a ? [] : "", !1));
          return;
        case "textarea":
          m = f = null;
          for (s in a)
            if (
              ((l = a[s]),
              a.hasOwnProperty(s) && l != null && !o.hasOwnProperty(s))
            )
              switch (s) {
                case "value":
                  break;
                case "children":
                  break;
                default:
                  ue(e, t, s, null, o, l);
              }
          for (u in o)
            if (
              ((l = o[u]),
              (r = a[u]),
              o.hasOwnProperty(u) && (l != null || r != null))
            )
              switch (u) {
                case "value":
                  l !== r && (W = !0), (f = l);
                  break;
                case "defaultValue":
                  l !== r && (W = !0), (m = l);
                  break;
                case "children":
                  break;
                case "dangerouslySetInnerHTML":
                  if (l != null) throw Error(A(91));
                  break;
                default:
                  l !== r && ue(e, t, u, l, o, r);
              }
          sy(e, f, m);
          return;
        case "option":
          for (var S in a)
            (f = a[S]),
              a.hasOwnProperty(S) &&
                f != null &&
                !o.hasOwnProperty(S) &&
                (S === "selected"
                  ? (e.selected = !1)
                  : ue(e, t, S, null, o, f));
          for (n in o)
            (f = o[n]),
              (m = a[n]),
              o.hasOwnProperty(n) &&
                f !== m &&
                (f != null || m != null) &&
                (n === "selected"
                  ? (f !== m && (W = !0),
                    (e.selected =
                      f && typeof f != "function" && typeof f != "symbol"))
                  : ue(e, t, n, f, o, m));
          return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
          for (var x in a)
            (f = a[x]),
              a.hasOwnProperty(x) &&
                f != null &&
                !o.hasOwnProperty(x) &&
                ue(e, t, x, null, o, f);
          for (i in o)
            if (
              ((f = o[i]),
              (m = a[i]),
              o.hasOwnProperty(i) && f !== m && (f != null || m != null))
            )
              switch (i) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (f != null) throw Error(A(137, t));
                  break;
                default:
                  ue(e, t, i, f, o, m);
              }
          return;
        default:
          if (Ap(t)) {
            for (var L in a)
              (f = a[L]),
                a.hasOwnProperty(L) &&
                  f !== void 0 &&
                  !o.hasOwnProperty(L) &&
                  np(e, t, L, void 0, o, f);
            for (d in o)
              (f = o[d]),
                (m = a[d]),
                !o.hasOwnProperty(d) ||
                  f === m ||
                  (f === void 0 && m === void 0) ||
                  np(e, t, d, f, o, m);
            return;
          }
      }
      for (var h in a)
        (f = a[h]),
          a.hasOwnProperty(h) &&
            f != null &&
            !o.hasOwnProperty(h) &&
            ue(e, t, h, null, o, f);
      for (c in o)
        (f = o[c]),
          (m = a[c]),
          !o.hasOwnProperty(c) ||
            f === m ||
            (f == null && m == null) ||
            ue(e, t, c, f, o, m);
    }
    function hS(e) {
      switch (e) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
          return !0;
        default:
          return !1;
      }
    }
    function rM() {
      if (typeof performance.getEntriesByType == "function") {
        for (
          var e = 0, t = 0, a = performance.getEntriesByType("resource"), o = 0;
          o < a.length;
          o++
        ) {
          var l = a[o],
            r = l.transferSize,
            u = l.initiatorType,
            s = l.duration;
          if (r && s && hS(u)) {
            for (u = 0, s = l.responseEnd, o += 1; o < a.length; o++) {
              var n = a[o],
                i = n.startTime;
              if (i > s) break;
              var d = n.transferSize,
                c = n.initiatorType;
              d &&
                hS(c) &&
                ((n = n.responseEnd),
                (u += d * (n < s ? 1 : (s - i) / (n - i))));
            }
            if ((--o, (t += (8 * (r + u)) / (l.duration / 1e3)), e++, 10 < e))
              break;
          }
        }
        if (0 < e) return t / e / 1e6;
      }
      return navigator.connection &&
        ((e = navigator.connection.downlink), typeof e == "number")
        ? e
        : 5;
    }
    var ip = null,
      fp = null;
    function Ps(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function gS(e) {
      switch (e) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function mI(e, t) {
      if (e === 0)
        switch (t) {
          case "svg":
            return 1;
          case "math":
            return 2;
          default:
            return 0;
        }
      return e === 1 && t === "foreignObject" ? 0 : e;
    }
    function pI(e, t, a, o) {
      return (
        (a = Ps(a).createElement(e)),
        (a[tt] = o),
        (a[Dt] = t),
        rt(a, e, t),
        Qe(a),
        a
      );
    }
    function dp(e, t) {
      return (
        e === "textarea" ||
        e === "noscript" ||
        typeof t.children == "string" ||
        typeof t.children == "number" ||
        typeof t.children == "bigint" ||
        (typeof t.dangerouslySetInnerHTML == "object" &&
          t.dangerouslySetInnerHTML !== null &&
          t.dangerouslySetInnerHTML.__html != null)
      );
    }
    var rm = null;
    function uM() {
      var e = window.event;
      return e && e.type === "popstate"
        ? e === rm
          ? !1
          : ((rm = e), !0)
        : ((rm = null), !1);
    }
    var fh = typeof setTimeout == "function" ? setTimeout : void 0,
      sM = typeof clearTimeout == "function" ? clearTimeout : void 0,
      xS = typeof Promise == "function" ? Promise : void 0,
      LS =
        typeof requestAnimationFrame == "function" ? requestAnimationFrame : fh,
      nM =
        typeof queueMicrotask == "function"
          ? queueMicrotask
          : typeof xS < "u"
          ? function (e) {
              return xS.resolve(null).then(e).catch(iM);
            }
          : fh;
    function iM(e) {
      setTimeout(function () {
        throw e;
      });
    }
    function ll(e) {
      return e === "head";
    }
    function SS(e, t) {
      var a = t,
        o = 0;
      do {
        var l = a.nextSibling;
        if ((e.removeChild(a), l && l.nodeType === 8))
          if (((a = l.data), a === "/$" || a === "/&")) {
            if (o === 0) {
              e.removeChild(l), cu(t);
              return;
            }
            o--;
          } else if (
            a === "$" ||
            a === "$?" ||
            a === "$~" ||
            a === "$!" ||
            a === "&"
          )
            o++;
          else if (a === "html") sm(e.ownerDocument.documentElement);
          else if (a === "head") {
            (a = e.ownerDocument.head), sm(a);
            for (var r = a.firstChild; r; ) {
              var u = r.nextSibling,
                s = r.nodeName;
              r[Ns] ||
                s === "SCRIPT" ||
                s === "STYLE" ||
                (s === "LINK" && r.rel.toLowerCase() === "stylesheet") ||
                a.removeChild(r),
                (r = u);
            }
          } else a === "body" && sm(e.ownerDocument.body);
        a = l;
      } while (a);
      cu(t);
    }
    function yS(e, t) {
      var a = e;
      e = 0;
      do {
        var o = a.nextSibling;
        if (
          (a.nodeType === 1
            ? t
              ? ((a._stashedDisplay = a.style.display),
                (a.style.display = "none"))
              : ((a.style.display = a._stashedDisplay || ""),
                a.getAttribute("style") === "" && a.removeAttribute("style"))
            : a.nodeType === 3 &&
              (t
                ? ((a._stashedText = a.nodeValue), (a.nodeValue = ""))
                : (a.nodeValue = a._stashedText || "")),
          o && o.nodeType === 8)
        )
          if (((a = o.data), a === "/$")) {
            if (e === 0) break;
            e--;
          } else (a !== "$" && a !== "$?" && a !== "$~" && a !== "$!") || e++;
        a = o;
      } while (a);
    }
    function hI(e, t, a) {
      if (
        ((t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t),
        (e.style.viewTransitionName = t),
        a != null && (e.style.viewTransitionClass = a),
        (a = getComputedStyle(e)),
        a.display === "inline")
      ) {
        if (((t = e.getClientRects()), t.length === 1)) var o = 1;
        else
          for (var l = (o = 0); l < t.length; l++) {
            var r = t[l];
            0 < r.width && 0 < r.height && o++;
          }
        o === 1 &&
          ((e = e.style),
          (e.display = t.length === 1 ? "inline-block" : "block"),
          (e.marginTop = "-" + a.paddingTop),
          (e.marginBottom = "-" + a.paddingBottom));
      }
    }
    function gI(e, t) {
      (e = e.style), (t = t.style);
      var a =
        t != null
          ? t.hasOwnProperty("viewTransitionName")
            ? t.viewTransitionName
            : t.hasOwnProperty("view-transition-name")
            ? t["view-transition-name"]
            : null
          : null;
      (e.viewTransitionName =
        a == null || typeof a == "boolean" ? "" : ("" + a).trim()),
        (a =
          t != null
            ? t.hasOwnProperty("viewTransitionClass")
              ? t.viewTransitionClass
              : t.hasOwnProperty("view-transition-class")
              ? t["view-transition-class"]
              : null
            : null),
        (e.viewTransitionClass =
          a == null || typeof a == "boolean" ? "" : ("" + a).trim()),
        e.display === "inline-block" &&
          (t == null
            ? (e.display = e.margin = "")
            : ((a = t.display),
              (e.display = a == null || typeof a == "boolean" ? "" : a),
              (a = t.margin),
              a != null
                ? (e.margin = a)
                : ((a = t.hasOwnProperty("marginTop")
                    ? t.marginTop
                    : t["margin-top"]),
                  (e.marginTop = a == null || typeof a == "boolean" ? "" : a),
                  (t = t.hasOwnProperty("marginBottom")
                    ? t.marginBottom
                    : t["margin-bottom"]),
                  (e.marginBottom =
                    t == null || typeof t == "boolean" ? "" : t))));
    }
    function xI(e, t, a) {
      return (
        (a = a.ownerDocument.defaultView),
        {
          rect: e,
          abs: t.position === "absolute" || t.position === "fixed",
          clip:
            t.clipPath !== "none" ||
            t.overflow !== "visible" ||
            t.filter !== "none" ||
            t.mask !== "none" ||
            t.mask !== "none" ||
            t.borderRadius !== "0px",
          view:
            0 <= e.bottom &&
            0 <= e.right &&
            e.top <= a.innerHeight &&
            e.left <= a.innerWidth,
        }
      );
    }
    function cp(e) {
      var t = e.getBoundingClientRect(),
        a = getComputedStyle(e);
      return xI(t, a, e);
    }
    function fM(e) {
      var t = e.getBoundingClientRect();
      t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
      var a = getComputedStyle(e);
      return xI(t, a, e);
    }
    function dM(e) {
      return e.documentElement.clientHeight;
    }
    function cM(e) {
      this.addEventListener("load", e), this.addEventListener("error", e);
    }
    function mM(e, t, a, o, l, r, u, s, n) {
      var i = t.nodeType === 9 ? t : t.ownerDocument;
      try {
        var d = i.startViewTransition({
          update: function () {
            var f = i.defaultView,
              m = f.navigation && f.navigation.transition,
              S = i.fonts.status;
            o();
            var x = [];
            if (
              (S === "loaded" &&
                (dM(i), i.fonts.status === "loading" && x.push(i.fonts.ready)),
              (S = x.length),
              e !== null)
            )
              for (var L = e.suspenseyImages, h = 0, p = 0; p < L.length; p++) {
                var g = L[p];
                if (!g.complete) {
                  var y = g.getBoundingClientRect();
                  if (
                    0 < y.bottom &&
                    0 < y.right &&
                    y.top < f.innerHeight &&
                    y.left < f.innerWidth
                  ) {
                    if (((h += wI(g)), h > Ui)) {
                      x.length = S;
                      break;
                    }
                    (g = new Promise(cM.bind(g))), x.push(g);
                  }
                }
              }
            if (0 < x.length)
              return (
                (f = Promise.race([
                  Promise.all(x),
                  new Promise(function (I) {
                    return setTimeout(I, 500);
                  }),
                ]).then(l, l)),
                (m ? Promise.allSettled([m.finished, f]) : f).then(r, r)
              );
            if ((l(), m)) return m.finished.then(r, r);
            r();
          },
          types: a,
        });
        i.__reactViewTransition = d;
        var c = [];
        return (
          d.ready.then(
            function () {
              for (
                var f = i.documentElement.getAnimations({ subtree: !0 }), m = 0;
                m < f.length;
                m++
              ) {
                var S = f[m],
                  x = S.effect,
                  L = x.pseudoElement;
                if (L != null && L.startsWith("::view-transition")) {
                  c.push(S), (S = x.getKeyframes());
                  for (var h = (L = void 0), p = !0, g = 0; g < S.length; g++) {
                    var y = S[g],
                      I = y.width;
                    if (L === void 0) L = I;
                    else if (L !== I) {
                      p = !1;
                      break;
                    }
                    if (((I = y.height), h === void 0)) h = I;
                    else if (h !== I) {
                      p = !1;
                      break;
                    }
                    delete y.width,
                      delete y.height,
                      y.transform === "none" && delete y.transform;
                  }
                  p &&
                    L !== void 0 &&
                    h !== void 0 &&
                    (x.setKeyframes(S),
                    (p = getComputedStyle(x.target, x.pseudoElement)),
                    p.width !== L || p.height !== h) &&
                    ((p = S[0]),
                    (p.width = L),
                    (p.height = h),
                    (p = S[S.length - 1]),
                    (p.width = L),
                    (p.height = h),
                    x.setKeyframes(S));
                }
              }
              u();
            },
            function (f) {
              i.__reactViewTransition === d && (i.__reactViewTransition = null);
              try {
                typeof f == "object" &&
                  f !== null &&
                  f.name === "InvalidStateError" &&
                  (f.message ===
                    "View transition was skipped because document visibility state is hidden." ||
                    f.message ===
                      "Skipping view transition because document visibility state has become hidden." ||
                    f.message ===
                      "Skipping view transition because viewport size changed." ||
                    f.message ===
                      "Transition was aborted because of invalid state") &&
                  (f = null),
                  f !== null && n(f);
              } finally {
                o(), l(), u();
              }
            }
          ),
          d.finished.finally(function () {
            for (var f = 0; f < c.length; f++) c[f].cancel();
            i.__reactViewTransition === d && (i.__reactViewTransition = null),
              s();
          }),
          d
        );
      } catch {
        return o(), l(), u(), null;
      }
    }
    function El(e, t) {
      (this._scope = document.documentElement),
        (this._selector = "::view-transition-" + e + "(" + t + ")");
    }
    El.prototype.animate = function (e, t) {
      return (
        (t = typeof t == "number" ? { duration: t } : ce({}, t)),
        (t.pseudoElement = this._selector),
        this._scope.animate(e, t)
      );
    };
    El.prototype.getAnimations = function () {
      for (
        var e = this._scope,
          t = this._selector,
          a = e.getAnimations({ subtree: !0 }),
          o = [],
          l = 0;
        l < a.length;
        l++
      ) {
        var r = a[l].effect;
        r !== null && r.target === e && r.pseudoElement === t && o.push(a[l]);
      }
      return o;
    };
    El.prototype.getComputedStyle = function () {
      return getComputedStyle(this._scope, this._selector);
    };
    function LI(e) {
      return {
        name: e,
        group: new El("group", e),
        imagePair: new El("image-pair", e),
        old: new El("old", e),
        new: new El("new", e),
      };
    }
    function Gt(e) {
      (this._fragmentFiber = e),
        (this._observers = this._eventListeners = null);
    }
    Gt.prototype.addEventListener = function (e, t, a) {
      var o = null,
        l = null;
      if (
        !(
          a != null &&
          typeof a != "boolean" &&
          ((o = a.signal || null), o !== null && o.aborted)
        )
      ) {
        this._eventListeners === null && (this._eventListeners = []);
        var r = this._eventListeners;
        if (SI(r, e, t, a) === -1) {
          var u = this,
            s = t;
          a != null &&
            typeof a != "boolean" &&
            a.once === !0 &&
            (s = function (n) {
              u.removeEventListener(e, t, a),
                typeof t == "function" ? t.call(this, n) : t.handleEvent(n);
            }),
            o !== null &&
              ((l = u.removeEventListener.bind(u, e, t, a)),
              o.addEventListener("abort", l, { once: !0 }),
              (l = o.removeEventListener.bind(o, "abort", l))),
            (o = nu(a)),
            r.push({
              type: e,
              listener: t,
              optionsOrUseCapture: a,
              attachedListener: s,
              cleanup: l,
            }),
            bt(this._fragmentFiber.child, !1, pM, e, s, o);
        }
        this._eventListeners = r;
      }
    };
    function pM(e, t, a, o) {
      return He(e).addEventListener(t, a, o), !1;
    }
    Gt.prototype.removeEventListener = function (e, t, a) {
      var o = this._eventListeners;
      if (o !== null && ((t = SI(o, e, t, a)), t !== -1)) {
        var l = o[t];
        a = l.attachedListener;
        var r = l.cleanup;
        (l = nu(l.optionsOrUseCapture)),
          bt(this._fragmentFiber.child, !1, hM, e, a, l),
          o.splice(t, 1),
          r !== null && r();
      }
    };
    function hM(e, t, a, o) {
      return He(e).removeEventListener(t, a, o), !1;
    }
    function nu(e) {
      return e != null &&
        typeof e != "boolean" &&
        (e.once === !0 || e.signal instanceof AbortSignal)
        ? { capture: e.capture, passive: e.passive }
        : e;
    }
    function CS(e) {
      return e == null
        ? "c=0"
        : typeof e == "boolean"
        ? "c=" + (e ? "1" : "0")
        : "c=" + (e.capture ? "1" : "0");
    }
    function SI(e, t, a, o) {
      if (e.length === 0) return -1;
      o = CS(o);
      for (var l = 0; l < e.length; l++) {
        var r = e[l];
        if (r.type === t && r.listener === a && CS(r.optionsOrUseCapture) === o)
          return l;
      }
      return -1;
    }
    Gt.prototype.dispatchEvent = function (e) {
      var t = Xl(this._fragmentFiber);
      if (t === null) return !0;
      t = He(t);
      var a = this._eventListeners;
      if ((a !== null && 0 < a.length) || !e.bubbles) {
        var o =
          t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
        if (a)
          for (var l = 0; l < a.length; l++) {
            var r = a[l];
            o.addEventListener(
              r.type,
              r.attachedListener,
              nu(r.optionsOrUseCapture)
            );
          }
        if ((t.appendChild(o), (e = o.dispatchEvent(e)), a))
          for (l = 0; l < a.length; l++)
            (r = a[l]),
              o.removeEventListener(
                r.type,
                r.attachedListener,
                nu(r.optionsOrUseCapture)
              );
        return t.removeChild(o), e;
      }
      return t.dispatchEvent(e);
    };
    Gt.prototype.focus = function (e) {
      bt(this._fragmentFiber.child, !0, yI, e, void 0, void 0);
    };
    function yI(e, t) {
      return e.tag === 6 ? !1 : ((e = He(e)), DM(e, t));
    }
    Gt.prototype.focusLast = function (e) {
      var t = [];
      bt(this._fragmentFiber.child, !0, dh, t, void 0, void 0);
      for (var a = t.length - 1; 0 <= a && !yI(t[a], e); a--);
    };
    function dh(e, t) {
      return t.push(e), !1;
    }
    Gt.prototype.blur = function () {
      var e = Xl(this._fragmentFiber);
      e !== null &&
        ((e = He(e)),
        (e = Ps(e).activeElement),
        e !== null && bt(this._fragmentFiber.child, !1, gM, e, void 0, void 0));
    };
    function gM(e, t) {
      return e.tag === 6
        ? !1
        : ((e = He(e)), e === t || e.contains(t) ? (t.blur(), !0) : !1);
    }
    Gt.prototype.observeUsing = function (e) {
      this._observers === null && (this._observers = new Set()),
        this._observers.add(e),
        bt(this._fragmentFiber.child, !1, xM, e, void 0, void 0);
    };
    function xM(e, t) {
      return e.tag === 6 || ((e = He(e)), t.observe(e)), !1;
    }
    Gt.prototype.unobserveUsing = function (e) {
      var t = this._observers;
      if (t !== null && t.has(e)) {
        t.delete(e), bt(this._fragmentFiber.child, !1, LM, e, void 0, void 0);
        for (var a = (t = 0); a < Sa.length; a++) {
          var o = Sa[a];
          o.fragmentInstance === this && o.observer === e
            ? e.unobserve(o.instance)
            : (Sa[t++] = o);
        }
        Sa.length = t;
      }
    };
    function LM(e, t) {
      return e.tag === 6 || ((e = He(e)), t.unobserve(e)), !1;
    }
    var Sa = [],
      um = !1;
    function SM(e, t, a) {
      Sa.push({ fragmentInstance: e, observer: t, instance: a }),
        um ||
          ((um = !0),
          MM(function () {
            um = !1;
            var o = Sa;
            Sa = [];
            for (var l = 0; l < o.length; l++) {
              var r = o[l];
              r.observer.unobserve(r.instance);
            }
          }));
    }
    Gt.prototype.getClientRects = function () {
      var e = [];
      return bt(this._fragmentFiber.child, !1, yM, e, void 0, void 0), e;
    };
    function yM(e, t) {
      if (e.tag === 6) {
        e = e.stateNode;
        var a = e.ownerDocument.createRange();
        a.selectNodeContents(e), t.push.apply(t, a.getClientRects());
      } else (e = He(e)), t.push.apply(t, e.getClientRects());
      return !1;
    }
    Gt.prototype.getRootNode = function (e) {
      var t = Xl(this._fragmentFiber);
      return t === null ? this : He(t).getRootNode(e);
    };
    Gt.prototype.compareDocumentPosition = function (e) {
      var t = Xl(this._fragmentFiber);
      if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      var a = [];
      bt(this._fragmentFiber.child, !1, dh, a, void 0, void 0);
      var o = He(t);
      if (a.length === 0) {
        if (((a = o), eL(this._fragmentFiber))) {
          e: {
            for (t = this._fragmentFiber.return; t !== null; ) {
              if (t.tag === 4) {
                t = t.stateNode.containerInfo;
                break e;
              }
              if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
              t = t.return;
            }
            t = null;
          }
          t != null && (a = t);
        }
        t = this._fragmentFiber;
        var l = (o = a.compareDocumentPosition(e));
        return (
          a === e
            ? (l = Node.DOCUMENT_POSITION_CONTAINS)
            : o & Node.DOCUMENT_POSITION_CONTAINED_BY &&
              ((a = NS(t)[1]),
              a === null
                ? (l = Node.DOCUMENT_POSITION_PRECEDING)
                : ((e = He(a).compareDocumentPosition(e)),
                  (l =
                    e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING
                      ? Node.DOCUMENT_POSITION_FOLLOWING
                      : Node.DOCUMENT_POSITION_PRECEDING))),
          (l |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
        );
      }
      (t = He(a[0])), (l = He(a[a.length - 1]));
      var r = eL(this._fragmentFiber) ? t.parentElement : o;
      if (r == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      (o = r.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY),
        (r =
          r.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY);
      var u = t.compareDocumentPosition(e),
        s = l.compareDocumentPosition(e),
        n =
          u & Node.DOCUMENT_POSITION_CONTAINED_BY ||
          s & Node.DOCUMENT_POSITION_CONTAINED_BY;
      return (
        (s =
          o &&
          r &&
          u & Node.DOCUMENT_POSITION_FOLLOWING &&
          s & Node.DOCUMENT_POSITION_PRECEDING),
        (t =
          (o && t === e) || (r && l === e) || n || s
            ? Node.DOCUMENT_POSITION_CONTAINED_BY
            : (!o && t === e) || (!r && l === e)
            ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
            : u),
        t & Node.DOCUMENT_POSITION_DISCONNECTED ||
        t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
        CM(t, this._fragmentFiber, a[0], a[a.length - 1], e)
          ? t
          : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
      );
    };
    function CM(e, t, a, o, l) {
      var r = Bl(l);
      if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
        if ((a = !!r))
          e: {
            for (; r !== null; ) {
              if (r.tag === 7 && (r === t || r.alternate === t)) {
                a = !0;
                break e;
              }
              r = r.return;
            }
            a = !1;
          }
        return a;
      }
      if (e & Node.DOCUMENT_POSITION_CONTAINS) {
        if (r === null)
          return (
            (r = l.ownerDocument),
            l === r || l === r.documentElement || l === r.body
          );
        e: {
          for (r = t, t = Xl(t); r !== null; ) {
            if (
              !(
                (r.tag !== 5 && r.tag !== 3 && r.tag !== 27) ||
                (r !== t && r.alternate !== t)
              )
            ) {
              r = !0;
              break e;
            }
            r = r.return;
          }
          r = !1;
        }
        return r;
      }
      return e & Node.DOCUMENT_POSITION_PRECEDING
        ? ((t = !!r) &&
            !(t = r === a) &&
            ((t = im(a, r, tL)),
            t === null
              ? (t = !1)
              : (bt(t, !0, Wb, r, a), (r = Rr), (Rr = null), (t = r !== null))),
          t)
        : e & Node.DOCUMENT_POSITION_FOLLOWING
        ? ((t = !!r) &&
            !(t = r === o) &&
            ((t = im(o, r, tL)),
            t === null
              ? (t = !1)
              : (bt(t, !0, Jb, r, o),
                (r = Rr),
                (nm = Rr = null),
                (t = r !== null))),
          t)
        : !1;
    }
    function IS(e, t) {
      var a = e.ownerDocument.createRange();
      a.selectNodeContents(e),
        (e = a.getBoundingClientRect()),
        window.scrollTo(
          window.scrollX + e.left,
          t
            ? window.scrollY + e.top
            : window.scrollY + e.bottom - window.innerHeight
        );
    }
    Gt.prototype.scrollIntoView = function (e) {
      if (typeof e == "object") throw Error(A(566));
      var t = [];
      bt(this._fragmentFiber.child, !1, dh, t, void 0, void 0);
      var a = e !== !1;
      if (t.length === 0) {
        var o = NS(this._fragmentFiber);
        if (
          ((o = a ? o[1] || o[0] || Xl(this._fragmentFiber) : o[0] || o[1]),
          o === null)
        )
          return;
        if (o.tag === 6) {
          (e = He(o)), IS(e, a);
          return;
        }
        if (((o = He(o)), o.nodeType !== 9)) {
          if (o.nodeType === 11) {
            (a = "host" in o ? o.host : null),
              a !== null && a.scrollIntoView(e);
            return;
          }
          o.scrollIntoView(e);
        }
      }
      for (o = a ? t.length - 1 : 0; o !== (a ? -1 : t.length); ) {
        var l = t[o];
        l.tag === 6 ? ((l = He(l)), IS(l, a)) : He(l).scrollIntoView(e),
          (o += a ? -1 : 1);
      }
    };
    function IM(e, t) {
      return (e = He(e)), CI(e, t), !1;
    }
    function CI(e, t) {
      e.reactFragments == null && (e.reactFragments = new Set()),
        e.reactFragments.add(t);
    }
    function II(e, t) {
      var a = t._eventListeners;
      if (a !== null)
        for (var o = 0; o < a.length; o++) {
          var l = a[o];
          e.addEventListener(
            l.type,
            l.attachedListener,
            nu(l.optionsOrUseCapture)
          );
        }
      e.nodeType !== 3 &&
        ((a = t._observers),
        a !== null &&
          a.forEach(function (r) {
            for (var u = 0, s = 0; s < Sa.length; s++) {
              var n = Sa[s];
              (n.fragmentInstance !== t ||
                n.observer !== r ||
                n.instance !== e) &&
                (Sa[u++] = n);
            }
            (Sa.length = u), r.observe(e);
          }),
        CI(e, t));
    }
    function vM(e, t) {
      var a = t._eventListeners;
      if (a !== null)
        for (var o = 0; o < a.length; o++) {
          var l = a[o];
          e.removeEventListener(
            l.type,
            l.attachedListener,
            nu(l.optionsOrUseCapture)
          );
        }
      e.nodeType !== 3 &&
        ((a = t._observers),
        a !== null &&
          a.forEach(function (r) {
            typeof r.rootMargin == "string" ? SM(t, r, e) : r.unobserve(e);
          }),
        e.reactFragments != null && e.reactFragments.delete(t));
    }
    function mp(e) {
      var t = e.firstChild;
      for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
        var a = t;
        switch (((t = t.nextSibling), a.nodeName)) {
          case "HTML":
          case "HEAD":
          case "BODY":
            mp(a), Lf(a);
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (a.rel.toLowerCase() === "stylesheet") continue;
        }
        e.removeChild(a);
      }
    }
    function AM(e, t, a, o) {
      for (; e.nodeType === 1; ) {
        var l = a;
        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
          if (!o && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
        } else if (o) {
          if (!e[Ns])
            switch (t) {
              case "meta":
                if (!e.hasAttribute("itemprop")) break;
                return e;
              case "link":
                if (
                  ((r = e.getAttribute("rel")),
                  r === "stylesheet" && e.hasAttribute("data-precedence"))
                )
                  break;
                if (
                  r !== l.rel ||
                  e.getAttribute("href") !==
                    (l.href == null || l.href === "" ? null : l.href) ||
                  e.getAttribute("crossorigin") !==
                    (l.crossOrigin == null ? null : l.crossOrigin) ||
                  e.getAttribute("title") !== (l.title == null ? null : l.title)
                )
                  break;
                return e;
              case "style":
                if (e.hasAttribute("data-precedence")) break;
                return e;
              case "script":
                if (
                  ((r = e.getAttribute("src")),
                  (r !== (l.src == null ? null : l.src) ||
                    e.getAttribute("type") !==
                      (l.type == null ? null : l.type) ||
                    e.getAttribute("crossorigin") !==
                      (l.crossOrigin == null ? null : l.crossOrigin)) &&
                    r &&
                    e.hasAttribute("async") &&
                    !e.hasAttribute("itemprop"))
                )
                  break;
                return e;
              default:
                return e;
            }
        } else if (t === "input" && e.type === "hidden") {
          var r = l.name == null ? null : "" + l.name;
          if (l.type === "hidden" && e.getAttribute("name") === r) return e;
        } else return e;
        if (((e = ra(e.nextSibling)), e === null)) break;
      }
      return null;
    }
    function TM(e, t, a) {
      if (t === "") return null;
      for (; e.nodeType !== 3; )
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== "INPUT" ||
            e.type !== "hidden") &&
            !a) ||
          ((e = ra(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function vI(e, t) {
      for (; e.nodeType !== 8; )
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== "INPUT" ||
            e.type !== "hidden") &&
            !t) ||
          ((e = ra(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function pp(e) {
      return e.data === "$?" || e.data === "$~";
    }
    function ch(e) {
      return (
        e.data === "$!" ||
        (e.data === "$?" && e.ownerDocument.readyState !== "loading")
      );
    }
    function bM(e, t) {
      var a = e.ownerDocument;
      if (e.data === "$~") e._reactRetry = t;
      else if (e.data !== "$?" || a.readyState !== "loading") t();
      else {
        var o = function () {
          t(), a.removeEventListener("DOMContentLoaded", o);
        };
        a.addEventListener("DOMContentLoaded", o), (e._reactRetry = o);
      }
    }
    function ra(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (
            ((t = e.data),
            t === "$" ||
              t === "$!" ||
              t === "$?" ||
              t === "$~" ||
              t === "&" ||
              t === "F!" ||
              t === "F")
          )
            break;
          if (t === "/$" || t === "/&") return null;
        }
      }
      return e;
    }
    var hp = null;
    function vS(e) {
      e = e.nextSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var a = e.data;
          if (a === "/$" || a === "/&") {
            if (t === 0) return ra(e.nextSibling);
            t--;
          } else
            (a !== "$" &&
              a !== "$!" &&
              a !== "$?" &&
              a !== "$~" &&
              a !== "&") ||
              t++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function AS(e) {
      e = e.previousSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var a = e.data;
          if (
            a === "$" ||
            a === "$!" ||
            a === "$?" ||
            a === "$~" ||
            a === "&"
          ) {
            if (t === 0) return e;
            t--;
          } else (a !== "/$" && a !== "/&") || t++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    function DM(e, t) {
      function a() {
        o = !0;
      }
      if (e.ownerDocument.activeElement === e) return !0;
      var o = !1;
      try {
        e.ownerDocument.addEventListener("focus", a, !0),
          (e.focus || HTMLElement.prototype.focus).call(e, t);
      } finally {
        e.ownerDocument.removeEventListener("focus", a, !0);
      }
      return o;
    }
    function MM(e) {
      LS(function () {
        LS(function (t) {
          return e(t);
        });
      });
    }
    function AI(e, t, a) {
      switch (((t = Ps(a)), e)) {
        case "html":
          if (((e = t.documentElement), !e)) throw Error(A(452));
          return e;
        case "head":
          if (((e = t.head), !e)) throw Error(A(453));
          return e;
        case "body":
          if (((e = t.body), !e)) throw Error(A(454));
          return e;
        default:
          throw Error(A(451));
      }
    }
    function TI(e, t, a) {
      for (var o in a) {
        var l = a[o];
        a.hasOwnProperty(o) && l != null && ue(e, t, o, null, oM, l);
      }
      a.dangerouslySetInnerHTML != null && (e.textContent = ""),
        e.onclick === ka && (e.onclick = null),
        Lf(e);
    }
    function sm(e) {
      for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0]);
      Lf(e);
    }
    var ua = new Map(),
      TS = new Set();
    function Os(e) {
      if (typeof e.getRootNode == "function") {
        var t = e.getRootNode();
        if (t.nodeType === 9 || t.nodeType === 11) return t;
      }
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    var go = $.d;
    $.d = { f: wM, r: BM, D: EM, C: RM, L: PM, m: OM, X: qM, S: VM, M: kM };
    function wM() {
      var e = go.f(),
        t = Rf();
      return e || t;
    }
    function BM(e) {
      var t = pu(e);
      t !== null && t.tag === 5 && t.type === "form" ? iC(t) : go.r(e);
    }
    var Lu = typeof document > "u" ? null : document;
    function bI(e, t, a) {
      var o = Lu;
      if (o && typeof t == "string" && t) {
        var l = aa(t);
        (l = 'link[rel="' + e + '"][href="' + l + '"]'),
          typeof a == "string" && (l += '[crossorigin="' + a + '"]'),
          TS.has(l) ||
            (TS.add(l),
            (e = { rel: e, crossOrigin: a, href: t }),
            o.querySelector(l) === null &&
              ((t = o.createElement("link")),
              rt(t, "link", e),
              Qe(t),
              o.head.appendChild(t)));
      }
    }
    function EM(e) {
      go.D(e), bI("dns-prefetch", e, null);
    }
    function RM(e, t) {
      go.C(e, t), bI("preconnect", e, t);
    }
    function PM(e, t, a) {
      go.L(e, t, a);
      var o = Lu;
      if (o && e && t) {
        var l = 'link[rel="preload"][as="' + aa(t) + '"]';
        t === "image" && a && a.imageSrcSet
          ? ((l += '[imagesrcset="' + aa(a.imageSrcSet) + '"]'),
            typeof a.imageSizes == "string" &&
              (l += '[imagesizes="' + aa(a.imageSizes) + '"]'))
          : (l += '[href="' + aa(e) + '"]');
        var r = l;
        switch (t) {
          case "style":
            r = iu(e);
            break;
          case "script":
            r = Su(e);
        }
        if (
          !(
            ua.has(r) ||
            ((e = ce(
              {
                rel: "preload",
                href: t === "image" && a && a.imageSrcSet ? void 0 : e,
                as: t,
              },
              a
            )),
            ua.set(r, e),
            o.querySelector(l) !== null ||
              (t === "style" && o.querySelector(Ks(r))) ||
              (t === "script" && o.querySelector(Zs(r))))
          )
        ) {
          var u = o.createElement("link");
          rt(u, "link", e),
            t === "style" &&
              ((u[Xi] = !0),
              (u.onload = u.onerror =
                function () {
                  ty(u);
                })),
            Qe(u),
            o.head.appendChild(u);
        }
      }
    }
    function OM(e, t) {
      go.m(e, t);
      var a = Lu;
      if (a && e) {
        var o = t && typeof t.as == "string" ? t.as : "script",
          l =
            'link[rel="modulepreload"][as="' +
            aa(o) +
            '"][href="' +
            aa(e) +
            '"]',
          r = l;
        switch (o) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            r = Su(e);
        }
        if (
          !ua.has(r) &&
          ((e = ce({ rel: "modulepreload", href: e }, t)),
          ua.set(r, e),
          a.querySelector(l) === null)
        ) {
          switch (o) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (a.querySelector(Zs(r))) return;
          }
          (o = a.createElement("link")),
            rt(o, "link", e),
            Qe(o),
            a.head.appendChild(o);
        }
      }
    }
    function VM(e, t, a) {
      go.S(e, t, a);
      var o = Lu;
      if (o && e) {
        var l = _r(o).hoistableStyles,
          r = iu(e);
        t = t || "default";
        var u = l.get(r);
        if (!u) {
          var s = { loading: 0, preload: null };
          if ((u = o.querySelector(Ks(r)))) s.loading = 5;
          else {
            (e = ce({ rel: "stylesheet", href: e, "data-precedence": t }, a)),
              (a = ua.get(r)) && mh(e, a);
            var n = (u = o.createElement("link"));
            Qe(n),
              rt(n, "link", e),
              (n._p = new Promise(function (i, d) {
                (n.onload = i), (n.onerror = d);
              })),
              n.addEventListener("load", function () {
                s.loading |= 1;
              }),
              n.addEventListener("error", function () {
                s.loading |= 2;
              }),
              (s.loading |= 4),
              qi(u, t, o);
          }
          (u = { type: "stylesheet", instance: u, count: 1, state: s }),
            l.set(r, u);
        }
      }
    }
    function qM(e, t) {
      go.X(e, t);
      var a = Lu;
      if (a && e) {
        var o = _r(a).hoistableScripts,
          l = Su(e),
          r = o.get(l);
        r ||
          ((r = a.querySelector(Zs(l))),
          r ||
            ((e = ce({ src: e, async: !0 }, t)),
            (t = ua.get(l)) && ph(e, t),
            (r = a.createElement("script")),
            Qe(r),
            rt(r, "link", e),
            a.head.appendChild(r)),
          (r = { type: "script", instance: r, count: 1, state: null }),
          o.set(l, r));
      }
    }
    function kM(e, t) {
      go.M(e, t);
      var a = Lu;
      if (a && e) {
        var o = _r(a).hoistableScripts,
          l = Su(e),
          r = o.get(l);
        r ||
          ((r = a.querySelector(Zs(l))),
          r ||
            ((e = ce({ src: e, async: !0, type: "module" }, t)),
            (t = ua.get(l)) && ph(e, t),
            (r = a.createElement("script")),
            Qe(r),
            rt(r, "link", e),
            a.head.appendChild(r)),
          (r = { type: "script", instance: r, count: 1, state: null }),
          o.set(l, r));
      }
    }
    function bS(e, t, a, o) {
      var l = (l = No.current) ? Os(l) : null;
      if (!l) throw Error(A(446));
      switch (e) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof a.precedence == "string" && typeof a.href == "string"
            ? ((a = iu(a.href)),
              (t = _r(l).hoistableStyles),
              (o = t.get(a)),
              o ||
                ((o = { type: "style", instance: null, count: 0, state: null }),
                t.set(a, o)),
              o)
            : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (
            a.rel === "stylesheet" &&
            typeof a.href == "string" &&
            typeof a.precedence == "string"
          ) {
            e = iu(a.href);
            var r = _r(l).hoistableStyles,
              u = r.get(e);
            if (
              (u ||
                ((l = l.ownerDocument || l),
                (u = {
                  type: "stylesheet",
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                r.set(e, u),
                (r = l.querySelector(Ks(e)))
                  ? r._p || ((u.instance = r), (u.state.loading = 5))
                  : ((r = ua.get(e)),
                    r ||
                      ((r = {
                        rel: "preload",
                        as: "style",
                        href: a.href,
                        crossOrigin: a.crossOrigin,
                        integrity: a.integrity,
                        media: a.media,
                        hrefLang: a.hrefLang,
                        referrerPolicy: a.referrerPolicy,
                      }),
                      ua.set(e, r)),
                    UM(l, e, r, u.state))),
              t && o === null)
            )
              throw Error(A(528, ""));
            return u;
          }
          if (t && o !== null) throw Error(A(529, ""));
          return null;
        case "script":
          return (
            (t = a.async),
            (a = a.src),
            typeof a == "string" &&
            t &&
            typeof t != "function" &&
            typeof t != "symbol"
              ? ((a = Su(a)),
                (t = _r(l).hoistableScripts),
                (o = t.get(a)),
                o ||
                  ((o = {
                    type: "script",
                    instance: null,
                    count: 0,
                    state: null,
                  }),
                  t.set(a, o)),
                o)
              : { type: "void", instance: null, count: 0, state: null }
          );
        default:
          throw Error(A(444, e));
      }
    }
    function iu(e) {
      return 'href="' + aa(e) + '"';
    }
    function Ks(e) {
      return 'link[rel="stylesheet"][' + e + "]";
    }
    function DI(e) {
      return ce({}, e, { "data-precedence": e.precedence, precedence: null });
    }
    function UM(e, t, a, o) {
      if ((t = e.querySelector('link[rel="preload"][as="style"][' + t + "]"))) {
        if (t[Xi] !== !0) {
          o.loading = 1;
          return;
        }
      } else
        (t = e.createElement("link")),
          (t[Xi] = !0),
          (t.onload = t.onerror = ty.bind(null, t)),
          rt(t, "link", a),
          Qe(t),
          e.head.appendChild(t);
      (o.preload = t),
        t.addEventListener("load", function () {
          return (o.loading |= 1);
        }),
        t.addEventListener("error", function () {
          return (o.loading |= 2);
        });
    }
    function Su(e) {
      return '[src="' + aa(e) + '"]';
    }
    function Zs(e) {
      return "script[async]" + e;
    }
    function DS(e, t, a) {
      if ((t.count++, t.instance === null))
        switch (t.type) {
          case "style":
            var o = e.querySelector('style[data-href~="' + aa(a.href) + '"]');
            if (o) return (t.instance = o), Qe(o), o;
            var l = ce({}, a, {
              "data-href": a.href,
              "data-precedence": a.precedence,
              href: null,
              precedence: null,
            });
            return (
              (o = (e.ownerDocument || e).createElement("style")),
              Qe(o),
              rt(o, "style", l),
              qi(o, a.precedence, e),
              (t.instance = o)
            );
          case "stylesheet":
            l = iu(a.href);
            var r = e.querySelector(Ks(l));
            if (r) return (t.state.loading |= 4), (t.instance = r), Qe(r), r;
            (o = DI(a)),
              (l = ua.get(l)) && mh(o, l),
              (r = (e.ownerDocument || e).createElement("link")),
              Qe(r);
            var u = r;
            return (
              (u._p = new Promise(function (s, n) {
                (u.onload = s), (u.onerror = n);
              })),
              rt(r, "link", o),
              (t.state.loading |= 4),
              qi(r, a.precedence, e),
              (t.instance = r)
            );
          case "script":
            return (
              (r = Su(a.src)),
              (l = e.querySelector(Zs(r)))
                ? ((t.instance = l), Qe(l), l)
                : ((o = a),
                  (l = ua.get(r)) && ((o = ce({}, a)), ph(o, l)),
                  (e = e.ownerDocument || e),
                  (l = e.createElement("script")),
                  Qe(l),
                  rt(l, "link", o),
                  e.head.appendChild(l),
                  (t.instance = l))
            );
          case "void":
            return null;
          default:
            throw Error(A(443, t.type));
        }
      else
        t.type === "stylesheet" &&
          (t.state.loading & 4) === 0 &&
          ((o = t.instance), (t.state.loading |= 4), qi(o, a.precedence, e));
      return t.instance;
    }
    function qi(e, t, a) {
      for (
        var o = a.querySelectorAll(
            'link[rel="stylesheet"][data-precedence],style[data-precedence]'
          ),
          l = o.length ? o[o.length - 1] : null,
          r = l,
          u = 0;
        u < o.length;
        u++
      ) {
        var s = o[u];
        if (s.dataset.precedence === t) r = s;
        else if (r !== l) break;
      }
      r
        ? r.parentNode.insertBefore(e, r.nextSibling)
        : ((t = a.nodeType === 9 ? a.head : a),
          t.insertBefore(e, t.firstChild));
    }
    function mh(e, t) {
      e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
        e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
        e.title == null && (e.title = t.title);
    }
    function ph(e, t) {
      e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
        e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
        e.integrity == null && (e.integrity = t.integrity);
    }
    var ki = null;
    function MS(e, t, a) {
      if (ki === null) {
        var o = new Map(),
          l = (ki = new Map());
        l.set(a, o);
      } else (l = ki), (o = l.get(a)), o || ((o = new Map()), l.set(a, o));
      if (o.has(e)) return o;
      for (
        o.set(e, null), a = a.getElementsByTagName(e), l = 0;
        l < a.length;
        l++
      ) {
        var r = a[l];
        if (
          !(
            r[Ns] ||
            r[tt] ||
            (e === "link" && r.getAttribute("rel") === "stylesheet")
          ) &&
          r.namespaceURI !== "http://www.w3.org/2000/svg"
        ) {
          var u = r.getAttribute(t) || "";
          u = e + u;
          var s = o.get(u);
          s ? s.push(r) : o.set(u, [r]);
        }
      }
      return o;
    }
    function gp(e, t, a) {
      (e = e.ownerDocument || e),
        e.head.insertBefore(
          a,
          t === "title" ? e.querySelector("head > title") : null
        );
    }
    function HM(e, t, a) {
      if (a === 1 || t.itemProp != null) return !1;
      switch (e) {
        case "meta":
        case "title":
          return !0;
        case "style":
          if (
            typeof t.precedence != "string" ||
            typeof t.href != "string" ||
            t.href === ""
          )
            break;
          return !0;
        case "link":
          if (
            typeof t.rel != "string" ||
            typeof t.href != "string" ||
            t.href === "" ||
            t.onLoad ||
            t.onError
          )
            break;
          return t.rel === "stylesheet"
            ? ((e = t.disabled), typeof t.precedence == "string" && e == null)
            : !0;
        case "script":
          if (
            t.async &&
            typeof t.async != "function" &&
            typeof t.async != "symbol" &&
            !t.onLoad &&
            !t.onError &&
            t.src &&
            typeof t.src == "string"
          )
            return !0;
      }
      return !1;
    }
    function wS(e, t) {
      return (
        e === "img" &&
        t.src != null &&
        t.src !== "" &&
        t.onLoad == null &&
        t.loading !== "lazy"
      );
    }
    function MI(e) {
      return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
    }
    function wI(e) {
      return (
        (e.width || 100) *
        (e.height || 100) *
        (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) *
        0.25
      );
    }
    function BS(e, t) {
      typeof t.decode == "function" &&
        (e.imgCount++,
        t.complete || ((e.imgBytes += wI(t)), e.suspenseyImages.push(t)),
        (e = NM.bind(e)),
        t.decode().then(e, e));
    }
    function zM(e, t, a, o) {
      if (
        a.type === "stylesheet" &&
        (typeof o.media != "string" || matchMedia(o.media).matches !== !1) &&
        (a.state.loading & 4) === 0
      ) {
        if (a.instance === null) {
          var l = iu(o.href),
            r = t.querySelector(Ks(l));
          if (r) {
            (t = r._p),
              t !== null &&
                typeof t == "object" &&
                typeof t.then == "function" &&
                (e.count++, (e = Vs.bind(e)), t.then(e, e)),
              (a.state.loading |= 4),
              (a.instance = r),
              Qe(r);
            return;
          }
          (r = t.ownerDocument || t),
            (o = DI(o)),
            (l = ua.get(l)) && mh(o, l),
            (r = r.createElement("link")),
            Qe(r);
          var u = r;
          (u._p = new Promise(function (s, n) {
            (u.onload = s), (u.onerror = n);
          })),
            rt(r, "link", o),
            (a.instance = r);
        }
        e.stylesheets === null && (e.stylesheets = new Map()),
          e.stylesheets.set(a, t),
          (t = a.state.preload) &&
            (a.state.loading & 3) === 0 &&
            (e.count++,
            (a = Vs.bind(e)),
            t.addEventListener("load", a),
            t.addEventListener("error", a));
      }
    }
    var Ui = 0;
    function FM(e, t) {
      return (
        e.stylesheets && e.count === 0 && Hi(e, e.stylesheets),
        0 < e.count || 0 < e.imgCount
          ? function (a) {
              var o = setTimeout(function () {
                if ((e.stylesheets && Hi(e, e.stylesheets), e.unsuspend)) {
                  var r = e.unsuspend;
                  (e.unsuspend = null), r();
                }
              }, 6e4 + t);
              0 < e.imgBytes && Ui === 0 && (Ui = 62500 * rM());
              var l = setTimeout(function () {
                if (
                  ((e.waitingForImages = !1),
                  e.count === 0 &&
                    (e.stylesheets && Hi(e, e.stylesheets), e.unsuspend))
                ) {
                  var r = e.unsuspend;
                  (e.unsuspend = null), r();
                }
              }, (e.imgBytes > Ui ? 50 : 800) + t);
              return (
                (e.unsuspend = a),
                function () {
                  (e.unsuspend = null), clearTimeout(o), clearTimeout(l);
                }
              );
            }
          : null
      );
    }
    function BI(e) {
      if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
        if (e.stylesheets) Hi(e, e.stylesheets);
        else if (e.unsuspend) {
          var t = e.unsuspend;
          (e.unsuspend = null), t();
        }
      }
    }
    function Vs() {
      this.count--, BI(this);
    }
    function NM() {
      this.imgCount--, BI(this);
    }
    var hf = null;
    function Hi(e, t) {
      (e.stylesheets = null),
        e.unsuspend !== null &&
          (e.count++,
          (hf = new Map()),
          t.forEach(GM, e),
          (hf = null),
          Vs.call(e));
    }
    function GM(e, t) {
      if (!(t.state.loading & 4)) {
        var a = hf.get(e);
        if (a) var o = a.get(null);
        else {
          (a = new Map()), hf.set(e, a);
          for (
            var l = e.querySelectorAll(
                "link[data-precedence],style[data-precedence]"
              ),
              r = 0;
            r < l.length;
            r++
          ) {
            var u = l[r];
            (u.nodeName === "LINK" || u.getAttribute("media") !== "not all") &&
              (a.set(u.dataset.precedence, u), (o = u));
          }
          o && a.set(null, o);
        }
        (l = t.instance),
          (u = l.getAttribute("data-precedence")),
          (r = a.get(u) || o),
          r === o && a.set(null, l),
          a.set(u, l),
          this.count++,
          (o = Vs.bind(this)),
          l.addEventListener("load", o),
          l.addEventListener("error", o),
          r
            ? r.parentNode.insertBefore(l, r.nextSibling)
            : ((e = e.nodeType === 9 ? e.head : e),
              e.insertBefore(l, e.firstChild)),
          (t.state.loading |= 4);
      }
    }
    var fu = {
      $$typeof: qa,
      Provider: null,
      Consumer: null,
      _currentValue: Rl,
      _currentValue2: Rl,
      _threadCount: 0,
    };
    function _M(e, t, a, o, l, r, u, s, n) {
      (this.tag = 1),
        (this.containerInfo = e),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode =
          this.next =
          this.pendingContext =
          this.context =
          this.cancelPendingCommit =
            null),
        (this.callbackPriority = 0),
        (this.expirationTimes = Vc(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = Vc(0)),
        (this.hiddenUpdates = Vc(null)),
        (this.identifierPrefix = o),
        (this.onUncaughtError = l),
        (this.onCaughtError = r),
        (this.onRecoverableError = u),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = n),
        (this.transitionTypes = null),
        (this.incompleteTransitions = new Map());
    }
    function EI(e, t, a, o, l, r, u, s, n, i, d, c) {
      return (
        (e = new _M(e, t, a, u, n, i, d, c, s)),
        (t = 1),
        r === !0 && (t |= 24),
        (r = At(3, null, null, t)),
        (e.current = r),
        (r.stateNode = e),
        (t = Op()),
        t.refCount++,
        (e.pooledCache = t),
        t.refCount++,
        (r.memoizedState = { element: o, isDehydrated: a, cache: t }),
        kp(r),
        e
      );
    }
    function RI(e) {
      return e ? ((e = zr), e) : zr;
    }
    function PI(e, t, a, o, l, r) {
      (l = RI(l)),
        o.context === null ? (o.context = l) : (o.pendingContext = l),
        (o = _o(t)),
        (o.payload = { element: a }),
        (r = r === void 0 ? null : r),
        r !== null && (o.callback = r),
        (a = Xo(e, o, t)),
        a !== null && (Tt(a, e, t), ms(a, e, t));
    }
    function ES(e, t) {
      if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
        var a = e.retryLane;
        e.retryLane = a !== 0 && a < t ? a : t;
      }
    }
    function hh(e, t) {
      ES(e, t), (e = e.alternate) && ES(e, t);
    }
    function OI(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = Kl(e, 67108864);
        t !== null && Tt(t, e, 67108864), hh(e, 67108864);
      }
    }
    function RS(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = Ft();
        t = Ip(t);
        var a = Kl(e, t);
        a !== null && Tt(a, e, t), hh(e, t);
      }
    }
    var du = !0;
    function XM(e, t, a, o) {
      var l = V.T;
      V.T = null;
      var r = $.p;
      try {
        ($.p = 2), gh(e, t, a, o);
      } finally {
        ($.p = r), (V.T = l);
      }
    }
    function jM(e, t, a, o) {
      var l = V.T;
      V.T = null;
      var r = $.p;
      try {
        ($.p = 8), gh(e, t, a, o);
      } finally {
        ($.p = r), (V.T = l);
      }
    }
    function gh(e, t, a, o) {
      if (du) {
        var l = xp(o);
        if (l === null) lm(e, t, o, gf, a), PS(e, o);
        else if (KM(l, e, t, a, o)) o.stopPropagation();
        else if ((PS(e, o), t & 4 && -1 < YM.indexOf(e))) {
          for (; l !== null; ) {
            var r = pu(l);
            if (r !== null)
              switch (r.tag) {
                case 3:
                  if (
                    ((r = r.stateNode), r.current.memoizedState.isDehydrated)
                  ) {
                    var u = Dl(r.pendingLanes);
                    if (u !== 0) {
                      var s = r;
                      for (s.pendingLanes |= 2, s.entangledLanes |= 2; u; ) {
                        var n = 1 << (31 - zt(u));
                        (s.entanglements[1] |= n), (u &= ~n);
                      }
                      _a(r), (J & 6) === 0 && ((ff = Ut() + 500), Ys(0, !1));
                    }
                  }
                  break;
                case 31:
                case 13:
                  (s = Kl(r, 2)), s !== null && Tt(s, r, 2), Rf(), hh(r, 2);
              }
            if (((r = xp(o)), r === null && lm(e, t, o, gf, a), r === l)) break;
            l = r;
          }
          l !== null && o.stopPropagation();
        } else lm(e, t, o, null, a);
      }
    }
    function xp(e) {
      return (e = Tp(e)), xh(e);
    }
    var gf = null;
    function xh(e) {
      if (((gf = null), (e = Bl(e)), e !== null)) {
        var t = Us(e);
        if (t === null) e = null;
        else {
          var a = t.tag;
          if (a === 13) {
            if (((e = HS(t)), e !== null)) return e;
            e = null;
          } else if (a === 31) {
            if (((e = zS(t)), e !== null)) return e;
            e = null;
          } else if (a === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
              return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null;
          } else t !== e && (e = null);
        }
      }
      return (gf = e), null;
    }
    function VI(e) {
      switch (e) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "fullscreenerror":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "resize":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 8;
        case "message":
          switch (sD()) {
            case jS:
              return 2;
            case YS:
              return 8;
            case _i:
            case nD:
              return 32;
            case KS:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var Lp = !1,
      Zo = null,
      Qo = null,
      Wo = null,
      qs = new Map(),
      ks = new Map(),
      Vo = [],
      YM =
        "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
          " "
        );
    function PS(e, t) {
      switch (e) {
        case "focusin":
        case "focusout":
          Zo = null;
          break;
        case "dragenter":
        case "dragleave":
          Qo = null;
          break;
        case "mouseover":
        case "mouseout":
          Wo = null;
          break;
        case "pointerover":
        case "pointerout":
          qs.delete(t.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          ks.delete(t.pointerId);
      }
    }
    function as(e, t, a, o, l, r) {
      return e === null || e.nativeEvent !== r
        ? ((e = {
            blockedOn: t,
            domEventName: a,
            eventSystemFlags: o,
            nativeEvent: r,
            targetContainers: [l],
          }),
          t !== null && ((t = pu(t)), t !== null && OI(t)),
          e)
        : ((e.eventSystemFlags |= o),
          (t = e.targetContainers),
          l !== null && t.indexOf(l) === -1 && t.push(l),
          e);
    }
    function KM(e, t, a, o, l) {
      switch (t) {
        case "focusin":
          return (Zo = as(Zo, e, t, a, o, l)), !0;
        case "dragenter":
          return (Qo = as(Qo, e, t, a, o, l)), !0;
        case "mouseover":
          return (Wo = as(Wo, e, t, a, o, l)), !0;
        case "pointerover":
          var r = l.pointerId;
          return qs.set(r, as(qs.get(r) || null, e, t, a, o, l)), !0;
        case "gotpointercapture":
          return (
            (r = l.pointerId),
            ks.set(r, as(ks.get(r) || null, e, t, a, o, l)),
            !0
          );
      }
      return !1;
    }
    function qI(e) {
      var t = Bl(e.target);
      if (t !== null) {
        var a = Us(t);
        if (a !== null) {
          if (((t = a.tag), t === 13)) {
            if (((t = HS(a)), t !== null)) {
              (e.blockedOn = t),
                rL(e.priority, function () {
                  RS(a);
                });
              return;
            }
          } else if (t === 31) {
            if (((t = zS(a)), t !== null)) {
              (e.blockedOn = t),
                rL(e.priority, function () {
                  RS(a);
                });
              return;
            }
          } else if (
            t === 3 &&
            a.stateNode.current.memoizedState.isDehydrated
          ) {
            e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function zi(e) {
      if (e.blockedOn !== null) return !1;
      for (var t = e.targetContainers; 0 < t.length; ) {
        var a = xp(e.nativeEvent);
        if (a === null) {
          a = e.nativeEvent;
          var o = new a.constructor(a.type, a);
          (Cm = o), a.target.dispatchEvent(o), (Cm = null);
        } else return (t = pu(a)), t !== null && OI(t), (e.blockedOn = a), !1;
        t.shift();
      }
      return !0;
    }
    function OS(e, t, a) {
      zi(e) && a.delete(t);
    }
    function ZM() {
      (Lp = !1),
        Zo !== null && zi(Zo) && (Zo = null),
        Qo !== null && zi(Qo) && (Qo = null),
        Wo !== null && zi(Wo) && (Wo = null),
        qs.forEach(OS),
        ks.forEach(OS);
    }
    function yi(e, t) {
      e.blockedOn === t &&
        ((e.blockedOn = null),
        Lp ||
          ((Lp = !0),
          ze.unstable_scheduleCallback(ze.unstable_NormalPriority, ZM)));
    }
    var Ci = null;
    function VS(e) {
      Ci !== e &&
        ((Ci = e),
        ze.unstable_scheduleCallback(ze.unstable_NormalPriority, function () {
          Ci === e && (Ci = null);
          for (var t = 0; t < e.length; t += 3) {
            var a = e[t],
              o = e[t + 1],
              l = e[t + 2];
            if (typeof o != "function") {
              if (xh(o || a) === null) continue;
              break;
            }
            var r = pu(a);
            r !== null &&
              (e.splice(t, 3),
              (t -= 3),
              km(
                r,
                { pending: !0, data: l, method: a.method, action: o },
                o,
                l
              ));
          }
        }));
    }
    function cu(e) {
      function t(n) {
        return yi(n, e);
      }
      Zo !== null && yi(Zo, e),
        Qo !== null && yi(Qo, e),
        Wo !== null && yi(Wo, e),
        qs.forEach(t),
        ks.forEach(t);
      for (var a = 0; a < Vo.length; a++) {
        var o = Vo[a];
        o.blockedOn === e && (o.blockedOn = null);
      }
      for (; 0 < Vo.length && ((a = Vo[0]), a.blockedOn === null); )
        qI(a), a.blockedOn === null && Vo.shift();
      if (((a = (e.ownerDocument || e).$$reactFormReplay), a != null))
        for (o = 0; o < a.length; o += 3) {
          var l = a[o],
            r = a[o + 1],
            u = l[Dt] || null;
          if (typeof r == "function") u || VS(a);
          else if (u) {
            var s = null;
            if (r && r.hasAttribute("formAction")) {
              if (((l = r), (u = r[Dt] || null))) s = u.formAction;
              else if (xh(l) !== null) continue;
            } else s = u.action;
            typeof s == "function"
              ? (a[o + 1] = s)
              : (a.splice(o, 3), (o -= 3)),
              VS(a);
          }
        }
    }
    function kI() {
      function e(r) {
        r.canIntercept &&
          r.info === "react-transition" &&
          r.intercept({
            handler: function () {
              return new Promise(function (u) {
                return (l = u);
              });
            },
            focusReset: "manual",
            scroll: "manual",
          });
      }
      function t() {
        l !== null && (l(), (l = null)), o || setTimeout(a, 20);
      }
      function a() {
        if (!o && !navigation.transition) {
          var r = navigation.currentEntry;
          r &&
            r.url != null &&
            navigation.navigate(r.url, {
              state: r.getState(),
              info: "react-transition",
              history: "replace",
            });
        }
      }
      if (typeof navigation == "object") {
        var o = !1,
          l = null;
        return (
          navigation.addEventListener("navigate", e),
          navigation.addEventListener("navigatesuccess", t),
          navigation.addEventListener("navigateerror", t),
          setTimeout(a, 100),
          function () {
            (o = !0),
              navigation.removeEventListener("navigate", e),
              navigation.removeEventListener("navigatesuccess", t),
              navigation.removeEventListener("navigateerror", t),
              l !== null && (l(), (l = null));
          }
        );
      }
    }
    function Lh(e) {
      this._internalRoot = e;
    }
    Vf.prototype.render = Lh.prototype.render = function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(A(409));
      var a = t.current,
        o = Ft();
      PI(a, o, e, t, null, null);
    };
    Vf.prototype.unmount = Lh.prototype.unmount = function () {
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        PI(e.current, 2, null, e, null, null), Rf(), (t[mu] = null);
      }
    };
    function Vf(e) {
      this._internalRoot = e;
    }
    Vf.prototype.unstable_scheduleHydration = function (e) {
      if (e) {
        var t = ey();
        e = { blockedOn: null, target: e, priority: t };
        for (var a = 0; a < Vo.length && t !== 0 && t < Vo[a].priority; a++);
        Vo.splice(a, 0, e), a === 0 && qI(e);
      }
    };
    var qS = kS.version;
    if (qS !== "19.3.1") throw Error(A(527, qS, "19.3.1"));
    $.findDOMNode = function (e) {
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == "function"
          ? Error(A(188))
          : ((e = Object.keys(e).join(",")), Error(A(268, e)));
      return (
        (e = Qb(t)),
        (e = e !== null ? FS(e) : null),
        (e = e === null ? null : e.stateNode),
        e
      );
    };
    var QM = {
      bundleType: 0,
      version: "19.3.1",
      rendererPackageName: "react-dom",
      currentDispatcherRef: V,
      reconcilerVersion: "19.3.1",
    };
    if (
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" &&
      ((os = __REACT_DEVTOOLS_GLOBAL_HOOK__),
      !os.isDisabled && os.supportsFiber)
    )
      try {
        (Hs = os.inject(QM)), (Ht = os);
      } catch {}
    var os;
    qf.createRoot = function (e, t) {
      if (!US(e)) throw Error(A(299));
      var a = !1,
        o = "",
        l = xC,
        r = LC,
        u = SC;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (a = !0),
          t.identifierPrefix !== void 0 && (o = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (l = t.onUncaughtError),
          t.onCaughtError !== void 0 && (r = t.onCaughtError),
          t.onRecoverableError !== void 0 && (u = t.onRecoverableError)),
        (t = EI(e, 1, !1, null, null, a, o, null, l, r, u, kI)),
        (e[mu] = t.current),
        ih(e),
        new Lh(t)
      );
    };
    qf.hydrateRoot = function (e, t, a) {
      if (!US(e)) throw Error(A(299));
      var o = !1,
        l = "",
        r = xC,
        u = LC,
        s = SC,
        n = null;
      return (
        a != null &&
          (a.unstable_strictMode === !0 && (o = !0),
          a.identifierPrefix !== void 0 && (l = a.identifierPrefix),
          a.onUncaughtError !== void 0 && (r = a.onUncaughtError),
          a.onCaughtError !== void 0 && (u = a.onCaughtError),
          a.onRecoverableError !== void 0 && (s = a.onRecoverableError),
          a.formState !== void 0 && (n = a.formState)),
        (t = EI(e, 1, !0, t, a ?? null, o, l, n, r, u, s, kI)),
        (t.context = RI(null)),
        (a = t.current),
        (o = Ft()),
        (o = Ip(o)),
        (l = _o(o)),
        (l.callback = null),
        Xo(a, l, o),
        (a = o),
        (t.current.lanes = a),
        Fs(t, a),
        _a(t),
        (e[mu] = t.current),
        ih(e),
        new Vf(t)
      );
    };
    qf.version = "19.3.1";
  });
  var FI = wa((BR, zI) => {
    "use strict";
    function HI() {
      if (
        !(
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
        )
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(HI);
        } catch (e) {
          console.error(e);
        }
    }
    HI(), (zI.exports = UI());
  });
  var GI = wa((kf) => {
    "use strict";
    var WM = Symbol.for("react.transitional.element"),
      JM = Symbol.for("react.fragment");
    function NI(e, t, a) {
      var o = null;
      if (
        (a !== void 0 && (o = "" + a),
        t.key !== void 0 && (o = "" + t.key),
        "key" in t)
      ) {
        a = {};
        for (var l in t) l !== "key" && (a[l] = t[l]);
      } else a = t;
      return (
        (t = a.ref),
        {
          $$typeof: WM,
          type: e,
          key: o,
          ref: t !== void 0 ? t : null,
          props: a,
        }
      );
    }
    kf.Fragment = JM;
    kf.jsx = NI;
    kf.jsxs = NI;
  });
  var Qs = wa((RR, _I) => {
    "use strict";
    _I.exports = GI();
  });
  var CR = {};
  Tb(CR, { ToastStack: () => Sb, show: () => LR });
  var da = le(fe()),
    xb = le(FI());
  var XI = le(fe(), 1),
    Uf = (0, XI.createContext)({});
  var jI = le(fe(), 1);
  function Hf(e) {
    let t = (0, jI.useRef)(null);
    return t.current === null && (t.current = e()), t.current;
  }
  var zf = le(fe(), 1);
  var YI = typeof window < "u";
  var Sh = YI ? zf.useLayoutEffect : zf.useEffect;
  var KI = le(fe(), 1),
    yu = (0, KI.createContext)(null);
  function Ws(e, t) {
    e.indexOf(t) === -1 && e.push(t);
  }
  function Cu(e, t) {
    let a = e.indexOf(t);
    a > -1 && e.splice(a, 1);
  }
  var Fe = (e, t, a) => (a > t ? t : a < e ? e : a);
  var Oe = {};
  var Ql = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(e);
  var Js = (e) => typeof e == "object" && e !== null;
  var Wl = (e) => /^0[^.\s]+$/u.test(e);
  function yh(e) {
    let t;
    return () => (t === void 0 && (t = e()), t);
  }
  var Ne = (e) => e;
  var Xa = (...e) => e.reduce((t, a) => (o) => a(t(o)));
  var rl = (e, t, a) => {
    let o = t - e;
    return o ? (a - e) / o : 1;
  };
  var ja = class {
    constructor() {
      this.subscriptions = [];
    }
    add(t) {
      return Ws(this.subscriptions, t), () => this.remove(t);
    }
    remove(t) {
      Cu(this.subscriptions, t);
    }
    notify(t, a, o) {
      let l = this.subscriptions.length;
      if (l)
        if (l === 1) this.subscriptions[0](t, a, o);
        else
          for (let r = 0; r < l; r++) {
            let u = this.subscriptions[r];
            u && u(t, a, o);
          }
    }
    getSize() {
      return this.subscriptions.length;
    }
    clear() {
      this.subscriptions.length = 0;
    }
  };
  var Me = (e) => e * 1e3,
    xo = (e) => e / 1e3;
  var Ch = (e, t) => (t ? e * (1e3 / t) : 0);
  var Ih = (e, t, a) => e * (3 * (1 - e) * ((1 - e) * t + e * a) + e * e);
  function ul(e, t, a, o) {
    return e === t && a === o
      ? Ne
      : (l) => {
          let r = 0,
            u = 1,
            s = l;
          for (let n = 0; ; n++) {
            (s >= r && s <= u) || (s = (r + u) / 2);
            let i = Ih(s, e, a) - l;
            if (i * i < 1e-28 || n === 40) break;
            i > 0 ? (u = s) : (r = s),
              (s -= (i * 1e-7) / (Ih(s + 1e-7, e, a) - l - i));
          }
          return Ih(s, t, o);
        };
  }
  var Ff = (e) => (t) => t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2;
  var Nf = (e) => (t) => 1 - e(1 - t);
  var vh = ul(0.33, 1.53, 0.69, 0.99),
    $s = Nf(vh),
    ZI = Ff($s);
  var QI = (e) =>
    e >= 1
      ? 1
      : (e *= 2) < 1
      ? 0.5 * $s(e)
      : 0.5 * (2 - Math.pow(2, -10 * (e - 1)));
  var en = (e) => 1 - Math.sin(Math.acos(e)),
    tn = Nf(en),
    Ah = Ff(en);
  var Th = ul(0.42, 0, 1, 1),
    bh = ul(0, 0, 0.58, 1),
    Iu = ul(0.42, 0, 0.58, 1);
  var Jl = (e) => Array.isArray(e) && typeof e[0] != "number";
  var $l = (e) => Array.isArray(e) && typeof e[0] == "number";
  var $M = {
      linear: Ne,
      easeIn: Th,
      easeInOut: Iu,
      easeOut: bh,
      circIn: en,
      circInOut: Ah,
      circOut: tn,
      backIn: $s,
      backInOut: ZI,
      backOut: vh,
      anticipate: QI,
    },
    ew = (e) => typeof e == "string",
    Lo = (e) => {
      if ($l(e)) {
        typeof process < "u";
        let [t, a, o, l] = e;
        return ul(t, a, o, l);
      } else if (ew(e)) return typeof process < "u", $M[e];
      return e;
    };
  var te = { delta: 0, timestamp: 0, isProcessing: !1 };
  var Gf;
  function tw() {
    Gf = void 0;
  }
  var _ = {
    now: () => (
      Gf === void 0 &&
        _.set(
          te.isProcessing || Oe.useManualTiming
            ? te.timestamp
            : performance.now()
        ),
      Gf
    ),
    set: (e) => {
      (Gf = e), queueMicrotask(tw);
    },
  };
  var er = (e) => e.startsWith("--");
  function tr(e, t, a) {
    er(t) ? e.style.setProperty(t, a) : (e.style[t] = a);
  }
  var WI = (e, t, a) => e.animate(t, a),
    JI = (e, t, a) => new Animation(new KeyframeEffect(e, t, a));
  function vu(e, { repeat: t, repeatType: a = "loop" }, o, l = 1) {
    let r,
      u,
      s = 0;
    for (let d = 0; d < e.length; d++) {
      let c = e[d];
      c !== null && (s++ || (r = c), (u = c));
    }
    let i = l < 0 || (t && a !== "loop" && t % 2 === 1) ? 0 : s - 1;
    return !i || o === void 0 ? (i ? u : r) : o;
  }
  var ar = (e, t, a = 10) => {
    let o = "",
      l = Math.max(Math.round(t / a), 2);
    for (let r = 0; r < l; r++)
      o += Math.round(e(r / (l - 1)) * 1e4) / 1e4 + ", ";
    return `linear(${o.substring(0, o.length - 2)})`;
  };
  function sl(e, t = 50, a = 2e4, o) {
    let l = 0,
      r = e.next(l);
    for (o?.push(r.value); !r.done && l < a; )
      (l += t), (r = e.next(l)), o?.push(r.value);
    return l >= a ? 1 / 0 : l;
  }
  function _f(e, t = 100, a) {
    let { keyframes: o, velocity: l } = e,
      r = o && o[o.length - 1] - o[0],
      u = a({ ...e, velocity: l && r ? (l * t) / r : l, keyframes: [0, t] }),
      s = Math.min(sl(u), 2e4);
    return {
      type: "keyframes",
      ease: (n) => u.next(s * n).value / t,
      duration: xo(s),
    };
  }
  var $I = 100,
    ev = 10,
    aw = 1,
    ow = 800,
    ov = 0.3,
    lw = 0.3,
    rw = 0.01,
    uw = 2,
    sw = 0.005,
    nw = 0.5,
    iw = 0.01,
    fw = 10,
    tv = 0.05,
    lv = (e) => (e < 0 ? 1 / Math.max(1 + e, tv) : Math.max(1 - e, tv));
  function rv(e, t) {
    if (!(e > 1)) return 1;
    let a = Math.sqrt(e * e - 1),
      o = e - a,
      l = e + a,
      r = 2 * a * Math.exp(-t) * (1 + t);
    return (
      uv(
        (u) => l * Math.exp(-o * u) - o * Math.exp(-l * u) - r,
        (u) => Math.exp(-l * u) - Math.exp(-o * u),
        t
      ) / t
    );
  }
  function Bh(e, t) {
    return e * Math.sqrt(1 - t * t);
  }
  var dw = 12;
  function uv(e, t, a) {
    let o = a;
    for (let l = 1; l < dw; l++) o = o - e(o) / t(o);
    return o;
  }
  var Mh = 0.001;
  function cw({ duration: e = ow, bounce: t = ov }) {
    let a,
      o,
      l = lv(t);
    (e = Fe(iw, fw, xo(e))),
      l < 1
        ? ((a = (i) => {
            let d = i * l,
              c = d * e,
              f = Bh(i, l),
              m = Math.exp(-c);
            return Mh - (d / f) * m;
          }),
          (o = (i) => {
            let c = i * l * e,
              f = l * l * i * i * e,
              m = Math.exp(-c),
              S = Bh(i * i, l);
            return ((-a(i) + Mh > 0 ? -1 : 1) * -f * m) / S;
          }))
        : ((a = (i) => {
            let d = Math.exp(-i * e),
              c = i * e + 1;
            return -Mh + d * c;
          }),
          (o = (i) => {
            let d = Math.exp(-i * e),
              c = -i * (e * e);
            return d * c;
          }));
    let r = 5 / e,
      u = uv(a, o, r),
      s = u * rv(l, u * e),
      n = s * s;
    return { stiffness: n, damping: l * 2 * Math.sqrt(n), duration: Me(e) };
  }
  var Eh = (e, t) => (t ? e >= 0 : e > 0) && e < 1 / 0;
  function wh(e, t) {
    if (Eh(e, t)) return e;
  }
  function Rh(e) {
    let t = wh(e.stiffness),
      a = wh(e.damping, !0),
      o = wh(e.mass),
      l = {
        ...e,
        stiffness: t ?? $I,
        damping: a ?? ev,
        mass: o ?? aw,
        isResolvedFromDuration: !1,
        isTimeDefined:
          (t ?? a ?? o) === void 0 &&
          (e.duration !== void 0 || e.bounce !== void 0),
      };
    if (l.isTimeDefined) {
      if (e.visualDuration) {
        let r = lv(e.bounce || 0),
          u =
            ((2 * Math.PI) / (e.visualDuration * 1.2)) *
            rv(r, (2 * Math.PI) / 1.2);
        (l.stiffness = u * u), (l.damping = 2 * r * Math.sqrt(l.stiffness));
      } else Object.assign(l, cw(l)), (l.isResolvedFromDuration = !0);
      (!Eh(l.stiffness) || !Eh(l.damping, !0)) &&
        ((l.stiffness = $I), (l.damping = ev));
    }
    return l;
  }
  function av(e = lw, t = ov) {
    let a =
        typeof e != "object"
          ? { visualDuration: e, keyframes: [0, 1], bounce: t }
          : e,
      o = a.keyframes[0],
      l = a.keyframes[a.keyframes.length - 1],
      r = { done: !1, value: o },
      {
        stiffness: u,
        damping: s,
        mass: n,
        duration: i,
        isResolvedFromDuration: d,
        isTimeDefined: c,
      } = Rh(a),
      f = (C) => (d ? 0 : -xo(C)),
      m = s / (2 * Math.sqrt(u * n)),
      S = xo(Math.sqrt(u / n)),
      x = m * S,
      L = {
        target: l,
        delta: l - o,
        velocity: f(a.velocity) || 0,
        restSpeed: 0,
        restDelta: 0,
      },
      h = () => {
        let C = Math.abs(L.delta) < 5;
        (L.restSpeed = a.restSpeed || (C ? rw : uw)),
          (L.restDelta = a.restDelta || (C ? sw : nw));
      };
    h();
    let p, g, y;
    if (m < 1) {
      let C = Bh(S, m),
        v = { A: 0, sinC: 0, cosC: 0, t: -1, env: 0, sin: 0, cos: 0 };
      y = () => {
        (v.A = (L.velocity + x * L.delta) / C),
          (v.sinC = x * v.A + L.delta * C),
          (v.cosC = x * L.delta - v.A * C);
      };
      let D = (T) => {
        T !== v.t &&
          ((v.t = T),
          (v.env = Math.exp(-x * T)),
          (v.sin = Math.sin(C * T)),
          (v.cos = Math.cos(C * T)));
      };
      (p = (T) => (D(T), L.target - v.env * (v.A * v.sin + L.delta * v.cos))),
        (g = (T) => (D(T), v.env * (v.sinC * v.sin + v.cosC * v.cos)));
    } else if (m === 1) {
      let C = { C: 0 };
      (y = () => {
        C.C = L.velocity + S * L.delta;
      }),
        (p = (v) => L.target - Math.exp(-S * v) * (L.delta + C.C * v)),
        (g = (v) => Math.exp(-S * v) * (S * C.C * v - L.velocity));
    } else {
      let C = S * Math.sqrt(m * m - 1),
        v = x - C,
        D = x + C,
        T = C < 1 || c ? 1 / 0 : 300 / C,
        F = (K, st) => Math.exp(st > T ? (x - K) * T - x * st : -K * st),
        X = { S: 0, F: 0 };
      (y = () => {
        let K = (L.velocity + x * L.delta) / C;
        (X.S = (L.delta + K) / 2), (X.F = (L.delta - K) / 2);
      }),
        (p = (K) => L.target - X.S * F(v, K) - X.F * F(D, K)),
        (g = (K) => v * X.S * F(v, K) + D * X.F * F(D, K));
    }
    y();
    let I = (d && i) || null,
      b = {
        calculatedDuration: I,
        retarget: (C, v) => {
          (L.target = C[C.length - 1]),
            (L.delta = L.target - C[0]),
            (L.velocity = f(v)),
            (a.restSpeed && a.restDelta) || h(),
            (b.calculatedDuration = I),
            (r.done = !1),
            y();
        },
        velocity: (C) => Me(g(C)),
        next: (C) => {
          let v = p(C);
          if (d) r.done = C >= i;
          else {
            let D = Me(g(C));
            r.done =
              Math.abs(D) <= L.restSpeed &&
              Math.abs(L.target - v) <= L.restDelta;
          }
          return (r.value = r.done ? L.target : v), r;
        },
        toString: () => {
          let C = Math.min(sl(b), 2e4),
            v = ar((D) => b.next(C * D).value, C, 30);
          return C + "ms " + v;
        },
      };
    return b;
  }
  var Ya = Object.assign(av, {
    applyToOptions: (e) => {
      let t = _f(e, 100, av);
      return (
        (e.ease = t.ease),
        (e.duration = Me(t.duration)),
        (e.type = "keyframes"),
        e
      );
    },
  });
  function or({
    keyframes: e,
    velocity: t = 0,
    power: a = 0.8,
    timeConstant: o = 325,
    bounceDamping: l = 10,
    bounceStiffness: r = 500,
    modifyTarget: u,
    min: s,
    max: n,
    restDelta: i = 0.5,
    restSpeed: d,
  }) {
    let c = e[0],
      f = { done: !1, value: c },
      m = (C) => C < s || C > n,
      S = (C) =>
        s === void 0
          ? n
          : n === void 0 || Math.abs(s - C) < Math.abs(n - C)
          ? s
          : n,
      x = a * t,
      L = c + x,
      h = u ? u(L) : L;
    h !== L && (x = h - c);
    let p = (C) => -x * Math.exp(-C / o),
      g = (C) => {
        let v = p(C);
        (f.done = Math.abs(v) <= i), (f.value = f.done ? h : C ? h + v : c);
      },
      y,
      I,
      b = (C) => {
        m(f.value) &&
          ((y = C),
          (I = Ya({
            keyframes: [f.value, S(f.value)],
            velocity: (-p(C) / o) * 1e3,
            damping: l,
            stiffness: r,
            restDelta: i,
            restSpeed: d,
          })));
      };
    return (
      b(0),
      {
        calculatedDuration: null,
        next: (C) => {
          let v = !1;
          return (
            !I && y === void 0 && ((v = !0), g(C), b(C)),
            y !== void 0 && C >= y ? I.next(C - y) : (!v && g(C), f)
          );
        },
      }
    );
  }
  var Xf = [
    "setup",
    "read",
    "resolveKeyframes",
    "preUpdate",
    "update",
    "preRender",
    "render",
    "postRender",
  ];
  function sv(e) {
    let t = new Set(),
      a = new Set(),
      o = !1,
      l = !1,
      r,
      u = new Set(),
      s;
    function n(d) {
      u.has(d) && (a.add(d), e()), (r = d)(s);
    }
    let i = {
      schedule: (d, c = !1, f = !1) => {
        let m = f && o,
          S = m ? t : a;
        return c && u.add(d), m && d !== r && S.delete(d), S.add(d), d;
      },
      cancel: (d) => {
        a.delete(d), u.delete(d);
      },
      process: (d) => {
        if (((s = d), o)) {
          l = !0;
          return;
        }
        o = !0;
        let c = t;
        (t = a),
          (a = c),
          t.forEach(n),
          t.clear(),
          (r = void 0),
          (o = !1),
          l && ((l = !1), i.process(d));
      },
    };
    return i;
  }
  var mw = 40;
  function jf(e, t, a = { delta: 0, timestamp: 0, isProcessing: !1 }) {
    let o = !1,
      l = !0,
      r = () => (o = !0),
      u = {},
      s = {};
    for (let g of Xf) {
      let y = (u[g] = sv(r));
      s[g] = (I, b = !1, C = !1) => (o || h(), y.schedule(I, b, C));
    }
    let {
        setup: n,
        read: i,
        resolveKeyframes: d,
        preUpdate: c,
        update: f,
        preRender: m,
        render: S,
        postRender: x,
      } = u,
      L = () => {
        let g = Oe.useManualTiming,
          y = g ? a.timestamp : performance.now();
        (o = !1),
          g ||
            (a.delta = l
              ? 1e3 / 60
              : Math.max(Math.min(y - a.timestamp, mw), 1)),
          (a.timestamp = y),
          (a.isProcessing = !0),
          n.process(a),
          i.process(a),
          d.process(a),
          c.process(a),
          f.process(a),
          m.process(a),
          S.process(a),
          x.process(a),
          (a.isProcessing = !1),
          o && t && ((l = !1), e(L));
      },
      h = () => {
        (o = !0), (l = !0), a.isProcessing || e(L);
      };
    return {
      schedule: s,
      cancel: (g) => {
        for (let y = 0; y < Xf.length; y++) u[Xf[y]].cancel(g);
      },
      state: a,
      steps: u,
    };
  }
  var Ph = jf(
      typeof requestAnimationFrame < "u" ? requestAnimationFrame : Ne,
      !0,
      te
    ),
    O = Ph.schedule,
    Ge = Ph.cancel,
    an = Ph.steps;
  var nv = (e) => {
    let t = ({ timestamp: a }) => e(a);
    return {
      start: (a = !0) => O.update(t, a),
      stop: () => Ge(t),
      now: () => (te.isProcessing ? te.timestamp : _.now()),
    };
  };
  var Ka = (e) => Math.round(e * 1e5) / 1e5;
  var iv = (e) => (t) => typeof t == "string" && t.startsWith(e),
    fv = iv("--"),
    pw = iv("var(--"),
    nl = (e) => (pw(e) ? hw.test(e.split("/*")[0].trim()) : !1),
    hw =
      /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
  function Yf(e) {
    return typeof e != "string" ? !1 : e.split("/*")[0].includes("var(--");
  }
  var Oh = (e) => typeof e == "number",
    Kf = { test: Oh, parse: parseFloat, transform: (e) => e },
    So = { test: Oh, parse: parseFloat, transform: (e) => Fe(0, 1, e) },
    on = { test: Oh, parse: parseFloat, transform: (e) => e, default: 1 };
  var Zf = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu;
  var dv =
    /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu;
  var Au = (e, t) => (a) =>
      !!(
        (typeof a == "string" && dv.test(a) && a.startsWith(e)) ||
        (t && a != null && Object.prototype.hasOwnProperty.call(a, t))
      ),
    Qf = (e, t, a) => (o) => {
      if (typeof o != "string") return o;
      let [l, r, u, s] = o.match(Zf);
      return {
        [e]: parseFloat(l),
        [t]: parseFloat(r),
        [a]: parseFloat(u),
        alpha: s !== void 0 ? parseFloat(s) : 1,
      };
    };
  var Vh = {
      test: (e) => typeof e == "number",
      parse: parseFloat,
      transform: (e) => Math.round(Fe(0, 255, e)),
    },
    qh = ({ red: e, green: t, blue: a, alpha: o = 1 }) =>
      "rgba(" +
      Vh.transform(e) +
      ", " +
      Vh.transform(t) +
      ", " +
      Vh.transform(a) +
      ", " +
      Ka(So.transform(o)) +
      ")",
    il = {
      test: Au("rgb", "red"),
      parse: Qf("red", "green", "blue"),
      transform: qh,
    };
  var Wf = (e, t, a) => {
    let o = e.substring(1 + t * a, 1 + (t + 1) * a);
    return a > 1 ? o : o + o;
  };
  function gw(e) {
    let t = e.length > 5 ? 2 : 1,
      a = Wf(e, 3, t);
    return {
      red: parseInt(Wf(e, 0, t), 16),
      green: parseInt(Wf(e, 1, t), 16),
      blue: parseInt(Wf(e, 2, t), 16),
      alpha: a ? parseInt(a, 16) / 255 : 1,
    };
  }
  var ln = { test: Au("#"), parse: gw, transform: qh };
  var rn = (e) => ({
      test: (t) =>
        typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
      parse: parseFloat,
      transform: (t) => `${t}${e}`,
    }),
    Ia = rn("deg"),
    St = rn("%"),
    M = rn("px"),
    cv = rn("vh"),
    mv = rn("vw"),
    kh = {
      ...St,
      parse: (e) => St.parse(e) / 100,
      transform: (e) => St.transform(e * 100),
    };
  var fl = {
    test: Au("hsl", "hue"),
    parse: Qf("hue", "saturation", "lightness"),
    transform: ({ hue: e, saturation: t, lightness: a, alpha: o = 1 }) =>
      "hsla(" +
      Math.round(e) +
      ", " +
      St.transform(Ka(t)) +
      ", " +
      St.transform(Ka(a)) +
      ", " +
      Ka(So.transform(o)) +
      ")",
  };
  var va = {
    test: (e) => il.test(e) || ln.test(e) || fl.test(e),
    parse: (e) =>
      il.test(e) ? il.parse(e) : fl.test(e) ? fl.parse(e) : ln.parse(e),
    transform: (e) =>
      typeof e == "string"
        ? e
        : e.hasOwnProperty("red")
        ? il.transform(e)
        : fl.transform(e),
    getAnimatableNone: (e) => {
      let t = va.parse(e);
      return (t.alpha = 0), va.transform(t);
    },
  };
  var xw = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/,
    Lw =
      /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;
  function Sw(e) {
    return isNaN(e) && typeof e == "string" && Uh(e);
  }
  var hv = "number",
    gv = "color",
    yw = "var",
    Cw = "var(",
    pv = "${}",
    Iw =
      /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;
  function Uh(e) {
    let t = e.toString();
    return xw.test(t) || Lw.test(t);
  }
  function dl(e) {
    let t = e.toString(),
      a = [],
      o = { color: [], number: [], var: [] },
      l = [],
      r = 0,
      s = t
        .replace(
          Iw,
          (n) => (
            va.test(n)
              ? (o.color.push(r), l.push(gv), a.push(va.parse(n)))
              : n.startsWith(Cw)
              ? (o.var.push(r), l.push(yw), a.push(n))
              : (o.number.push(r), l.push(hv), a.push(parseFloat(n))),
            ++r,
            pv
          )
        )
        .split(pv);
    return { values: a, split: s, indexes: o, types: l };
  }
  function vw(e) {
    return dl(e).values;
  }
  function Tu({ split: e, types: t }) {
    let a = e.length;
    return (o) => {
      let l = "";
      for (let r = 0; r < a; r++)
        if (((l += e[r]), o[r] !== void 0)) {
          let u = t[r];
          u === hv
            ? (l += Ka(o[r]))
            : u === gv
            ? (l += va.transform(o[r]))
            : (l += o[r]);
        }
      return l;
    };
  }
  function Aw(e) {
    return Tu(dl(e));
  }
  var Tw = (e, t) =>
    typeof e == "number"
      ? t?.trim().endsWith("/")
        ? e
        : 0
      : va.test(e)
      ? va.getAnimatableNone(e)
      : e;
  function bw(e) {
    let t = dl(e);
    return Tu(t)(t.values.map((o, l) => Tw(o, t.split[l])));
  }
  var dt = {
    test: Sw,
    parse: vw,
    createTransformer: Aw,
    getAnimatableNone: bw,
  };
  function Hh(e, t, a) {
    return (
      a < 0 && (a += 1),
      a > 1 && (a -= 1),
      a < 1 / 6
        ? e + (t - e) * 6 * a
        : a < 1 / 2
        ? t
        : a < 2 / 3
        ? e + (t - e) * (2 / 3 - a) * 6
        : e
    );
  }
  function xv({ hue: e, saturation: t, lightness: a, alpha: o }) {
    (e /= 360), (t /= 100), (a /= 100);
    let l = 0,
      r = 0,
      u = 0;
    if (!t) l = r = u = a;
    else {
      let s = a < 0.5 ? a * (1 + t) : a + t - a * t,
        n = 2 * a - s;
      (l = Hh(n, s, e + 1 / 3)), (r = Hh(n, s, e)), (u = Hh(n, s, e - 1 / 3));
    }
    return {
      red: Math.round(l * 255),
      green: Math.round(r * 255),
      blue: Math.round(u * 255),
      alpha: o,
    };
  }
  function bu(e, t) {
    return (a) => (a > 0 ? t : e);
  }
  var Y = (e, t, a) => e + (t - e) * a;
  var zh = (e, t, a) => {
      let o = e * e,
        l = a * (t * t - o) + o;
      return l < 0 ? 0 : Math.sqrt(l);
    },
    Dw = [ln, il, fl],
    Mw = (e) => Dw.find((t) => t.test(e));
  function Lv(e) {
    let t = Mw(e);
    if (!t) return !1;
    let a = t.parse(e);
    return t === fl && (a = xv(a)), a;
  }
  var Fh = (e, t) => {
    let a = Lv(e),
      o = Lv(t);
    if (!a || !o) return bu(e, t);
    let l = { ...a };
    return (r) => (
      (l.red = zh(a.red, o.red, r)),
      (l.green = zh(a.green, o.green, r)),
      (l.blue = zh(a.blue, o.blue, r)),
      (l.alpha = Y(a.alpha, o.alpha, r)),
      il.transform(l)
    );
  };
  var Jf = new Set(["none", "hidden"]);
  function Sv(e, t) {
    return Jf.has(e) ? (a) => (a <= 0 ? e : t) : (a) => (a >= 1 ? t : e);
  }
  function ww(e, t) {
    return (a) => Y(e, t, a);
  }
  function $f(e) {
    return typeof e == "number"
      ? ww
      : typeof e == "string"
      ? nl(e)
        ? bu
        : va.test(e)
        ? Fh
        : Rw
      : Array.isArray(e)
      ? yv
      : typeof e == "object"
      ? va.test(e)
        ? Fh
        : Bw
      : bu;
  }
  function yv(e, t) {
    let a = [...e],
      o = a.length,
      l = e.map((r, u) => $f(r)(r, t[u]));
    return (r) => {
      for (let u = 0; u < o; u++) a[u] = l[u](r);
      return a;
    };
  }
  function Bw(e, t) {
    let a = { ...e, ...t },
      o = {};
    for (let l in a)
      e[l] !== void 0 && t[l] !== void 0 && (o[l] = $f(e[l])(e[l], t[l]));
    return (l) => {
      for (let r in o) a[r] = o[r](l);
      return a;
    };
  }
  function Ew(e, t) {
    let a = [],
      o = { color: 0, var: 0, number: 0 };
    for (let l = 0; l < t.values.length; l++) {
      let r = t.types[l],
        u = e.indexes[r][o[r]],
        s = e.values[u] ?? 0;
      (a[l] = s), o[r]++;
    }
    return a;
  }
  var Rw = (e, t) => {
    let a = dl(e),
      o = dl(t);
    return a.indexes.var.length === o.indexes.var.length &&
      a.indexes.color.length === o.indexes.color.length &&
      a.indexes.number.length >= o.indexes.number.length
      ? (Jf.has(e) && !o.values.length) || (Jf.has(t) && !a.values.length)
        ? Sv(e, t)
        : Xa(yv(Ew(a, o), o.values), Tu(o))
      : bu(e, t);
  };
  var Cv = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
  function Pw(e, t) {
    let a = Cv.exec(e);
    if (!a) return;
    let o = Cv.exec(t);
    if (!o || a[2] !== o[2]) return;
    let l = a[2],
      r = parseFloat(a[1]),
      u = parseFloat(o[1]);
    return (s) => Ka(Y(r, u, s)) + l;
  }
  function Du(e, t, a) {
    if (typeof e == "number" && typeof t == "number" && typeof a == "number")
      return Y(e, t, a);
    if (typeof e == "string" && typeof t == "string") {
      let l = Pw(e, t);
      if (l) return l;
    }
    return $f(e)(e, t);
  }
  function Ow(e, t, a) {
    let o = [],
      l = Oe.mix || Du,
      r = e.length - 1;
    for (let u = 0; u < r; u++) {
      let s = a?.(e[u], e[u + 1]) || l(e[u], e[u + 1]);
      if (t) {
        let n = Array.isArray(t) ? t[u] || Ne : t;
        s = Xa(n, s);
      }
      o.push(s);
    }
    return o;
  }
  function Iv(e, t, { clamp: a = !0, ease: o, mixer: l } = {}) {
    let r = e.length;
    if (r === 1) return () => t[0];
    if (r === 2 && t[0] === t[1]) return () => t[1];
    let u = e[0] === e[1];
    e[0] > e[r - 1] && ((e = [...e].reverse()), (t = [...t].reverse()));
    let s = Ow(t, o, l),
      n = s.length,
      i = (d) => {
        if (u && d < e[0]) return t[0];
        let c = 0;
        if (n > 1) for (; c < e.length - 2 && !(d < e[c + 1]); c++);
        let f = rl(e[c], e[c + 1], d);
        return s[c](f);
      };
    return a ? (d) => i(Fe(e[0], e[r - 1], d)) : i;
  }
  function ed(e) {
    let t = [0],
      a = e.length - 1;
    for (let o = 1; o <= a; o++) t.push(o / a);
    return t;
  }
  function vv(e, t) {
    return e.map((a) => a * t);
  }
  function Vw(e, t) {
    return e.map(() => t || Iu).splice(0, e.length - 1);
  }
  function sa({
    duration: e = 300,
    keyframes: t,
    times: a,
    ease: o = "easeInOut",
    mixer: l,
  }) {
    let r = typeof t[0] == "number" ? void 0 : l,
      u = Jl(o) ? o.map(Lo) : Lo(o) || Iu,
      s = { done: !1, value: t[0] },
      n = -1;
    if (!r) {
      for (let f = 1; f < t.length; f++)
        if (t[f] !== t[f - 1]) {
          if (n >= 0) {
            n = -2;
            break;
          }
          n = f - 1;
        }
    }
    let i = a && a.length === t.length ? a : ed(t);
    if (n >= 0) {
      let f = i[n] * e,
        m = i[n + 1] * e,
        S = t[n],
        x = t[n + 1],
        L = Array.isArray(u) ? u[n] : u,
        h = (Oe.mix || Du)(S, x),
        p = t.length - 2;
      return {
        calculatedDuration: e,
        next: (g) => (
          (s.value =
            n && g < f
              ? h(0)
              : n < p && (g >= m || !e)
              ? typeof x == "number"
                ? x
                : h(1)
              : h(L(g >= m || !e ? 1 : g <= f ? 0 : (g - f) / (m - f)))),
          (s.done = g >= e),
          s
        ),
      };
    }
    let d = vv(i, e),
      c = Iv(d, t, { ease: Array.isArray(u) ? u : Vw(t, u), mixer: r });
    return {
      calculatedDuration: e,
      next: (f) => ((s.value = c(f)), (s.done = f >= e), s),
    };
  }
  var qw = { decay: or, inertia: or, tween: sa, keyframes: sa, spring: Ya };
  function td(e) {
    typeof e.type == "string" && (e.type = qw[e.type]);
  }
  function ad(e) {
    let { options: t } = e;
    td(t);
    let {
        type: a,
        repeat: o = 0,
        repeatDelay: l = 0,
        repeatType: r,
        velocity: u = 0,
      } = t,
      { keyframes: s } = t,
      n = a || sa;
    if (((e.mixKeyframes = void 0), n !== sa && typeof s[0] != "number")) {
      let c = t.mixer?.(s[0], s[1]) || Du(s[0], s[1]);
      (e.mixKeyframes = (f) => c(f / 100)), (s = [0, 100]);
    }
    let i = n(s === t.keyframes ? t : { ...t, keyframes: s });
    r === "mirror" &&
      (e.mirroredGenerator = n({
        ...t,
        keyframes: [...s].reverse(),
        velocity: -u,
      })),
      i.calculatedDuration === null && (i.calculatedDuration = sl(i));
    let { calculatedDuration: d } = i;
    (e.calculatedDuration = d),
      (e.resolvedDuration = d + l),
      (e.totalDuration = e.resolvedDuration * (o + 1) - l),
      (e.generator = i);
  }
  function Nh(e, t, a) {
    let {
        generator: o,
        totalDuration: l,
        mixKeyframes: r,
        mirroredGenerator: u,
        resolvedDuration: s,
      } = e,
      { keyframes: n, repeat: i, repeatType: d, repeatDelay: c } = e.options;
    if (a) {
      let x = e.delayState || (e.delayState = { done: !1, value: void 0 });
      return (x.value = n[0]), x;
    }
    let f = t,
      m = o;
    if (i) {
      let x = Math.min(t, l) / s,
        L = Math.floor(x),
        h = x % 1;
      !h && x >= 1 && (h = 1),
        h === 1 && L--,
        (L = Math.min(L, i + 1)),
        L % 2 &&
          (d === "reverse"
            ? ((h = 1 - h), c && (h -= c / s))
            : d === "mirror" && (m = u)),
        (f = Fe(0, 1, h) * s);
    }
    let S = m.next(f);
    return r && (S.value = r(S.value)), S;
  }
  var kw = 40,
    Av = (e, t) => (t - e > kw && !Oe.useManualTiming ? t : e);
  function Tv(e, t) {
    return {
      kind: e,
      animation: t,
      timestamp: _.now(),
      frameTimestamp: te.timestamp,
      frameIsProcessing: te.isProcessing,
    };
  }
  function bv(e, t, a) {
    let o = globalThis.__MOTION_INSPECT__;
    if (o)
      try {
        o({ ...Tv("animation-start", e), options: a ? { ...t, ...a } : t });
      } catch {}
  }
  function Dv(e, t) {
    let a = globalThis.__MOTION_INSPECT__;
    if (a)
      try {
        a({ ...Tv("layout-animation-start", e), node: t });
      } catch {}
  }
  var un = class {
    constructor() {
      this.isResolved = !1;
    }
    get finished() {
      return (
        this._finished ||
        (this._finished = this.isResolved
          ? Promise.resolve()
          : new Promise((t) => {
              this._resolve = t;
            }))
      );
    }
    updateFinished() {
      (this._finished = this._resolve = void 0), (this.isResolved = !1);
    }
    notifyFinished() {
      (this.isResolved = !0), this._resolve?.();
    }
    then(t, a) {
      return this.finished.then(t, a);
    }
  };
  var cl = (e, t) => (t && typeof e == "number" ? t.transform(e) : e);
  var Gh = {
    test: (e) => typeof e == "number",
    parse: parseFloat,
    transform: Math.round,
  };
  var od = {
    rotate: Ia,
    pathRotation: Ia,
    rotateX: Ia,
    rotateY: Ia,
    rotateZ: Ia,
    scale: on,
    scaleX: on,
    scaleY: on,
    scaleZ: on,
    skew: Ia,
    skewX: Ia,
    skewY: Ia,
    distance: M,
    translateX: M,
    translateY: M,
    translateZ: M,
    x: M,
    y: M,
    z: M,
    perspective: M,
    transformPerspective: M,
    opacity: So,
    originX: kh,
    originY: kh,
    originZ: M,
  };
  var Za = Object.assign(
    {
      borderWidth: M,
      borderTopWidth: M,
      borderRightWidth: M,
      borderBottomWidth: M,
      borderLeftWidth: M,
      borderRadius: M,
      borderTopLeftRadius: M,
      borderTopRightRadius: M,
      borderBottomRightRadius: M,
      borderBottomLeftRadius: M,
      width: M,
      maxWidth: M,
      height: M,
      maxHeight: M,
      top: M,
      right: M,
      bottom: M,
      left: M,
      inset: M,
      insetBlock: M,
      insetBlockStart: M,
      insetBlockEnd: M,
      insetInline: M,
      insetInlineStart: M,
      insetInlineEnd: M,
      padding: M,
      paddingTop: M,
      paddingRight: M,
      paddingBottom: M,
      paddingLeft: M,
      paddingBlock: M,
      paddingBlockStart: M,
      paddingBlockEnd: M,
      paddingInline: M,
      paddingInlineStart: M,
      paddingInlineEnd: M,
      margin: M,
      marginTop: M,
      marginRight: M,
      marginBottom: M,
      marginLeft: M,
      marginBlock: M,
      marginBlockStart: M,
      marginBlockEnd: M,
      marginInline: M,
      marginInlineStart: M,
      marginInlineEnd: M,
      fontSize: M,
      backgroundPositionX: M,
      backgroundPositionY: M,
    },
    od,
    { zIndex: Gh, fillOpacity: So, strokeOpacity: So, numOctaves: Gh }
  );
  var Mt = [
      "transformPerspective",
      "x",
      "y",
      "z",
      "translateX",
      "translateY",
      "translateZ",
      "scale",
      "scaleX",
      "scaleY",
      "scaleZ",
      "rotate",
      "rotateX",
      "rotateY",
      "rotateZ",
      "skew",
      "skewX",
      "skewY",
    ],
    Te = new Set([...Mt, "pathRotation"]);
  var Uw = {
      x: "translateX",
      y: "translateY",
      z: "translateZ",
      transformPerspective: "perspective",
    },
    Mv = {},
    ld = (e, t, a = cl(t, od[e])) =>
      (Mv[e] || (Mv[e] = (Uw[e] || e) + "(")) + a + ")",
    _h = (e, t) =>
      (typeof t == "number" ? t : parseFloat(t)) ===
      (e.startsWith("scale") ? 1 : 0);
  function rd(e, t, a, o = Mt) {
    let l = "";
    for (let u = 0; u < o.length; u++) {
      let s = o[u],
        n = e[s];
      if (n === void 0) continue;
      let i = a && (t[s] = cl(n, Za[s]));
      _h(s, n) || (l += (l && " ") + ld(s, n, i || void 0));
    }
    let r = e.pathRotation;
    return r && (l += (l && " ") + ld("rotate", r)), a ? a(t, l) : l || "none";
  }
  var yo = ([e, t, a, o]) => `cubic-bezier(${e}, ${t}, ${a}, ${o})`;
  var sn = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: yo([0, 0.65, 0.55, 1]),
    circOut: yo([0.55, 0, 1, 0.45]),
    backIn: yo([0.31, 0.01, 0.66, -0.59]),
    backOut: yo([0.33, 1.53, 0.69, 0.99]),
  };
  var ml = new Set(["opacity", "clipPath", "filter", "transform"]);
  var Hw = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/,
    wv = (e) => e.some((t) => typeof t == "string" && Hw.test(t));
  var Bv = ({ mixer: e, keyframes: t }) =>
    e && typeof t[0] != "number" && t.some((a, o) => o && e(t[o - 1], a));
  var zw = new Set([
      "color",
      "backgroundColor",
      "outlineColor",
      "fill",
      "stroke",
      "borderColor",
      "borderTopColor",
      "borderRightColor",
      "borderBottomColor",
      "borderLeftColor",
    ]),
    Xh = () =>
      !Oe.useManualTiming &&
      Object.hasOwnProperty.call(Element.prototype, "animate");
  function jh(e, t) {
    let { onUpdate: a, transformTemplate: o } = e.motionValue.owner.getProps();
    return !a && !e.hasOnUpdate && (!t || !o) && e.type !== "inertia" && !Bv(e);
  }
  function Ev(e) {
    let {
        motionValue: t,
        name: a,
        repeatDelay: o,
        repeatType: l,
        damping: r,
        keyframes: u,
      } = e,
      s = !!(a && ml.has(a));
    if (!s && !(a && zw.has(a))) return !1;
    let n = t?.owner?.current;
    return !(n instanceof HTMLElement) && !(n instanceof SVGElement)
      ? !1
      : Xh() &&
          (s || wv(u)) &&
          !o &&
          l !== "mirror" &&
          r !== 0 &&
          jh(e, a === "transform");
  }
  var Rv = {};
  function Pv(e, t) {
    let a = yh(e);
    return () => Rv[t] ?? a();
  }
  var Mu = Pv(() => {
    try {
      document
        .createElement("div")
        .animate({ opacity: 0 }, { easing: "linear(0, 1)" });
    } catch {
      return !1;
    }
    return !0;
  }, "linearEasing");
  var Qa = new WeakMap(),
    eg = {},
    nn = new Set(),
    tg = 0,
    wu = (e, t) => {
      t ? nn.add(e) : nn.delete(e), (tg = nn.size);
    },
    Fw = 6,
    rr = new Map(),
    Aa = new Map(),
    sd = (e) => e.size >= Fw,
    qv = () => sd(Aa) || sd(rr),
    kv = (e) => (sd(Aa) && Aa.has(e)) || (sd(rr) && rr.has(e)),
    nd = new Set(),
    ur = 1e3 / 60,
    fn = ur,
    id = 0,
    fd = 0,
    lr = 0,
    dn = 0,
    ud = 0,
    Kh = 0,
    cn = 0,
    Yh,
    Nw = () => (dn = performance.now()),
    Zh = 4,
    Uv = () => {
      let e = performance.now();
      if (!lr || e - dn > 500) return (cn = 0);
      (Kh += Math.max(e - cn - Zh - 1, 0)), (cn = e), setTimeout(Uv, Zh);
    },
    dd = { computer: 2e3, touch: 100, max: 500 },
    Ov,
    Hv = () =>
      typeof matchMedia < "u" &&
      (Ov || (Ov = matchMedia("(pointer:coarse)"))).matches,
    Qh = (e) => Math.max(Aa.size, rr.size) > e,
    zv = () => Qh(Hv() ? dd.touch : dd.computer),
    Vv = (e) =>
      fn > ur * e &&
      id >
        (Qh(dd.max) && Hv()
          ? Qh(dd.max * 2)
            ? 1 / 0
            : ur
          : Math.max(ur, fd) / 4),
    md = !1,
    cd = 0,
    Wh = 0,
    Jh = 30,
    Gw = (e) => e.schedule(!0),
    $h = (e) => {
      (md = e),
        (cd = 12),
        (Wh = 0),
        e ? (nd.forEach(Gw), nd.clear()) : nn.forEach(Fv);
    },
    _w = () => {
      let { timestamp: e } = te;
      if (
        (lr &&
          e - lr < 500 &&
          ((fn += (Math.min(e - lr, 100) - fn) * 0.1),
          (id += (Math.max(Kh - ud, 0) - id) * 0.1),
          (fd += (ud - fd) * 0.1),
          (ur = Math.max(4, Math.min(ur, fn)))),
        (lr = e),
        (Kh = 0),
        (ud = (dn = performance.now()) - e),
        !Yh &&
          typeof MessageChannel < "u" &&
          typeof requestAnimationFrame < "u")
      ) {
        let t = new MessageChannel();
        (Yh = t.port2),
          (t.port1.onmessage = () => {
            (ud += performance.now() - dn), requestAnimationFrame(Nw);
          });
      }
      cn || ((cn = dn), setTimeout(Uv, Zh)),
        Yh?.postMessage(0),
        !(cd && --cd) &&
          (md
            ? Vv(1.1)
              ? (Wh = 0)
              : ++Wh >= Jh && ((Jh *= 2), $h(!1))
            : Vv(1.25)
            ? $h(!0)
            : nn.forEach(Fv));
    },
    mn = (e) => !!(eg.mark = Xw) && qv() && !md && zv() && !!nd.add(e),
    Fv = (e) => e.isScrolling || (mn(e) && e.demote(!0)),
    Bu = (e) => nd.delete(e),
    Nv = () => {
      (rr = Aa),
        (Aa = new Map()),
        rr.forEach((e, t) => e?.animation?.state === "running" && Aa.set(t, e)),
        qv() && zv()
          ? _w()
          : ($h(!0),
            (md = !1),
            (cd = lr = id = fd = 0),
            (fn = ur = 1e3 / 60),
            (Jh = 30)),
        rr.size ? O.postRender(Nv) : (lr = 0);
    },
    Xw = (e, t) => {
      if (Aa.has(e)) {
        t && Aa.set(e, t);
        return;
      }
      Aa.size || O.postRender(Nv), Aa.set(e, t);
    };
  var jw = {},
    sg = 50,
    ag = new Map(),
    Yw = (e, t, a) => {
      e = Math.ceil(e);
      let o = ag.get(e);
      if (!o) {
        let l = (o = new Set());
        ag.set(e, o),
          setTimeout(() => {
            ag.delete(e), l.forEach((r) => r());
          }, e - t);
      }
      return o.add(a), () => o.delete(a);
    },
    Gv = 16,
    Kw = 100,
    _v = new WeakMap(),
    Zw = (e, t) => {
      let a = _v.get(e);
      return a?.[0] !== t && _v.set(e, (a = [t, ar(e, t + 1, 1)])), a[1];
    },
    Qw = (e, t) => {
      if ($l(e)) return yo(e);
      let a = typeof e == "string" && sn[e];
      return a && a[0] !== "c" ? a : Zw(Lo(e), t);
    },
    Xv = (e, t) => e - t,
    jv = (e) => e.motionValue.owner,
    Yv = (e) => Qa.get(e),
    og = ({ state: e }) => e === "idle" || e === "finished",
    pl = (e) => !e.scrollTimeline && (e.parent.holdTime !== null || !e.speed),
    lg = (e) =>
      e.startTime + ((e.options.delay || 0) + e.totalDuration) / e.speed,
    sr = (e, t) => {
      let a = e.getValue(t);
      return a ? a.get() : e.latestValues?.[t];
    },
    rg = (e) => {
      let t = "";
      for (let a in e) t += ld(a, e[a]) + " ";
      return t || "none";
    },
    Kv = (e, t, a) =>
      !!(
        ((e !== "pathRotation" && Te.has(e)) ||
          (a && e !== "transform" && ml.has(e))) &&
        t?.owner?.current instanceof HTMLElement &&
        Xh() &&
        Mu()
      );
  function Zv(e) {
    let t = jv(e);
    return (
      (sr(t, "transform") || "none") === "none" &&
      !sr(t, "pathRotation") &&
      !t.projection?.isProjecting() &&
      jh(e, !0)
    );
  }
  function Ww(e, t) {
    let {
        startTime: a,
        calculatedDuration: o,
        resolvedDuration: l,
        totalDuration: r,
        options: u,
      } = e,
      { speed: s } = e,
      {
        keyframes: n,
        repeat: i,
        repeatType: d,
        repeatDelay: c,
        type: f,
        delay: m,
      } = u,
      S = Fe(2, sg, Math.ceil(o / 10)),
      { ease: x, times: L } = u,
      h = L || ed(n),
      p;
    if (
      !(l < 1 / 0) ||
      !s ||
      d === "mirror" ||
      (t && i) ||
      h.length !== n.length ||
      h[0] ||
      h[h.length - 1] !== 1 ||
      h.some((D, T) => T && D <= h[T - 1])
    )
      return;
    if (f === sa)
      x ?? (x = "easeInOut"),
        (p = h.slice(1).map((D, T) => Qw(Jl(x) ? x[T] || "linear" : x, S)));
    else {
      let D = parseFloat(n[0]),
        T = parseFloat(n[1]) - D;
      if (!(Math.abs(T) > 0)) return;
      (h = [0, 1]),
        (p = [
          ar(
            (F) => (parseFloat(e.sampleTime(m + F * o, !0)) - D) / T,
            S + 1,
            1
          ),
        ]);
    }
    let g = n,
      y = a + m / s,
      I = i ? l : r,
      b = i + 1,
      C = d === "reverse",
      v = () => {
        h.unshift(0), (g = [g[0], ...g]), p.unshift("linear");
      };
    if (t) {
      if (m) {
        let D = r / (m + r);
        (h = h.map((T) => 1 - D + T * D)), v();
      }
      (y = I = 0), (b = s = 1);
    } else if (i && c) {
      let D = o / l,
        T = C ? (1 - D) / 2 : 0;
      (h = [...h.map((F) => T + F * D), 1]),
        (g = [...g, g[g.length - 1]]),
        p.push("linear"),
        C && (v(), (y -= (T * l) / s)),
        (b -= 1 - D - T);
    }
    return [y, I, b, i && C ? "alternate" : "normal", s, h, g, p];
  }
  var pn,
    ug = 100,
    Jw = (e) => {
      pn ||
        queueMicrotask(() => {
          let t = pn;
          (pn = void 0), t.forEach((a) => a());
        }),
        (pn || (pn = [])).push(e);
    };
  function Qv(e) {
    let t = jv(e.options),
      a = Yv(t.current) || $w(t);
    return a.tracks.add(e), a;
  }
  function $w(e) {
    let t = e.current,
      a = new Set(),
      o = {},
      l = [],
      r = [],
      u = new Set(),
      s = new Map(),
      n,
      i = () => Ie(!0),
      d = (B) => {
        clearTimeout(n), B === void 0 || (n = setTimeout(i, B));
      },
      c,
      f,
      m,
      S = 0,
      x = 0,
      L = !1,
      h = !1,
      p,
      g = !1,
      y = !1,
      I = !1,
      b = !1,
      C = !1,
      v = -1 / 0,
      D = (B) => {
        for (let w of a) if (w.name === B) return !0;
      },
      T = () => {
        let B = {},
          w;
        for (let E of Mt) {
          let R = sr(e, E);
          R !== void 0 && (w = B[E] = R);
        }
        u.forEach((E) => {
          let R = sr(e, E);
          R !== void 0 && tr(t, E, R);
        }),
          w !== void 0 && tr(t, "transform", rd(B, {}));
      },
      F = (B = !0) => {
        B && T(),
          clearTimeout(n),
          p?.(),
          (c = void 0),
          f &&
            ((f.onfinish = f.oncancel = null),
            f.cancel(),
            (f = m = void 0),
            (Le.isScrolling = !1),
            wu(Le, !1));
      },
      X = (B) => {
        let w = {};
        (o = {}), (r = []);
        for (let E of a) {
          let { name: R } = E;
          (w[R] = E),
            Te.has(R) || (r.push(R), u.add(R), pl(E) && (o[R] = E.sampleAt(B)));
        }
        return (
          (l = Mt.filter((E) => {
            let R = w[E];
            if (R && !pl(R)) return !0;
            let ve = (o[E] = R ? R.sampleAt(B) : sr(e, E));
            return ve !== void 0 && !_h(E, ve);
          })),
          w
        );
      },
      K = () => {
        let B = l.length ? { transform: [] } : {};
        for (let w of r) B[w] = [];
        return B;
      },
      st = (B, w) => {
        let E = JI(t, B, w);
        return (E.oncancel = () => f === E && Xe()), f || wu(Le, !0), (f = E);
      },
      ba = (B, w) => {
        let E = {},
          R,
          ve = !1,
          q = [],
          Bt = l.concat(r),
          ma = {};
        for (let k of Bt) {
          let P = B[k];
          if (!P || pl(P)) continue;
          let oe = Ww(P, w);
          if (!oe) return;
          E[k] = oe;
          let { curve: me } = P.options;
          me && !(ma[me]?.[1] >= oe[1]) && (ma[me] = oe);
        }
        for (let k in E) {
          let P = E[k],
            oe = ma[B[k].options.curve];
          if ((oe && ((P[1] = oe[1]), (P[7] = oe[7])), R)) {
            if (P[2] !== R[2] || P[3] !== R[3] || P[4] !== R[4]) return;
            ve || (ve = Math.abs(P[0] - R[0]) > 1 || Math.abs(P[1] - R[1]) > 1);
          }
          R || (R = P);
        }
        if (!R) return null;
        let { 0: we, 1: Q, 2: je, 3: qe, 4: Je } = R,
          pa = Object.values(E);
        if (ve) {
          if (je !== 1 || !(Je > 0)) return;
          (we = Math.min(...pa.map((P) => P[0]))),
            (Q = Math.max(...pa.map(([P, oe]) => (P - we) * Je + oe)));
          let k = we;
          for (let [P, oe] of [...pa].sort((me, $e) => me[0] - $e[0])) {
            if (P > k + 1) return;
            k = Math.max(k, P + oe / Je);
          }
          for (let P of pa) {
            let oe = (P[0] - we) * Je;
            P[5] = P[5].map((me) => (oe + me * P[1]) / Q);
          }
        }
        for (let k of pa) for (let P of k[5]) q.includes(P) || q.push(P);
        if ((q.sort(Xv), pa.every((k) => k[5].length === q.length))) {
          let k = [],
            P = K(),
            oe = !0;
          for (let me = 0; me < q.length; me++) {
            let $e = {},
              Rt;
            for (let Qt of Bt) {
              let ha = E[Qt],
                $a = ha ? ha[6][me] : o[Qt];
              ha &&
                $a !== ha[6][me + 1] &&
                (Rt && Rt !== ha[7][me] && (oe = !1), (Rt = ha[7][me])),
                P[Qt] ? P[Qt].push($a) : ($e[Qt] = $a);
            }
            P.transform?.push(rg($e)),
              me < q.length - 1 && k.push(Rt || "linear");
          }
          if (oe) return [we, Q, je, qe, Je, q, P, k];
        }
        let Al = je === 1 && !w,
          ct = (k) => we + (k * Q) / Je,
          Et = (k, P) => {
            let oe = k.length - 1,
              me = k.indexOf(P);
            return me >= 0 || P > k[oe]
              ? me >= 0
                ? me
                : oe
              : k.findIndex(($e) => $e > P) - 1;
          },
          Ye = (k, P) => P >= 0 && P < k.length - 1 && k[P] !== k[P + 1],
          ke = q.slice(1).map((k, P) => {
            let oe = "linear",
              me,
              $e = !0;
            for (let Rt in E) {
              let { 5: Qt, 6: ha, 7: $a } = E[Rt],
                Cr = Et(Qt, q[P]);
              if (!Ye(ha, Cr)) continue;
              let hc = $a[Cr];
              (((Qt[Cr] !== q[P] || Qt[Cr + 1] !== k) &&
                (w || hc !== "linear")) ||
                (me && me !== hc)) &&
                ($e = !1),
                (oe = me = hc);
            }
            if ($e) return oe;
          }),
          mt = 0;
        if (
          (ke.forEach((k, P) => k === void 0 && (mt += q[P + 1] - q[P])),
          mt && !Al)
        )
          return;
        let Do = Math.max((2 * Gv * Je) / Q, (2 * mt) / sg),
          Yu = [],
          Ma = [],
          Kn = K(),
          Sx = (k, P, oe) => {
            let me = {};
            for (let $e of Bt) {
              let Rt = o[$e];
              if (E[$e]) {
                let { 5: Qt, 6: ha } = E[$e],
                  $a = Et(Qt, q[P]);
                if (
                  ((Rt = ha[Math.max($a, 0)]),
                  Ye(ha, $a) && (oe || Qt[$a] !== k))
                ) {
                  let Cr = Rt;
                  if (((Rt = B[$e].sampleAt(ct(k))), typeof Rt != typeof Cr))
                    return !0;
                }
              }
              Kn[$e] ? Kn[$e].push(Rt) : (me[$e] = Rt);
            }
            Kn.transform?.push(rg(me)), Yu.push(k);
          };
        for (let k = 0; k < q.length; k++) {
          if (Sx(q[k], k)) return;
          if (k < ke.length) {
            let P = ke[k];
            if (P === void 0) {
              for (let oe = q[k] + Do; oe < q[k + 1] - Do / 2; oe += Do)
                if ((Ma.push("linear"), Sx(oe, k, !0))) return;
            }
            Ma.push(P || "linear");
          }
        }
        return (g = ve), [we, Q, je, qe, Je, Yu, Kn, Ma];
      },
      ca = (B, w) => {
        let E = 1 / 0,
          R = [],
          ve = [];
        for (let Q of a) {
          if (Q.speed < 0) return;
          pl(Q) || (ve.push(Q), (E = Math.min(E, lg(Q))));
        }
        if (!(E < 1 / 0)) return;
        let q = E - w,
          Bt = Math.max(Gv, q / sg);
        for (let Q = w; Q < E; Q += Bt) R.push(Q);
        R.push(E);
        for (let Q of ve) {
          let {
              startTime: je,
              speed: qe,
              resolvedDuration: Je,
              options: pa,
            } = Q,
            { delay: Al, repeat: ct, repeatType: Et } = pa;
          if (!ct || Et !== "loop") continue;
          let Ye = je + Al / qe,
            ke = Je / qe;
          for (let mt = Ye + ke * Math.ceil((w - Ye) / ke); mt < E; mt += ke)
            mt > w && R.push(mt, mt + 0.01);
        }
        R.sort(Xv);
        let ma = (Q, je) => {
            let qe = B[Q];
            return qe && !pl(qe) ? qe.sampleAt(je) : o[Q];
          },
          we = K();
        for (let Q of R) {
          let je = {};
          for (let qe of l) je[qe] = ma(qe, Q);
          we.transform?.push(rg(je));
          for (let qe of r) we[qe].push(ma(qe, Q));
        }
        return [w, q, 1, "normal", 1, R.map((Q) => (Q - w) / q), we];
      },
      Da = (B) => {
        (I = !1), s.clear();
        for (let ct of a) s.set(ct, [ct.at(B), ct.speed, pl(ct)]);
        let w = X(B);
        g = !1;
        let E = ba(w);
        if ((E === void 0 && (E = ca(w, B)), F(!1), E === null)) return T(), !0;
        if (!E) return;
        let [R, ve, q, Bt, ma, we, Q, je] = E,
          qe = 0;
        if (q === 1 && ma > 0) {
          let ct = Object.values(Q),
            Et = (mt) => ct.map((Do) => Do[mt]) + "",
            Ye = 0,
            ke = we.length - 1;
          for (; Ye < ke && Et(Ye + 1) === Et(Ye); ) Ye++;
          for (; ke > Ye && Et(ke - 1) === Et(ke); ) ke--;
          if (Ye < ke) {
            let mt = we[Ye],
              Do = we[ke] - mt;
            (R += (mt * ve) / ma),
              (qe = (1 - we[ke]) * ve),
              (ve *= Do),
              (we = we.slice(Ye, ke + 1).map((Ma) => (Ma - mt) / Do));
            for (let Ma in Q) Q[Ma] = Q[Ma].slice(Ye, ke + 1);
            je && (je = je.slice(Ye, ke));
            let Yu = Math.floor((R - ug) / ug) * ug - B;
            if (Yu > 0) return a.forEach((Ma) => Ma.sync()), d((c = Yu)), !0;
          }
        }
        let Je = null,
          pa = !1;
        for (let ct in Q) {
          let Et = Q[ct];
          Et.some((Ye) => Ye !== Et[0])
            ? ((Je || (Je = {}))[ct] = Et)
            : (pa = !0);
        }
        pa && T(),
          Je &&
            we.length > 2 &&
            ((Je.offset = we),
            je?.some((ct) => ct !== "linear") && (Je.easing = je)),
          (S = R - B),
          (x = ve * q + qe);
        let Al = st(Je, {
          duration: ve,
          iterations: q,
          direction: Bt,
          endDelay: qe,
          easing: we.length > 2 ? "linear" : je?.[0] || "linear",
          fill: "both",
        });
        return (
          ma !== 1 && (Al.playbackRate = ma),
          (Al.startTime = _.now() + S),
          q < 1 / 0 && (Al.onfinish = i),
          !0
        );
      },
      Z = (B) => {
        s.clear();
        let w = ba(X(_.now()), !0);
        if ((F(!1), !w)) return w === null ? T() : Xe(!0);
        let E = w[6];
        (E.offset = w[5]), (E.easing = w[7]);
        let R = st(E, { duration: 1e3, fill: "both" });
        (R.timeline = B.timeline),
          B.onAttach ? B.onAttach(R) : R.play(),
          (m = R),
          (Le.isScrolling = !0),
          Bu(Le);
      },
      Zt = () =>
        a.size
          ? !1
          : ((b = !0),
            Bu(Le),
            Yv(t) === Le && Qa.delete(t),
            Le.isJS || F(),
            !0),
      yt = () => {
        let B = _.now();
        if (
          (Le.isJS ||
            ((Le.isFinishing = !0),
            a.forEach((q) => {
              if (q.state !== "running" || q.scrollTimeline) return;
              let { speed: Bt } = q;
              (Bt > 0 ? lg(q) <= B + 1 : Bt < 0 && q.at(B) <= 1) &&
                (q.complete(),
                (o[q.name] = sr(e, q.name)),
                s.has(q) || (L = !0));
            }),
            (Le.isFinishing = !1)),
          (h = !1),
          b || (a.forEach((q) => og(q) && a.delete(q)), Zt()))
        )
          return;
        let w = !1;
        for (let q of a) {
          let { scrollTimeline: Bt } = q;
          if (!q.canAccelerate || (w !== !1 && Bt !== w)) return Xe(!0);
          w = Bt;
        }
        if (!w && mn(Le)) return Xe(!0);
        Le.isJS && ((Le.isJS = !1), (L = !0));
        let E = L,
          R = C,
          ve = y && f;
        if (((L = C = y = !1), w)) return Z(w);
        if (
          (I || (I = !!ve),
          !ve && (E || I || !jw.retime?.(a, s, f, c, S, x, d, B, R)))
        ) {
          if (R) {
            if (B - v < Kw) return Xe();
            v = B;
          }
          if (!Da(B)) return Xe(!0);
        } else if (c !== void 0 && !R) return;
        ne(B), a.forEach((q) => pl(q) && q.sync());
      },
      ne = (B) => {
        if ((p?.(), !f || !g)) return;
        let w = 1 / 0,
          E = 0;
        for (let R of a) {
          if (pl(R) || R.speed <= 0) continue;
          let ve = lg(R);
          ve > B + 1 && (w = Math.min(w, ve)), (E = Math.max(E, ve));
        }
        w < E - 1 &&
          (p = Yw(w, B, () => {
            let R = h;
            Ie(!1), (y = !R);
          }));
      },
      Ie = (B, w) => {
        b ||
          ((y = !1),
          L || (L = B),
          C || (C = !!w),
          h || ((h = !0), te.isProcessing ? O.render(yt, !1, !0) : Jw(yt)));
      },
      Xe = (B) => {
        if (!(Le.isJS || b))
          return (
            a.forEach((w) => {
              w.isAccelerated() && w.sync(), B || (w.canAccelerate = !1);
            }),
            (Le.isJS = !0),
            s.clear(),
            F(),
            a.forEach((w) => og(w) || w.parent.js?.start()),
            a.forEach((w) => w.scrollTimeline && w.observe()),
            !0
          );
      },
      Le = {
        tracks: a,
        isJS: !1,
        isFinishing: !1,
        schedule: Ie,
        demote: Xe,
        scrollTime(B) {
          let w = !Le.isJS && m?.effect?.getComputedTiming().progress;
          return typeof w == "number" ? w * B.iterationDuration * 1e3 : void 0;
        },
        release(B) {
          og(B) && a.delete(B), Zt() || Ie(!0);
        },
        check() {
          if (!Le.isJS) {
            for (let B in o) if (sr(e, B) !== o[B] && !D(B)) return Ie(!0, !0);
          }
        },
      };
    return Qa.set(t, Le), Le;
  }
  var ig = class extends un {
    constructor(t, a, o, l, r) {
      super(),
        (this.parent = t),
        (this.options = a),
        (this.value = o),
        (this.plan = l),
        (this.onDone = r),
        (this.name = a.name),
        (this.calculatedDuration =
          this.resolvedDuration =
          this.totalDuration =
            0),
        (this.stop = () => eB(this));
    }
    update(t) {
      this.value.set(t), this.plan.transition.onUpdate?.(t);
    }
    init() {
      (this.resolver = void 0),
        !this.isStopped &&
          ((this.isReady = !0),
          this.isTransform && (this.canAccelerate = Zv(this.options)),
          ad(this),
          this.parent.onTrackReady(this),
          this.isTransform && this.parent.state === "running" && Wv(this));
    }
    at(t) {
      return (
        (this.scrollTimeline && this.group?.scrollTime(this)) ??
        e0(this.parent, this, tB(this.parent, t))
      );
    }
    sampleAt(t, a) {
      return this.sampleTime(this.at(t), a);
    }
    sampleTime(t, a, o) {
      this.generator || ad(this);
      let { options: l, totalDuration: r } = this;
      return (
        (t -= l.delay || 0),
        !o && t >= r && l.type !== or
          ? vu(l.keyframes, l, a ? void 0 : l.finalKeyframe)
          : Nh(this, Math.max(t, 0), t < 0).value
      );
    }
    isAccelerated() {
      let { group: t } = this;
      return (
        t && !t.isJS && this.canAccelerate && !this.isDone && t.tracks.has(this)
      );
    }
    demote() {
      let { parent: t } = this;
      this.native &&
        (a0(t, this),
        this.generator || ad(this),
        t.state === "running" && t.driver?.start());
    }
    schedule() {
      let { parent: t, pooled: a } = this;
      if (
        !(
          this.native ||
          this.isDone ||
          this.isStopped ||
          t.isStopped ||
          t.isCancelled ||
          t.unfollow ||
          !a
        )
      )
        try {
          let o = $v(this, ...a);
          (o.playbackRate = t.playbackSpeed), fg(t, o);
        } catch {}
    }
    sync() {
      let t = _.now(),
        a = this.sampleAt(t, !0);
      this.value.setWithVelocity(
        this.parent.holdTime !== null ? a : this.sampleAt(t - 10, !0),
        a,
        10
      );
    }
    get grouped() {
      return this.parent;
    }
    liveValue() {
      return (this.native && !this.isDone) || this.isAccelerated()
        ? this.sampleAt(_.now())
        : void 0;
    }
    get state() {
      return this.isDone
        ? "finished"
        : this.isStopped
        ? "idle"
        : this.parent.state;
    }
    get startTime() {
      return this.parent.startTime;
    }
    get speed() {
      return this.parent.playbackSpeed;
    }
    set speed(t) {
      this.parent.speed = t;
    }
    complete() {
      this.isDone ||
        (this.update(
          this.options.type === or ? this.sampleAt(_.now()) : mg(this)
        ),
        cg(this));
    }
  };
  function Wv(e) {
    pg(e.parent, _.now());
    let t = (e.group = Qv(e));
    t.isJS || t.schedule(!1);
  }
  function cg(e) {
    let { parent: t, group: a } = e;
    e.isDone || t.numDone++,
      (e.isDone = !0),
      e.notifyFinished(),
      e.onDone(),
      e.pooled && Bu(e),
      e.plan.transition.onComplete?.(),
      a && !a.isFinishing && a.release(e),
      (e.native || a) && o0(t);
  }
  function mg(e) {
    let { options: t } = e;
    return vu(t.keyframes, t, t.finalKeyframe, e.parent.playbackSpeed);
  }
  function eB(e) {
    e.isStopped ||
      (e.parent.state === "idle" || e.options.onStop?.(),
      (e.isStopped = !0),
      e.resolver?.cancel(),
      l0(e),
      nB(e.parent, e));
  }
  var pd = class extends un {
    constructor(t) {
      super(),
        (this.state = "idle"),
        (this.playbackSpeed = 1),
        (this.tracks = []),
        (this.startTime = this.holdTime = null),
        (this.calculatedDuration =
          this.totalDuration =
          this.currentTime =
          this.numPending =
          this.numDone =
          this.numOut =
            0),
        (this.options = { driver: t }),
        (this.stop = () => this.stopAnimation());
    }
    updateTime(t) {
      this.currentTime =
        this.holdTime ?? Math.round(t - this.startTime) * this.playbackSpeed;
    }
    add(t, a, o, l) {
      let r = new ig(this, t, a, o, l);
      return this.tracks.push(r), this.numPending++, r;
    }
    onTrackReady(t, a = t) {
      bv(a, t.options), this.numPending--, this.js?.start();
      let { calculatedDuration: o, totalDuration: l, options: r } = t;
      o > this.calculatedDuration && (this.calculatedDuration = o);
      let u = l + (r.delay || 0);
      u > this.totalDuration && (this.totalDuration = u);
    }
    start() {
      oB(this),
        this.options.autoplay === !1 ? lB(this) : rB(this, !1, !0),
        aB(this, (t) => fg(this, t));
    }
    pool(t, a, o) {
      if (
        t.name === "transform" &&
        !o[0].pseudoElement &&
        ((t.pooled = [a, o]), mn(t))
      )
        return t.init();
      let l = $v(t, a, o),
        { duration: r, iterations: u } = o[0];
      (t.calculatedDuration = t.resolvedDuration = r),
        (t.totalDuration = r * u),
        (t.isReady = !0),
        (t.resolver = void 0),
        this.onTrackReady(t),
        fg(this, l);
    }
    get js() {
      return this.isOffloaded ? this.driver : void 0;
    }
    tick(t) {
      if (this.startTime === null) return;
      pg(this, t);
      let { playbackSpeed: a, holdTime: o, totalDuration: l, tracks: r } = this;
      a && (this.startTime = Math.min(this.startTime, a > 0 ? t : t - l / a)),
        this.updateTime(t);
      let u = this.currentTime,
        s = a >= 0,
        n = o === null,
        i = this.state === "finished" && n,
        d = this.state === "running" && n,
        c = t0(this),
        f = this.numPending,
        m = 0,
        S = !1;
      for (let x = 0; x < r.length; x++) {
        let L = r[x];
        if (L.isDone || L.isStopped || !L.isReady) continue;
        let { options: h } = L,
          p = h.delay || 0,
          g = L.totalDuration,
          y = e0(this, L, u, c) - (s ? p : -p),
          I = s ? y < 0 : y > g,
          b = i ? g : Math.max(y, 0);
        if (
          (S || ((S = !0), (this.currentTime = b)),
          L.native || (!i && !this.isCancelling && L.isAccelerated()))
        ) {
          f++, m++;
          continue;
        }
        if (
          I &&
          !i &&
          L.value.get?.() === h.keyframes[0] &&
          !L.plan.transition.onUpdate &&
          !L.value.passiveEffect
        ) {
          f++;
          continue;
        }
        let C = Nh(L, b, I),
          { value: v } = C,
          D =
            !I &&
            (s ? (L.calculatedDuration < 1 / 0 ? b >= g : C.done) : b <= 0),
          T = i || (d && D);
        T && h.type !== or && (v = mg(L)), L.update(v), T ? cg(L) : f++;
      }
      this.numOut &&
        ((this.tracks = r.filter((x) => !x.isStopped)), (this.numOut = 0)),
        (this.isOffloaded = f > 0 && f === m),
        !f && (d || i) && this.finish();
    }
    finish() {
      hd(this, "finished"), o0(this);
    }
    stopAnimation() {
      for (let t of this.tracks) t.isStopped || r0(this, t);
      (this.isStopped = !0),
        uB(this),
        this.state !== "idle" && (hd(this), Jv(this, "onStop")),
        sB(this);
    }
  };
  function tB(e, t) {
    return (
      e.holdTime ?? Math.round((t - e.startTime) * e.playbackSpeed * 1e4) / 1e4
    );
  }
  function Jv(e, t) {
    for (let a of e.tracks) a.isStopped || a.options[t]?.();
  }
  function $v(e, t, [a, o]) {
    let { name: l, keyframes: r, times: u, delay: s } = e.options,
      n = { [l]: r };
    u && (n.offset = u), o && (n.easing = o);
    let i = WI(t, n, { ...a, delay: s });
    return hg((e.native = i), e), i;
  }
  function fg(e, t) {
    if (e.isCancelled) return t.cancel();
    e.startTime !== null &&
      (e.state === "paused"
        ? (t.pause(), (t.currentTime = e.holdTime ?? 0))
        : ((t.startTime = pg(e, _.now())),
          e.holdTime === null || (t.currentTime = e.holdTime)));
  }
  function pg(e, t) {
    return (
      e.startTime === e.pendingStartTime && (e.startTime = Av(e.startTime, t)),
      (e.pendingStartTime = void 0),
      e.startTime
    );
  }
  function aB(e, t, a) {
    for (let o of e.tracks) {
      let { native: l } = o;
      l && !o.isStopped && (a || !o.isScrolling) && t(l, o);
    }
  }
  var dg = (e, t) => e.sampleTime(e.at(t), !1, !0);
  function e0(e, { calculatedDuration: t, options: a }, o, l = t0(e)) {
    return l ? (o * (t + (a.delay || 0))) / l : o;
  }
  function t0(e) {
    return e.unfollow && Me(e.iterationDuration);
  }
  function a0(e, t) {
    let a = t.native,
      o = t.options.pseudoElement;
    if (((t.native = void 0), hg(a), !t.isDone && e.startTime !== null)) {
      let l = _.now(),
        r = e.playbackSpeed,
        u = e.state === "running" && r ? 10 : 0,
        s = dg(t, l);
      o || u0(t, s),
        t.value.setWithVelocity(
          dg(t, l - u * Math.sign(r)),
          s,
          u / Math.abs(r || 1)
        );
    }
    o || a.cancel();
  }
  function o0(e) {
    e.numDone < e.tracks.length - e.numOut ||
      (e.startTime !== null &&
        ((e.currentTime = e.playbackSpeed < 0 ? 0 : e.totalDuration),
        hd(e, "finished")),
      e.isInterrupted || e.notifyFinished());
  }
  function oB(e) {
    let { driver: t = nv, startTime: a } = e.options;
    e.driver ||
      (e.driver = t((l) => {
        e.tick(l), e.isOffloaded && e.driver?.stop();
      })),
      Jv(e, "onPlay");
    let o = e.driver.now();
    e.state === "finished"
      ? (e.updateFinished(),
        (e.startTime = o + (e.playbackSpeed < 0 ? e.calculatedDuration : 0)))
      : e.holdTime !== null
      ? (e.startTime = o - e.holdTime / (e.playbackSpeed || 1))
      : e.startTime || (e.startTime = a ?? (e.pendingStartTime = o)),
      (e.holdTime = null),
      (e.state = "running"),
      e.driver.start();
  }
  function lB(e) {
    (e.state = "paused"), e.updateTime(_.now()), (e.holdTime = e.currentTime);
  }
  function rB(e, t, a) {
    for (let o of e.tracks) {
      let { group: l } = o;
      !o.isTransform ||
        !o.isReady ||
        o.isStopped ||
        o.isDone ||
        o.scrollTimeline ||
        (a ? Wv(o) : l && !l.isJS && l.schedule(!1, t));
    }
  }
  function l0(e) {
    let { value: t } = e;
    t.animation === e && (t.animation = void 0);
  }
  function uB(e) {
    e.tracks.forEach(l0);
  }
  function sB(e) {
    for (let t of e.tracks) t.group?.release(t);
  }
  function hd(e, t = "idle") {
    (e.state = t),
      e.driver?.stop(),
      (e.driver = void 0),
      (e.startTime = e.holdTime = null);
  }
  function r0(e, t) {
    if ((t.pooled && Bu(t), t.native)) a0(e, t);
    else if (t.isAccelerated()) t.sync();
    else {
      let a = _.now();
      t.isReady &&
        !t.isDone &&
        e.startTime !== null &&
        t.value.updatedAt !== a &&
        ((t.value.updatedAt = a), t.update(dg(t, a)));
    }
  }
  function nB(e, t) {
    r0(e, t),
      t.group?.release(t),
      t.isReady || e.numPending--,
      t.isDone && ((t.isDone = !1), e.numDone--),
      (e.isInterrupted = !0),
      e.numOut++,
      e.numOut === e.tracks.length && hd(e);
  }
  function iB() {
    let e = this.track,
      t = mg(e);
    hg(this),
      e.options.pseudoElement || (e.update(t), u0(e, t), this.cancel()),
      cg(e);
  }
  var u0 = (e, t) => {
    let a = e.value.owner.current;
    a && tr(a, e.name, t);
  };
  function hg(e, t) {
    let a = e.track;
    a?.pooled && wu(a, !1),
      t?.pooled && wu(t, !0),
      (e.track = t),
      (e.onfinish = t ? iB : null);
  }
  var nr = (e) => (e * 180) / Math.PI,
    gg = (e) => {
      let t = nr(Math.atan2(e[1], e[0]));
      return xg(t);
    },
    fB = {
      x: 4,
      y: 5,
      translateX: 4,
      translateY: 5,
      scaleX: 0,
      scaleY: 3,
      scaleZ: () => 1,
      scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
      rotate: gg,
      rotateZ: gg,
      skewX: (e) => nr(Math.atan(e[1])),
      skewY: (e) => nr(Math.atan(e[2])),
      skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2,
    },
    xg = (e) => ((e = e % 360), e < 0 && (e += 360), e),
    s0 = gg,
    n0 = (e) => Math.hypot(e[0], e[1]),
    i0 = (e) => Math.hypot(e[4], e[5]),
    dB = {
      x: 12,
      y: 13,
      z: 14,
      translateX: 12,
      translateY: 13,
      translateZ: 14,
      scaleX: n0,
      scaleY: i0,
      scaleZ: (e) => Math.hypot(e[8], e[9], e[10]),
      scale: (e) => (n0(e) + i0(e)) / 2,
      rotateX: (e) => xg(nr(Math.atan2(e[6], e[5]))),
      rotateY: (e) => xg(nr(Math.atan2(-e[2], e[0]))),
      rotateZ: s0,
      rotate: s0,
      skewX: (e) => nr(Math.atan(e[4])),
      skewY: (e) => nr(Math.atan(e[1])),
      skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2,
    };
  function Co(e) {
    return e.includes("scale") ? 1 : 0;
  }
  function gd(e, t) {
    if (!e || e === "none") return Co(t);
    let a = e.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
    if (!a) return Co(t);
    let o = (a[1] ? dB : fB)[t],
      l = a[2].split(",").map((r) => parseFloat(r));
    return typeof o == "function" ? o(l) : l[o];
  }
  var Lg = !1,
    Sg,
    yg;
  function f0(e) {
    Lg = !0;
    try {
      e();
    } finally {
      (Lg = !1), (Sg = yg = void 0);
    }
  }
  var xd = (e, t) => (
    (!Lg || e !== Sg) &&
      ((Sg = e), (yg = getComputedStyle(e).transform || "none")),
    gd(yg, t)
  );
  var cB = new Set(["brightness", "contrast", "saturate", "opacity"]);
  function mB(e) {
    let [t, a] = e.slice(0, -1).split("(");
    if (t === "drop-shadow") return e;
    let [o] = a.match(Zf) || [];
    if (!o) return e;
    let l = a.replace(o, ""),
      r = cB.has(t) ? 1 : 0;
    return o !== a && (r *= 100), t + "(" + r + l + ")";
  }
  var pB = /\b([a-z-]*)\(.*?\)/gu,
    d0 = Object.assign({}, dt, {
      getAnimatableNone: (e) => {
        let t = e.match(pB);
        return t ? t.map(mB).join(" ") : e;
      },
    });
  var c0 = Object.assign({}, dt, {
    getAnimatableNone: (e) => {
      let t = dt.parse(e);
      return dt.createTransformer(e)(
        t.map((o) =>
          typeof o == "number"
            ? 0
            : typeof o == "object"
            ? { ...o, alpha: 1 }
            : o
        )
      );
    },
  });
  var m0, p0, Cg;
  function Eu(e, t) {
    return (
      (e === m0 && t === p0) ||
        ((Cg = (
          e === "filter" || e === "WebkitFilter"
            ? d0
            : e === "mask" || e === "WebkitMask"
            ? c0
            : dt
        ).getAnimatableNone(t)),
        (m0 = e),
        (p0 = t)),
      Cg
    );
  }
  function Ld(e) {
    for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
  }
  var Ig = (e) => e === Kf || e === M,
    hB = new Set(["x", "y", "z"]),
    gB = Mt.filter((e) => !hB.has(e));
  function L0(e) {
    let t = [];
    return (
      gB.forEach((a) => {
        let o = e.getValue(a);
        if (o !== void 0) {
          let l = o.get(),
            r = Co(a);
          if (l === r) return;
          t.push([a, l]), o.set(r);
        }
      }),
      t
    );
  }
  var S0 = new Set(["bottom", "right"]);
  function h0(e, t, a, o, l, r) {
    let u = parseFloat(e);
    if (!isNaN(u)) return u;
    let { min: s, max: n } = t()[a],
      i = n - s;
    return r === "border-box" ? i : i - parseFloat(o) - parseFloat(l);
  }
  var g0 = ({ transform: e }) => gd(e, "x"),
    x0 = ({ transform: e }) => gd(e, "y"),
    Sd = {
      width: (
        { width: e, paddingLeft: t = "0", paddingRight: a = "0", boxSizing: o },
        l
      ) => h0(e, l, "x", t, a, o),
      height: (
        {
          height: e,
          paddingTop: t = "0",
          paddingBottom: a = "0",
          boxSizing: o,
        },
        l
      ) => h0(e, l, "y", t, a, o),
      top: ({ top: e }) => parseFloat(e),
      left: ({ left: e }) => parseFloat(e),
      bottom: ({ top: e }, t) => {
        let { y: a } = t();
        return parseFloat(e) + (a.max - a.min);
      },
      right: ({ left: e }, t) => {
        let { x: a } = t();
        return parseFloat(e) + (a.max - a.min);
      },
      x: g0,
      y: x0,
      translateX: g0,
      translateY: x0,
    };
  var ir = new Set(),
    vg = !1,
    Ag = !1,
    xB = !1;
  function LB() {
    if (Ag) {
      let e = [],
        t = new Set(),
        a = new Set();
      ir.forEach((l) => {
        l.needsMeasurement &&
          (e.push(l), t.add(l.element), S0.has(l.name) && a.add(l.element));
      });
      let o = new Map();
      a.forEach((l) => {
        let r = L0(l);
        r.length && (o.set(l, r), l.render());
      }),
        e.forEach((l) => l.measureInitialState()),
        t.forEach((l) => {
          l.render();
          let r = o.get(l);
          r &&
            r.forEach(([u, s]) => {
              l.getValue(u)?.set(s);
            });
        }),
        e.forEach((l) => l.measureEndState()),
        e.forEach((l) => {
          l.suspendedScrollY !== void 0 &&
            window.scrollTo(0, l.suspendedScrollY);
        });
    }
    (Ag = !1), (vg = !1), ir.forEach((e) => e.complete(xB)), ir.clear();
  }
  function SB() {
    f0(() =>
      ir.forEach((e) => {
        e.readKeyframes(), e.needsMeasurement && (Ag = !0);
      })
    );
  }
  function yB(e, t, a) {
    if (typeof e == "string") {
      if (Ql(e) || Wl(e)) return parseFloat(e);
      if (!dt.test(e) && dt.test(a)) return Eu(t, a);
    }
    return e ?? void 0;
  }
  function CB(e, t, a, o) {
    e.setCurrent(t), o && a?.latestValues && (a.latestValues[o] = t);
  }
  var Ru = class {
    constructor(t, a, o, l, r, u = !1) {
      (this.state = "pending"),
        (this.needsMeasurement = !1),
        (this.unresolvedKeyframes = [...t]),
        (this.onComplete = a),
        (this.name = o),
        (this.motionValue = l),
        (this.element = r),
        (this.isAsync = u);
    }
    scheduleResolve() {
      (this.state = "scheduled"),
        this.isAsync
          ? (ir.add(this),
            vg || ((vg = !0), O.read(SB), O.resolveKeyframes(LB)))
          : (this.readKeyframes(), this.complete());
    }
    readKeyframes() {
      let {
        unresolvedKeyframes: t,
        name: a,
        element: o,
        motionValue: l,
      } = this;
      if (t[0] === null) {
        let r = l?.get(),
          u = t[t.length - 1];
        if (r !== void 0) t[0] = r;
        else if (o && a) {
          let s = yB(o.readValue(a, u), a, u);
          s !== void 0 && (t[0] = s);
        }
        if ((t[0] === void 0 && (t[0] = u), l && r === void 0)) {
          let s = t[0];
          t.some((n) => n !== null && n !== s) ? CB(l, s, o, a) : l.set(s);
        }
      }
      Ld(t);
    }
    measureInitialState() {}
    measureEndState() {}
    complete(t = !1) {
      (this.state = "complete"),
        this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t),
        ir.delete(this);
    }
    cancel() {
      this.state === "scheduled" && (ir.delete(this), (this.state = "pending"));
    }
    resume() {
      this.state === "pending" && this.scheduleResolve();
    }
  };
  function Tg(e, t) {
    if (e)
      return typeof e == "function"
        ? Mu()
          ? ar(e, t)
          : "ease-out"
        : $l(e)
        ? yo(e)
        : Array.isArray(e)
        ? e.map((a) => Tg(a, t) || sn.easeOut)
        : sn[e];
  }
  function yd(e) {
    return typeof e == "function" && "applyToOptions" in e;
  }
  var bg = (e) => Array.from(e).sort((t, a) => t.sortNodePosition(a));
  function Cd(e, t, a, o = 0, l = 1, r) {
    let u = typeof a == "function";
    if (!u && !o) return 0;
    let s = (r || bg(e)).indexOf(t),
      n = e.size;
    return u ? a(s, n) : l === 1 ? s * o : (n - 1 - s) * o;
  }
  var y0 = 30,
    C0 = (e) => !isNaN(parseFloat(e)),
    IB = { current: void 0 },
    Dg = class {
      constructor(t, a = {}) {
        (this.canTrackVelocity = null),
          (this.hasAnimated = !1),
          this.setCurrent(t),
          (this.owner = a.owner);
      }
      setCurrent(t) {
        (this.current = t),
          (this.updatedAt = _.now()),
          this.canTrackVelocity === null &&
            t !== void 0 &&
            (this.canTrackVelocity = C0(this.current));
      }
      setPrevFrameValue(t = this.current) {
        (this.prevFrameValue = t), (this.prevUpdatedAt = this.updatedAt);
      }
      onChange(t) {
        return this.on("change", t);
      }
      on(t, a) {
        var o;
        return t === "change"
          ? (this.addChangeSubscriber(a), () => this.removeChangeSubscriber(a))
          : (
              (o = this.events || (this.events = {}))[t] || (o[t] = new ja())
            ).add(a);
      }
      addChangeSubscriber(t) {
        var a;
        if (!this.events?.change && !this.changeSubscriber)
          this.changeSubscriber = t;
        else {
          let l =
            (a = this.events || (this.events = {})).change ||
            (a.change = new ja());
          this.changeSubscriber &&
            (l.add(this.changeSubscriber), (this.changeSubscriber = void 0)),
            l.add(t);
        }
      }
      removeChangeSubscriber(t) {
        this.changeSubscriber === t
          ? (this.changeSubscriber = void 0)
          : this.events?.change?.remove(t),
          this.stopIfUnobserved();
      }
      stopIfUnobserved() {
        O.read(() => {
          !this.changeSubscriber &&
            !this.events?.change?.getSize() &&
            this.stop();
        });
      }
      clearListeners() {
        this.changeSubscriber = void 0;
        for (let t in this.events) this.events[t].clear();
      }
      attach(t, a) {
        (this.passiveEffect = t), (this.stopPassiveEffect = a);
      }
      set(t) {
        this.passiveEffect
          ? this.passiveEffect(
              t,
              this.boundUpdateAndNotify ||
                (this.boundUpdateAndNotify = (a) => this.updateAndNotify(a))
            )
          : this.updateAndNotify(t);
      }
      setWithVelocity(t, a, o) {
        this.set(a),
          (this.prev = void 0),
          (this.prevFrameValue = t),
          (this.prevUpdatedAt = this.updatedAt - o);
      }
      jump(t, a = !0) {
        a && ((this.updatedAt = _.now()), this.stop()),
          this.updateAndNotify(t),
          (this.prev = t),
          (this.prevUpdatedAt = this.prevFrameValue = void 0),
          this.stopPassiveEffect?.();
      }
      dirty() {
        let { current: t, changeSubscriber: a } = this;
        a ? a(t) : this.events?.change?.notify(t);
      }
      addDependent(t) {
        (this.dependents || (this.dependents = new Set())).add(t);
      }
      removeDependent(t) {
        this.dependents?.delete(t);
      }
      updateAndNotify(t) {
        let a = _.now(),
          o = (this.prev = this.current);
        if (
          (this.updatedAt !== a &&
            ((this.prevFrameValue = o), (this.prevUpdatedAt = this.updatedAt)),
          (this.current = t),
          (this.updatedAt = a),
          this.canTrackVelocity === null &&
            t !== void 0 &&
            (this.canTrackVelocity = C0(t)),
          t !== o && (this.dirty(), this.dependents))
        )
          for (let l of this.dependents) l.dirty();
      }
      get() {
        IB.current?.push(this);
        let t = this.animation?.liveValue?.();
        return t === void 0 ? this.current : t;
      }
      getCurrent() {
        return this.current;
      }
      getPrevious() {
        return this.prev;
      }
      getVelocity() {
        let t = _.now();
        if (
          !this.canTrackVelocity ||
          this.prevFrameValue === void 0 ||
          t - this.updatedAt > y0
        )
          return 0;
        let a = Math.min(this.updatedAt - this.prevUpdatedAt, y0),
          { current: o, prevFrameValue: l } = this;
        return Ch(
          typeof o == "number" && typeof l == "number"
            ? o - l
            : parseFloat(o) - parseFloat(l),
          a
        );
      }
      start(t) {
        return new Promise((a) => this.run(t, a));
      }
      run(t, a) {
        this.stop(), (this.hasAnimated = !0);
        let o = !1,
          l;
        (l = t(() => {
          (o = !0),
            this.events?.animationComplete?.notify(),
            this.animation === l && (this.animation = void 0),
            a?.();
        })),
          o || (this.animation = l),
          this.events?.animationStart?.notify();
      }
      stop() {
        this.animation &&
          (this.animation.stop(), this.events?.animationCancel?.notify()),
          (this.animation = void 0);
      }
      isAnimating() {
        return !!this.animation;
      }
      destroy() {
        this.dependents?.clear(),
          this.events?.destroy?.notify(),
          this.clearListeners(),
          this.stop(),
          this.stopPassiveEffect?.();
      }
    };
  function Io(e, t) {
    return new Dg(e, t);
  }
  var Mg = (e, t) =>
    t === "zIndex"
      ? !1
      : !!(
          typeof e == "number" ||
          Array.isArray(e) ||
          (typeof e == "string" &&
            (dt.test(e) || e === "0") &&
            !e.startsWith("url("))
        );
  function vB(e) {
    let t = e[0];
    if (e.length === 1) return !0;
    for (let a = 0; a < e.length; a++) if (e[a] !== t) return !0;
  }
  function I0(e, t, a, o) {
    let l = e[0];
    if (l === null) return !1;
    if (t === "display" || t === "visibility") return !0;
    let r = e[e.length - 1],
      u = Mg(l, t),
      s = Mg(r, t);
    return !u || !s ? !1 : vB(e) || ((a === "spring" || yd(a)) && o);
  }
  var AB = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
    TB = (e) => ({
      type: "spring",
      stiffness: 550,
      damping: e === 0 ? 2 * Math.sqrt(550) : 30,
      restSpeed: 10,
    }),
    bB = { type: "keyframes", duration: 0.8 },
    DB = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
    v0 = (e, { keyframes: t }) =>
      t.length > 2
        ? bB
        : Te.has(e)
        ? e.startsWith("scale")
          ? TB(t[1])
          : AB
        : DB;
  function Id(e, t) {
    if (e?.inherit && t) {
      let { inherit: a, ...o } = e;
      return { ...t, ...o };
    }
    return e;
  }
  function Pu(e, t) {
    let a = e?.[t] ?? e?.default ?? e;
    return a !== e ? Id(a, e) : a;
  }
  var MB = new Set([
    "when",
    "delay",
    "delayChildren",
    "staggerChildren",
    "staggerDirection",
    "repeat",
    "repeatType",
    "repeatDelay",
    "from",
    "elapsed",
    "out",
    "mixer",
  ]);
  function A0(e) {
    for (let t in e) if (!MB.has(t)) return !0;
    return !1;
  }
  function wg(e) {
    (e.duration = 0), (e.type = "keyframes");
  }
  function T0(e) {
    e.autoplay ?? (e.autoplay = !0),
      e.delay ?? (e.delay = 0),
      e.type ?? (e.type = "keyframes"),
      e.repeat ?? (e.repeat = 0),
      e.repeatDelay ?? (e.repeatDelay = 0),
      e.repeatType ?? (e.repeatType = "loop");
  }
  function wB(e, t) {
    if (e === t) return !0;
    let a = 0;
    for (let o in e) {
      if (o !== "delay" && o !== "times" && !BB(e[o], t[o])) return !1;
      a++;
    }
    for (let o in t) a--;
    return a === 0;
  }
  var BB = (e, t) =>
    e === t ||
    (Array.isArray(e) &&
      Array.isArray(t) &&
      e.length === t.length &&
      e.every((a, o) => a === t[o]));
  function EB(e, t, a, o) {
    let l = {
      ease: "easeOut",
      ...t,
      name: e,
      element: o,
      hasOnUpdate: !!t.onUpdate,
    };
    (l.onUpdate = l.onComplete = l.velocity = void 0),
      A0(t) || Object.assign(l, v0(e, { keyframes: a })),
      l.duration && (l.duration = Me(l.duration)),
      l.repeatDelay && (l.repeatDelay = Me(l.repeatDelay));
    let r = l.type === !1 || (l.duration === 0 && !l.repeatDelay),
      u = !!(
        Oe.instantAnimations ||
        Oe.skipAnimations ||
        o?.shouldSkipAnimations ||
        t.skipAnimations
      );
    return (
      (r || u) && wg(l),
      (l.allowFlatten = !t.type && !t.ease),
      T0(l),
      {
        transition: t,
        base: l,
        isInstant: r,
        isSkipped: u,
        isLong: a.length > 2,
        target: a[1],
      }
    );
  }
  function RB(e) {
    if (!("ease" in e)) {
      let { ease: t } = e.base;
      e.ease = Jl(t) ? t : Lo(t);
    }
    return e.ease;
  }
  function PB(e, t, a, o, l) {
    let r = e.plans || (e.plans = {}),
      u = r[t];
    return (
      (!u ||
        !wB(u.transition, a) ||
        u.isLong !== o.length > 2 ||
        (u.target !== o[1] && (u.target === 0 || o[1] === 0)) ||
        u.base.element?.shouldSkipAnimations !== l?.shouldSkipAnimations) &&
        (u = r[t] = EB(t, a, o, l)),
      u
    );
  }
  function b0(e, t) {
    let { type: a, repeat: o = 0, repeatType: l, pseudoElement: r } = e,
      { duration: u = 300 } = e;
    if (yd(a)) Mu() && ({ duration: u, ease: t } = a.applyToOptions({ ...e }));
    else if (a !== sa) return !1;
    let s = Tg(
        t === "anticipate" || t === "backInOut" || t === "circInOut"
          ? Lo(t)
          : t,
        u
      ),
      n = Array.isArray(s);
    return [
      {
        duration: u,
        easing: n ? "linear" : s,
        fill: "both",
        iterations: o + 1,
        direction: l === "reverse" ? "alternate" : "normal",
        pseudoElement: r,
      },
      n ? s : void 0,
    ];
  }
  function OB(e, t) {
    let a = [...e];
    if (a[0] === null) {
      let o = t.get();
      (a[0] = o ?? a[a.length - 1]), o === void 0 && t.set(a[0]);
    }
    return Ld(a), a;
  }
  function VB(e, t) {
    let { keyframes: a } = e,
      o = Math.abs(parseFloat(a[1]) - parseFloat(a[0])) || 100,
      l =
        [
          e.stiffness,
          e.damping,
          e.mass,
          e.duration,
          e.bounce,
          e.visualDuration,
          e.restDelta,
          e.restSpeed,
        ] + "",
      r = l + o;
    if (!t[r]) {
      let u = _f(e, o, Ya);
      t[r] = { ease: u.ease, duration: Me(u.duration), type: sa, curve: l };
    }
    Object.assign(e, t[r]);
  }
  function qB(e, t, a, o, l) {
    let { options: r } = e,
      u = (n, i) => {
        let { name: d, type: c, velocity: f, delay: m } = r,
          S = I0(n, d, c, f);
        if (
          (S ||
            ((Oe.instantAnimations || !m) && e.update(vu(n, r, i)),
            (n[0] = n[n.length - 1]),
            wg(r),
            (r.repeat = 0)),
          (r.finalKeyframe = i),
          (r.keyframes = n),
          l && S && VB(r, l),
          S && !e.isTransform && Ev(r))
        ) {
          td(r);
          let { plan: x } = e,
            L =
              r.type === sa
                ? x.waapi ?? (x.waapi = b0(r, x.base.ease))
                : b0(r, x.base.ease);
          if (e.isStopped || t.isStopped) return;
          if (L)
            try {
              return t.pool(e, a.owner.current, L);
            } catch {}
        }
        e.init();
      },
      s = o && (o.KeyframeResolver || Ru);
    if (s) {
      let n = new s(r.keyframes, u, r.name, a, o);
      (e.resolver = n), n.scheduleResolve();
    } else u(OB(r.keyframes, a));
  }
  var Ou = (e, t, a, o, l, r, u, s) => (n) => {
    let i = Pu(l, t) || {},
      d = Array.isArray(o) ? o : [null, o],
      c = PB(e, t, i, d, r),
      { base: f } = c,
      m = c.isSkipped ? 0 : -((l.elapsed || 0) - Me(i.delay || l.delay || 0));
    if (
      (f.from !== void 0 && (d[0] = f.from),
      (c.isSkipped || (c.isInstant && !m)) && !s && a.get() !== void 0)
    ) {
      let b = vu(d, i);
      if (b !== void 0) {
        O.update(() => {
          a.set(b), i.onUpdate?.(b), n(), i.onComplete?.();
        });
        return;
      }
    }
    let S = "velocity" in i ? i.velocity : a.getVelocity(),
      x = Kv(t, a, u),
      L = e.animation || (e.animation = new pd(f.driver)),
      h = L.options;
    f.autoplay === !1 && (h.autoplay = !1),
      h.startTime ?? (h.startTime = f.startTime),
      (s || f.isSync) && (r = void 0);
    let p = {
        ...f,
        element: r,
        ease: x ? f.ease : RB(c),
        keyframes: d,
        times: i.times,
        delay: m,
        velocity: S,
        motionValue: a,
      },
      { type: g } = p,
      y =
        x &&
        (g === "spring" || g === Ya) &&
        !S &&
        (e.springs || (e.springs = {})),
      I = L.add(p, a, c, n);
    return (I.isTransform = x), qB(I, L, a, r, y), I;
  };
  var D0 =
    (e, t, a, o = {}, l, r) =>
    (u) => {
      let s = {},
        n = Ou(s, e, t, a, o, l, !1, r)(u);
      return s.animation?.start(), n;
    };
  var kB = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
  function UB(e) {
    let t = kB.exec(e);
    if (!t) return [,];
    let [, a, o, l] = t;
    return [`--${a ?? o}`, l];
  }
  function hn(e, t, a = 1) {
    let [o, l] = UB(e);
    if (!o) return;
    let r = window.getComputedStyle(t).getPropertyValue(o);
    if (r) {
      let u = r.trim();
      return Ql(u) ? parseFloat(u) : u;
    }
    return nl(l) ? hn(l, t, a + 1) : l;
  }
  var vd = new Set([
    "width",
    "height",
    "top",
    "left",
    "right",
    "bottom",
    ...Mt,
  ]);
  function HB(e) {
    let t = [{}, {}];
    return (
      e?.values.forEach((a, o) => {
        (t[0][o] = a.get()), (t[1][o] = a.getVelocity());
      }),
      t
    );
  }
  function gn(e, t, a, o) {
    let l = (r) =>
      typeof r == "function" ? r(a !== void 0 ? a : e.custom, ...HB(o)) : r;
    return (
      (t = l(t)),
      typeof t == "string" && (t = e.variants && e.variants[t]),
      l(t)
    );
  }
  function _t(e, t, a) {
    return gn(e.getProps(), t, a, e);
  }
  var Ad = (e, t) => (t === "exit" ? e.presenceContext?.custom : void 0);
  var M0 = (e) => Array.isArray(e);
  function zB(e, t, a) {
    e.hasValue(t) ? e.getValue(t).set(a) : e.addValue(t, Io(a));
  }
  function FB(e) {
    return M0(e) ? e[e.length - 1] || 0 : e;
  }
  function w0(e, t) {
    let a = _t(e, t),
      { transitionEnd: o = {}, transition: l = {}, ...r } = a || {};
    r = { ...r, ...o };
    for (let u in r) {
      let s = FB(r[u]);
      zB(e, u, s);
    }
  }
  var ae = (e) => !!(e && e.getVelocity);
  function B0(e) {
    return !!(ae(e) && e.add);
  }
  function xn(e, t) {
    let a = e.getValue("willChange");
    if (B0(a)) return a.add(t);
    if (!a && Oe.WillChange) {
      let o = new Oe.WillChange("auto");
      e.addValue("willChange", o), o.add(t);
    }
  }
  var Ln = "data-framer-appear-id";
  function Td(e) {
    return e.props[Ln];
  }
  var NB = typeof window < "u";
  function GB({ protectedKeys: e, needsAnimating: t }, a) {
    let o = a in e && !t[a];
    return (t[a] = !1), o;
  }
  function bd(e, t, { delay: a = 0, transitionOverride: o, type: l } = {}) {
    let { transition: r, transitionEnd: u, ...s } = t,
      n = e.getDefaultTransition();
    r = r ? Id(r, n) : n;
    let i = r?.reduceMotion,
      d = r?.skipAnimations;
    o && (r = o);
    let c = [],
      f = {},
      m = {},
      S = l && e.animationState?.getState()[l],
      x = r?.path;
    x &&
      (x.animateValues
        ? x.animateValues(
            (L) => e.getValue(L, e.latestValues[L] ?? 0),
            s,
            r,
            a,
            c
          )
        : x.animateVisualElement?.(e, s, r, a, c));
    for (let L in s) {
      let h = e.getValue(L, e.latestValues[L] ?? null),
        p = s[L];
      if (p === void 0 || (S && GB(S, L))) continue;
      let g = { delay: a, ...Pu(S?.out[L] || r, L) };
      d && (g.skipAnimations = !0);
      let y = h.get();
      if (
        y !== void 0 &&
        !h.isAnimating() &&
        !Array.isArray(p) &&
        p === y &&
        !g.velocity
      ) {
        O.update(() => h.set(p));
        continue;
      }
      let I = !1;
      if (NB && window.MotionHandoffAnimation) {
        let v = Td(e);
        if (v) {
          let D = window.MotionHandoffAnimation(v, L, O);
          D !== null && ((g.startTime = D), (I = !0));
        }
      }
      xn(e, L);
      let b = i ?? e.shouldReduceMotion;
      h.run(
        Ou(I ? m : f, L, h, p, b && vd.has(L) ? { type: !1 } : g, e, !1, I)
      );
      let C = h.animation;
      C && c.push(C);
    }
    if ((f.animation?.start(), m.animation?.start(), u)) {
      let L = () => O.update(() => w0(e, u));
      c.length ? Promise.all(c).then(L) : L();
    }
    return c;
  }
  function Dd(e, t, a = {}) {
    let o = _t(e, t, Ad(e, a.type)),
      l =
        a.transitionOverride ||
        (o?.transition ?? (e.getDefaultTransition() || {})),
      r = () => Promise.all(o ? bd(e, o, a) : []),
      u = (n = 0) => {
        let { variantChildren: i } = e,
          { delayChildren: d = 0, staggerChildren: c, staggerDirection: f } = l,
          m = [],
          S = i && (typeof d == "function" || c) && bg(i);
        return (
          i?.forEach((x) => {
            x.notify("AnimationStart", t),
              m.push(
                Dd(x, t, {
                  ...a,
                  delay:
                    n +
                    (typeof d == "function" ? 0 : d) +
                    Cd(i, x, d, c, f, S || void 0),
                }).then(() => x.notify("AnimationComplete", t))
              );
          }),
          Promise.all(m)
        );
      },
      { when: s } = l;
    return s
      ? s === "beforeChildren"
        ? r().then(() => u())
        : u().then(r)
      : Promise.all([r(), u(a.delay)]);
  }
  function E0(e, t, a = {}) {
    return (
      e.notify("AnimationStart", t),
      (Array.isArray(t)
        ? Promise.all(t.map((l) => Dd(e, l, a)))
        : typeof t == "string"
        ? Dd(e, t, a)
        : Promise.all(bd(e, _t(e, t, a.custom), a))
      ).then(() => {
        e.notify("AnimationComplete", t);
      })
    );
  }
  var R0 = { test: (e) => e === "auto", parse: (e) => e };
  var P0 = (e) => (t) => t.test(e);
  var _B = [Kf, M, St, Ia, mv, cv, R0],
    Bg = (e) => _B.find(P0(e));
  function O0(e) {
    return typeof e == "number"
      ? e === 0
      : e !== null
      ? e === "none" || e === "0" || Wl(e)
      : !0;
  }
  var XB = new Set(["auto", "none", "0"]);
  function V0(e, t, a) {
    let o = 0,
      l;
    for (; o < e.length && !l; ) {
      let r = e[o];
      typeof r == "string" && !XB.has(r) && Uh(r) && (l = e[o]), o++;
    }
    if (l && a) for (let r of t) e[r] !== l && (e[r] = Eu(a, l));
  }
  var Md = class extends Ru {
    constructor(t, a, o, l, r) {
      super(t, a, o, l, r, !0);
    }
    scheduleResolve() {
      if (this.canReadNow() && (this.readKeyframes(), !this.needsMeasurement))
        return this.complete();
      super.scheduleResolve();
    }
    canReadNow() {
      let { unresolvedKeyframes: t, element: a, motionValue: o } = this,
        l = t[0] ?? o?.get();
      if (!a?.current || l === void 0) return !1;
      for (let r = 0; r < t.length; r++) if (Yf(r ? t[r] : l)) return !1;
      return !0;
    }
    readKeyframes() {
      let { unresolvedKeyframes: t, element: a, name: o } = this;
      if (!a?.current) return;
      super.readKeyframes();
      for (let d = 0; d < t.length; d++) {
        let c = t[d];
        if (typeof c == "string" && ((c = c.trim()), nl(c))) {
          let f = hn(c, a.current);
          f !== void 0 && (t[d] = f),
            d === t.length - 1 && (this.finalKeyframe = c);
        }
      }
      if ((this.resolveNoneKeyframes(), !vd.has(o) || t.length !== 2)) return;
      let [l, r] = t;
      if (typeof l == "number" && typeof r == "number") return;
      let u = Bg(l),
        s = Bg(r),
        n = Yf(l),
        i = Yf(r);
      if (n !== i && Sd[o]) {
        this.needsMeasurement = !0;
        return;
      }
      if (u !== s)
        if (Ig(u) && Ig(s))
          for (let d = 0; d < t.length; d++) {
            let c = t[d];
            typeof c == "string" && (t[d] = parseFloat(c));
          }
        else Sd[o] && (this.needsMeasurement = !0);
    }
    resolveNoneKeyframes() {
      let { unresolvedKeyframes: t, name: a } = this,
        o = [];
      for (let l = 0; l < t.length; l++)
        (t[l] === null || O0(t[l])) && o.push(l);
      o.length && V0(t, o, a);
    }
    measure() {
      let { element: t, name: a } = this;
      return Sd[a](window.getComputedStyle(t.current), () =>
        t.measureViewportBox()
      );
    }
    measureInitialState() {
      let { element: t, unresolvedKeyframes: a, name: o } = this;
      if (!t?.current) return;
      o === "height" && (this.suspendedScrollY = window.pageYOffset),
        (this.measuredOrigin = this.measure()),
        (a[0] = this.measuredOrigin);
      let l = a[a.length - 1];
      l !== void 0 && this.motionValue?.jump(l, !1);
    }
    measureEndState() {
      let { element: t, unresolvedKeyframes: a } = this;
      if (!t?.current) return;
      this.motionValue?.jump(this.measuredOrigin, !1);
      let o = a.length - 1,
        l = a[o];
      (a[o] = this.measure()),
        l !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = l),
        this.resolveNoneKeyframes();
    }
  };
  var q0 = new WeakMap();
  function k0(e) {
    return Js(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
  }
  function wd(e) {
    return Js(e) && "ownerSVGElement" in e;
  }
  var Sn = {};
  function Vu(e) {
    return Sn.current?.add(e), e;
  }
  var qu = (e) => (Sn.current ? Sn.current.bind(e) : e);
  function U0(e, t, a) {
    if (e == null) return [];
    if (e instanceof EventTarget) return [e];
    if (typeof e == "string") {
      let o = t ? t.current : Sn.current?.root || document,
        l = a?.[e] ?? o.querySelectorAll(e);
      return l ? Array.from(l) : [];
    }
    return Array.from(e).filter((o) => o != null);
  }
  var H0 = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
    fr = () => ({ x: H0(), y: H0() }),
    z0 = () => ({ min: 0, max: 0 }),
    Se = () => ({ x: z0(), y: z0() });
  var jB = {},
    F0 = new Map();
  function YB(e) {
    let t = F0.get(e);
    if (!t) {
      let a = {
        nodes: [],
        flush: () => {
          let { nodes: o } = a;
          a.nodes = [];
          for (let l = 0; l < o.length; l++) o[l].flush();
          a.nodes.length && e(a.flush);
        },
      };
      F0.set(e, (t = a));
    }
    return t;
  }
  var Bd = class {
    constructor(t = O.render, a) {
      (this.step = t),
        (this.isSync = a),
        (this.current = null),
        (this.latestValues = {}),
        (this.values = new Map()),
        (this.bindings = {}),
        (this.pending = []),
        (this.numPending = 0),
        (this.batch = YB(t));
    }
    set(t, a, o) {
      this.unbind(t);
      let { latestValues: l, isSync: r, onChange: u } = this,
        s = { render: o, value: a, onChange: void 0 };
      if (((this.bindings[t] = s), a)) {
        this.values.set(t, a);
        let n = a.get();
        n !== void 0 && ((l[t] = n), o && !this.isSilent && this.schedule(o)),
          a.addChangeSubscriber(
            (s.onChange = (i) => {
              r && te.isProcessing
                ? o?.(i)
                : ((l[t] = i), u?.call(this, t), o && this.schedule(o));
            })
          );
      } else o && this.schedule(o);
      return () => {
        this.bindings[t] === s && (this.unbind(t), this.values.delete(t));
      };
    }
    unbind(t) {
      let a = this.bindings[t];
      if (!a) return;
      let { render: o } = a;
      if ((this.stop(a), o))
        if (o.shared) this.schedule(o);
        else {
          let { pending: l } = this;
          for (let r = 0; r < this.numPending; r++)
            l[r] === o && (l[r] = l[--this.numPending]);
        }
      this.bindings[t] = void 0;
    }
    stop({ value: t, onChange: a, stop: o }) {
      a && t.removeChangeSubscriber(a), o?.();
    }
    bindValue(t, a) {
      this.bind ? this.bind(this.current, this, t, a) : this.set(t, a);
    }
    addValue(t, a) {
      if (a === this.values.get(t)) return;
      if (this.current) return this.bindValue(t, a);
      this.unbind(t), this.values.set(t, a);
      let o = a.get();
      o !== void 0 && (this.latestValues[t] = o);
    }
    removeValue(t) {
      this.unbind(t), this.values.delete(t), delete this.latestValues[t];
    }
    getValue(t, a) {
      let o = this.values.get(t);
      return (
        !o &&
          a !== void 0 &&
          ((o = Io(a ?? this.getDefaultValue?.(t), { owner: this })),
          this.addValue(t, o)),
        o
      );
    }
    readValue(t, a) {
      return (
        this.latestValues[t] ??
        (this.current && this.read?.(this.current, t, a))
      );
    }
    queue(t) {
      let { pending: a, numPending: o } = this;
      for (let l = 0; l < o; l++) if (a[l] === t) return;
      a[this.numPending++] = t;
    }
    requestFlush() {
      if (this.isScheduled) return;
      this.isScheduled = !0;
      let { batch: t } = this;
      t.nodes.length || this.step(t.flush, !1, !0), t.nodes.push(this);
    }
    schedule(t) {
      this.requestFlush(), this.queue(t);
    }
    flush() {
      (this.isScheduled = !1),
        this.isAllPending && ((this.isAllPending = !1), this.queueAll());
      let { pending: t, numPending: a } = this;
      this.numPending = 0;
      for (let o = 0; o < a; o++) t[o]();
    }
    queueAll(t) {
      let { bindings: a, latestValues: o } = this;
      for (let l in a) {
        let r = a[l]?.render;
        r && o[l] !== void 0 && (!t || t(l)) && this.queue(r);
      }
    }
    render() {
      this.current && ((this.isAllPending = !0), this.flush());
    }
    measureViewportBox() {
      return Se();
    }
    getProps() {
      return jB;
    }
  };
  var yn = (e, t, a) => {
      let o = e.shared || (e.shared = {});
      return o[t] || (o[t] = Object.assign(a(), { shared: !0 }));
    },
    Ed = (e, t) => cl(e.latestValues[t], Za[t]),
    KB = {},
    ku = (e, t, a) => {
      let o = yn(t, "transform", () => {
          let r = [],
            u = (c) => t.values?.get(c)?.isAnimating(),
            s = t.scheduleRender ? void 0 : r,
            { style: n } = e,
            i = e.ownerSVGElement !== void 0 && e.tagName !== "svg",
            d = () => {
              Qa.get(e)?.check();
              let { latestValues: c } = t;
              if (c.transform) return;
              let { transformTemplate: f } = t.getProps(),
                m = rd(c, f ? {} : KB, f, s),
                S =
                  m === "none" &&
                  n.transform &&
                  n.transform !== "none" &&
                  r.some(u);
              (n.transform = S ? "translateX(0px)" : m),
                S && t.schedule?.(d),
                i &&
                  (n.transformOrigin || (n.transformOrigin = "50% 50%"),
                  n.transformBox ||
                    (n.transformBox =
                      c.transformBox ||
                      t.getProps().style?.transformBox ||
                      "fill-box"));
            };
          return Object.assign(d, { keys: r });
        }),
        { keys: l } = o;
      return (
        a &&
          !l.includes(a) &&
          l.splice(0, l.length, ...Mt.filter((r) => r === a || l.includes(r))),
        o
      );
    },
    hl = (e, t, a) =>
      Te.has(a)
        ? ku(e, t, a)
        : a.startsWith("origin")
        ? yn(t, "origin", () => () => {
            e.style.transformOrigin = `${Ed(t, "originX") ?? "50%"} ${
              Ed(t, "originY") ?? "50%"
            } ${Ed(t, "originZ") ?? 0}`;
          })
        : ZB(e, t, a),
    ZB = (e, t, a) => {
      let o = ml.has(a);
      return () => {
        if (!o) {
          let l = t.values?.get(a);
          l?.isAnimating() && eg.mark?.(e, l);
        }
        tr(e, a, Ed(t, a));
      };
    },
    Eg = (e, t, a, o) => t.set(a, o, hl(e, t, a));
  var Rg = (e, t) => {
    if (Te.has(t)) return xd(e, t);
    let a = getComputedStyle(e),
      o = er(t) ? a.getPropertyValue(t) : a[t];
    return (typeof o == "string" && o.trim()) || 0;
  };
  function Cn(e) {
    return e.replace(/([A-Z])/g, (t) => `-${t.toLowerCase()}`);
  }
  var Rd = [
    "transform",
    "opacity",
    "clipPath",
    "filter",
    "offsetDistance",
    "offsetPath",
    "offsetRotate",
    "offsetAnchor",
  ];
  function QB(e, t) {
    if (!(t in e)) return !1;
    let a =
      Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), t) ||
      Object.getOwnPropertyDescriptor(e, t);
    return a && typeof a.set == "function";
  }
  var Pg = (e, { latestValues: t }, a, o = a) => {
    let l = QB(e, o);
    !l && (o.startsWith("data") || o.startsWith("aria")) && (o = Cn(o));
    let r = Za[a] || Za[o];
    return l
      ? () => {
          e[o] = cl(t[a], Za[a]);
        }
      : () => {
          let u = cl(t[a], r);
          u == null ? e.removeAttribute(o) : e.setAttribute(o, String(u));
        };
  };
  var WB = (e) => Te.has(e) || e.startsWith("origin") || er(e),
    Og = (e, t, a) => {
      let { latestValues: o } = t;
      return a.startsWith("path") && !Te.has(a)
        ? a === "pathOffset"
          ? () => {
              e.setAttribute("pathLength", "1"),
                e.setAttribute("stroke-dashoffset", `${-o.pathOffset}`);
            }
          : yn(t, "dash", () => () => {
              let { pathLength: l = 1, pathSpacing: r } = o;
              e.setAttribute("pathLength", "1"),
                e.setAttribute(
                  "stroke-dasharray",
                  `${l} ${r ?? 1 - Number(l)}`
                );
            })
        : a.startsWith("attr")
        ? Pg(e, t, a, _0(a))
        : a === "d"
        ? () => {
            let l = o.d?.replace(/path\(|["')]/g, "");
            l === void 0 ? e.removeAttribute(a) : e.setAttribute(a, l);
          }
        : (WB(a) || (a in e.style && !(a === "offset" && e.tagName === "stop"))
            ? hl
            : Pg)(e, t, a);
    },
    N0 = (e, t, a, o) => t.set(a, o, Og(e, t, a)),
    G0 = (e, t) =>
      Te.has(t)
        ? Za[t]?.default || 0
        : er(t) || Rd.includes(t)
        ? Rg(e, t) || e.getAttribute(Cn(t)) || 0
        : ((t = _0(t)), e.getAttribute(Cn(t)) ?? e.getAttribute(t) ?? void 0);
  function _0(e) {
    return e.replace(/^attr([A-Z])/, (t, a) => a.toLowerCase());
  }
  function Pd({ top: e, left: t, right: a, bottom: o }) {
    return { x: { min: t, max: a }, y: { min: e, max: o } };
  }
  function X0({ x: e, y: t }) {
    return { top: t.min, right: e.max, bottom: t.max, left: e.min };
  }
  function j0(e, t) {
    if (!t) return e;
    let a = t({ x: e.left, y: e.top }),
      o = t({ x: e.right, y: e.bottom });
    return { top: a.y, left: a.x, bottom: o.y, right: o.x };
  }
  function Od(e, t) {
    return Pd(j0(e.getBoundingClientRect(), t));
  }
  var JB = jf(queueMicrotask, !1),
    dr = JB.schedule;
  function Y0() {
    let e = _.now();
    (te.delta = Fe(0, 1e3 / 60, e - te.timestamp)),
      (te.timestamp = e),
      (te.isProcessing = !0),
      an.update.process(te),
      an.preRender.process(te),
      an.render.process(te),
      (te.isProcessing = !1);
  }
  var vo = {};
  var In = { value: null, addProjectionMetrics: null, countProjection: void 0 };
  function K0(e, t) {
    let a = _.now();
    e = qu(e);
    let o = ({ timestamp: l }) => {
      let r = l - a;
      r >= t && (Ge(o), e(r - t));
    };
    return O.setup(o, !0), Vu(() => Ge(o));
  }
  function Z0(e) {
    return (
      e &&
      typeof e == "object" &&
      Object.prototype.hasOwnProperty.call(e, "current")
    );
  }
  function Q0(e) {
    return wd(e) && e.tagName === "svg";
  }
  function cr(e) {
    return ae(e) ? e.get() : e;
  }
  var vn = [
    "borderTopLeftRadius",
    "borderTopRightRadius",
    "borderBottomRightRadius",
    "borderBottomLeftRadius",
  ];
  var Vg = (e) => (typeof e == "number" ? e : parseFloat(e));
  function qg(e) {
    return e === void 0 || e === 1;
  }
  function An({ scale: e, scaleX: t, scaleY: a }) {
    return !qg(e) || !qg(t) || !qg(a);
  }
  var gl = ["rotate", "rotateX", "rotateY", "rotateZ", "skewX", "skewY"];
  function Wa(e) {
    return An(e) || Vd(e) || kg(e);
  }
  function kg(e) {
    return (
      e.z ||
      e.rotate ||
      e.rotateX ||
      e.rotateY ||
      e.rotateZ ||
      e.skewX ||
      e.skewY
    );
  }
  function Vd(e) {
    return W0(e.x) || W0(e.y);
  }
  function W0(e) {
    return e && e !== "0%";
  }
  var J0 = (e) => typeof e == "number" || M.test(e);
  function eA(e, t, a, o, l, r) {
    l
      ? ((e.opacity = Y(0, a.opacity ?? 1, $B(o))),
        (e.opacityExit = Y(t.opacity ?? 1, 0, eE(o))))
      : r && (e.opacity = Y(t.opacity ?? 1, a.opacity ?? 1, o));
    for (let u = 0; u < vn.length; u++) {
      let s = vn[u],
        n = $0(t, s),
        i = $0(a, s);
      if (n === void 0 && i === void 0) continue;
      n || (n = 0),
        i || (i = 0),
        n === 0 || i === 0 || J0(n) === J0(i)
          ? ((e[s] = Math.max(Y(Vg(n), Vg(i), o), 0)),
            (St.test(i) || St.test(n)) && (e[s] += "%"))
          : (e[s] = i);
    }
    for (let u = 0; u < gl.length; u++) {
      let s = gl[u];
      (t[s] || a[s]) && (e[s] = Y(t[s] || 0, a[s] || 0, o));
    }
  }
  function $0(e, t) {
    return e[t] !== void 0 ? e[t] : e.borderRadius;
  }
  var $B = tA(0, 0.5, tn),
    eE = tA(0.5, 0.95, Ne);
  function tA(e, t, a) {
    return (o) => (o < e ? 0 : o > t ? 1 : a(rl(e, t, o)));
  }
  var aA = (e, t, { x: a, y: o }) => {
      let l = e * e + t * t;
      return l < 1 ? 0 : (-1e3 * (a * e + o * t)) / l;
    },
    oA = (e, t = 300) => {
      let a = Fe(0.25, 2, t / 300),
        { stiffness: o, damping: l } = Rh({
          ...e,
          duration: e.duration && Me(e.duration),
        });
      return { ...e, stiffness: o, damping: l * Math.sqrt(a), mass: a };
    };
  function qd(e, t) {
    (e.min = t.min), (e.max = t.max);
  }
  function na(e, t) {
    qd(e.x, t.x), qd(e.y, t.y);
  }
  function Ug(e, t) {
    (e.translate = t.translate),
      (e.scale = t.scale),
      (e.originPoint = t.originPoint),
      (e.origin = t.origin);
  }
  function Tn(e, t, a) {
    let o = e - a,
      l = t * o;
    return a + l;
  }
  function lA(e, t, a, o, l) {
    return l !== void 0 && (e = Tn(e, l, o)), Tn(e, a, o) + t;
  }
  function Hg(e, t = 0, a = 1, o, l) {
    (e.min = lA(e.min, t, a, o, l)), (e.max = lA(e.max, t, a, o, l));
  }
  function zg(e, { x: t, y: a }) {
    Hg(e.x, t.translate, t.scale, t.originPoint),
      Hg(e.y, a.translate, a.scale, a.originPoint);
  }
  var rA = 0.999999999999,
    uA = 1.0000000000001;
  function iA(e, t, a, o = !1) {
    let l = a.length;
    if (!l) return;
    t.x = t.y = 1;
    let r, u;
    for (let s = 0; s < l; s++)
      (r = a[s]),
        (u = r.projectionDelta),
        r.options.visualElement?.props.style?.display !== "contents" &&
          (o === !0 &&
            r.options.layoutScroll &&
            r.scroll &&
            r !== r.root &&
            (Xt(e.x, -r.scroll.offset.x), Xt(e.y, -r.scroll.offset.y)),
          u && ((t.x *= u.x.scale), (t.y *= u.y.scale), zg(e, u)),
          o &&
            (o.path?.[s] || o) !== r &&
            Wa(r.latestValues) &&
            bn(e, r.latestValues, r.layout?.layoutBox));
    t.x < uA && t.x > rA && (t.x = 1), t.y < uA && t.y > rA && (t.y = 1);
  }
  function Xt(e, t) {
    (e.min += t), (e.max += t);
  }
  function sA(e, t, a, o, l = 0.5) {
    let r = Y(e.min, e.max, l);
    Hg(e, t, a, r, o);
  }
  function nA(e, t) {
    return typeof e == "string" ? (parseFloat(e) / 100) * (t.max - t.min) : e;
  }
  function bn(e, t, a) {
    let o = a ?? e;
    sA(e.x, nA(t.x, o.x), t.scaleX, t.scale, t.originX),
      sA(e.y, nA(t.y, o.y), t.scaleY, t.scale, t.originY);
  }
  var mA = 1e-4,
    tE = 1 - mA,
    aE = 1 + mA,
    pA = 0.01,
    oE = 0 - pA,
    lE = 0 + pA;
  function Ve(e) {
    return e.max - e.min;
  }
  function hA(e, t, a) {
    return Math.abs(e - t) <= a;
  }
  function fA(e, t, a, o = 0.5) {
    (e.origin = o),
      (e.originPoint = Y(t.min, t.max, e.origin)),
      (e.scale = Ve(a) / Ve(t)),
      (e.translate = Y(a.min, a.max, e.origin) - e.originPoint),
      ((e.scale >= tE && e.scale <= aE) || isNaN(e.scale)) && (e.scale = 1),
      ((e.translate >= oE && e.translate <= lE) || isNaN(e.translate)) &&
        (e.translate = 0);
  }
  function Dn(e, t, a, o) {
    fA(e.x, t.x, a.x, o?.originX), fA(e.y, t.y, a.y, o?.originY);
  }
  function dA(e, t, a, o = 0) {
    let l = o ? Y(a.min, a.max, o) : a.min;
    (e.min = l + t.min), (e.max = e.min + Ve(t));
  }
  function gA(e, t, a, o) {
    dA(e.x, t.x, a.x, o?.x), dA(e.y, t.y, a.y, o?.y);
  }
  function cA(e, t, a, o = 0) {
    let l = o ? Y(a.min, a.max, o) : a.min;
    (e.min = t.min - l), (e.max = e.min + Ve(t));
  }
  function Mn(e, t, a, o) {
    cA(e.x, t.x, a.x, o?.x), cA(e.y, t.y, a.y, o?.y);
  }
  function xA(e, t, a, o, l) {
    return (
      (e -= t), (e = Tn(e, 1 / a, o)), l !== void 0 && (e = Tn(e, 1 / l, o)), e
    );
  }
  function rE(e, t = 0, a = 1, o = 0.5, l, r = e, u = e) {
    if (
      (St.test(t) &&
        ((t = parseFloat(t)), (t = Y(u.min, u.max, t / 100) - u.min)),
      typeof t != "number")
    )
      return;
    let s = Y(r.min, r.max, o);
    e === r && (s -= t),
      (e.min = xA(e.min, t, a, s, l)),
      (e.max = xA(e.max, t, a, s, l));
  }
  function LA(e, t, [a, o, l], r, u) {
    rE(e, t[a], t[o], t[l], t.scale, r, u);
  }
  var uE = ["x", "scaleX", "originX"],
    sE = ["y", "scaleY", "originY"];
  function Fg(e, t, a, o) {
    LA(e.x, t, uE, a?.x, o?.x), LA(e.y, t, sE, a?.y, o?.y);
  }
  var SA = (e) =>
      typeof navigator < "u" &&
      navigator.userAgent &&
      navigator.userAgent.toLowerCase().includes(e),
    kd;
  function yA(e, t) {
    (e.min = t(e.min)), (e.max = t(e.max));
  }
  function CA(e) {
    kd ?? (kd = SA("applewebkit/") && !SA("chrome/") ? Math.round : Ne),
      yA(e.x, kd),
      yA(e.y, kd);
  }
  function IA(e) {
    return e.translate === 0 && e.scale === 1;
  }
  function Ud(e) {
    return IA(e.x) && IA(e.y);
  }
  function vA(e, t) {
    return e.min === t.min && e.max === t.max;
  }
  function TA(e, t) {
    return vA(e.x, t.x) && vA(e.y, t.y);
  }
  function AA(e, t) {
    return (
      Math.round(e.min) === Math.round(t.min) &&
      Math.round(e.max) === Math.round(t.max)
    );
  }
  function Ng(e, t) {
    return AA(e.x, t.x) && AA(e.y, t.y);
  }
  function Gg(e) {
    return Ve(e.x) / Ve(e.y);
  }
  function _g(e, t) {
    return (
      e.translate === t.translate &&
      e.scale === t.scale &&
      e.originPoint === t.originPoint
    );
  }
  var Hd = class {
    constructor() {
      this.members = [];
    }
    add(t) {
      Ws(this.members, t);
      for (let a = this.members.length - 1; a >= 0; a--) {
        let o = this.members[a];
        if (o === t || o === this.lead || o === this.prevLead) continue;
        let l = o.instance;
        (!l || l.isConnected === !1) &&
          !o.snapshot &&
          (Cu(this.members, o), o.unmount());
      }
      t.scheduleRender();
    }
    remove(t) {
      if (
        (Cu(this.members, t),
        t === this.prevLead && (this.prevLead = void 0),
        t === this.lead)
      ) {
        let a = this.members[this.members.length - 1];
        a && this.promote(a);
      }
    }
    relegate(t) {
      for (let a = this.members.indexOf(t) - 1; a >= 0; a--) {
        let o = this.members[a];
        if (o.isPresent !== !1 && o.instance?.isConnected !== !1)
          return this.promote(o), !0;
      }
      return !1;
    }
    promote(t, a) {
      let o = this.lead;
      if (t !== o && ((this.prevLead = o), (this.lead = t), t.show(), o)) {
        o.updateSnapshot(), t.scheduleRender();
        let { layoutDependency: l } = o.options,
          { layoutDependency: r } = t.options;
        (l === void 0 || l !== r) &&
          ((t.resumeFrom = o),
          a && (o.preserveOpacity = !0),
          o.snapshot &&
            ((t.snapshot = o.snapshot),
            (t.snapshot.latestValues = o.animationValues || o.latestValues)),
          t.root?.isUpdating && (t.isLayoutDirty = !0)),
          t.options.crossfade === !1 && o.hide();
      }
    }
    exitAnimationComplete() {
      this.members.forEach((t) => {
        t.options.onExitComplete?.(),
          t.resumingFrom?.options.onExitComplete?.();
      });
    }
    scheduleRender() {
      this.members.forEach((t) => t.instance && t.scheduleRender(!1));
    }
    removeLeadSnapshot() {
      this.lead?.snapshot && (this.lead.snapshot = void 0);
    }
  };
  function bA(e, t) {
    return t.max === t.min ? 0 : (e / (t.max - t.min)) * 100;
  }
  var Uu = {
    correct: (e, t) => {
      if (!t.target) return e;
      if (typeof e == "string")
        if (M.test(e)) e = parseFloat(e);
        else return e;
      let a = bA(e, t.target.x),
        o = bA(e, t.target.y);
      return `${a}% ${o}%`;
    },
  };
  var DA,
    Xg,
    MA,
    wA = {
      correct: (e, { treeScale: t, projectionDelta: a }) => {
        if (e !== DA) {
          let i = dl(e);
          (DA = e), (Xg = i.values), (MA = Tu(i));
        }
        if (Xg.length > 5) return e;
        let o = Xg.slice(),
          l = MA,
          r = typeof o[0] != "number" ? 1 : 0,
          u = a.x.scale * t.x,
          s = a.y.scale * t.y;
        (o[0 + r] /= u), (o[1 + r] /= s);
        let n = Y(u, s, 0.5);
        return (
          typeof o[2 + r] == "number" && (o[2 + r] /= n),
          typeof o[3 + r] == "number" && (o[3 + r] /= n),
          l(o)
        );
      },
    };
  var BA = {
    borderRadius: Object.assign({}, Uu, { applyTo: vn.slice() }),
    borderTopLeftRadius: Uu,
    borderTopRightRadius: Uu,
    borderBottomLeftRadius: Uu,
    borderBottomRightRadius: Uu,
    boxShadow: wA,
  };
  function EA(e, t, a) {
    let o = "",
      l = e.x.translate / t.x,
      r = e.y.translate / t.y,
      u = a?.z || 0;
    u
      ? (o = `translate3d(${l}px, ${r}px, ${u}px) `)
      : (l || r) && (o = `translate(${l}px, ${r}px) `);
    let s = "";
    if (a) {
      let { transformPerspective: n } = a;
      n && (o = `perspective(${n}px) ${o}`);
      for (let i = 0; i < gl.length; i++) {
        let d = gl[i],
          c = a[d];
        c && (s += `${d}(${c}deg) `),
          !i && a.pathRotation && (s += `rotate(${a.pathRotation}deg) `);
      }
    }
    if (s) {
      (t.x !== 1 || t.y !== 1) && (o += `scale(${1 / t.x}, ${1 / t.y}) `),
        (o += s);
      let n = e.x.scale * t.x,
        i = e.y.scale * t.y;
      (n !== 1 || i !== 1) && (o += `scale(${n}, ${i})`);
    } else
      e.x.scale !== 1 || e.y.scale !== 1
        ? (o += `scale(${e.x.scale}, ${e.y.scale})`)
        : !o && (t.x !== 1 || t.y !== 1) && (o = "scale(1, 1)");
    return o || "none";
  }
  function ia(e) {
    return [e("x"), e("y")];
  }
  var RA = (e, t) => e.depth - t.depth;
  var zd = class {
    constructor() {
      this.children = new Set();
    }
    add(t) {
      this.children.add(t), (this.sorted = void 0);
    }
    remove(t) {
      this.children.delete(t) && (this.sorted = void 0);
    }
    forEach(t) {
      let { children: a } = this,
        o = this.sorted || (this.sorted = [...a].sort(RA));
      for (let l = 0; l < o.length; l++) {
        let r = o[l];
        (o === this.sorted || a.has(r)) && t(r);
      }
    }
  };
  var mr = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 };
  var nE = 1e3,
    iE = () => (window.matchMedia?.("(pointer: coarse)").matches ? 100 : 300),
    jg = 0,
    Fd = [],
    fE = (e) => {
      let { projectionDelta: t, treeScale: a } = e;
      if (t.x.scale * a.x !== 1 || t.y.scale * a.y !== 1) {
        let o = e.animationValues || e.latestValues;
        for (let l in vo) if (o[l] !== void 0) return !0;
      }
    },
    PA = (e) => fE(e) || kv(e.instance),
    dE = (e) => {
      let { projectionDelta: t, treeScale: a } = e;
      (e.relativeTarget || e.targetDelta) && e.layout
        ? e.hasLayer
          ? PA(e)
            ? (e.hasLayer = !1)
            : jg++
          : e.hasLayer === void 0 &&
            t &&
            (!Ud(t) || a.x !== 1 || a.y !== 1) &&
            (PA(e) ? (e.hasLayer = !1) : Fd.push(e))
        : (e.hasLayer = void 0);
    },
    OA = (e) =>
      !!(e.scroll?.wasRoot || e.options.layoutScroll || Wa(e.latestValues)),
    VA = (e, t, a, o) =>
      Math.max(e.max, t.max) > a - o && Math.min(e.min, t.min) < a + o * 2,
    cE = (e, t, a, o, l) =>
      !e.target ||
      OA(e) ||
      e.path.some((r, u) => !!u && OA(r)) ||
      (VA(e.target.x, e.layout.layoutBox.x, t, o) &&
        VA(e.target.y, e.layout.layoutBox.y, a, l)),
    mE = 0,
    Gd = (e) =>
      e.instance && Qa.get(e.instance)?.demote() && e.resetSkewAndRotation();
  function FA(e) {
    if (((e.hasCheckedOptimisedAppear = !0), e.root === e)) return;
    let { visualElement: t } = e.options;
    if (!t) return;
    let a = Td(t);
    if (window.MotionHasOptimisedAnimation(a, "transform")) {
      let { layout: l, layoutId: r } = e.options;
      window.MotionCancelOptimisedAnimation(a, "transform", O, !(l || r));
    }
    let { parent: o } = e;
    o && !o.hasCheckedOptimisedAppear && FA(o);
  }
  function NA(e) {
    if (e)
      return e.options.allowProjection !== !1 && !e.projection?.isMeasureOnly
        ? e.projection
        : NA(e.parent);
  }
  function _d({
    attachResizeListener: e,
    defaultParent: t,
    measureScroll: a,
    checkIsScrollRoot: o,
    resetTransform: l,
  }) {
    return (
      Object.assign(vo, { ...BA, ...vo }),
      class {
        static create(u, s, n) {
          let i = u.projection;
          if (i && !i.isMeasureOnly) return;
          let {
              layoutId: d,
              layout: c,
              drag: f,
              dragConstraints: m,
              layoutScroll: S,
              layoutRoot: x,
              layoutAnchor: L,
              layoutCrossfade: h,
            } = s,
            p = (u.projection = new this(
              u.latestValues,
              s["data-framer-portal-id"] ? void 0 : NA(u.parent)
            ));
          p.setOptions({
            layoutId: d,
            layout: c,
            alwaysMeasureLayout: !!f || (m && Z0(m)),
            visualElement: u,
            animationType: typeof c == "string" ? c : "both",
            initialPromotionConfig: n,
            crossfade: h,
            layoutScroll: S,
            layoutRoot: x,
            layoutAnchor: L,
          }),
            i?.isMeasureOnly && i.upgrade?.([p]),
            u.current && !p.instance && p.mount(u.current);
          let g = p.getStack()?.lead;
          g &&
            !p.root.isUpdateBlocked() &&
            (g.willUpdate(), g.scheduleCheckAfterUnmount());
        }
        constructor(u = {}, s = t?.()) {
          (this.id = mE++),
            (this.animationId = 0),
            (this.animationCommitId = 0),
            (this.children = new Set()),
            (this.options = {}),
            (this.isTreeAnimating = !1),
            (this.isAnimationBlocked = !1),
            (this.isLayoutDirty = !1),
            (this.isProjectionDirty = !1),
            (this.isSharedProjectionDirty = !1),
            (this.isTransformDirty = !1),
            (this.updateManuallyBlocked = !1),
            (this.updateBlockedByResize = !1),
            (this.isUpdating = !1),
            (this.isSVG = !1),
            (this.needsReset = !1),
            (this.shouldResetTransform = !1),
            (this.hasCheckedOptimisedAppear = !1),
            (this.treeScale = { x: 1, y: 1 }),
            (this.eventHandlers = new Map()),
            (this.hasTreeAnimated = !1),
            (this.updateScheduled = !1),
            (this.scheduleUpdate = () => this.update()),
            (this.projectionUpdateScheduled = !1),
            (this.checkUpdateFailed = () => {
              this.isUpdating &&
                ((this.isUpdating = !1), this.clearAllSnapshots());
            }),
            (this.updateProjection = () => {
              if (
                ((this.projectionUpdateScheduled = !1),
                this.nodes.forEach(gE),
                this.nodes.forEach(TE),
                this.nodes.forEach(bE),
                this.nodes.forEach(xE),
                (jg = tg),
                this.nodes.forEach(dE),
                Fd.length)
              ) {
                let { x: n, y: i } = this.scroll?.offset || { x: 0, y: 0 },
                  { innerWidth: d, innerHeight: c } = window,
                  f = Fd.filter((m) => (m.hasLayer = cE(m, n, i, d, c)));
                jg + f.length > iE() && f.forEach((m) => (m.hasLayer = !1)),
                  (Fd.length = 0);
              }
              In.countProjection?.();
            }),
            (this.resolvedRelativeTargetAt = 0),
            (this.hasProjected = !1),
            (this.written = {}),
            (this.isVisible = !0),
            (this.animationProgress = 0),
            (this.sharedNodes = new Map()),
            (this.stacksChanged = 0),
            (this.latestValues = u),
            (this.root = s ? s.root || s : this),
            (this.path = s ? [...s.path, s] : []),
            (this.parent = s),
            (this.depth = s ? s.depth + 1 : 0);
          for (let n = 0; n < this.path.length; n++)
            this.path[n].shouldResetTransform = !0;
          this.root === this && (this.nodes = new zd());
        }
        addEventListener(u, s) {
          return (
            this.eventHandlers.has(u) || this.eventHandlers.set(u, new ja()),
            this.eventHandlers.get(u).add(s)
          );
        }
        notifyListeners(u, ...s) {
          this.eventHandlers.get(u)?.notify(...s);
        }
        hasListeners(u) {
          return this.eventHandlers.has(u);
        }
        mount(u) {
          if (this.instance) return;
          (this.isSVG = wd(u) && !Q0(u)),
            (this.instance = u),
            (this.written = {});
          let { layoutId: s, layout: n, visualElement: i } = this.options;
          if (
            (i && !i.current && i.mount(u),
            this.inTree ? this.root.nodes.add(this) : Nd(this),
            this.parent?.children.add(this),
            this.root.hasTreeAnimated && (n || s) && (this.isLayoutDirty = !0),
            e)
          ) {
            let d,
              c = 0,
              f = () => (this.root.updateBlockedByResize = !1);
            O.read(() => {
              c = window.innerWidth;
            }),
              e(u, () => {
                let m = window.innerWidth;
                m !== c &&
                  ((c = m),
                  (this.root.updateBlockedByResize = !0),
                  d?.(),
                  (d = K0(f, 250)),
                  mr.hasAnimatedSinceResize &&
                    ((mr.hasAnimatedSinceResize = !1), this.nodes.forEach(UA)));
              });
          }
          s && this.root.registerSharedNode(s, this), this.addLayoutListener();
        }
        addLayoutListener() {
          let {
            layoutId: u,
            layout: s,
            visualElement: n,
            animate: i,
          } = this.options;
          !this.instance ||
            this.hasLayoutListener ||
            i === !1 ||
            !n ||
            !(u || s) ||
            ((this.hasLayoutListener = !0),
            this.addEventListener(
              "didUpdate",
              ({
                delta: d,
                hasLayoutChanged: c,
                hasRelativeLayoutChanged: f,
                layout: m,
              }) => {
                if (this.isAnimationBlocked) {
                  (this.target = void 0), (this.relativeTarget = void 0);
                  return;
                }
                let S =
                    this.options.transition || n.getDefaultTransition() || VE,
                  { onLayoutAnimationStart: x, onLayoutAnimationComplete: L } =
                    n.getProps(),
                  h = !this.targetLayout || !Ng(this.targetLayout, m),
                  p = !c && f;
                if (
                  this.options.layoutRoot ||
                  this.resumeFrom ||
                  p ||
                  (c && (h || !this.currentAnimation))
                ) {
                  this.resumeFrom &&
                    ((this.resumingFrom = this.resumeFrom),
                    (this.resumingFrom.resumingFrom = void 0));
                  let g = { ...Pu(S, "layout"), onPlay: x, onComplete: L };
                  (n.shouldReduceMotion || this.options.layoutRoot) &&
                    ((g.delay = 0), (g.type = !1)),
                    this.startAnimation(g),
                    this.setAnimationOrigin(d, p, g.path);
                } else
                  c || UA(this),
                    this.isLead() && this.options.onExitComplete?.();
                this.targetLayout = m;
              }
            ));
        }
        unmount() {
          this.options.layoutId && this.willUpdate(!0, !0),
            this.root.nodes.remove(this),
            this.getStack()?.remove(this),
            this.parent?.children.delete(this),
            (this.instance = void 0),
            this.eventHandlers.clear(),
            (this.hasLayoutListener = !1),
            Ge(this.updateProjection);
        }
        blockUpdate() {
          this.updateManuallyBlocked = !0;
        }
        unblockUpdate() {
          this.updateManuallyBlocked = !1;
        }
        isUpdateBlocked() {
          return this.updateManuallyBlocked || this.updateBlockedByResize;
        }
        startUpdate(u) {
          this.isUpdateBlocked() ||
            ((this.isUpdating = !0),
            (this.pageBoxes = new Map()),
            this.nodes?.forEach(DE),
            this.animationId++,
            u || this.nodes?.forEach(CE));
        }
        getTransformTemplate() {
          let { visualElement: u } = this.options;
          return u?.getProps().transformTemplate;
        }
        willUpdate(u = !0, s) {
          if (
            ((this.root.hasTreeAnimated = !0),
            Nd(this, !0),
            this.root.isUpdateBlocked())
          ) {
            this.options.onExitComplete?.();
            return;
          }
          if (
            (window.MotionCancelOptimisedAnimation &&
              !this.hasCheckedOptimisedAppear &&
              FA(this),
            !this.root.isUpdating && this.root.startUpdate(s),
            s && (this.root.pageBoxes = void 0),
            this.isLayoutDirty)
          )
            return;
          Gd(this), (this.isLayoutDirty = !0);
          for (let c = 0; c < this.path.length; c++) {
            let f = this.path[c];
            GA(f),
              f.options.layoutRoot && f.willUpdate(!1),
              f.isAnimationBlocked &&
                (f.dragSnapshot || (f.dragSnapshot = f.measure()),
                (this.dragAncestor = f));
          }
          let { layoutId: n, layout: i } = this.options;
          if (n === void 0 && !i) return;
          let d = this.getTransformTemplate();
          (this.prevTransformTemplateValue = d
            ? d(this.latestValues, "")
            : void 0),
            this.updateSnapshot(),
            u && this.notifyListeners("willUpdate");
        }
        update() {
          if (
            ((this.updateScheduled = !1),
            (this.pageBoxes = void 0),
            this.isUpdateBlocked())
          ) {
            let s = this.updateBlockedByResize;
            this.unblockUpdate(),
              (this.updateBlockedByResize = !1),
              this.clearAllSnapshots(),
              s && this.nodes.forEach(SE),
              this.nodes.forEach(qA);
            return;
          }
          if (this.animationId <= this.animationCommitId) {
            this.nodes.forEach(kA);
            return;
          }
          (this.animationCommitId = this.animationId),
            this.isUpdating
              ? ((this.isUpdating = !1),
                this.nodes.forEach(IE),
                this.nodes.forEach(vE),
                this.nodes.forEach(AE),
                (this.pageBoxes = new Map()),
                this.nodes.forEach(pE),
                (this.pageBoxes = void 0),
                this.nodes.forEach(hE))
              : this.nodes.forEach(kA),
            this.clearAllSnapshots(),
            Y0();
        }
        didUpdate() {
          this.updateScheduled ||
            ((this.updateScheduled = !0), dr.read(this.scheduleUpdate));
        }
        clearAllSnapshots() {
          (this.pageBoxes = void 0),
            this.nodes.forEach(LE),
            this.sharedNodes.forEach((u, s) =>
              u.members.length
                ? u.removeLeadSnapshot()
                : this.sharedNodes.delete(s) && this.stacksChanged++
            );
        }
        scheduleUpdateProjection() {
          this.projectionUpdateScheduled ||
            ((this.projectionUpdateScheduled = !0),
            O.preRender(this.updateProjection, !1, !0));
        }
        scheduleCheckAfterUnmount() {
          O.postRender(() => {
            this.isLayoutDirty
              ? this.root.didUpdate()
              : this.root.checkUpdateFailed();
          });
        }
        updateSnapshot() {
          if (this.snapshot || !this.instance) return;
          let u = this.measure(),
            { x: s, y: n } = u.measuredBox;
          if (((this.snapshot = Ve(s) || Ve(n) ? u : void 0), this.snapshot)) {
            let { visualElement: i } = this.options,
              d = this.currentAnimation?.state === "running",
              c = d && this.animationEdges;
            d &&
              this.relativeTarget &&
              (this.snapshot.relativeVelocity =
                this.relativeVelocity?.slice() || []);
            let f = this.motionValue,
              m =
                (c &&
                  (f.current - f.prevFrameValue) /
                    (f.updatedAt - f.prevUpdatedAt)) ||
                0,
              S = [0, 1, 2, 3, 4, 5].map(
                (x) =>
                  (x < 4
                    ? c && (this.edgeValues ? this.edgeVelocity(x) : -c[x] * m)
                    : i?.getValue(x < 5 ? "x" : "y")?.getVelocity()) || 0
              );
            S.some(Boolean) && (this.snapshot.velocity = S);
          }
        }
        updateLayout() {
          if (
            !this.instance ||
            (this.updateScroll(),
            !(this.options.alwaysMeasureLayout && this.isLead()) &&
              !this.isLayoutDirty)
          )
            return;
          if (this.resumeFrom && !this.resumeFrom.instance)
            for (let n = 0; n < this.path.length; n++)
              this.path[n].updateScroll();
          let u = this.layout;
          (this.layout = this.measure(!1)),
            this.layoutCorrected || (this.layoutCorrected = Se()),
            (this.isLayoutDirty = !1),
            (this.projectionDelta = void 0),
            this.notifyListeners("measure", this.layout.layoutBox);
          let { visualElement: s } = this.options;
          s?.notify("LayoutMeasure", this.layout.layoutBox, u?.layoutBox);
        }
        updateScroll(u = "measure") {
          let { scroll: s, instance: n } = this,
            { animationId: i } = this.root;
          if (
            this.options.layoutScroll &&
            n &&
            !(s && s.animationId === i && s.phase === u)
          ) {
            let d = o(n);
            this.scroll = {
              animationId: i,
              phase: u,
              isRoot: d,
              offset: a(n),
              wasRoot: s ? s.isRoot : d,
            };
          }
        }
        resetTransform() {
          if (!l) return;
          let u =
            this.isLayoutDirty ||
            this.shouldResetTransform ||
            this.options.alwaysMeasureLayout;
          u && Gd(this);
          let s = this.projectionDelta && !Ud(this.projectionDelta),
            n = this.getTransformTemplate(),
            i = n ? n(this.latestValues, "") : void 0,
            d = i !== this.prevTransformTemplateValue;
          u &&
            this.instance &&
            (s || Wa(this.latestValues) || d) &&
            (l(this.instance, i),
            (this.shouldResetTransform = !1),
            this.scheduleRender());
        }
        measure(u = !0) {
          let s = this.measurePageBox(),
            n = this.removeElementScroll(s);
          return (
            u && (n = this.removeTransform(n)),
            CA(n),
            {
              animationId: this.root.animationId,
              measuredBox: s,
              layoutBox: n,
              latestValues: {},
              source: this.id,
            }
          );
        }
        measurePageBox() {
          let { visualElement: u } = this.options;
          if (!u) return Se();
          let s = u.measureViewportBox();
          if (!(this.scroll?.wasRoot || this.path.some(qE))) {
            let { scroll: i } = this.root;
            i && (Xt(s.x, i.offset.x), Xt(s.y, i.offset.y));
          }
          return s;
        }
        removeElementScroll(u) {
          let s = Se();
          if ((na(s, u), this.scroll?.wasRoot)) return s;
          for (let n = 0; n < this.path.length; n++) {
            let i = this.path[n],
              { scroll: d, options: c } = i;
            i !== this.root &&
              d &&
              c.layoutScroll &&
              (d.wasRoot && na(s, u), Xt(s.x, d.offset.x), Xt(s.y, d.offset.y));
          }
          return s;
        }
        applyTransform(u, s = !1, n, i, d = 0) {
          let c = n || Se();
          na(c, u);
          for (let f = d; f < this.path.length; f++) {
            let m = this.path[f];
            !s &&
              m.options.layoutScroll &&
              m.scroll &&
              m !== m.root &&
              (Xt(c.x, -m.scroll.offset.x), Xt(c.y, -m.scroll.offset.y)),
              Wa(m.latestValues) && bn(c, m.latestValues, m.layout?.layoutBox);
          }
          return (
            !i &&
              Wa(this.latestValues) &&
              bn(c, this.latestValues, this.layout?.layoutBox),
            c
          );
        }
        removeTransform(u) {
          let s = Se();
          na(s, u);
          for (let n = 0; n < this.path.length; n++) {
            let i = this.path[n];
            if (!Wa(i.latestValues)) continue;
            let d;
            if (i.instance) {
              An(i.latestValues) && i.updateSnapshot();
              let { pageBoxes: c } = this.root;
              (d = c?.get(i)),
                d || ((d = Se()), na(d, i.measurePageBox()), c?.set(i, d));
            }
            Fg(s, i.latestValues, i.snapshot?.layoutBox, d);
          }
          return Wa(this.latestValues) && Fg(s, this.latestValues), s;
        }
        setTargetDelta(u) {
          (this.targetDelta = u),
            this.root.scheduleUpdateProjection(),
            (this.isProjectionDirty = !0);
        }
        setOptions(u) {
          (this.options = { ...this.options, ...u }),
            this.addLayoutListener(),
            Nd(this);
        }
        clearMeasurements() {
          (this.scroll = void 0),
            (this.layout = void 0),
            (this.snapshot = void 0),
            (this.prevTransformTemplateValue = void 0),
            (this.targetDelta = void 0),
            (this.target = void 0),
            (this.isLayoutDirty = !1);
        }
        forceRelativeParentToResolveTarget() {
          let { relativeParent: u } = this;
          u &&
            u.resolvedRelativeTargetAt !== te.timestamp &&
            u.resolveTargetDelta(!0);
        }
        resolveTargetDelta(u = !1) {
          let s = this.getLead();
          this.isProjectionDirty ||
            (this.isProjectionDirty = s.isProjectionDirty),
            this.isTransformDirty ||
              (this.isTransformDirty = s.isTransformDirty),
            this.isSharedProjectionDirty ||
              (this.isSharedProjectionDirty = s.isSharedProjectionDirty);
          let n = !!this.resumingFrom || this !== s;
          if (
            !(
              u ||
              (n && this.isSharedProjectionDirty) ||
              this.isProjectionDirty ||
              this.parent?.isProjectionDirty ||
              this.attemptToResolveRelativeTarget ||
              this.root.updateBlockedByResize
            )
          )
            return;
          let { layout: d, layoutId: c } = this.options;
          if (!this.layout || !(d || c)) return;
          this.resolvedRelativeTargetAt = te.timestamp;
          let f = this.getClosestProjectingParent();
          !this.targetDelta &&
            !this.relativeTarget &&
            (this.options.layoutAnchor !== !1 && f?.layout
              ? this.createRelativeTarget(
                  f,
                  this.layout.layoutBox,
                  f.layout.layoutBox
                )
              : this.removeRelativeTarget()),
            !(!this.relativeTarget && !this.targetDelta) &&
              (this.target ||
                ((this.target = Se()), (this.targetWithTransforms = Se())),
              this.relativeTarget &&
              this.relativeTargetOrigin &&
              this.relativeParent?.target
                ? (this.forceRelativeParentToResolveTarget(),
                  gA(
                    this.target,
                    this.relativeTarget,
                    this.relativeParent.target,
                    this.options.layoutAnchor || void 0
                  ))
                : this.targetDelta
                ? (this.resumingFrom
                    ? this.applyTransform(
                        this.layout.layoutBox,
                        !1,
                        this.target,
                        !0
                      )
                    : na(this.target, this.layout.layoutBox),
                  zg(this.target, this.targetDelta))
                : na(this.target, this.layout.layoutBox),
              this.attemptToResolveRelativeTarget &&
                ((this.attemptToResolveRelativeTarget = !1),
                this.options.layoutAnchor !== !1 &&
                f &&
                (!f.resumingFrom == !this.resumingFrom ||
                  (f.options.layoutRoot && !f.resumingFrom)) &&
                !f.options.layoutScroll &&
                f.target &&
                this.animationProgress !== 1
                  ? this.createRelativeTarget(f, this.target, f.target)
                  : (this.relativeParent = this.relativeTarget = void 0)),
              In.countProjection?.(1));
        }
        getClosestProjectingParent() {
          if (
            !(
              !this.parent ||
              An(this.parent.latestValues) ||
              Vd(this.parent.latestValues)
            )
          )
            return this.parent.isProjecting()
              ? this.parent
              : this.parent.getClosestProjectingParent();
        }
        isProjecting() {
          return !!(
            (this.relativeTarget ||
              this.targetDelta ||
              this.options.layoutRoot) &&
            this.layout
          );
        }
        createRelativeTarget(u, s, n) {
          (this.relativeParent = u),
            this.forceRelativeParentToResolveTarget(),
            (this.relativeTarget = Se()),
            (this.relativeTargetOrigin = Se()),
            Mn(
              this.relativeTargetOrigin,
              s,
              n,
              this.options.layoutAnchor || void 0
            ),
            na(this.relativeTarget, this.relativeTargetOrigin);
        }
        removeRelativeTarget() {
          this.relativeParent = this.relativeTarget = void 0;
        }
        prepareFlush(u) {
          u.isProjectionPending &&
            ((u.isProjectionPending = !1), u.isAllPending || u.queueAll(EE)),
            (u.numPending || u.isAllPending) && (this.written = {});
        }
        calcProjection() {
          let u = this.getLead(),
            s = !!this.resumingFrom || this !== u;
          if (
            !(
              this.isProjectionDirty ||
              this.parent?.isProjectionDirty ||
              (s && (this.isSharedProjectionDirty || this.isTransformDirty)) ||
              this.resolvedRelativeTargetAt === te.timestamp
            )
          )
            return;
          let { layout: n, layoutId: i } = this.options;
          if (
            ((this.isTreeAnimating = !!(
              this.parent?.isTreeAnimating ||
              this.currentAnimation ||
              this.pendingAnimation
            )),
            this.isTreeAnimating ||
              (this.targetDelta = this.relativeTarget = void 0),
            !this.layout || !(n || i))
          )
            return;
          na(this.layoutCorrected, this.layout.layoutBox);
          let d = this.treeScale.x,
            c = this.treeScale.y;
          iA(
            this.layoutCorrected,
            this.treeScale,
            this.path,
            s &&
              (u.relativeTarget && !u.relativeParent.resumingFrom
                ? u.relativeParent
                : !0)
          ),
            u.layout &&
              !u.target &&
              (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
              ((u.target = u.layout.layoutBox),
              (u.targetWithTransforms = Se()));
          let { target: f } = u;
          if (!f) {
            this.prevProjectionDelta &&
              (this.createProjectionDeltas(), this.scheduleRender());
            return;
          }
          !this.projectionDelta || !this.prevProjectionDelta
            ? this.createProjectionDeltas()
            : (Ug(this.prevProjectionDelta.x, this.projectionDelta.x),
              Ug(this.prevProjectionDelta.y, this.projectionDelta.y)),
            Dn(
              this.projectionDelta,
              this.layoutCorrected,
              f,
              this.latestValues
            ),
            (this.treeScale.x !== d ||
              this.treeScale.y !== c ||
              !_g(this.projectionDelta.x, this.prevProjectionDelta.x) ||
              !_g(this.projectionDelta.y, this.prevProjectionDelta.y)) &&
              ((this.hasProjected = !0),
              this.scheduleRender(),
              this.notifyListeners("projectionUpdate", f)),
            In.countProjection?.(2);
        }
        hide() {
          this.isVisible = !1;
        }
        show() {
          this.isVisible = !0;
        }
        scheduleRender(u = !0) {
          let s = this.options.visualElement;
          s?.current && ((s.isProjectionPending = !0), s.requestFlush()),
            u && this.getStack()?.scheduleRender(),
            this.resumingFrom &&
              !this.resumingFrom.instance &&
              (this.resumingFrom = void 0);
        }
        createProjectionDeltas() {
          (this.prevProjectionDelta = fr()),
            (this.projectionDelta = fr()),
            (this.projectionDeltaWithTransform = fr());
        }
        setAnimationOrigin(u, s = !1, n) {
          let i = this.snapshot,
            d = i ? i.latestValues : {},
            c = { ...this.latestValues },
            f = fr();
          this.relativeParent?.options.layoutRoot ||
            (this.relativeTarget = this.relativeTargetOrigin = void 0),
            (this.attemptToResolveRelativeTarget = !s);
          let m = Se(),
            S = i?.source !== this.layout?.source,
            x = this.getStack(),
            L = !x || x.members.length <= 1,
            h = S && !L && this.options.crossfade !== !1 && !this.path.some(OE);
          this.animationProgress = 0;
          let p,
            g = n?.interpolateProjection(u),
            y = this.layout?.layoutBox,
            I =
              y &&
              [y.x.min, y.x.max, y.y.min, y.y.max].map((v, D) => {
                let {
                  translate: T,
                  scale: F,
                  originPoint: X,
                } = u[D < 2 ? "x" : "y"];
                return (v - X) * (F - 1) + T;
              });
          I?.every(isFinite) || (I = void 0),
            (this.animationEdges = I),
            (this.edgeValues =
              this.startVelocity =
              this.impulse =
              this.relativeVelocity =
              this.relativeStart =
                void 0);
          let b = i?.velocity,
            C = i?.relativeVelocity || b;
          if (
            (C?.slice(0, 4).some(Boolean) &&
              this.getClosestProjectingParent() &&
              (this.relativeStart = C),
            b && I)
          ) {
            let v = b.slice(0, 4).map((D, T) => D + (S ? b[4 + (T >> 1)] : 0));
            v.some(Boolean) &&
              (this.startVelocity = g
                ? aA(u.x.translate, u.y.translate, {
                    x: (v[0] + v[1]) / 2,
                    y: (v[2] + v[3]) / 2,
                  })
                : v);
          }
          (this.mixTargetDelta = (v) => {
            let D = v / 1e3,
              T = g?.(D),
              F = this.edgeValues;
            for (let X = 0; X < 2; X++) {
              let K = X ? "y" : "x";
              F
                ? ME(
                    f[K],
                    u[K],
                    this.layout.layoutBox[K],
                    F[X * 2],
                    F[X * 2 + 1]
                  )
                : wE(f[K], u[K], D);
            }
            if (
              (T && ((f.x.translate = T.x), (f.y.translate = T.y)),
              this.setTargetDelta(f),
              this.relativeTarget &&
                this.relativeTargetOrigin &&
                this.layout &&
                this.relativeParent?.layout)
            ) {
              Mn(
                m,
                this.layout.layoutBox,
                this.relativeParent.layout.layoutBox,
                this.options.layoutAnchor || void 0
              );
              let X = this.relativeTargetOrigin,
                K = m;
              if ((BE(this.relativeTarget, X, K, D), this.isSpringLayout)) {
                let st = this.relativeTarget,
                  ba = this.impulse || 0,
                  ca = this.relativeStart,
                  Da = _.now(),
                  Z = (Da - this.relativeTime) / 1e3;
                this.relativeTime = Da;
                let Zt =
                  this.relativeVelocity ||
                  (this.relativeVelocity = [0, 0, 0, 0]);
                for (let yt = 0; yt < 4; yt++) {
                  let ne = yt < 2 ? "x" : "y",
                    Ie = yt & 1 ? "max" : "min";
                  ca && (st[ne][Ie] += ca[yt] * ba),
                    p && Z > 0 && (Zt[yt] = (st[ne][Ie] - p[ne][Ie]) / Z);
                }
              }
              p && TA(this.relativeTarget, p) && (this.isProjectionDirty = !1),
                p || (p = Se()),
                na(p, this.relativeTarget);
            }
            S &&
              ((this.animationValues = c),
              eA(c, d, this.latestValues, D, h, L)),
              T?.rotate !== void 0 &&
                (this.animationValues || (this.animationValues = c),
                (this.animationValues.pathRotation = T.rotate)),
              this.animationValues && this.scheduleRender(),
              (this.animationProgress = D);
          }),
            this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
        }
        startAnimation(u) {
          this.notifyListeners("animationStart");
          let s = (this.isSpringLayout = u.type === "spring"),
            { transition: n } = this.options;
          this.currentAnimation?.stop(),
            this.resumingFrom?.currentAnimation?.stop(),
            this.resumingFrom && (this.resumingFrom.edgeValues = void 0),
            this.pendingAnimation && Ge(this.pendingAnimation),
            (this.pendingAnimation = O.update(() => {
              (mr.hasAnimatedSinceResize = !0),
                this.motionValue || (this.motionValue = Io(0)),
                this.motionValue.jump(0, !1);
              let i = this.startVelocity;
              this.startVelocity = void 0;
              let d = u,
                c = 0;
              if (s) {
                if (u.mass === "auto") {
                  let m = this.layout?.layoutBox;
                  d = oA(u, m && Math.sqrt(Ve(m.x) * Ve(m.y)));
                }
                let f = this.relativeStart;
                if ((i || f) && !u.repeat)
                  if (typeof i == "number") c = i;
                  else {
                    let m = i && this.animationEdges;
                    d = {
                      ...d,
                      type: (S) => {
                        let x = [S.velocity, ...(i || [])].map((y, I) =>
                            Ya({
                              ...S,
                              keyframes: I ? [m[I - 1], 0] : S.keyframes,
                              velocity: y,
                            })
                          ),
                          L = x.length;
                        f &&
                          x.push(
                            Ya({
                              ...S,
                              keyframes: [0, 0],
                              velocity: 1e3,
                              restDelta: 0.5,
                              restSpeed: 5,
                            })
                          );
                        let h = 0,
                          p = [],
                          g = {
                            calculatedDuration: null,
                            next: (y) => {
                              h = y;
                              let I = x[0].next(y),
                                b = I.done;
                              for (let C = 1; C < x.length; C++) {
                                let { value: v, done: D } = x[C].next(y);
                                C < L
                                  ? (p[C - 1] = v)
                                  : (this.impulse = v / 1e3),
                                  (b = b && D);
                              }
                              return (
                                m && (this.edgeValues = p), (I.done = b), I
                              );
                            },
                          };
                        return (
                          (g.calculatedDuration = sl(g)),
                          g.next(0),
                          (this.edgeVelocity = (y) => x[y + 1].velocity(h)),
                          g
                        );
                      },
                    };
                  }
              }
              this.motionValue.run(
                Ou(RE(n), "", this.motionValue, [0, 1e3], {
                  ...d,
                  velocity: c,
                  isSync: !0,
                  onUpdate: (f) => {
                    this.mixTargetDelta(f), u.onUpdate && u.onUpdate(f);
                  },
                  onComplete: () => {
                    u.onComplete && u.onComplete(), this.completeAnimation();
                  },
                })
              ),
                (this.currentAnimation = this.motionValue.animation),
                Dv(this.currentAnimation, this),
                this.resumingFrom &&
                  (this.resumingFrom.currentAnimation = this.currentAnimation),
                (this.pendingAnimation = void 0);
            }));
        }
        completeAnimation() {
          this.resumingFrom &&
            ((this.resumingFrom.currentAnimation = void 0),
            (this.resumingFrom.preserveOpacity = void 0)),
            this.getStack()?.exitAnimationComplete(),
            (this.resumingFrom =
              this.currentAnimation =
              this.animationValues =
              this.edgeValues =
              this.edgeVelocity =
              this.impulse =
                void 0),
            this.notifyListeners("animationComplete");
        }
        finishAnimation() {
          this.currentAnimation &&
            ((this.edgeValues = this.impulse = void 0),
            this.mixTargetDelta?.(nE),
            this.currentAnimation.stop()),
            this.completeAnimation();
        }
        applyTransformsToTarget() {
          let u = this.getLead(),
            { targetWithTransforms: s, layout: n, latestValues: i } = u,
            { target: d } = u;
          if (!(!s || !d || !n)) {
            if (
              this !== u &&
              this.layout &&
              _A(this.options.animationType, this.layout.layoutBox, n.layoutBox)
            ) {
              let { layoutBox: c } = this.layout,
                f = d;
              (d = this.target || Se()), zA(d.x, f.x, c.x), zA(d.y, f.y, c.y);
            }
            na(s, d),
              bn(s, i),
              Dn(this.projectionDeltaWithTransform, this.layoutCorrected, s, i);
          }
        }
        registerSharedNode(u, s) {
          this.sharedNodes.has(u) ||
            (this.sharedNodes.set(u, new Hd()), this.stacksChanged++),
            this.sharedNodes.get(u).add(s);
          let i = s.options.initialPromotionConfig;
          s.promote({
            transition: i?.transition,
            preserveFollowOpacity: i?.shouldPreserveFollowOpacity
              ? i.shouldPreserveFollowOpacity(s)
              : void 0,
          });
        }
        isLead() {
          let u = this.getStack();
          return u ? u.lead === this : !0;
        }
        getLead() {
          return this.getStack()?.lead || this;
        }
        getPrevLead() {
          return this.getStack()?.prevLead;
        }
        getStack() {
          let { layoutId: u } = this.options;
          if (!u) return;
          let { root: s } = this,
            n = s.stacksChanged + ":" + u;
          return (
            this.stackFor !== n &&
              ((this.stack = s.sharedNodes.get(u)), (this.stackFor = n)),
            this.stack
          );
        }
        promote({
          needsReset: u,
          transition: s,
          preserveFollowOpacity: n,
        } = {}) {
          this.getStack()?.promote(this, n),
            u && ((this.projectionDelta = void 0), (this.needsReset = !0)),
            s && this.setOptions({ transition: s });
        }
        relegate() {
          return this.getStack()?.relegate(this) || !1;
        }
        resetSkewAndRotation() {
          let { visualElement: u } = this.options;
          if (!u) return;
          let { latestValues: s } = u;
          if (!kg(s)) return;
          let n = {};
          ["z", "skew", "skewZ", ...gl].forEach((i) => {
            s[i] &&
              ((n[i] = s[i]),
              u.setStaticValue(i, 0),
              this.animationValues && (this.animationValues[i] = 0));
          }),
            u.render();
          for (let i in n)
            u.setStaticValue(i, n[i]),
              this.animationValues && (this.animationValues[i] = n[i]);
          u.scheduleRender();
        }
        applyProjectionStyles(u, s) {
          if (!this.instance || this.isSVG) return;
          let { written: n } = this,
            i = (p, g) => {
              n[p] !== g && (u[p] = n[p] = g);
            },
            d = this.getLead(),
            c = (p) => {
              (p || this.wroteLayer) &&
                !s?.willChange &&
                !this.latestValues.willChange &&
                ((this.wroteLayer = p), i("willChange", p ? "transform" : ""));
            };
          if (!this.isVisible && d !== this) {
            i("visibility", "hidden"), c();
            return;
          }
          let f = this.getTransformTemplate();
          if (this.needsReset) {
            (this.needsReset = !1),
              i("visibility", ""),
              i("opacity", ""),
              i("pointerEvents", cr(s?.pointerEvents) || ""),
              (u.transform = f ? f(this.latestValues, "") : "none"),
              c();
            return;
          }
          if (!this.projectionDelta || !this.layout || !d.target) {
            (this.options.layoutId || this.needsShow) &&
              ((this.needsShow = !1),
              i("visibility", ""),
              i(
                "opacity",
                this.latestValues.opacity !== void 0
                  ? this.latestValues.opacity
                  : 1
              ),
              i("pointerEvents", cr(s?.pointerEvents) || "")),
              this.hasProjected &&
                !Wa(this.latestValues) &&
                ((u.transform = f ? f({}, "") : "none"),
                (this.hasProjected = !1)),
              c();
            return;
          }
          i("visibility", "");
          let m = d.animationValues || d.latestValues,
            S =
              d !== this || An(this.latestValues) || Vd(this.latestValues)
                ? (this.applyTransformsToTarget(),
                  this.projectionDeltaWithTransform)
                : this.projectionDelta,
            x = EA(S, this.treeScale, m);
          c(x !== "none" && this.hasLayer),
            f && (x = f(m, x)),
            (u.transform = x);
          let { x: L, y: h } = this.projectionDelta;
          i("transformOrigin", `${L.origin * 100}% ${h.origin * 100}% 0`),
            i(
              "opacity",
              d.animationValues
                ? d === this
                  ? m.opacity ?? this.latestValues.opacity ?? 1
                  : this.preserveOpacity
                  ? this.latestValues.opacity
                  : m.opacityExit
                : d === this
                ? m.opacity !== void 0
                  ? m.opacity
                  : ""
                : m.opacityExit !== void 0
                ? m.opacityExit
                : 0
            );
          for (let p in vo) {
            if (m[p] === void 0) continue;
            let { correct: g, applyTo: y, isCSSVariable: I } = vo[p],
              b = x === "none" ? m[p] : g(m[p], d);
            if (y) {
              let C = y.length;
              for (let v = 0; v < C; v++) u[y[v]] = b;
            } else I ? u.setProperty(p, b) : (u[p] = b);
          }
          this.options.layoutId &&
            i(
              "pointerEvents",
              d === this ? cr(s?.pointerEvents) || "" : "none"
            );
        }
        clearSnapshot() {
          this.resumeFrom =
            this.snapshot =
            this.dragSnapshot =
            this.dragAncestor =
              void 0;
        }
        resetTree() {
          this.root.nodes.forEach((u) => u.currentAnimation?.stop()),
            this.root.nodes.forEach(qA),
            this.root.sharedNodes.clear(),
            this.root.stacksChanged++;
        }
      }
    );
  }
  function Nd(e, t) {
    let { options: a } = e;
    !e.inTree &&
      (t ||
        a.layout ||
        a.layoutId ||
        a.alwaysMeasureLayout ||
        !e.parent ||
        a.visualElement?.getProps().onBeforeLayoutMeasure) &&
      ((e.inTree = !0),
      e.parent && Nd(e.parent, !0),
      e.instance &&
        (e.root.nodes.add(e),
        t && e.root.isUpdating && e.resetSkewAndRotation()));
  }
  function pE(e) {
    e.updateLayout(), yE(e);
  }
  function hE(e) {
    let t = e.resumeFrom?.snapshot || e.snapshot;
    if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
      let { layoutBox: a, measuredBox: o } = e.layout,
        { animationType: l } = e.options,
        r = t.source !== e.layout.source,
        u = (m, S) => {
          if (l === "size")
            ia((x) => {
              let L = Ve(m[x]);
              (m[x].min = S[x].min), (m[x].max = m[x].min + L);
            });
          else if (l === "x" || l === "y") {
            let x = l === "x" ? "y" : "x";
            qd(m[x], S[x]);
          } else
            _A(l, t.layoutBox, a) &&
              ia((x) => {
                let L = Ve(S[x]);
                (m[x].max = m[x].min + L),
                  e.relativeTarget &&
                    !e.currentAnimation &&
                    ((e.isProjectionDirty = !0),
                    (e.relativeTarget[x].max = e.relativeTarget[x].min + L));
              });
        },
        s = r ? t.measuredBox : t.layoutBox;
      u(s, a);
      let n = fr();
      Dn(n, a, t.layoutBox);
      let i = fr();
      Dn(i, r ? e.applyTransform(o, !0) : a, s);
      let d = !Ud(n),
        c = !1,
        f = e.getClosestProjectingParent();
      if (
        (!r || (f?.options.layoutRoot && e.resumeFrom?.path.includes(f))) &&
        f &&
        !f.resumeFrom
      ) {
        let { snapshot: m, layout: S } = f;
        if (m && S) {
          let x = e.options.layoutAnchor || void 0,
            L = Se();
          Mn(
            L,
            r
              ? e.resumeFrom.applyTransform(
                  t.layoutBox,
                  !0,
                  void 0,
                  !0,
                  f.depth + 1
                )
              : t.layoutBox,
            m.layoutBox,
            x
          );
          let h = Se();
          Mn(h, a, S.layoutBox, x),
            r && u(L, h),
            Ng(L, h) || (c = !0),
            f.options.layoutRoot &&
              ((e.relativeTarget = h),
              (e.relativeTargetOrigin = L),
              (e.relativeParent = f));
        }
      }
      e.notifyListeners("didUpdate", {
        layout: a,
        snapshot: t,
        delta: i,
        layoutDelta: n,
        hasLayoutChanged: d,
        hasRelativeLayoutChanged: c,
      });
    } else e.isLead() && e.options.onExitComplete?.();
    e.options.transition = void 0;
  }
  function gE(e) {
    In.countProjection?.(0),
      e.parent &&
        (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
        e.isSharedProjectionDirty ||
          (e.isSharedProjectionDirty = !!(
            e.isProjectionDirty ||
            e.parent.isProjectionDirty ||
            e.parent.isSharedProjectionDirty
          )),
        e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty));
  }
  function xE(e) {
    e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
  }
  function LE(e) {
    e.clearSnapshot();
  }
  function qA(e) {
    e.clearMeasurements();
  }
  function SE(e) {
    (e.isLayoutDirty = !0), e.updateLayout();
  }
  function kA(e) {
    e.isLayoutDirty = !1;
  }
  function yE(e) {
    let { snapshot: t, dragAncestor: a } = e,
      o = a?.isAnimationBlocked && a.layout;
    if (!t || !o || e.resumeFrom || e.isAnimationBlocked) return;
    let l = a.dragSnapshot;
    ia((r) => Xt(t.layoutBox[r], o.layoutBox[r].min - l.layoutBox[r].min));
  }
  function GA(e) {
    (e.shouldResetTransform = !0),
      Gd(e),
      (typeof e.latestValues.x == "string" ||
        typeof e.latestValues.y == "string") &&
        (e.isLayoutDirty = !0),
      e.updateScroll("snapshot");
  }
  function CE(e) {
    e.isAnimationBlocked &&
      e.layout &&
      (e.path.forEach(GA), Gd(e), (e.dragSnapshot = e.measure()));
  }
  function IE(e) {
    e.isAnimationBlocked &&
      e.layout &&
      !e.isLayoutDirty &&
      ((e.snapshot = e.dragSnapshot || e.layout), (e.isLayoutDirty = !0));
  }
  function vE(e) {
    e.relativeTarget &&
      e.relativeParent?.isLayoutDirty &&
      (e.currentAnimation
        ? (e.isLayoutDirty = !0)
        : ((e.targetDelta = void 0), e.removeRelativeTarget()));
  }
  function AE(e) {
    let { visualElement: t } = e.options;
    t?.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"),
      e.resetTransform();
  }
  function UA(e) {
    e.finishAnimation(),
      (e.targetDelta = e.relativeTarget = e.target = void 0),
      (e.isProjectionDirty = !0);
  }
  function TE(e) {
    e.resolveTargetDelta();
  }
  function bE(e) {
    e.calcProjection();
  }
  function DE(e) {
    e.resetSkewAndRotation();
  }
  function ME(e, t, a, o, l) {
    let r = a.max - a.min,
      u = r ? Math.max(0, (r + l - o) / r) : 1,
      s = (e.originPoint = t.originPoint);
    (e.origin = t.origin),
      (e.scale = u),
      (e.translate = a.min + o - (s + (a.min - s) * u));
  }
  function wE(e, t, a) {
    (e.translate = Y(t.translate, 0, a)),
      (e.scale = Y(t.scale, 1, a)),
      (e.origin = t.origin),
      (e.originPoint = t.originPoint);
  }
  function HA(e, t, a, o) {
    (e.min = Y(t.min, a.min, o)), (e.max = Y(t.max, a.max, o));
  }
  function BE(e, t, a, o) {
    HA(e.x, t.x, a.x, o), HA(e.y, t.y, a.y, o);
  }
  var EE = (e) =>
      Te.has(e) ||
      !!vo[e] ||
      /^(transform|origin|opacity|visibility|pointerEvents)/.test(e),
    Hu;
  function RE(e) {
    Hu || ((Hu = new Map()), O.update(PE, !1, !0));
    let t = Hu.get(e);
    return t || Hu.set(e, (t = {})), t;
  }
  function PE() {
    let e = Hu;
    (Hu = void 0), e.forEach((t) => t.animation?.start());
  }
  function OE(e) {
    return e.animationValues?.opacityExit !== void 0;
  }
  var VE = { duration: 0.45, ease: [0.4, 0, 0.1, 1] };
  function zA(e, t, a) {
    e.max = Ve(a) + (e.min = t.min);
  }
  function _A(e, t, a) {
    return (
      e === "position" || (e === "preserve-aspect" && !hA(Gg(t), Gg(a), 0.2))
    );
  }
  function qE(e) {
    return e !== e.root && e.scroll?.wasRoot;
  }
  function jt(e, t, a, o = { passive: !0 }) {
    return e.addEventListener(t, a, o), () => e.removeEventListener(t, a, o);
  }
  function XA(e, t, a) {
    let o = Od(e, a),
      { scroll: l } = t;
    return l && (Xt(o.x, l.offset.x), Xt(o.y, l.offset.y)), o;
  }
  var jA = () => ({
    x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
    y: document.documentElement.scrollTop || document.body?.scrollTop || 0,
  });
  var YA = _d({
    attachResizeListener: (e, t) => jt(e, "resize", t),
    measureScroll: jA,
    checkIsScrollRoot: () => !0,
  });
  var pr = { current: void 0 };
  var Yg = _d({
    measureScroll: (e) => ({ x: e.scrollLeft, y: e.scrollTop }),
    defaultParent: () => {
      if (!pr.current) {
        let e = new YA({});
        e.mount(window), e.setOptions({ layoutScroll: !0 }), (pr.current = e);
      }
      return pr.current;
    },
    resetTransform: (e, t) => {
      e.style.transform = t !== void 0 ? t : "none";
    },
    checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed",
  });
  var xl = { current: null },
    hr = { current: !1 };
  var kE = typeof window < "u";
  function wn() {
    if (((hr.current = !0), !!kE))
      if (window.matchMedia) {
        let e = window.matchMedia("(prefers-reduced-motion)"),
          t = () => (xl.current = e.matches);
        e.addEventListener("change", t), t();
      } else xl.current = !1;
  }
  var Ll = (e) =>
    e.pointerType === "mouse"
      ? typeof e.button != "number" || e.button <= 0
      : e.isPrimary !== !1;
  function zu(e) {
    return { point: { x: e.pageX, y: e.pageY } };
  }
  var Kg = (e) => (t) => Ll(t) && e(t, zu(t));
  function Ao(e, t, a, o) {
    return jt(e, t, Kg(a), o);
  }
  var KA = new Set(["auto", "scroll"]),
    gr = class {
      constructor(
        t,
        a,
        {
          transformPagePoint: o,
          contextWindow: l,
          dragSnapToOrigin: r = !1,
          distanceThreshold: u = 3,
          element: s,
          immediate: n,
        } = {}
      ) {
        if (
          ((this.handlers = {}),
          (this.scrollPositions = new Map()),
          (this.onElementScroll = (S) => {
            this.handleScroll(S.target);
          }),
          (this.onWindowScroll = () => {
            this.handleScroll(window);
          }),
          (this.updatePoint = () => {
            if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
            (this.hasPendingMove = !1),
              this.lastRawMoveEventInfo &&
                (this.lastMoveEventInfo = Xd(
                  this.lastRawMoveEventInfo,
                  this.transformPagePoint
                ));
            let S = Qg(this.lastMoveEventInfo, this.history),
              x = !!this.startEvent,
              { point: L, offset: h } = S;
            if (
              !x &&
              !(Math.sqrt(h.x ** 2 + h.y ** 2) >= this.distanceThreshold)
            )
              return;
            this.history.push({ ...L, timestamp: _.now() });
            let { onStart: p, onMove: g } = this.handlers;
            x ||
              (p?.(this.lastMoveEvent, S),
              (this.startEvent = this.lastMoveEvent)),
              g?.(this.lastMoveEvent, S);
          }),
          (this.handlePointerMove = (S, x) => {
            this.handleScroll(window),
              (this.lastMoveEvent = S),
              (this.lastRawMoveEventInfo = x),
              (this.lastMoveEventInfo = Xd(x, this.transformPagePoint)),
              (this.hasPendingMove = !0),
              O.update(this.updatePoint, !0);
          }),
          (this.handlePointerUp = (S, x) => {
            this.hasPendingMove && this.updatePoint(), this.end();
            let {
              onEnd: L,
              onSessionEnd: h,
              resumeAnimation: p,
            } = this.handlers;
            if (
              ((this.dragSnapToOrigin || !this.startEvent) && p?.(),
              !(this.lastMoveEvent && this.lastMoveEventInfo))
            )
              return;
            let g = Qg(
              S.type === "pointercancel"
                ? this.lastMoveEventInfo
                : Xd(x, this.transformPagePoint),
              this.history
            );
            this.startEvent && L?.(S, g), h?.(S, g);
          }),
          !Ll(t))
        )
          return;
        (this.dragSnapToOrigin = r),
          (this.handlers = a),
          (this.transformPagePoint = o),
          (this.distanceThreshold = n ? 0 : u),
          (this.contextWindow = l || window);
        let i = zu(t),
          d = Xd(i, this.transformPagePoint),
          { point: c } = d;
        this.history = [{ ...c, timestamp: _.now() }];
        let { onSessionStart: f } = a;
        f && f(t, Qg(d, this.history));
        let m = { passive: !0, capture: !0 };
        (this.removeListeners = Xa(
          Ao(this.contextWindow, "pointermove", this.handlePointerMove, m),
          Ao(this.contextWindow, "pointerup", this.handlePointerUp, m),
          Ao(this.contextWindow, "pointercancel", this.handlePointerUp, m)
        )),
          s && this.startScrollTracking(s),
          n && (this.handlePointerMove(t, i), this.updatePoint());
      }
      startScrollTracking(t) {
        let a = t.parentElement;
        for (; a; ) {
          let o = getComputedStyle(a);
          (KA.has(o.overflowX) || KA.has(o.overflowY)) &&
            this.scrollPositions.set(a, Zg(a)),
            (a = a.parentElement);
        }
        this.scrollPositions.set(window, Zg(window)),
          (this.removeScrollListeners = Xa(
            jt(window, "scroll", this.onElementScroll, { capture: !0 }),
            jt(window, "scroll", this.onWindowScroll, {})
          ));
      }
      handleScroll(t) {
        let a = this.scrollPositions.get(t);
        if (!a) return;
        let o = t === window,
          l = Zg(t),
          r = { x: l.x - a.x, y: l.y - a.y };
        (r.x === 0 && r.y === 0) ||
          (o
            ? this.lastMoveEventInfo &&
              ((this.lastMoveEventInfo.point.x += r.x),
              (this.lastMoveEventInfo.point.y += r.y))
            : ((this.history[0].x -= r.x), (this.history[0].y -= r.y)),
          this.scrollPositions.set(t, l),
          O.update(this.updatePoint, !0));
      }
      updateHandlers(t) {
        this.handlers = t;
      }
      end() {
        this.removeListeners?.(),
          this.removeScrollListeners?.(),
          this.scrollPositions.clear(),
          Ge(this.updatePoint);
      }
    },
    Zg = (e) =>
      e === window
        ? { x: window.scrollX, y: window.scrollY }
        : { x: e.scrollLeft, y: e.scrollTop };
  function Xd(e, t) {
    return t ? { point: t(e.point) } : e;
  }
  function ZA(e, t) {
    return { x: e.x - t.x, y: e.y - t.y };
  }
  function Qg({ point: e }, t) {
    return {
      point: e,
      delta: ZA(e, QA(t)),
      offset: ZA(e, UE(t)),
      velocity: HE(t, 0.1),
    };
  }
  function UE(e) {
    return e[0];
  }
  function QA(e) {
    return e[e.length - 1];
  }
  function HE(e, t) {
    if (e.length < 2) return { x: 0, y: 0 };
    let a = e.length - 1,
      o,
      l = QA(e);
    for (; a >= 0 && ((o = e[a]), !(l.timestamp - o.timestamp > Me(t))); ) a--;
    o === e[0] &&
      e.length > 2 &&
      l.timestamp - o.timestamp > Me(t) * 2 &&
      (o = e[1]);
    let r = xo(l.timestamp - o.timestamp);
    if (r === 0) return { x: 0, y: 0 };
    let u = { x: (l.x - o.x) / r, y: (l.y - o.y) / r };
    return u.x === 1 / 0 && (u.x = 0), u.y === 1 / 0 && (u.y = 0), u;
  }
  var zE = new Set(["INPUT", "SELECT", "TEXTAREA"]);
  function WA(e) {
    return zE.has(e.tagName) || e.isContentEditable === !0;
  }
  var JA = new WeakMap();
  var fa = { x: !1, y: !1 };
  function Fu() {
    return fa.x || fa.y;
  }
  function $A(e) {
    return e === "x" || e === "y"
      ? fa[e]
        ? null
        : ((fa[e] = !0),
          () => {
            fa[e] = !1;
          })
      : fa.x || fa.y
      ? null
      : ((fa.x = fa.y = !0),
        () => {
          fa.x = fa.y = !1;
        });
  }
  function oT(e, { min: t, max: a }, o) {
    return (
      t !== void 0 && e < t
        ? (e = o ? Y(t, e, o.min) : Math.max(e, t))
        : a !== void 0 && e > a && (e = o ? Y(a, e, o.max) : Math.min(e, a)),
      e
    );
  }
  function Wg(e, t) {
    let a = {};
    return e !== void 0 && (a.min = e), t !== void 0 && (a.max = t), a;
  }
  function eT(e, t) {
    let a = t.min - e.min,
      o = t.max - e.max;
    return (
      t.max - t.min < e.max - e.min && ([a, o] = [o, a]), { min: a, max: o }
    );
  }
  function lT(e, t) {
    return { x: eT(e.x, t.x), y: eT(e.y, t.y) };
  }
  function rT(e, t) {
    let a = 0.5,
      o = Ve(e),
      l = Ve(t);
    return (
      l > o
        ? (a = rl(t.min, t.max - o, e.min))
        : o > l && (a = rl(e.min, e.max - l, t.min)),
      Fe(0, 1, a)
    );
  }
  var jd = 0.35;
  function uT(e = jd) {
    return (
      e === !1 ? (e = 0) : e === !0 && (e = jd),
      { x: tT(e, "left", "right"), y: tT(e, "top", "bottom") }
    );
  }
  function tT(e, t, a) {
    return { min: aT(e, t), max: aT(e, a) };
  }
  function aT(e, t) {
    return typeof e == "number" ? e : e[t] || 0;
  }
  function Jg(e) {
    let t = "";
    for (let a of e.path) {
      (a.scroll = void 0), a.updateScroll();
      let { scroll: o } = a;
      a !== e.root && o && (t += o.offset.x + "," + o.offset.y + ",");
    }
    return t;
  }
  var Bn = class {
    constructor(t, a = () => t.getProps()) {
      (this.isDragging = !1),
        (this.currentDirection = null),
        (this.originPoint = { x: 0, y: 0 }),
        (this.constraints = !1),
        (this.elastic = Se()),
        (this.press = (o) => {
          let l = this.visualElement.current,
            { drag: r, dragListener: u = !0 } = this.getProps(),
            s = o.target,
            n = s !== l && WA(s);
          r && u && !n && this.start(o);
        }),
        (this.visualElement = t),
        (this.readProps = a);
    }
    start(t, a = {}) {
      if (this.visualElement.presenceContext?.isPresent === !1) return;
      let o = (i) => {
          a.snapToCursor && this.snapToCursor(i), this.stopAnimation();
        },
        l = (i, d) => {
          let {
            drag: c,
            dragConstraints: f,
            dragPropagation: m,
            onDragStart: S,
          } = this.getProps();
          if (
            c &&
            !m &&
            (this.openDragLock?.(),
            (this.openDragLock = $A(c)),
            !this.openDragLock)
          )
            return;
          (this.latestPointerEvent = i),
            (this.latestPanInfo = d),
            (this.isDragging = !0),
            (this.currentDirection = null);
          let { projection: x } = this.visualElement;
          x?.isMeasureOnly && (Jg(x), x.updateLayout()),
            this.resolveConstraints(),
            x && ((x.isAnimationBlocked = !0), (x.target = void 0)),
            ia((L) => {
              let h = this.getAxisMotionValue(L).get() || 0;
              if (
                (nl(h) && (h = hn(h, this.visualElement.current) || 0),
                M.test(h))
              )
                h = parseFloat(h);
              else if (St.test(h)) {
                let p = x?.layout?.layoutBox[L];
                p && (h = Ve(p) * (parseFloat(h) / 100));
              }
              this.originPoint[L] = h;
            }),
            (this.point = typeof f == "function" && f(this)),
            S && O.update(() => S(i, d), !1, !0),
            xn(this.visualElement, "transform"),
            this.visualElement.animationState?.setActive("whileDrag", !0);
        },
        r = (i, d) => {
          (this.latestPointerEvent = i), (this.latestPanInfo = d);
          let {
            dragPropagation: c,
            dragDirectionLock: f,
            onDirectionLock: m,
            onDrag: S,
          } = this.getProps();
          if (!c && !this.openDragLock) return;
          let { offset: x } = d;
          if (f && this.currentDirection === null) {
            if (
              ((this.currentDirection = NE(x)), this.currentDirection === null)
            )
              return;
            m && m(this.currentDirection);
          }
          this.updateAxis("x", x),
            this.updateAxis("y", x),
            this.point && this.point.move(),
            this.visualElement.render(),
            S && O.update(() => S(i, d), !1, !0);
        },
        u = (i, d) => {
          this.stop(i, d),
            (this.latestPointerEvent = this.latestPanInfo = null);
        },
        s = () => {
          let { dragSnapToOrigin: i } = this.getProps();
          (i || this.constraints || this.point) &&
            this.startAnimation({ x: 0, y: 0 });
        },
        { dragSnapToOrigin: n } = this.getProps();
      this.panSession = new gr(
        t,
        {
          onSessionStart: o,
          onStart: l,
          onMove: r,
          onSessionEnd: u,
          resumeAnimation: s,
        },
        {
          ...a,
          transformPagePoint: this.visualElement.getTransformPagePoint(),
          dragSnapToOrigin: n,
          contextWindow: this.visualElement.current?.ownerDocument.defaultView,
          element: this.visualElement.current,
        }
      );
    }
    stop(t, a, o) {
      let l = t || this.latestPointerEvent,
        r = a || this.latestPanInfo,
        u = this.isDragging;
      if ((this.cancel(), !u || !r || !l)) return;
      let { velocity: s } = r;
      this.startAnimation(s, o);
      let { onDragEnd: n } = this.getProps();
      n && O.postRender(() => n(l, r));
    }
    cancel() {
      this.isDragging = !1;
      let { projection: t, animationState: a } = this.visualElement;
      t && (t.isAnimationBlocked = !1),
        this.endPanSession(),
        !this.getProps().dragPropagation &&
          this.openDragLock &&
          (this.openDragLock(), (this.openDragLock = null)),
        a?.setActive("whileDrag", !1);
    }
    endPanSession() {
      this.panSession?.end(), (this.panSession = void 0);
    }
    updateAxis(t, a) {
      let { drag: o } = this.readProps();
      if (!a || !Nu(t, o, this.currentDirection)) return;
      let l = this.getAxisMotionValue(t),
        r = this.originPoint[t] + a[t],
        u = this.constraints && this.constraints[t];
      u && (r = oT(r, u, this.elastic[t])),
        this.point ? (this.point[t] = r) : l.set(r);
    }
    resolveConstraints() {
      let { dragConstraints: t, dragElastic: a } = this.getProps();
      if (Yd(t))
        (!this.constraints ||
          this.scroll !== Jg(this.visualElement.projection)) &&
          (this.constraints = this.resolveRefConstraints());
      else if (t && typeof t == "object") {
        let { top: o, left: l, bottom: r, right: u } = t;
        this.constraints = { x: Wg(l, u), y: Wg(o, r) };
      } else this.constraints = !1;
      this.elastic = uT(a);
    }
    resolveRefConstraints() {
      let { dragConstraints: t, onMeasureDragConstraints: a } = this.getProps();
      if (!Yd(t)) return !1;
      let o = sT(t),
        { projection: l } = this.visualElement;
      if (!l || !l.layout) return !1;
      this.scroll = Jg(l);
      let r = XA(o, l.root, this.visualElement.getTransformPagePoint()),
        u = lT(l.layout.layoutBox, l.removeElementScroll(r));
      if (a) {
        let s = a(X0(u));
        s && (u = Pd(s));
      }
      return u;
    }
    startAnimation(t, a) {
      let {
          drag: o,
          dragMomentum: l,
          dragElastic: r,
          dragTransition: u,
          dragSnapToOrigin: s,
          onDragTransitionEnd: n,
        } = this.getProps(),
        i = {
          bounceStiffness: r ? 200 : 1e6,
          bounceDamping: r ? 40 : 1e7,
          timeConstant: 750,
          restDelta: 1,
          restSpeed: 10,
          ...u,
        },
        d = (m) =>
          l && !(this.point && s) && Nu(m, a || o, this.currentDirection)
            ? t[m]
            : 0;
      if (this.point && !s)
        return this.point.release({ x: d("x"), y: d("y") }, i).then(n);
      let c = this.constraints || {},
        f = ia((m) => {
          if (!Nu(m, a || o, this.currentDirection)) return;
          let S = c[m] || {};
          (s === !0 || s === m) && (S = { min: 0, max: 0 });
          let x = { type: "inertia", velocity: d(m), ...i, ...S };
          return this.startAxisValueAnimation(m, x);
        });
      return Promise.all(f).then(n);
    }
    startAxisValueAnimation(t, a) {
      let o = this.getAxisMotionValue(t);
      return (
        xn(this.visualElement, t),
        o.start(D0(t, o, 0, a, this.visualElement, !1))
      );
    }
    stopAnimation() {
      ia((t) => this.getAxisMotionValue(t).stop());
    }
    getAxisMotionValue(t) {
      let a = `_drag${t.toUpperCase()}`,
        l = this.readProps()[a];
      return (
        l ||
        this.visualElement.getValue(t, this.visualElement.latestValues[t] ?? 0)
      );
    }
    snapToCursor({ clientX: t, clientY: a }) {
      let { drag: o } = this.getProps(),
        l = { x: t, y: a },
        r = this.visualElement.getTransformPagePoint()?.(l) || l,
        u = this.visualElement.measureViewportBox();
      ia((s) => {
        if (!Nu(s, o, this.currentDirection)) return;
        let n = this.getAxisMotionValue(s),
          { min: i, max: d } = u[s];
        n.set((n.get() || 0) + r[s] - Y(i, d, 0.5));
      });
    }
    scalePositionWithinConstraints() {
      if (!this.visualElement.current) return;
      let { drag: t, dragConstraints: a } = this.getProps(),
        { projection: o } = this.visualElement;
      if (!Yd(a) || !o || !this.constraints) return;
      this.stopAnimation();
      let l = this.constraints,
        r = { x: 0, y: 0 };
      ia((s) => {
        let n = this.getAxisMotionValue(s).get();
        r[s] = rT({ min: n, max: n }, l[s]);
      });
      let { transformTemplate: u } = this.visualElement.getProps();
      (this.visualElement.current.style.transform = u ? u({}, "") : "none"),
        o.root?.updateScroll(),
        o.updateLayout(),
        (this.constraints = !1),
        this.resolveConstraints(),
        ia((s) => {
          let n = this.getAxisMotionValue(s);
          if (!Nu(s, t, null) || !n.get()) return;
          let { min: i, max: d } = this.constraints[s];
          n.set(Y(i, d, r[s]));
        }),
        this.visualElement.render();
    }
    addListeners() {
      if (!this.visualElement.current) return;
      JA.set(this.visualElement, this);
      let t = this.visualElement.current,
        a = Ao(t, "pointerdown", this.press),
        o,
        l = () => {
          let { dragConstraints: i } = this.getProps(),
            d = Yd(i) && sT(i);
          d &&
            ((this.constraints = this.resolveRefConstraints()),
            o || (o = FE(t, d, () => this.scalePositionWithinConstraints())));
        },
        { projection: r } = this.visualElement,
        u = r.addEventListener("measure", l);
      r.layout || (r.root?.updateScroll(), r.updateLayout()), O.read(l);
      let s = jt(window, "resize", () => this.scalePositionWithinConstraints()),
        n = r.addEventListener(
          "didUpdate",
          ({ delta: i, hasLayoutChanged: d }) => {
            this.isDragging &&
              d &&
              (ia((c) => {
                if (!Nu(c, this.getProps().drag, this.currentDirection)) return;
                let f = this.getAxisMotionValue(c);
                (this.originPoint[c] += i[c].translate),
                  f.set(f.get() + i[c].translate);
              }),
              this.visualElement.render());
          }
        );
      return () => {
        s(), a(), u(), n(), o?.();
      };
    }
    getProps() {
      let t = this.readProps(),
        { dragElastic: a = jd, dragMomentum: o = !0 } = t;
      return { ...t, dragElastic: a, dragMomentum: o };
    }
  };
  function Yd(e) {
    return !!e && typeof e == "object" && ("current" in e || "nodeType" in e);
  }
  var sT = (e) => ("current" in e ? e.current : e);
  function FE(e, t, a) {
    if (typeof ResizeObserver > "u") return Ne;
    let o = new Set([e, t]),
      l = new ResizeObserver((r) =>
        r.forEach(({ target: u }) => o.delete(u) || a())
      );
    return o.forEach((r) => l.observe(r)), Vu(() => l.disconnect());
  }
  function Nu(e, t, a) {
    return (t === !0 || t === e) && (a === null || a === e);
  }
  var NE = (e, t = 10) =>
    Math.abs(e.y) > t ? "y" : Math.abs(e.x) > t ? "x" : null;
  function Kd(e, t) {
    let a = U0(e),
      o = new AbortController(),
      l = { passive: !0, ...t, signal: o.signal },
      r = Vu(() => o.abort());
    return [a, l, r];
  }
  function GE(e) {
    return !(e.pointerType === "touch" || Fu());
  }
  function $g(e, t, a = {}) {
    t = qu(t);
    let [o, l, r] = Kd(e, a);
    return (
      o.forEach((u) => {
        let s = !1,
          n = !1,
          i,
          d = () => {
            u.removeEventListener("pointerleave", S);
          },
          c = (L) => {
            i && (i(L), (i = void 0)), d();
          },
          f = (L) => {
            (s = !1),
              window.removeEventListener("pointerup", f),
              window.removeEventListener("pointercancel", f),
              n && ((n = !1), c(L));
          },
          m = () => {
            (s = !0),
              window.addEventListener("pointerup", f, l),
              window.addEventListener("pointercancel", f, l);
          },
          S = (L) => {
            if (L.pointerType !== "touch") {
              if (s) {
                n = !0;
                return;
              }
              c(L);
            }
          },
          x = (L) => {
            if (!GE(L)) return;
            n = !1;
            let h = t(u, L);
            typeof h == "function" &&
              ((i = h), u.addEventListener("pointerleave", S, l));
          };
        u.addEventListener("pointerenter", x, l),
          u.addEventListener("pointerdown", m, l);
      }),
      r
    );
  }
  var ex = (e, t) => (t ? (e === t ? !0 : ex(e, t.parentElement)) : !1);
  var _E = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
  function nT(e) {
    return _E.has(e.tagName) || e.isContentEditable === !0;
  }
  var En = new WeakSet();
  function iT(e) {
    return (t) => {
      t.key === "Enter" && e(t);
    };
  }
  function tx(e, t) {
    e.dispatchEvent(
      new PointerEvent("pointer" + t, { isPrimary: !0, bubbles: !0 })
    );
  }
  var fT = (e, t) => {
    let a = !1,
      o = iT(() => {
        a || En.has(e) || ((a = !0), tx(e, "down"));
      }),
      l = iT(() => {
        a && ((a = !1), tx(e, "up"));
      });
    e.addEventListener("keydown", o, t),
      e.addEventListener("keyup", l, t),
      e.addEventListener(
        "blur",
        () => {
          e.removeEventListener("keydown", o),
            e.removeEventListener("keyup", l),
            a && tx(e, "cancel");
        },
        { ...t, once: !0 }
      );
  };
  function XE(e) {
    return Ll(e) && !Fu();
  }
  var dT = new WeakSet(),
    jE = 100,
    YE = 8,
    cT = (e, t, a) =>
      Math.hypot(e.clientX - t.clientX, e.clientY - t.clientY) > a,
    mT = (e) => e.preventDefault();
  function ax(e, t, a = {}) {
    t = qu(t);
    let [o, l, r] = Kd(e, a),
      u = new WeakMap(),
      s = (n) => {
        let i = n.currentTarget;
        if (!XE(n) || dT.has(n)) return;
        a.stopPropagation && dT.add(n);
        let { count: d = 1, countTimeout: c = 0.3, hold: f = 0, repeat: m } = a,
          S = _.now(),
          x = Me(f),
          L = Me(c),
          h = u.get(i);
        h?.expire(cT(h.event, n, jE))
          ? (h = void 0)
          : h && (Ge(h.expire), u.delete(i));
        let p = h ? h.count + 1 : 1,
          g = p >= d,
          y = g && (f || m),
          I = !f,
          b = 0,
          C;
        if ((En.add(i), h)) C = h.handlers;
        else {
          let Z = t(i, n);
          C = typeof Z == "function" ? { onComplete: Z } : Z || {};
        }
        g && I && C.onActive?.();
        let v = Me(m),
          D = x || v,
          T = S + D,
          F = !0,
          X = () => {
            if (l.signal.aborted) return Ge(X);
            let Z = Math.min(1 - (T - _.now()) / D, 1);
            F && Z < 1 && (Z = 0),
              (F = !1),
              C.onHold?.(Z),
              !(Z < 1) &&
                (I ? C.onRepeat?.(++b) : ((I = !0), C.onActive?.()),
                m ? ((F = !0), (T += D = v)) : Ge(X));
          },
          K = { ...l, capture: !0 },
          st = (Z, Zt) => {
            if (Ll(Z))
              if (
                (window.removeEventListener("pointerup", ba, K),
                window.removeEventListener("pointercancel", ca, K),
                window.removeEventListener("pointermove", Da, K),
                i.removeEventListener("contextmenu", mT),
                Ge(X),
                En.delete(i),
                Fu() && (Zt = !1),
                Zt && !g)
              ) {
                let yt = _.now(),
                  ne = (Ie) => {
                    let Xe = l.signal.aborted;
                    if (Xe || Ie === !0 || _.now() - yt > L)
                      return (
                        Ge(ne),
                        u.delete(i),
                        Xe || C.onComplete?.(Z, { success: !1 }),
                        !0
                      );
                  };
                u.set(i, { count: p, event: n, handlers: C, expire: ne }),
                  O.update(ne, !0);
              } else C.onComplete?.(Z, { success: Zt && I });
          },
          ba = (Z) => {
            st(
              Z,
              i === window ||
                i === document ||
                a.useGlobalTarget ||
                ex(i, Z.target)
            );
          },
          ca = (Z) => {
            st(Z, !1);
          },
          Da = (Z) => {
            Ll(Z) && (((m || !I) && cT(n, Z, YE)) || (d > 1 && Fu())) && ca(Z);
          };
        window.addEventListener("pointerup", ba, K),
          window.addEventListener("pointercancel", ca, K),
          (y || d > 1) && window.addEventListener("pointermove", Da, K),
          y &&
            (O.update(X, !0),
            i.addEventListener("contextmenu", mT, { ...l, passive: !1 }));
      };
    return (
      o.forEach((n) => {
        (a.useGlobalTarget ? window : n).addEventListener("pointerdown", s, l),
          k0(n) &&
            (n.addEventListener("focus", () => fT(n, l), l),
            !nT(n) && !n.hasAttribute("tabindex") && (n.tabIndex = 0));
      }),
      r
    );
  }
  function To(e) {
    return e !== null && typeof e == "object" && typeof e.start == "function";
  }
  function bo(e) {
    return typeof e == "string" || Array.isArray(e);
  }
  var xr = [
      "animate",
      "whileInView",
      "whileFocus",
      "whileHover",
      "whileTap",
      "whileDrag",
      "whilePinch",
      "exit",
    ],
    Zd = ["initial"].concat(xr);
  function Sl(e) {
    if (To(e.animate)) return !0;
    for (let t = 0; t < Zd.length; t++) if (bo(e[Zd[t]])) return !0;
    return !1;
  }
  function Rn(e) {
    return !!(Sl(e) || e.variants);
  }
  function pT(e, t, a) {
    for (let o in t) {
      let l = t[o],
        r = a[o];
      if (ae(l)) e.addValue(o, l);
      else if (ae(r)) e.addValue(o, Io(l, { owner: e }));
      else if (r !== l)
        if (e.hasValue(o)) {
          let u = e.getValue(o);
          u.liveStyle === !0 ? u.jump(l) : u.hasAnimated || u.set(l);
        } else {
          let u = e.getStaticValue(o);
          e.addValue(o, Io(u !== void 0 ? u : l, { owner: e }));
        }
    }
    for (let o in a) t[o] === void 0 && e.removeValue(o);
    return t;
  }
  var hT = [
      "AnimationStart",
      "AnimationComplete",
      "Update",
      "BeforeLayoutMeasure",
      "LayoutMeasure",
      "LayoutAnimationStart",
      "LayoutAnimationComplete",
    ],
    Qd = {};
  function On(e) {
    Qd = e;
  }
  function ox() {
    return Qd;
  }
  var Pn = class extends Bd {
    scrapeMotionValuesFromProps(t, a, o) {
      return {};
    }
    constructor(
      {
        parent: t,
        props: a,
        presenceContext: o,
        reducedMotionConfig: l,
        skipAnimations: r,
        blockInitialAnimation: u,
        visualState: s,
      },
      n = {}
    ) {
      super(),
        (this.children = new Set()),
        (this.shouldReduceMotion = null),
        (this.shouldSkipAnimations = !1),
        (this.features = {}),
        (this.prevMotionValues = {}),
        (this.events = {}),
        (this.propEventSubscriptions = {}),
        (this.scheduleRender = () => {
          this.current && (this.requestFlush(), (this.isAllPending = !0));
        }),
        (this.notifyUpdate = () => this.notify("Update", this.latestValues)),
        (this.renderNow = () => this.render());
      let { latestValues: i } = s;
      (this.latestValues = i),
        (this.baseTarget = { ...i }),
        (this.initialValues = a.initial ? { ...i } : {}),
        (this.parent = t),
        (this.props = a),
        (this.presenceContext = o),
        (this.depth = t ? t.depth + 1 : 0),
        (this.reducedMotionConfig = l),
        (this.skipAnimationsConfig = r),
        (this.options = n),
        (this.blockInitialAnimation = !!u),
        (this.isControllingVariants = Sl(a)),
        (this.isVariantNode = Rn(a)),
        this.isVariantNode && (this.variantChildren = new Set()),
        (this.manuallyAnimateOnMount = !!(t && t.current));
      let d = this.scrapeMotionValuesFromProps(a, {}, this);
      for (let c in d) {
        let f = d[c];
        c !== "willChange" && i[c] !== void 0 && ae(f) && f.set(i[c]);
      }
    }
    mount(t) {
      let a = this.presenceContext;
      if (this.hasBeenMounted && a?.isPresent !== !1 && !a?.keepValuesOnRemount)
        for (let l in this.initialValues)
          this.values.get(l)?.jump(this.initialValues[l]),
            (this.latestValues[l] = this.initialValues[l]);
      if (
        ((this.current = t),
        q0.set(t, this),
        this.projection?.instance || this.projection?.mount(t),
        this.isVariantNode && !this.isControllingVariants)
      ) {
        let l = this;
        do l = l.props.inherit !== !1 && l.parent;
        while (l && !l.isVariantNode);
        if (l) {
          let { variantChildren: r } = l;
          r.add(this), (this.removeFromVariantTree = () => r.delete(this));
        }
      }
      this.values.forEach((l, r) => this.bindValue(r, l)),
        this.hasBeenMounted && this.scheduleRender();
      let { reducedMotionConfig: o } = this;
      (this.shouldReduceMotion =
        o !== "never" && (o === "always" || (hr.current || wn(), xl.current))),
        (this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1),
        this.parent?.addChild(this),
        this.update(this.props, this.presenceContext),
        (this.hasBeenMounted = !0);
    }
    unmount() {
      this.projection?.unmount(), Ge(this.notifyUpdate);
      for (let t in this.bindings) {
        let a = this.bindings[t];
        a && this.stop(a);
      }
      (this.bindings = {}),
        (this.shared = void 0),
        (this.numPending = 0),
        (this.isAllPending = !1),
        this.removeFromVariantTree?.(),
        this.parent?.removeChild(this);
      for (let t in this.events) this.events[t].clear();
      for (let t in this.features) {
        let a = this.features[t];
        a && (a.unmount(), (a.isMounted = !1));
      }
      this.current = null;
    }
    addChild(t) {
      this.children.add(t),
        (this.enteringChildren || (this.enteringChildren = new Set())).add(t);
    }
    removeChild(t) {
      this.children.delete(t), this.enteringChildren?.delete(t);
    }
    bindValue(t, a) {
      let o = a?.accelerate;
      if (o?.bind && ml.has(t) && this.current instanceof HTMLElement) {
        this.unbind(t), this.values.set(t, a);
        let l = a.get();
        l !== void 0 && (this.latestValues[t] = l),
          (this.bindings[t] = { stop: o.bind(this.current, t, o) });
        return;
      }
      if (
        ((this.isSilent = !0),
        super.bindValue(t, a),
        (this.isSilent = !1),
        a && typeof window < "u" && window.MotionCheckAppearSync)
      ) {
        let l = this.bindings[t];
        if (l) {
          let { stop: r } = l,
            u = window.MotionCheckAppearSync(this, t, a);
          l.stop = () => {
            r?.(), u?.();
          };
        }
      }
    }
    hasValue(t) {
      return this.values.has(t);
    }
    getStaticValue(t) {
      return this.latestValues[t];
    }
    setStaticValue(t, a) {
      this.latestValues[t] = a;
    }
    queueAll(t) {
      if (!t)
        for (let a in this.latestValues) this.bindings[a] || this.bindValue(a);
      super.queueAll(t);
    }
    onChange(t) {
      this.props.onUpdate && O.preRender(this.notifyUpdate),
        this.projection && Te.has(t) && (this.projection.isTransformDirty = !0);
    }
    sortNodePosition(t) {
      return !this.current ||
        !t.current ||
        !this.sortInstanceNodePosition ||
        this.type !== t.type
        ? 0
        : this.sortInstanceNodePosition(this.current, t.current);
    }
    updateFeatures() {
      let t = "animation";
      for (t in Qd) {
        let a = Qd[t];
        if (!a) continue;
        let { isEnabled: o, Feature: l } = a;
        if (
          (!this.features[t] &&
            l &&
            o(this.props) &&
            (this.features[t] = new l(this)),
          this.features[t])
        ) {
          let r = this.features[t];
          r.isMounted ? r.update() : (r.mount(), (r.isMounted = !0));
        }
      }
    }
    measureViewportBox() {
      return this.current
        ? this.measureInstanceViewportBox(this.current, this.props)
        : Se();
    }
    update(t, a) {
      let { transformTemplate: o, onUpdate: l } = this.props;
      (t.transformTemplate || o) &&
        this.current &&
        (this.requestFlush(), this.queueAll()),
        ((t.transformTemplate && !o) || (t.onUpdate && !l)) &&
          Qa.get(this.current)?.demote(),
        (this.prevProps = this.props),
        (this.props = t),
        (this.prevPresenceContext = this.presenceContext),
        (this.presenceContext = a);
      for (let r = 0; r < hT.length; r++) {
        let u = hT[r],
          s = t["on" + u];
        this.propEventSubscriptions[u]?.(),
          (this.propEventSubscriptions[u] = s ? this.on(u, s) : void 0);
      }
      (this.prevMotionValues = pT(
        this,
        this.scrapeMotionValuesFromProps(t, this.prevProps || {}, this),
        this.prevMotionValues
      )),
        this.handleChildMotionValue?.();
    }
    getProps() {
      return this.props;
    }
    getVariant(t) {
      return this.props.variants?.[t];
    }
    getDefaultTransition() {
      return this.props.transition;
    }
    getTransformPagePoint() {
      return this.props.transformPagePoint;
    }
    getValue(t, a) {
      return this.props.values?.[t] || super.getValue(t, a);
    }
    readValue(t, a) {
      let o =
        this.latestValues[t] !== void 0 || !this.current
          ? this.latestValues[t]
          : this.getBaseTargetFromProps(this.props, t) ??
            this.readValueFromInstance(this.current, t, this.options);
      return (
        o != null &&
          (typeof o == "string" && (Ql(o) || Wl(o))
            ? (o = parseFloat(o))
            : typeof o != "number" &&
              !dt.test(o) &&
              dt.test(a) &&
              (o = Eu(t, a)),
          this.setBaseTarget(t, ae(o) ? o.get() : o)),
        ae(o) ? o.get() : o
      );
    }
    setBaseTarget(t, a) {
      this.baseTarget[t] = a;
    }
    on(t, a) {
      return (this.events[t] || (this.events[t] = new ja())).add(a);
    }
    notify(t, ...a) {
      this.events[t]?.notify(...a);
    }
    scheduleRenderMicrotask() {
      dr.render(this.renderNow);
    }
  };
  var Gu = class extends Pn {
    constructor(t, a) {
      super(t, a), (this.KeyframeResolver = Md);
    }
    sortInstanceNodePosition(t, a) {
      return t.compareDocumentPosition(a) & 2 ? 1 : -1;
    }
    getBaseTargetFromProps(t, a) {
      let o = t.style;
      return o ? o[a] : void 0;
    }
    queueAll(t) {
      super.queueAll(t),
        this.props.transformTemplate && this.queue(ku(this.current, this));
    }
    flush() {
      this.projection?.prepareFlush(this),
        super.flush(),
        this.current &&
          this.projection?.applyProjectionStyles(
            this.current.style,
            this.props.style
          );
    }
    handleChildMotionValue() {
      this.childSubscription &&
        (this.childSubscription(), delete this.childSubscription);
      let { children: t } = this.props;
      ae(t) &&
        (this.childSubscription = t.on("change", (a) => {
          this.current && (this.current.textContent = `${a}`);
        }));
    }
  };
  var _e = class {
    constructor(t) {
      (this.isMounted = !1), (this.node = t);
    }
    update() {}
  };
  function Vn(e, { layout: t, layoutId: a }) {
    return (
      Te.has(e) ||
      e.startsWith("origin") ||
      ((t || a !== void 0) && (!!vo[e] || e === "opacity"))
    );
  }
  function Lr(e, t, a) {
    let o = e.style,
      l = t?.style,
      r = {};
    if (!o) return r;
    for (let u in o)
      (ae(o[u]) ||
        (l && ae(l[u])) ||
        Vn(u, e) ||
        a?.getValue(u)?.liveStyle !== void 0) &&
        (r[u] = o[u]);
    return r;
  }
  function KE(e) {
    return window.getComputedStyle(e);
  }
  var qn = class extends Gu {
    constructor(t, a) {
      super(t, a), (this.type = "html"), (this.bind = Eg);
    }
    mount(t) {
      super.mount(t);
    }
    readValueFromInstance(t, a) {
      if (Te.has(a)) return this.projection?.isProjecting ? Co(a) : xd(t, a);
      {
        let o = KE(t),
          l = (fv(a) ? o.getPropertyValue(a) : o[a]) || 0;
        return typeof l == "string" ? l.trim() : l;
      }
    }
    measureInstanceViewportBox(t, { transformPagePoint: a }) {
      return Od(t, a);
    }
    scrapeMotionValuesFromProps(t, a, o) {
      return Lr(t, a, o);
    }
  };
  function kn(e, t, a) {
    let o = Lr(e, t, a);
    for (let l in e)
      if (l !== "children" && (ae(e[l]) || ae(t[l]))) {
        let r =
          Mt.indexOf(l) !== -1
            ? "attr" + l.charAt(0).toUpperCase() + l.substring(1)
            : l;
        o[r] = e[l];
      }
    return o;
  }
  var Un = class extends Gu {
    constructor(t, a) {
      super(t, a),
        (this.type = "svg"),
        (this.measureInstanceViewportBox = Se),
        (this.bind = N0);
    }
    getBaseTargetFromProps(t, a) {
      return Te.has(a) ? super.getBaseTargetFromProps(t, a) ?? Co(a) : t[a];
    }
    getDefaultValue(t) {
      return Te.has(t) ? this.latestValues[t] ?? Co(t) : void 0;
    }
    readValueFromInstance(t, a) {
      return G0(t, a);
    }
    scrapeMotionValuesFromProps(t, a, o) {
      return kn(t, a, o);
    }
  };
  function lx(e, t) {
    if (!Array.isArray(t)) return !1;
    let a = t.length;
    if (a !== e.length) return !1;
    for (let o = 0; o < a; o++) if (t[o] !== e[o]) return !1;
    return !0;
  }
  var ZE = [...xr].reverse(),
    rx = {},
    gT = (e) => (e?.out === !0 ? e : e?.out);
  function ux(e) {
    let t = (s) =>
        Promise.all(s.map(({ animation: n, options: i }) => E0(e, n, i))),
      a = xT(),
      o = !0,
      l = !1;
    function r(s) {
      let { props: n, parent: i, manuallyAnimateOnMount: d } = e,
        { initial: c } = n,
        f = o || l,
        m = [],
        S = (I = c) =>
          (typeof I != "boolean" &&
            _t(e, Array.isArray(I) ? I[0] : I, e.presenceContext?.custom)) ||
          void 0,
        x,
        L = {},
        h = 1 / 0,
        p = e;
      do p = p.props.inherit !== !1 && p.parent;
      while (p && !p.isControllingVariants);
      let g = f && gT(S(c ?? (p && p.props.initial))?.transition);
      if (
        (ZE.forEach((I, b) => {
          let C = a[I],
            v = n[I],
            D = p && p.props[I],
            T = v !== void 0 ? v : bo(D) || D === !1 ? D : void 0,
            F = bo(T),
            X = I === s ? C.isActive : null,
            K = F && v === void 0 && !(f && d);
          if (
            ((C.protectedKeys = L),
            (!C.isActive && X === null) ||
              (!T && !C.prevProp) ||
              To(T) ||
              typeof T == "boolean")
          )
            return;
          if ((X === !1 && (h = b), I === "exit" && C.isActive && X !== !0)) {
            L = { ...L, ...C.prevResolvedValues };
            return;
          }
          let st = LT(C.prevProp, T),
            ba = st || (F && ((X && !K) || b > h)),
            ca = !1,
            Da = Array.isArray(T) ? T : [T],
            Z = {},
            Zt;
          if (X !== !1)
            for (let ne of Da) {
              let {
                transition: Ie,
                transitionEnd: Xe,
                ...Le
              } = _t(e, ne, Ad(e, I)) || {};
              Object.assign(Z, Le, Xe), (Zt = gT(Ie) || Zt);
            }
          let { prevResolvedValues: yt } = C;
          C.protectedKeys = { ...L };
          for (let ne in { ...yt, ...Z }) {
            if (ne in L) continue;
            let Ie = Z[ne],
              Xe = yt[ne],
              Le =
                Array.isArray(Ie) && Array.isArray(Xe)
                  ? !lx(Ie, Xe) || st
                  : Ie !== Xe,
              B;
            if (Le && Ie == null)
              x || (x = new Map()), x.has(ne) || x.set(ne, C.prevOut);
            else if (Le || (Ie !== void 0 && x?.has(ne))) {
              (ba = !0),
                (B = x?.get(ne) || g),
                x?.delete(ne) && (ca = !0),
                (C.needsAnimating[ne] = !0);
              let w = e.getValue(ne);
              w && (w.liveStyle = !1);
            } else C.protectedKeys[ne] = !0;
            C.out[ne] = B;
          }
          if (
            ((C.prevProp = T),
            (C.prevResolvedValues = Z),
            (C.prevOut = Zt),
            C.isActive && (L = { ...L, ...Z }),
            ba && (!(K && st) || ca))
          )
            for (let ne of Da) {
              let Ie = { type: I };
              if (typeof ne == "string" && f && d && i?.enteringChildren) {
                let Xe = _t(i, ne)?.transition?.delayChildren;
                Ie.delay = Cd(i.enteringChildren, e, Xe);
              }
              m.push({ animation: ne, options: Ie });
            }
        }),
        x?.size)
      ) {
        let I = {},
          b = S(),
          C = b?.transition;
        x.forEach((v, D) => {
          v && (C = { ...(C || e.getDefaultTransition()), [D]: v });
          let T = e.getValue(D);
          T && (T.liveStyle = !0);
          let F = b && !Array.isArray(c) ? b[D] : void 0,
            X = e.getBaseTargetFromProps(n, D);
          I[D] =
            (F !== void 0
              ? F
              : X !== void 0 && !ae(X)
              ? X
              : e.initialValues[D] === void 0
              ? e.baseTarget[D]
              : void 0) ?? null;
        }),
          C && (I.transition = C),
          m.push({ animation: I });
      }
      let y =
        (f && e.blockInitialAnimation) ||
        (o && !d && (n.initial === !1 || n.initial === n.animate));
      return (o = l = !1), !y && m.length ? t(m) : Promise.resolve();
    }
    function u(s, n) {
      if (a[s].isActive === n) return Promise.resolve();
      e.variantChildren?.forEach((d) => d.animationState?.setActive(s, n)),
        (a[s].isActive = n);
      let i = r(s);
      for (let d in a) a[d].protectedKeys = rx;
      return i;
    }
    return {
      animateChanges: r,
      setActive: u,
      setAnimateFunction: (s) => {
        t = s(e);
      },
      getState: () => a,
      reset: () => {
        (a = xT()), (l = !0);
      },
    };
  }
  function LT(e, t) {
    return typeof t == "string" ? t !== e : Array.isArray(t) ? !lx(t, e) : !1;
  }
  function xT() {
    let e = {};
    for (let t of xr)
      e[t] = {
        isActive: t === "animate",
        protectedKeys: rx,
        needsAnimating: {},
        prevResolvedValues: rx,
        out: {},
      };
    return e;
  }
  var QE = {
    setProperty(e, t) {
      this[e] = t;
    },
  };
  function Hn(e, t, a, o) {
    let l = {},
      r = {
        style: Object.create(QE),
        attrs: l,
        tagName: o,
        ownerSVGElement: o && null,
        setAttribute: (s, n) => (l[s.replace(/^stroke-d/, "strokeD")] = n),
        removeAttribute: (s) => delete l[s],
      },
      u = { latestValues: t, getProps: () => a };
    for (let s in t) {
      let n = e(r, u, s);
      n.shared || n();
    }
    a.transformTemplate && ku(r, u);
    for (let s in u.shared) u.shared[s]();
    return r;
  }
  var sx = (e, t, a) =>
    (e.tagName === "svg" ? a !== "viewBox" : Rd.includes(a))
      ? hl(e, t, a)
      : Og(e, t, a);
  var ST = !1;
  function WE(e) {
    return !!this[e];
  }
  function JE() {
    if (ST) return;
    let e = {
        animation: ["variants", ...xr],
        exit: ["exit"],
        drag: ["drag", "dragControls"],
        focus: ["whileFocus"],
        hover: ["whileHover", "onHoverStart", "onHoverEnd"],
        tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
        pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
        inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
        layout: ["layout", "layoutId"],
      },
      t = {};
    for (let a in e) {
      let o = e[a];
      t[a] = { isEnabled: (l) => o.some(WE, l) };
    }
    On(t), (ST = !0);
  }
  function Wd() {
    return JE(), ox();
  }
  function yT(e) {
    let t = Wd();
    for (let a in e) t[a] = { ...t[a], ...e[a] };
    On(t);
  }
  var $E = 0,
    Jd = class extends _e {
      constructor() {
        super(...arguments), (this.id = $E++);
      }
      update() {
        let { presenceContext: t, animationState: a } = this.node;
        if (!t || !a) return;
        this.stop || (this.stop = t.register?.(this.id, this.node));
        let { isPresent: o, onExitComplete: l } = t;
        if (o === !this.exit) return;
        if (o) {
          if (this.exit === !0) {
            let { initial: u } = this.node.getProps();
            if (u && !Array.isArray(u)) {
              let {
                transition: s,
                transitionEnd: n,
                ...i
              } = _t(this.node, u) || {};
              for (let d in i) this.node.getValue(d)?.jump(i[d]);
            }
            (this.node.blockInitialAnimation = !1),
              a.reset(),
              a.animateChanges();
          } else a.setActive("exit", !1);
          this.exit = void 0;
          return;
        }
        let r = (this.exit = a.setActive("exit", !0));
        l &&
          r.then(() => {
            this.exit === r && ((this.exit = !0), l(this.id));
          });
      }
      mount() {
        this.update();
      }
      unmount() {
        this.stop?.(), (this.stop = void 0);
      }
    };
  var CT = le(fe(), 1),
    $d = (0, CT.createContext)({
      transformPagePoint: (e) => e,
      isStatic: !1,
      reducedMotion: "never",
    });
  var yl = le(fe(), 1);
  function IT(e = !0) {
    let t = (0, yl.useContext)(yu);
    if (t === null) return [!0, null];
    let { isPresent: a, onExitComplete: o, register: l } = t,
      r = (0, yl.useId)();
    (0, yl.useEffect)(() => {
      if (e) return l(r);
    }, [e]);
    let u = (0, yl.useCallback)(() => e && o && o(r), [r, o, e]);
    return !a && o ? [!1, u] : [!0];
  }
  var vT = le(fe(), 1),
    AT = (0, vT.createContext)({ strict: !1 });
  var oc = le(Qs(), 1);
  var Yt = le(fe(), 1);
  var TT = le(fe(), 1),
    Cl = (0, TT.createContext)({});
  var ec = le(fe(), 1);
  function bT(e, t) {
    if (Sl(e)) {
      let { initial: a, animate: o } = e;
      return {
        initial: a === !1 || bo(a) ? a : void 0,
        animate: bo(o) ? o : void 0,
      };
    }
    return e.inherit !== !1 ? t : {};
  }
  function MT(e) {
    let { initial: t, animate: a } = bT(e, (0, ec.useContext)(Cl));
    return (0, ec.useMemo)(() => ({ initial: t, animate: a }), [DT(t), DT(a)]);
  }
  function DT(e) {
    return Array.isArray(e) ? e.join(" ") : e;
  }
  var Xu = le(fe(), 1);
  var wT = le(fe(), 1);
  function nx(e, t, a) {
    for (let o in t) !ae(t[o]) && !Vn(o, a) && (e[o] = t[o]);
  }
  function eR(e, t) {
    return (0, wT.useMemo)(() => ({ ...Hn(hl, t, e).style }), [t]);
  }
  function tR(e, t) {
    let a = e.style || {},
      o = {};
    return nx(o, a, e), Object.assign(o, eR(e, t)), o;
  }
  function BT(e, t) {
    let a = {},
      o = tR(e, t);
    return (
      e.drag &&
        e.dragListener !== !1 &&
        ((a.draggable = !1),
        (o.userSelect = o.WebkitUserSelect = o.WebkitTouchCallout = "none"),
        (o.touchAction =
          e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`)),
      e.tabIndex === void 0 &&
        (e.onTap || e.onTapStart || e.whileTap) &&
        (a.tabIndex = 0),
      (a.style = o),
      a
    );
  }
  var ET = le(fe(), 1);
  function RT(e, t, a, o) {
    let l = (0, ET.useMemo)(() => {
      let { attrs: r, style: u } = Hn(sx, t, e, o);
      return { ...r, style: { ...u } };
    }, [t]);
    if (e.style) {
      let r = {};
      return nx(r, e.style, e), { ...l, style: { ...r, ...l.style } };
    }
    return l;
  }
  var aR = new Set([
    "animate",
    "exit",
    "variants",
    "initial",
    "style",
    "values",
    "transition",
    "transformTemplate",
    "custom",
    "inherit",
    "onBeforeLayoutMeasure",
    "onAnimationStart",
    "onAnimationComplete",
    "onUpdate",
    "onDragStart",
    "onDrag",
    "onDragEnd",
    "onMeasureDragConstraints",
    "onDirectionLock",
    "onDragTransitionEnd",
    "_dragX",
    "_dragY",
    "onHoverStart",
    "onHoverEnd",
    "onViewportEnter",
    "onViewportLeave",
    "globalTapTarget",
    "tap",
    "propagate",
    "ignoreStrict",
    "viewport",
    "pinch",
  ]);
  function zn(e) {
    return (
      e.startsWith("while") ||
      (e.startsWith("drag") && e !== "draggable") ||
      e.startsWith("layout") ||
      e.startsWith("onTap") ||
      e.startsWith("onPan") ||
      e.startsWith("onLayout") ||
      aR.has(e)
    );
  }
  function oR(e, t) {
    return e.startsWith("on") ? !zn(e) : t?.(e) ?? !zn(e);
  }
  function PT(e, t, a, o) {
    let l = {};
    for (let r in e)
      if (!(r === "values" && typeof e.values == "object") && !ae(e[r])) {
        if (r === "fx") {
          e.fx && (l.fx = "");
          continue;
        }
        (oR(r, o) ||
          (a === !0 && zn(r)) ||
          (!t && !zn(r)) ||
          (e.draggable && r.startsWith("onDrag"))) &&
          (l[r] = e[r]);
      }
    return l;
  }
  var OT = [
    "animate",
    "circle",
    "defs",
    "desc",
    "ellipse",
    "g",
    "image",
    "line",
    "filter",
    "marker",
    "mask",
    "metadata",
    "path",
    "pattern",
    "polygon",
    "polyline",
    "rect",
    "stop",
    "switch",
    "symbol",
    "svg",
    "text",
    "tspan",
    "use",
    "view",
  ];
  function _u(e) {
    return typeof e != "string" || e.includes("-")
      ? !1
      : !!(OT.indexOf(e) > -1 || /[A-Z]/u.test(e));
  }
  function VT(e, t, a, { latestValues: o }, l, r = !1, u, s) {
    let i = (u ?? _u(e) ? RT : BT)(t, o, l, e),
      d = PT(t, typeof e == "string", r, s),
      { children: c } = t,
      f = (0, Xu.useMemo)(() => (ae(c) ? c.get() : c), [c]);
    return (0, Xu.createElement)(
      e,
      e !== Xu.Fragment ? { ...d, ...i, ref: a, children: f } : { children: f }
    );
  }
  var ix = le(fe(), 1);
  function lR({ scrapeMotionValuesFromProps: e }, t, a, o) {
    return { latestValues: rR(t, a, o, e) };
  }
  function rR(e, t, a, o) {
    let l = {},
      r = o(e, {});
    for (let f in r) l[f] = cr(r[f]);
    let { initial: u, animate: s } = e,
      n = Sl(e),
      i = Rn(e);
    t &&
      i &&
      !n &&
      e.inherit !== !1 &&
      (u === void 0 && (u = t.initial), s === void 0 && (s = t.animate));
    let d = a ? a.initial === !1 : !1;
    d = d || u === !1;
    let c = d ? s : u;
    if (c && typeof c != "boolean" && !To(c)) {
      let f = Array.isArray(c) ? c : [c];
      for (let m = 0; m < f.length; m++) {
        let S = gn(e, f[m]);
        if (S) {
          let { transitionEnd: x, transition: L, ...h } = S;
          for (let p in h) {
            let g = h[p];
            if (Array.isArray(g)) {
              let y = d ? g.length - 1 : 0;
              g = g[y];
            }
            g !== null &&
              (l[p] =
                p === "opacity" && g === 0 && !d && !r.opacity ? 0.001 : g);
          }
          for (let p in x) l[p] = x[p];
        }
      }
    }
    return l;
  }
  var tc = (e) => (t, a) => {
    let o = (0, ix.useContext)(Cl),
      l = (0, ix.useContext)(yu),
      r = () => lR(e, t, o, l);
    return a ? r() : Hf(r);
  };
  var qT = tc({ scrapeMotionValuesFromProps: Lr });
  var kT = tc({ scrapeMotionValuesFromProps: kn });
  function fx(e, t, a = (o, l) => o === l) {
    if (e === t) return !0;
    let o = e?.constructor;
    if (!t || o !== t.constructor || (o !== Object && o !== Array)) return !1;
    let l = 0;
    for (let r in t) if ((l++, !a(e[r], t[r]))) return !1;
    for (let r in e) l--;
    return !l;
  }
  var UT = Symbol.for("motionComponentSymbol");
  var Sr = le(fe(), 1);
  function HT(e, t, a) {
    let o = (0, Sr.useRef)(a);
    (0, Sr.useInsertionEffect)(() => {
      o.current = a;
    });
    let l = (0, Sr.useRef)(null);
    return (0, Sr.useCallback)(
      (r) => {
        r && e.onMount?.(r), t && (r ? t.mount(r) : t.unmount());
        let u = o.current;
        if (typeof u == "function")
          if (r) {
            let s = u(r);
            typeof s == "function" && (l.current = s);
          } else l.current ? (l.current(), (l.current = null)) : u(r);
        else u && (u.current = r);
      },
      [t]
    );
  }
  var wt = le(fe(), 1);
  var zT = le(fe(), 1),
    ac = (0, zT.createContext)({});
  function FT(e, t, a, o, l, r) {
    let { visualElement: u, project: s } = (0, wt.useContext)(Cl),
      n = (0, wt.useContext)(AT),
      i = (0, wt.useContext)(yu),
      d = (0, wt.useContext)($d),
      c = d.reducedMotion,
      f = d.skipAnimations,
      m = (0, wt.useRef)(null),
      S = (0, wt.useRef)(!1);
    (o = o || n.renderer),
      !m.current &&
        o &&
        ((m.current = o(e, {
          visualState: t,
          parent: u,
          props: a,
          presenceContext: i,
          blockInitialAnimation: i ? i.initial === !1 : !1,
          reducedMotionConfig: c,
          skipAnimations: f,
          isSVG: r,
        })),
        S.current && m.current && (m.current.manuallyAnimateOnMount = !0));
    let x = m.current,
      L = (0, wt.useContext)(ac);
    x &&
      l &&
      (x.type === "html" || x.type === "svg") &&
      (s?.(), l.create(x, a, L)),
      (0, wt.useInsertionEffect)(() => {
        x && x.props !== a && x.update(a, i);
      });
    let h = a[Ln],
      p = (0, wt.useRef)(
        !!h &&
          typeof window < "u" &&
          !window.MotionHandoffIsComplete?.(h) &&
          window.MotionHasOptimisedAnimation?.(h)
      );
    return (
      Sh(() => {
        !S.current ||
          !x ||
          (x.animationState?.animateChanges(), (x.enteringChildren = void 0));
      }, []),
      Sh(() => {
        (S.current = !0),
          x &&
            ((window.MotionIsMounted = !0),
            x.updateFeatures(),
            x.scheduleRenderMicrotask(),
            p.current && x.animationState?.animateChanges());
      }),
      (0, wt.useEffect)(() => {
        x &&
          (p.current || x.animationState?.animateChanges(),
          p.current &&
            (queueMicrotask(() => {
              window.MotionHandoffMarkAsComplete?.(h);
            }),
            (p.current = !1)),
          (x.enteringChildren = void 0));
      }),
      x
    );
  }
  function dx(e, { forwardMotionProps: t = !1, type: a } = {}, o, l, r) {
    o && yT(o);
    let u = a ? a === "svg" : _u(e),
      s = u ? kT : qT;
    function n(c, f) {
      let m,
        S = nR(c);
      Hf(() => !!pr.current?.sharedNodes.get(S)?.lead && c.initial) &&
        (c = { ...c, initial: !1 });
      let x = { ...(0, Yt.useContext)($d), ...c, layoutId: S },
        { isStatic: L, isValidProp: h } = x,
        p = MT(c),
        g = s(c, L);
      if ((L && uR(c), !L && typeof window < "u")) {
        let y = r?.(x, p),
          I = (0, Yt.useRef)(void 0),
          b = iR(x);
        (p.visualElement = FT(e, g, x, l, b.ProjectionNode, u)),
          (b.isEnabled || p.visualElement?.projection?.options.layoutId) &&
            (m = I.current || (I.current = y || b.MeasureLayout));
      }
      return (0, oc.jsxs)(Cl.Provider, {
        value: p,
        children: [
          m && p.visualElement
            ? (0, oc.jsx)(m, { visualElement: p.visualElement, ...x })
            : null,
          VT(e, c, HT(g, p.visualElement, f), g, L, t, u, h),
        ],
      });
    }
    n.displayName = `motion.${
      typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`
    }`;
    let i = (0, Yt.forwardRef)(n),
      d = typeof e == "string" ? (0, Yt.memo)(i, sR) : i;
    return (d[UT] = e), d;
  }
  function uR(e) {
    let [, t] = (0, Yt.useReducer)((a) => a + 1, 0);
    (0, Yt.useEffect)(() => {
      let a = [],
        o = () => queueMicrotask(t),
        l = (r = {}) => {
          for (let u in r) {
            let s = r[u];
            ae(s) && a.push(s.on("change", o));
          }
        };
      return l(e), l(e.style), () => a.forEach((r) => r());
    });
  }
  var sR = (e, t) =>
    !t.layout && t.layoutId === void 0 && !t.drag && fx(e, t, fx);
  function nR({ layoutId: e }) {
    let t = (0, Yt.useContext)(Uf).id;
    return t && e !== void 0 ? t + "-" + e : e;
  }
  function iR(e) {
    let { drag: t, layout: a } = Wd();
    return { ...t, ...a, isEnabled: t?.isEnabled(e) || a?.isEnabled(e) };
  }
  function NT(e, t, a) {
    if (typeof Proxy > "u") return dx;
    let o = new Map(),
      l = (u, s) => dx(u, s, e, t, a),
      r = l;
    return new Proxy(r, {
      get: (u, s) =>
        s === "create" ? l : (o.has(s) || o.set(s, l(s)), o.get(s)),
    });
  }
  var GT = le(fe(), 1);
  var _T = (e, t) =>
    t.isSVG ?? _u(e)
      ? new Un(t)
      : new qn(t, { allowProjection: e !== GT.Fragment });
  var lc = class extends _e {
    constructor(t) {
      super(t), t.animationState || (t.animationState = ux(t));
    }
    updateAnimationControlsSubscription() {
      let { animate: t } = this.node.getProps();
      To(t) && (this.unmountControls = t.subscribe(this.node));
    }
    mount() {
      this.updateAnimationControlsSubscription();
    }
    update() {
      this.node.getProps().animate !== this.node.prevProps?.animate &&
        this.updateAnimationControlsSubscription();
    }
    unmount() {
      this.node.animationState.reset(), this.unmountControls?.();
    }
  };
  var XT = { animation: { Feature: lc }, exit: { Feature: Jd } };
  var rc;
  var uc = class extends _e {
    constructor(t) {
      super(t),
        (this.removeGroupControls = Ne),
        (this.removeListeners = Ne),
        (this.controls = new Bn(t));
    }
    mount() {
      let { dragControls: t } = this.node.getProps();
      t && (this.removeGroupControls = t.subscribe(this.controls)),
        (this.removeListeners = this.controls.addListeners() || Ne);
      let { current: a } = this.node;
      rc && a?.contains(rc.target) && this.controls.press(rc);
    }
    update() {
      let { dragControls: t, drag: a } = this.node.getProps(),
        { dragControls: o, drag: l } = this.node.prevProps || {};
      t !== o &&
        (this.removeGroupControls(),
        t && (this.removeGroupControls = t.subscribe(this.controls))),
        l && !a && this.controls.stop(void 0, void 0, l);
    }
    unmount() {
      this.removeGroupControls(),
        this.removeListeners(),
        this.controls.isDragging || this.controls.endPanSession();
    }
  };
  var cx = (e) => (t, a) => {
      e && O.update(() => e(t, a), !1, !0);
    },
    sc = class extends _e {
      onPointerDown(t) {
        this.session = new gr(t, this.createPanHandlers(), {
          transformPagePoint: this.node.getTransformPagePoint(),
          contextWindow: this.node.current?.ownerDocument.defaultView,
        });
      }
      createPanHandlers() {
        let {
          onPanSessionStart: t,
          onPanStart: a,
          onPan: o,
          onPanEnd: l,
        } = this.node.getProps();
        return {
          onSessionStart: cx(t),
          onStart: cx(a),
          onMove: cx(o),
          onEnd: (r, u) => {
            delete this.session, l && O.postRender(() => l(r, u));
          },
        };
      }
      mount() {
        this.removePointerDownListener = Ao(
          this.node.current,
          "pointerdown",
          (t) => this.onPointerDown(t)
        );
      }
      update() {
        this.session?.updateHandlers(this.createPanHandlers());
      }
      unmount() {
        this.removePointerDownListener(), this.session?.end();
      }
    };
  var jT = { pan: { Feature: sc }, drag: { Feature: uc } };
  function nc(e, t, a, o, l) {
    let { props: r } = e,
      u = "while" + a;
    !l &&
      e.animationState &&
      r[u] &&
      e.animationState.setActive(u, o === "Start");
    let s = r["on" + a + o];
    s && O.postRender(() => s(t, zu(t)));
  }
  var ic = class extends _e {
    mount() {
      let { current: t } = this.node;
      t &&
        (this.unmount = $g(
          t,
          (a, o) => (
            nc(this.node, o, "Hover", "Start"),
            (l) => nc(this.node, l, "Hover", "End")
          )
        ));
    }
    unmount() {}
  };
  var fc = class extends _e {
    onFocus() {
      let t = !1;
      try {
        t = this.node.current.matches(":focus-visible");
      } catch {
        t = !0;
      }
      !t ||
        !this.node.animationState ||
        (this.node.animationState.setActive("whileFocus", !0),
        (this.isActive = !0));
    }
    onBlur() {
      !this.isActive ||
        !this.node.animationState ||
        (this.node.animationState.setActive("whileFocus", !1),
        (this.isActive = !1));
    }
    mount() {
      this.unmount = Xa(
        jt(this.node.current, "focus", () => this.onFocus()),
        jt(this.node.current, "blur", () => this.onBlur())
      );
    }
    unmount() {}
  };
  function mx(e, t, a, o) {
    (e.current instanceof HTMLButtonElement && e.current.disabled) ||
      nc(e, t, "Tap", a, o);
  }
  var dc = class extends _e {
    constructor() {
      super(...arguments), (this.options = {});
    }
    mount() {
      let { current: t } = this.node;
      t &&
        (this.update(),
        (this.unmount = ax(
          t,
          (a, o) => (
            mx(this.node, o, "Start"),
            {
              onComplete: (l, { success: r }) =>
                mx(this.node, l, r ? "" : "Cancel"),
              onRepeat: () => mx(this.node, o, "", !0),
            }
          ),
          this.options
        )));
    }
    update() {
      let { options: t, node: a } = this,
        { globalTapTarget: o, propagate: l, tap: r } = a.props;
      for (let u in t) delete t[u];
      Object.assign(t, r, {
        useGlobalTarget: o,
        stopPropagation: l?.tap === !1,
      });
    }
    unmount() {}
  };
  var YT = new WeakMap();
  function fR({ root: e, ...t }) {
    let a = e || document,
      o = YT.get(a);
    o || YT.set(a, (o = {}));
    let l = JSON.stringify(t);
    if (!o[l]) {
      let r = new WeakMap();
      o[l] = {
        handlers: r,
        observer: new IntersectionObserver(
          (u) => {
            for (let s = 0; s < u.length; s++) {
              let n = u[s],
                i = r.get(n.target);
              typeof i == "function" ? i(n) : i?.forEach((d) => d(n));
            }
          },
          { root: e, ...t }
        ),
      };
    }
    return o[l];
  }
  function dR({ observer: e, handlers: t }, a, o) {
    let l = t.get(a);
    l
      ? (e.unobserve(a),
        typeof l == "function" ? t.set(a, new Set([l, o])) : l.add(o))
      : t.set(a, o),
      e.observe(a);
  }
  function cR({ observer: e, handlers: t }, a, o) {
    let l = t.get(a);
    if (l) {
      if (typeof l == "function") {
        if (l !== o) return;
      } else if (!l.delete(o) || l.size) return;
      t.delete(a), e.unobserve(a);
    }
  }
  function KT(e, t, a) {
    let o = fR(t);
    return dR(o, e, a), () => cR(o, e, a);
  }
  var mR = { some: 0, all: 1 },
    cc = class extends _e {
      startObserver() {
        this.stopObserver?.();
        let { viewport: t = {} } = this.node.getProps(),
          { root: a, margin: o, amount: l = "some", once: r } = t;
        if (r && this.hasEnteredView) return;
        let u = {
            root: a ? a.current : void 0,
            rootMargin: o,
            threshold: typeof l == "number" ? l : mR[l],
          },
          s = (n) => {
            let { isIntersecting: i } = n;
            if (
              !this.isInView == !i ||
              ((this.isInView = i), r && !i && this.hasEnteredView)
            )
              return;
            i && ((this.hasEnteredView = !0), r && this.stopObserver?.()),
              this.node.animationState?.setActive("whileInView", i);
            let { onViewportEnter: d, onViewportLeave: c } =
              this.node.getProps();
            (i ? d : c)?.(n);
          };
        this.stopObserver = KT(this.node.current, u, s);
      }
      mount() {
        this.startObserver();
      }
      update() {
        if (typeof IntersectionObserver > "u") return;
        let { props: t, prevProps: a } = this.node;
        ["amount", "margin", "root"].some(pR(t, a)) && this.startObserver();
      }
      unmount() {
        this.stopObserver?.(), (this.hasEnteredView = !1), (this.isInView = !1);
      }
    };
  function pR({ viewport: e = {} }, { viewport: t = {} } = {}) {
    return (a) => e[a] !== t[a];
  }
  var ZT = {
    inView: { Feature: cc },
    tap: { Feature: dc },
    focus: { Feature: fc },
    hover: { Feature: ic },
  };
  var JT = le(Qs(), 1);
  var Fn = le(fe(), 1);
  var px = !1,
    QT = ({ layout: e, layoutDependency: t, layoutAnchor: a }) => ({
      layout: e,
      layoutDependency: t,
      layoutAnchor: a,
      animationType: typeof e == "string" ? e : "both",
    }),
    WT = (e, t) => {
      let { snapshot: a } = e,
        o = e.getStack();
      o?.remove(e);
      let l = o?.lead;
      if (
        (o?.prevLead === e &&
          l.resumeFrom === e &&
          (l.resumeFrom = l.currentAnimation = e.resumingFrom = void 0),
        (e.options.layoutId = t),
        !t)
      ) {
        e.needsShow = !0;
        return;
      }
      return (
        e.root.registerSharedNode(t, e),
        () => {
          let { resumeFrom: r } = e;
          r?.isPresent !== !1 &&
            e.getStack().members.includes(r) &&
            (r.hide(), (e.resumeFrom = void 0), (e.snapshot = a));
        }
      );
    },
    hR = ({ projection: e }) => (e?.isMeasureOnly ? void 0 : e),
    Nn = class extends Fn.Component {
      componentDidMount() {
        this.attach();
      }
      attach() {
        let {
            visualElement: t,
            layoutGroup: a,
            switchLayoutGroup: o,
            layoutId: l,
          } = this.props,
          r = hR(t);
        (mr.hasEverUpdated = !0),
          r &&
            r !== this.node &&
            ((this.node = r),
            a.group?.add(r),
            l && o?.register?.(r),
            px && r.root.didUpdate(),
            r.options.layoutId !== l && WT(r, l)?.(),
            r.addEventListener("animationComplete", () => this.safeToRemove()),
            r.setOptions({
              ...QT(this.props),
              onExitComplete: () => this.safeToRemove(),
            }));
      }
      getSnapshotBeforeUpdate(t) {
        let {
          layoutDependency: a,
          layoutId: o,
          drag: l,
          isPresent: r,
        } = this.props;
        this.attach();
        let u = this.node;
        return (
          u &&
            ((u.isPresent = r),
            (this.takeOver =
              t.layoutId !== o ? (u.willUpdate(), WT(u, o)) : void 0),
            u.setOptions(QT(this.props)),
            (px = !0),
            l || t.layoutDependency !== a || a === void 0 || t.isPresent !== r
              ? u.willUpdate()
              : this.safeToRemove(),
            t.isPresent !== r &&
              (r
                ? u.promote()
                : u.relegate() ||
                  O.postRender(() => {
                    u.getStack()?.members.length || this.safeToRemove();
                  }))),
          null
        );
      }
      componentDidUpdate() {
        let t = this.node;
        t &&
          (this.takeOver?.(),
          t.root.didUpdate(),
          dr.postRender(() => {
            !t.currentAnimation && t.isLead() && this.safeToRemove();
          }));
      }
      componentWillUnmount() {
        let { layoutGroup: t, switchLayoutGroup: a } = this.props,
          o = this.node;
        (px = !0),
          o &&
            (o.scheduleCheckAfterUnmount(),
            t.group?.remove(o),
            a?.deregister?.(o),
            (this.node = void 0));
      }
      safeToRemove() {
        this.props.safeToRemove?.();
      }
      render() {
        return null;
      }
    };
  function $T(e) {
    let [t, a] = IT(),
      o = (0, Fn.useContext)(Uf);
    return (0, JT.jsx)(Nn, {
      ...e,
      layoutGroup: o,
      switchLayoutGroup: (0, Fn.useContext)(ac),
      isPresent: t,
      safeToRemove: a,
    });
  }
  var eb = { layout: { ProjectionNode: Yg, MeasureLayout: $T, Lifecycle: Nn } };
  var tb = Object.assign({}, XT, ZT, jT, eb);
  var hx = NT(tb, _T);
  var ab = le(fe(), 1);
  function gx() {
    !hr.current && wn();
    let [e] = (0, ab.useState)(xl.current);
    return e;
  }
  var mc = le(fe(), 1);
  var ob = (e) =>
    (e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? [])
      .join("-")
      .toLowerCase();
  function lb(e, t, a = []) {
    if (t == null)
      throw new Error("[lucide]: iconNode is required when icon name is used");
    return {
      name: ob(e),
      size: 24,
      node: t,
      ...(a.length > 0 ? { aliases: a } : {}),
    };
  }
  var rb = (e) => {
    let t = "",
      a = !1;
    for (let o of e) {
      if (o === "-" || o === "_" || o <= " ") {
        a = t.length > 0;
        continue;
      }
      t.length === 0 ? (t += o.toLowerCase()) : (t += a ? o.toUpperCase() : o),
        (a = !1);
    }
    return t;
  };
  var ub = (e) => {
    let t = rb(e);
    return t.charAt(0).toUpperCase() + t.slice(1);
  };
  var _n = le(fe(), 1);
  var Gn = (...e) => {
    let t = new Set();
    for (let a of e)
      if (typeof a == "string") for (let o of a.split(/\s+/)) o && t.add(o);
    return [...t].join(" ");
  };
  var yr = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": 2,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
  };
  function xx(e) {
    return e != null;
  }
  function sb(e, t = {}) {
    let a = t.attributeNames ?? {},
      o = (f) => a[f] ?? f,
      l = e.size ?? e.width ?? yr.width,
      r = e.size ?? e.height ?? yr.height,
      u =
        e.aliases
          ?.filter((f) => typeof f == "string" && f.trim() !== "")
          .map((f) => `lucide-${f}`) ?? [],
      s = [...(e.name ? [`lucide-${e.name}`] : []), ...u],
      n = t.className?.split(" ").filter(Boolean) ?? [],
      i = t.includeDefaultClasses === !1 ? Gn(...n) : Gn("lucide", ...s, ...n),
      d = t.strokeWidth ?? yr["stroke-width"];
    if (t.absoluteStrokeWidth) {
      let f =
        (Number(d) * Number(e.size ?? e.width ?? yr.width)) /
        Number(t.size ?? t.width ?? yr.width);
      Number.isFinite(f) && (d = f);
    }
    return [
      "svg",
      {
        ...Object.entries(yr).reduce((f, [m, S]) => ((f[o(m)] = S), f), {}),
        ...("color" in t && t.color && { [o("stroke")]: t.color }),
        ...("size" in t &&
          xx(t.size) && { [o("width")]: t.size, [o("height")]: t.size }),
        ...("width" in t && xx(t.width) && { [o("width")]: t.width }),
        ...("height" in t && xx(t.height) && { [o("height")]: t.height }),
        [o("stroke-width")]: d,
        ...(i && { [o("class")]: i }),
        [o("viewBox")]: `0 0 ${l} ${r}`,
        ...(t.hasA11yProp === !1 ? { [o("aria-hidden")]: "true" } : {}),
        ...("attributes" in t && t.attributes),
      },
      e.node.map((f) => {
        let [m, S, x] = f,
          L = t.nonScalingStroke
            ? { [o("vector-effect")]: "non-scaling-stroke", ...S }
            : S;
        return x ? [m, L, x] : [m, L];
      }),
    ];
  }
  function nb(e, t = {}) {
    return sb(e, {
      ...t,
      attributeNames: {
        ...t.attributeNames,
        class: "className",
        "stroke-width": "strokeWidth",
        "stroke-linecap": "strokeLinecap",
        "stroke-linejoin": "strokeLinejoin",
        "vector-effect": "vectorEffect",
      },
    });
  }
  var ib = (e) => {
    if (e == null || typeof e != "object") return !1;
    for (let t in e)
      if (
        Object.prototype.hasOwnProperty.call(e, t) &&
        (t.startsWith("aria-") || t === "role" || t === "title") &&
        e[t] != null
      )
        return !0;
    return !1;
  };
  var ju = le(fe(), 1),
    gR = (0, ju.createContext)({});
  var fb = () => (0, ju.useContext)(gR);
  var db = (0, _n.forwardRef)(
    (
      {
        color: e,
        size: t,
        width: a,
        height: o,
        strokeWidth: l,
        absoluteStrokeWidth: r,
        nonScalingStroke: u,
        className: s = "",
        children: n,
        iconNode: i = [],
        icon: d = { node: i, aliases: [], size: 24 },
        ...c
      },
      f
    ) => {
      let {
          size: m = 24,
          strokeWidth: S = 2,
          absoluteStrokeWidth: x = !1,
          nonScalingStroke: L = !1,
          color: h = "currentColor",
          className: p = "",
        } = fb() ?? {},
        g = ib(c),
        [y, I, b = []] = nb(d, {
          color: e ?? h,
          width: a ?? t ?? m,
          height: o ?? t ?? m,
          strokeWidth: l ?? S,
          absoluteStrokeWidth: r ?? x,
          nonScalingStroke: u ?? L,
          className: Gn(p, s),
          hasA11yProp: g,
          attributes: c,
        });
      return (0, _n.createElement)(y, { ref: f, ...I }, [
        ...b.map(([C, v]) => (0, _n.createElement)(C, v)),
        ...(Array.isArray(n) ? n : [n]),
      ]);
    }
  );
  function Ja(e, t = [], a = []) {
    let o = typeof e == "string" ? lb(e, t, a) : e,
      l = (0, mc.forwardRef)(({ className: r, ...u }, s) =>
        (0, mc.createElement)(db, { ref: s, icon: o, className: r, ...u })
      );
    return o.name && (l.displayName = ub(o.name)), l;
  }
  var cb = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }],
    ],
    aliases: ["check-circle-2"],
  };
  cb.node;
  var Il = Ja(cb);
  var mb = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }],
    ],
    aliases: ["x-circle"],
  };
  mb.node;
  var vl = Ja(mb);
  var pb = {
    name: "info",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 16v-4", key: "1dtifu" }],
      ["path", { d: "M12 8h.01", key: "e9boi3" }],
    ],
  };
  pb.node;
  var Xn = Ja(pb);
  var hb = {
    name: "triangle-exclamation-point",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
          key: "wmoenq",
        },
      ],
      ["path", { d: "M12 9v4", key: "juzpu7" }],
      ["path", { d: "M12 17h.01", key: "p32p05" }],
    ],
    aliases: ["alert-triangle", "triangle-alert"],
  };
  hb.node;
  var Ta = Ja(hb);
  var gb = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
    ],
  };
  gb.node;
  var jn = Ja(gb);
  var Kt = le(Qs()),
    xR = { success: Il, info: Xn, error: vl, warning: Ta },
    Yn,
    Lb = [];
  function LR(e) {
    Yn ? Yn(e) : Lb.push(e);
  }
  var SR = 356,
    pc = 64,
    Lx = 3,
    yR = { type: "spring", stiffness: 380, damping: 34, mass: 1 };
  function Sb({ peek: e = 14, gap: t = 10, corner: a = 20 }) {
    let o = (0, da.useRef)(Lx),
      [l, r] = (0, da.useState)([]),
      u = gx();
    (0, da.useLayoutEffect)(
      () => (
        (Yn = (x) => {
          let L = { ...x, id: o.current++ };
          r((h) => [L, ...h].slice(0, Lx));
        }),
        Lb.splice(0).forEach(Yn),
        () => {
          Yn = void 0;
        }
      ),
      []
    );
    let [s, n] = (0, da.useState)(null),
      [i, d] = (0, da.useState)(!1),
      c = (0, da.useRef)(null),
      f = l.length ? pc + (l.length - 1) * (i ? pc + t : e) : 0,
      m = (x) =>
        i ? { y: -x * (pc + t), scale: 1 } : { y: -x * e, scale: 1 - x * 0.05 },
      S = (x) => {
        s === null &&
          (n(x),
          window.setTimeout(
            () => {
              r((L) => L.filter((h) => h.id !== x)), n(null);
            },
            u ? 0 : 220
          ));
      };
    return (
      (0, da.useEffect)(() => {
        if (!l.length || i || s !== null) return;
        let x = window.setTimeout(() => S(l[l.length - 1].id), 5e3);
        return () => window.clearTimeout(x);
      }, [l, i, s]),
      (0, da.useEffect)(() => {
        l.length || d(!1);
      }, [l.length]),
      (0, Kt.jsx)("div", {
        ref: c,
        className: "tst",
        role: "region",
        "aria-label": "Notifications",
        "data-open": i || void 0,
        style: { width: SR, height: f, "--tst-r": `${a}px` },
        onPointerOver: () => d(!0),
        onPointerOut: (x) => {
          let L = x.relatedTarget;
          (!(L instanceof Node) || !c.current?.contains(L)) && d(!1);
        },
        onFocus: () => d(!0),
        onBlur: (x) => {
          c.current?.contains(x.relatedTarget) || d(!1);
        },
        children: l.map((x, L) => {
          let h = xR[x.kind],
            p = s === x.id,
            g = m(L),
            y = L === 0;
          return (0, Kt.jsxs)(
            hx.div,
            {
              className: "tst-toast",
              "data-kind": x.kind,
              "data-front": y || void 0,
              style: { height: pc, zIndex: Lx - L },
              initial: { y: m(0).y + 24, scale: 1, opacity: 0, x: 0 },
              animate: p
                ? { y: g.y, scale: g.scale, opacity: 0, x: 60 }
                : { y: g.y, scale: g.scale, opacity: 1, x: 0 },
              transition: u
                ? { duration: 0 }
                : p
                ? { duration: 0.22, ease: [0.4, 0, 1, 1] }
                : yR,
              "aria-hidden": !i && !y ? !0 : void 0,
              children: [
                (0, Kt.jsx)("span", {
                  className: "tst-icon",
                  children: (0, Kt.jsx)(h, {
                    size: 18,
                    strokeWidth: 2,
                    "aria-hidden": "true",
                  }),
                }),
                (0, Kt.jsxs)("span", {
                  className: "tst-text",
                  children: [
                    (0, Kt.jsx)("b", { title: x.title, children: x.title }),
                    (0, Kt.jsx)("span", { title: x.body, children: x.body }),
                  ],
                }),
                x.action &&
                  (0, Kt.jsx)("button", {
                    type: "button",
                    className: "tst-act",
                    tabIndex: i || y ? 0 : -1,
                    onClick: () => {
                      S(x.id), x.run?.();
                    },
                    children: x.action,
                  }),
                (0, Kt.jsx)("button", {
                  type: "button",
                  className: "tst-x",
                  "aria-label": `Dismiss ${x.title}`,
                  tabIndex: i || y ? 0 : -1,
                  onClick: () => S(x.id),
                  children: (0, Kt.jsx)(jn, {
                    size: 16,
                    strokeWidth: 2,
                    "aria-hidden": "true",
                  }),
                }),
              ],
            },
            x.id
          );
        }),
      })
    );
  }
  (0, xb.createRoot)(document.getElementById("toast")).render(
    (0, Kt.jsx)(Sb, {})
  );
  return bb(CR);
})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/Icon.mjs:
  (**
   * @license lucide-react v1.92.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/

// Soo op sharing logic
const el = (id) => document.getElementById(id);
const note = el("note");
const login = el("login");
const drop = el("drop");
const picker = el("picker");
const peers = new Map();
const offers = new Map();
const limit = 2_000_000_000;
const memoryLimit = 100 * 1024 * 1024;
const previewLimit = 20 * 1024 * 1024;
const transferWindow = 512 * 1024;
const receiveWindow = 2 * 1024 * 1024;
const textLimit = 1_000_000;
const legacyTextLimit = 12_000;
const textEncoder = new TextEncoder();
const extensions = new Map(
  Object.entries({
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/webp": "webp",
    "image/gif": "gif",
    "image/avif": "avif",
    "image/bmp": "bmp",
    "image/heic": "heic",
    "image/heif": "heif",
    "image/svg+xml": "svg",
    "image/tiff": "tiff",
    "image/x-icon": "ico",
    "video/mp4": "mp4",
    "video/webm": "webm",
    "video/quicktime": "mov",
    "video/x-matroska": "mkv",
    "video/x-msvideo": "avi",
    "video/mpeg": "mpeg",
    "video/ogg": "ogv",
    "video/3gpp": "3gp",
    "video/x-m4v": "m4v",
    "audio/mpeg": "mp3",
    "audio/mp4": "m4a",
    "audio/wav": "wav",
    "audio/ogg": "ogg",
    "audio/flac": "flac",
    "application/pdf": "pdf",
    "application/zip": "zip",
    "application/json": "json",
    "text/plain": "txt",
    "text/csv": "csv",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
      "docx",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "xlsx",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation":
      "pptx",
  })
);

function downloadName(file) {
  const name =
    file.name
      .replace(/[\\/<>:"|?*\u0000-\u001f]/g, "_")
      .trim()
      .replace(/[. ]+$/, "") || "relay-file";
  if (name.lastIndexOf(".") > 0) return name;
  const type =
    typeof file.type === "string"
      ? file.type.toLowerCase().split(";")[0].trim()
      : "";
  return name + "." + (extensions.get(type) || "bin");
}
const imageTypes = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/avif",
  "image/bmp",
]);
const canSaveToDisk = typeof window.showSaveFilePicker === "function";
const previewURLs = new Set();
const adjectives = [
  "Amber",
  "Brisk",
  "Clever",
  "Cosmic",
  "Gentle",
  "Golden",
  "Happy",
  "Indigo",
  "Jolly",
  "Lucky",
  "Mellow",
  "Misty",
  "Nimble",
  "Pixel",
  "Quiet",
  "Rapid",
  "Silver",
  "Sunny",
  "Velvet",
  "Witty",
];
const nouns = [
  "Badger",
  "Comet",
  "Dolphin",
  "Falcon",
  "Fox",
  "Heron",
  "Jaguar",
  "Kestrel",
  "Koala",
  "Lynx",
  "Maple",
  "Otter",
  "Panda",
  "Robin",
  "Sparrow",
  "Tiger",
  "Willow",
  "Wren",
  "Yak",
  "Zephyr",
];
const randomDeviceName = () =>
  adjectives[(Math.random() * adjectives.length) | 0] +
  " " +
  nouns[(Math.random() * nouns.length) | 0];
let deviceName = randomDeviceName();
try {
  deviceName = localStorage.getItem("relay-device-name") || deviceName;
  localStorage.setItem("relay-device-name", deviceName);
} catch {}
let socket;
let uid;
let roomCode;
let revision = 0;
let author = "";
let dirty = false;
let pending;
let timer;
let debounce;
let receiving;

// Adapted for Relay from Bencho One-time code and Toast stack (MIT).
const field = el("roomInput");
function digits() {
  field.value = field.value.replace(/[^0-9]/g, "").slice(0, 6);
  document.querySelectorAll(".otp span").forEach((slot, i) => {
    slot.textContent = field.value[i] || "";
    slot.classList.toggle("active", i === Math.min(5, field.selectionStart));
  });
}
field.oninput = field.onselect = field.onkeyup = field.onclick = digits;
field.onpaste = (event) => {
  event.preventDefault();
  field.value = event.clipboardData
    .getData("text")
    .replace(/[^0-9]/g, "")
    .slice(0, 6);
  digits();
};
function notify(message, kind, detail, retry) {
  const stack = el("toast");
  const host = document.querySelector("dialog[open]") || document.body;
  if (stack.parentNode !== host) host.append(stack);
  const [title, ...rest] = message.split(" Â· ");
  if (!kind) {
    if (
      /^(Could not|Invalid|Offline|Connection (lost|timed out)|Transfer (interrupted|timed out)|Room full|File unavailable|Text sync stalled)/i.test(
        title
      )
    )
      kind = "error";
    else if (
      /^(Sent |Device connected|Transfer complete)| copied$/i.test(title)
    )
      kind = "success";
    else if (
      /^(Limit|Enter |Check |Try |Local discovery|Local room|Allow |No supported)/i.test(
        title
      )
    )
      kind = "warning";
    else kind = "info";
  }
  const body =
    detail ||
    rest.join(" Â· ") ||
    {
      "Device connected": "You can share files and text.",
      "Device disconnected": "The sharing session ended.",
      "Transfer complete": "The file has been received.",
      "Code copied": "Paste it on the other device.",
      "Connection timed out": "Check both devices and try again.",
      "Transfer cancelled": "The download stopped.",
    }[title] ||
    (title.endsWith(" copied") ? "Ready to paste." : "");
  ToastUI.show({
    title,
    body,
    kind,
    action: retry ? "Retry" : undefined,
    run: retry,
  });
}

for (const dialog of document.querySelectorAll("dialog")) {
  dialog.addEventListener("close", () => {
    if (dialog.contains(el("toast"))) document.body.append(el("toast"));
  });
}

function warnBeforeRefresh(event) {
  const sharing = Boolean(socket || peers.size || joining || receiving);
  if (!sharing && !note.value && !offers.size) return;
  const warning = sharing
    ? "Refreshing will disconnect this session and stop active transfers."
    : "Refreshing will clear your unsaved text and selected files.";
  console.warn(warning);
  event.preventDefault();
  event.returnValue = true;
  // A completed navigation discards this page. Only a surviving page needs feedback.
  window.setTimeout(() => {
    if (document.visibilityState === "visible")
      notify("Still here", "info", "You stayed on the sharing page.");
  }, 250);
}

function updateRefreshGuard() {
  const active =
    socket || peers.size || joining || receiving || note.value || offers.size;
  if (active) window.addEventListener("beforeunload", warnBeforeRefresh);
  else window.removeEventListener("beforeunload", warnBeforeRefresh);
}

// Discovery only lists possible devices. Both sides must approve before signaling.
const nearby = new Map();
const devices = document.createElement("button");
devices.id = "nearbyDevices";
devices.hidden = true;
devices.style.cssText =
  "position:absolute;right:3%;font-size:12px;max-width:26%;line-height:1.45";
el("connect").after(devices);
el("local").title = "Nearby Â· Choose a device";
el("local").setAttribute("aria-label", "Nearby sharing");
const panel = document.createElement("dialog");
panel.id = "nearbyPanel";
panel.setAttribute("aria-label", "Nearby devices");
panel.style.cssText =
  "width:min(360px,92vw);padding:22px;background:#252525;color:white;font-size:14px";
const heading = document.createElement("strong");
const hint = document.createElement("p");
hint.style.cssText = "color:#ccc;line-height:1.5";
const rows = document.createElement("div");
const done = document.createElement("button");
done.textContent = "Done";
done.style.cssText =
  "padding:12px 20px;border-radius:30px;background:var(--blue);margin-top:16px";
done.onclick = () => panel.close();
panel.append(heading, hint, rows, done);
document.body.append(panel);
panel.addEventListener("close", () => {
  if (panel.contains(el("toast"))) document.body.append(el("toast"));
});
const tag = (id) => id.slice(0, 6).toUpperCase();
function refreshDevices() {
  devices.hidden = !localMode;
  if (!localMode) return;
  const connected = [...peers.values()].filter(
    (p) => p.channel?.readyState === "open"
  ).length;
  devices.textContent = connected
    ? connected + " connected"
    : nearby.size
    ? "Devices (" + nearby.size + ")"
    : "Nearby";
  heading.textContent = !socket
    ? "Discovery offline"
    : uid
    ? "This device Â· " + tag(uid)
    : "Finding devicesâ€¦";
  hint.textContent = !socket
    ? "Use Locked mode to pair by QR or code."
    : nearby.size
    ? "Match the label on the other screen. Tap Allow on both devices to share your text and file list."
    : "Select Unlocked on both devices. If they use different network addresses, use the QR in Locked mode.";
  rows.replaceChildren();
  for (const [id, item] of nearby) {
    const peer = peers.get(id);
    const row = document.createElement("div");
    row.style.cssText =
      "display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-top:1px solid #404040";
    const label = document.createElement("span");
    label.textContent =
      tag(id) + (item.requested && !item.allowed ? " Â· Request" : "");
    const allow = document.createElement("button");
    allow.style.cssText =
      "background:#383838;padding:10px 15px;border-radius:24px";
    allow.textContent = peer?.failed
      ? "Reconnect"
      : peer?.channel?.readyState === "open"
      ? "Connected"
      : peer
      ? "Pairingâ€¦"
      : item.allowed
      ? "Waitingâ€¦"
      : "Allow";
    allow.disabled = item.allowed && !peer?.failed;
    allow.onclick = () => {
      if (socket?.readyState !== WebSocket.OPEN || !nearby.has(id)) return;
      if (peer?.failed) {
        if (
          !connected ||
          confirm("Reconnect all nearby devices? Active transfers will stop.")
        )
          connect("local");
        return;
      }
      item.allowed = true;
      socket.send(JSON.stringify({ kind: "approve", target: id }));
      refreshDevices();
    };
    row.append(label, allow);
    rows.append(row);
  }
}
devices.onclick = () => {
  refreshDevices();
  panel.showModal();
};
panel.onclick = (event) => {
  if (event.target === panel) panel.close();
};
function discover(id, requested = false) {
  const item = nearby.get(id) || {};
  item.requested ||= requested;
  nearby.set(id, item);
  refreshDevices();
  if (!panel.open && !peers.size) panel.showModal();
  else if (!panel.open && requested)
    notify("Sharing request", "info", "Open Devices to review " + tag(id));
}

let localMode = false;
let retryLocal;
let localWarning = false;

function changeMode(local) {
  if (local === localMode) return;
  if (
    (note.value || offers.size || receiving || peers.size) &&
    !confirm(
      "Switch modes? This disconnects devices and clears the current text and file list."
    )
  )
    return;
  clearTimeout(retryLocal);
  clearRoom();
  if (login.open) login.close();
  field.value = "";
  digits();
  localMode = local;
  localWarning = false;
  document.body.classList.toggle("unlocked", local);
  el("connect").hidden = local;
  el("locked").setAttribute("aria-pressed", String(!local));
  el("local").setAttribute("aria-pressed", String(local));
  devices.hidden = !local;
  if (local) {
    connect("local");
    panel.showModal();
  } else notify("Locked Â· Connect with a code");
}

el("locked").onclick = () => changeMode(false);
el("local").onclick = () => changeMode(true);

function localUnavailable() {
  if (localWarning || !localMode) return;
  localWarning = true;
  notify("Direct connection failed", "warning", "Open Nearby to reconnect.");
}

let joining = false;
function status() {
  updateRefreshGuard();
  const all = [...peers.values()];
  const open = all.filter((p) => p.channel?.readyState === "open");
  const busy = joining || all.some((p) => !p.failed && !open.includes(p));
  if (localMode) {
    refreshDevices();
    el("local").title = "Unlocked Â· " + open.length + " connected";
    if (all.some((peer) => peer.failed)) localUnavailable();
    return;
  }
  if (busy && login.open) login.close();
  const circle = el("connect");
  const label = busy ? "Connecting" : open.length ? "Disconnect" : "Connect";
  if (el("status").textContent !== label) {
    el("status").textContent = label;
    beam(busy);
  }
  circle.classList.toggle("live", !!open.length && !busy);
  circle.title = open
    .map((p) => p.name)
    .filter(Boolean)
    .join(", ");
  if (!busy && !open.length && all.some((p) => p.failed) && socket) {
    setTimeout(() => {
      if (
        !localMode &&
        [...peers.values()].some((p) => p.failed) &&
        ![...peers.values()].some((p) => p.channel?.readyState === "open")
      ) {
        notify("Could not connect. Try again.");
        connect("create");
      }
    }, 0);
  }
}
function count() {
  updateRefreshGuard();
  const ring = el("count");
  ring.setAttribute("aria-valuenow", note.value.length);
  ring.title =
    note.value.length.toLocaleString() + " / " + textLimit.toLocaleString();
  ring.classList.toggle("idle", !note.value.length);
  ring.style.setProperty(
    "--value",
    (100 * note.value.length) / textLimit + "%"
  );
}

function send(peer, message) {
  if (peer.channel?.readyState !== "open") return;
  try {
    peer.channel.send(JSON.stringify(message));
  } catch {
    peer.channel.close();
  }
}

function broadcast(message) {
  peers.forEach((peer) => send(peer, message));
}

function textState() {
  return { kind: "text", revision, author, value: note.value };
}

async function sendText(peer, state) {
  peer.nextText = state;
  if (peer.sendingText) return;
  if (!peer.chunkedText) {
    const legacy = JSON.stringify(state);
    const max = peer.pc.sctp?.maxMessageSize || 65536;
    if (
      state.value.length <= legacyTextLimit &&
      textEncoder.encode(legacy).length <= max
    ) {
      send(peer, state);
    }
    return;
  }
  peer.sendingText = true;
  try {
    while (peer.nextText && peer.channel?.readyState === "open") {
      const { revision, author, value } = peer.nextText;
      peer.nextText = null;
      if (!author) continue;
      const max = peer.pc.sctp?.maxMessageSize || 65536;
      // JSON may escape a UTF-16 code unit as six ASCII bytes.
      const partSize = Math.max(1, Math.min(2000, Math.floor((max - 256) / 6)));
      for (
        let offset = 0;
        offset < value.length || offset === 0;
        offset += partSize
      ) {
        const deadline = performance.now() + 45_000;
        while (
          peer.channel.readyState === "open" &&
          peer.channel.bufferedAmount > transferWindow
        ) {
          if (performance.now() > deadline)
            throw new Error("Text sync timed out");
          await new Promise((resolve) => setTimeout(resolve, 20));
        }
        if (peer.nextText || peer.channel.readyState !== "open") break;
        send(peer, {
          kind: "text-part",
          author,
          revision,
          offset,
          length: value.length,
          value: value.slice(offset, offset + partSize),
        });
      }
    }
  } catch {
    if (peers.has(peer.id))
      notify("Text sync stalled. Reconnect to sync again.");
  } finally {
    peer.sendingText = false;
  }
}

function receiveTextPart(peer, part) {
  if (
    !validTextVersion(part) ||
    !Number.isInteger(part.offset) ||
    !Number.isInteger(part.length) ||
    part.length < 0 ||
    part.length > textLimit ||
    typeof part.value !== "string" ||
    part.value.length > 2000 ||
    (!part.value && part.length !== 0)
  )
    return;
  if (part.offset === 0) {
    peer.incomingText = {
      author: part.author,
      revision: part.revision,
      length: part.length,
      received: 0,
      parts: [],
    };
  }
  const incoming = peer.incomingText;
  if (
    !incoming ||
    part.revision !== incoming.revision ||
    part.author !== incoming.author ||
    part.length !== incoming.length ||
    part.offset !== incoming.received ||
    incoming.received + part.value.length > incoming.length
  )
    return;
  incoming.parts.push(part.value);
  incoming.received += part.value.length;
  if (incoming.received === incoming.length) {
    peer.incomingText = null;
    receiveText({
      revision: incoming.revision,
      author: incoming.author,
      value: incoming.parts.join(""),
    });
  }
}

function validTextVersion(message) {
  return (
    typeof message.author === "string" &&
    /^[a-f0-9]{24}$/.test(message.author) &&
    Number.isSafeInteger(message.revision) &&
    message.revision > 0 &&
    message.revision < Number.MAX_SAFE_INTEGER
  );
}

function receiveText(message) {
  if (!validTextVersion(message) || !newer(message, pending || textState()))
    return;
  if (dirty && note.value !== message.value) {
    clearTimeout(debounce);
    pending = message;
    el("conflict").hidden = false;
  } else {
    apply(message);
  }
}

function publish() {
  clearTimeout(debounce);
  revision = Math.max(revision, pending?.revision || 0) + 1;
  author = uid;
  dirty = false;
  pending = null;
  el("conflict").hidden = true;
  const state = textState();
  peers.forEach((peer) => sendText(peer, state));
}

function apply(message) {
  clearTimeout(debounce);
  dirty = false;
  pending = null;
  el("conflict").hidden = true;
  note.value = message.value;
  revision = message.revision;
  author = message.author;
  count();
}

function newer(a, b) {
  return (
    a.revision > b.revision ||
    (a.revision === b.revision && a.author > b.author)
  );
}

note.oninput = () => {
  dirty = true;
  count();
  clearTimeout(debounce);
  if (uid && !pending) debounce = setTimeout(publish, 300);
};

el("keep").onclick = publish;
el("load").onclick = () => apply(pending);
if (el("clear"))
  el("clear").onclick = () => {
    if (confirm("Clear text for everyone connected?")) {
      note.value = "";
      count();
      publish();
    }
  };

function list() {
  return {
    kind: "files",
    files: [...offers].map(([id, file]) => ({
      id,
      name: downloadName(file),
      size: file.size,
      type: file.type,
    })),
  };
}

function render() {
  updateRefreshGuard();
  const box = el("files");
  box.replaceChildren();
  for (const url of previewURLs) URL.revokeObjectURL(url);
  previewURLs.clear();

  function row(peer, file) {
    if (peer?.hiddenFiles?.has(file.id)) return;
    const item = document.createElement("div");
    item.className = "file" + (peer ? "" : " local");
    item.fileId = file.id;
    item.source = peer;
    const image = imageTypes.has(file.type) && file.size <= previewLimit;
    const thumb = document.createElement(image ? "button" : "span");
    thumb.className = "thumb";
    thumb.innerHTML = icons[image ? "image" : "file"];
    if (image && peer) {
      thumb.title = "Preview image";
      thumb.onclick = () => startTransfer(peer, file, true);
    } else if (image) {
      const blob = offers.get(file.id);
      const img = new Image();
      img.src = URL.createObjectURL(blob);
      previewURLs.add(img.src);
      img.alt = "";
      thumb.replaceChildren(img);
      thumb.title = "Copy image";
      thumb.onclick = () => copyImage(() => toPNG(blob));
    }
    const name = document.createElement("strong");
    name.textContent = file.name;
    name.title =
      file.name +
      " Â· " +
      Math.ceil(file.size / 1024) +
      " KB Â· " +
      (peer?.name || deviceName);
    const stop = document.createElement("button");
    stop.className = "stop";
    stop.innerHTML = icons.stop;
    stop.title = peer ? "Cancel transfer or dismiss" : "Stop sharing";
    stop.onclick = () => {
      if (peer && receiving?.peer === peer && receiving.file.id === file.id)
        return abortTransfer("Transfer cancelled");
      if (peer) (peer.hiddenFiles ??= new Set()).add(file.id);
      else {
        offers.delete(file.id);
        for (const other of peers.values()) {
          if (other.sending?.id === file.id) other.sending.wake?.();
        }
        broadcast(list());
      }
      render();
    };
    item.append(thumb, name, stop);
    if (peer) {
      const save = document.createElement("button");
      save.innerHTML = icons.download;
      save.title = "Download";
      save.onclick = () => startTransfer(peer, file);
      item.append(save);
    }
    item.append(document.createElement("i"));
    box.append(item);
  }
  list().files.forEach((file) => row(null, file));
  peers.forEach((peer) => peer.files.forEach((file) => row(peer, file)));
  updateSendProgress();
}
let sendProgressFrame;
function updateSendProgress() {
  if (sendProgressFrame !== undefined) return;
  sendProgressFrame = requestAnimationFrame(() => {
    sendProgressFrame = undefined;
    const outgoing = new Map();
    for (const peer of peers.values()) {
      const t = peer.sending;
      if (!t || t.cancelled) continue;
      const fraction =
        (t.token === null ? t.sent : t.acknowledged) / Math.max(1, t.size);
      outgoing.set(t.id, Math.min(outgoing.get(t.id) ?? 1, fraction));
    }
    for (const row of el("files").children) {
      const active =
        row.source &&
        receiving?.peer === row.source &&
        receiving.file.id === row.fileId;
      const fraction = row.source
        ? active
          ? receiving.bytes / Math.max(1, receiving.file.size)
          : 0
        : outgoing.get(row.fileId) || 0;
      row.lastElementChild.style.width = 100 * fraction + "%";
      row.title = fraction ? Math.floor(100 * fraction) + "%" : "";
    }
  });
}
function updateTransfer() {
  if (!receiving) return;
  clearTimeout(receiving.timeout);
  receiving.timeout = setTimeout(
    () => abortTransfer("Transfer timed out"),
    45000
  );
  updateSendProgress();
}

async function startTransfer(peer, file, preview = false) {
  if (receiving) return notify("Finish the current transfer first");
  const large = file.size > memoryLimit;
  if (large && !canSaveToDisk)
    return notify("This browser cannot save large files directly");
  if (large && !peer.diskProtocol)
    return notify("Ask the sender to refresh sooop first");
  const token = peer.diskProtocol
    ? crypto.getRandomValues(new Uint32Array(1))[0]
    : null;
  const transfer = {
    peer,
    file,
    preview,
    token,
    bytes: 0,
    queued: 0,
    writes: Promise.resolve(),
  };
  receiving = transfer;
  try {
    if (large) {
      const name = downloadName(file);
      const extension = name.slice(name.lastIndexOf(".") + 1);
      const options = { suggestedName: name };
      if (/^[a-z0-9]{1,15}$/i.test(extension)) {
        options.types = [
          { accept: { "application/octet-stream": ["." + extension] } },
        ];
      }
      const handle = await window.showSaveFilePicker(options);
      if (receiving !== transfer) return;
      transfer.writer = await handle.createWritable();
      if (receiving !== transfer) return await transfer.writer.abort();
    } else {
      transfer.parts = [];
    }
    if (peer.channel?.readyState !== "open") throw new Error("Disconnected");
    transfer.started = true;
    updateTransfer();
    send(peer, { kind: "get", id: file.id, token });
  } catch (error) {
    if (receiving === transfer)
      abortTransfer(
        error.name === "AbortError" ? "" : "Could not start the transfer"
      );
  }
}

function abortTransfer(message) {
  const transfer = receiving;
  receiving = undefined;
  updateSendProgress();
  if (transfer) {
    clearTimeout(transfer.timeout);
    if (transfer.writer && !transfer.committing)
      transfer.writer.abort().catch(() => {});
    if (transfer.token !== null && transfer.started && !transfer.committing) {
      send(transfer.peer, { kind: "cancel-file", token: transfer.token });
    }
  }
  if (message) notify(message);
}

function waitForCapacity(channel, transfer, next) {
  function ready() {
    return (
      channel.bufferedAmount <= transferWindow &&
      (transfer.token === null ||
        next - transfer.acknowledged <= transfer.windowBytes)
    );
  }
  if (ready()) return;
  return new Promise((resolve, reject) => {
    function finish(error) {
      clearTimeout(timeout);
      channel.removeEventListener("bufferedamountlow", check);
      channel.removeEventListener("close", check);
      transfer.wake = undefined;
      if (error) reject(error);
      else resolve();
    }
    function check() {
      if (
        channel.readyState !== "open" ||
        transfer.cancelled ||
        !offers.has(transfer.id)
      ) {
        finish(new Error("Transfer stopped"));
      } else if (ready()) finish();
    }
    const timeout = setTimeout(
      () => finish(new Error("Transfer timed out")),
      45000
    );
    transfer.wake = check;
    channel.addEventListener("bufferedamountlow", check);
    channel.addEventListener("close", check);
    check();
  });
}

async function transmit(peer, id, requestedToken) {
  const token =
    Number.isInteger(requestedToken) &&
    requestedToken >= 0 &&
    requestedToken <= 0xffffffff
      ? requestedToken
      : null;
  const file = offers.get(id);
  const channel = peer.channel;
  if (!file || peer.sending || (file.size > memoryLimit && token === null)) {
    return send(peer, { kind: "abort", id, token });
  }
  const transfer = {
    id,
    token,
    windowBytes: peer.windowBytes || transferWindow,
    name: downloadName(file),
    size: file.size,
    acknowledged: 0,
    sent: 0,
    cancelled: false,
  };
  peer.sending = transfer;
  updateSendProgress();
  try {
    // Keep disk reads bounded independently of the negotiated receive window.
    const messageLimit = peer.pc.sctp?.maxMessageSize || 65536;
    const chunkSize = Math.min(32768, messageLimit - 4);
    if (chunkSize <= 0) throw new Error("Unsupported message size");
    let block;
    let start = 0;
    for (let offset = 0; offset < file.size; offset += chunkSize) {
      const next = Math.min(offset + chunkSize, file.size);
      if (!block || next > start + block.byteLength) {
        start = offset;
        block = await file.slice(start, start + transferWindow).arrayBuffer();
      }
      const waiting = waitForCapacity(channel, transfer, next);
      if (waiting) await waiting;
      if (
        transfer.cancelled ||
        !offers.has(id) ||
        channel.readyState !== "open"
      )
        throw new Error("Transfer stopped");
      const chunk = new Uint8Array(block, offset - start, next - offset);
      if (token === null) {
        channel.send(chunk);
      } else {
        const packet = new Uint8Array(4 + chunk.byteLength);
        new DataView(packet.buffer).setUint32(0, token);
        packet.set(chunk, 4);
        channel.send(packet);
      }
      transfer.sent = next;
      if (token === null) updateSendProgress();
    }
    transfer.awaitingSave = true;
    send(peer, { kind: "end", id, token });
    if (peer.saveReceipt && token !== null) {
      const deadline = performance.now() + 45_000;
      while (
        !transfer.saved &&
        !transfer.cancelled &&
        channel.readyState === "open" &&
        performance.now() < deadline
      ) {
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
      if (!transfer.saved) throw new Error("Save not confirmed");
      notify("File sent", "success", transfer.name);
    }
  } catch {
    send(peer, { kind: "abort", id, token });
    notify("Could not finish sending " + transfer.name);
  } finally {
    peer.sending = null;
    updateSendProgress();
  }
}

function receiveChunk(transfer, data) {
  if (
    !transfer.started ||
    transfer.committing ||
    !(data instanceof ArrayBuffer)
  )
    return;
  let chunk = new Uint8Array(data);
  if (transfer.token !== null) {
    if (
      data.byteLength <= 4 ||
      new DataView(data).getUint32(0) !== transfer.token
    )
      return;
    chunk = chunk.subarray(4);
  }
  if (!transfer.writer) {
    transfer.bytes += chunk.byteLength;
    if (transfer.bytes > transfer.file.size)
      return abortTransfer("Invalid transfer size");
    transfer.parts.push(chunk);
    const report =
      transfer.bytes === transfer.file.size ||
      transfer.bytes - (transfer.lastReport || 0) >= 131072;
    if (report) transfer.lastReport = transfer.bytes;
    if (transfer.token !== null && report) {
      send(transfer.peer, {
        kind: "file-progress",
        token: transfer.token,
        bytes: transfer.bytes,
      });
    }
    return updateTransfer();
  }

  transfer.queued += chunk.byteLength;
  if (
    transfer.queued > receiveWindow ||
    transfer.bytes + transfer.queued > transfer.file.size
  ) {
    return abortTransfer("Invalid transfer size");
  }
  // Group small packets into fewer disk writes, flushing the last partial block.
  transfer.batch ||= [];
  transfer.batch.push(chunk);
  transfer.batchSize = (transfer.batchSize || 0) + chunk.byteLength;
  if (
    transfer.batchSize < 131072 &&
    transfer.bytes + transfer.queued < transfer.file.size
  )
    return;
  const block = new Blob(transfer.batch);
  transfer.batch = [];
  transfer.batchSize = 0;
  transfer.writes = transfer.writes
    .then(async () => {
      if (receiving !== transfer) return;
      await transfer.writer.write(block);
      if (receiving !== transfer) return;
      transfer.queued -= block.size;
      transfer.bytes += block.size;
      send(transfer.peer, {
        kind: "file-progress",
        token: transfer.token,
        bytes: transfer.bytes,
      });
      updateTransfer();
    })
    .catch(() => {
      if (receiving === transfer) abortTransfer("Could not write to disk");
    });
}

async function finishTransfer(transfer) {
  await transfer.writes;
  if (receiving !== transfer) return;
  if (transfer.bytes !== transfer.file.size)
    return abortTransfer("Transfer interrupted");
  clearTimeout(transfer.timeout);
  transfer.committing = true;
  try {
    if (transfer.writer) {
      await transfer.writer.close();
    } else {
      const blob = new Blob(transfer.parts, {
        type: transfer.file.type || "application/octet-stream",
      });
      if (transfer.preview) {
        showImagePreview(blob, transfer.file.name);
      } else {
        const anchor = document.createElement("a");
        anchor.href = URL.createObjectURL(blob);
        anchor.download = downloadName(transfer.file);
        anchor.click();
        setTimeout(() => URL.revokeObjectURL(anchor.href), 15000);
      }
    }
    if (transfer.token !== null)
      send(transfer.peer, { kind: "file-saved", token: transfer.token });
    if (receiving === transfer)
      abortTransfer(transfer.preview ? "" : "Transfer complete");
  } catch {
    if (receiving === transfer) {
      transfer.committing = false;
      abortTransfer("Could not save the file");
    }
  }
}

function receive(peer, data) {
  const transfer = receiving;
  if (typeof data !== "string") {
    if (transfer?.peer === peer) receiveChunk(transfer, data);
    return;
  }

  let message;
  try {
    message = JSON.parse(data);
  } catch {
    return;
  }
  if (!message || typeof message !== "object") return;
  if (message.kind === "file-capabilities" && message.disk === 1) {
    peer.diskProtocol = true;
    peer.windowBytes =
      message.receiveWindow === receiveWindow ? receiveWindow : transferWindow;
    peer.saveReceipt = message.saveReceipt === true;
    if (message.chunkedText === true && !peer.chunkedText) {
      peer.chunkedText = true;
      if (!dirty) sendText(peer, textState());
    }
  }
  const sending = peer.sending;
  if (sending && sending.token !== null && message.token === sending.token) {
    if (message.kind === "cancel-file") {
      sending.cancelled = true;
      sending.wake?.();
    }
    if (message.kind === "file-saved" && sending.awaitingSave)
      sending.saved = true;
    if (
      message.kind === "file-progress" &&
      Number.isInteger(message.bytes) &&
      message.bytes > sending.acknowledged &&
      message.bytes <= sending.sent
    ) {
      sending.acknowledged = message.bytes;
      sending.wake?.();
      updateSendProgress();
    }
  }
  if (
    message.kind === "hello" &&
    typeof message.name === "string" &&
    message.name.length <= 32
  ) {
    peer.name = message.name;
    status();
    render();
  }
  if (message.kind === "text-part") receiveTextPart(peer, message);
  if (
    message.kind === "text" &&
    typeof message.value === "string" &&
    message.value.length <= legacyTextLimit
  )
    receiveText(message);

  if (message.kind === "files" && Array.isArray(message.files)) {
    peer.files = message.files
      .slice(0, 100)
      .filter(
        (file) =>
          file &&
          typeof file.id === "string" &&
          typeof file.name === "string" &&
          Number.isInteger(file.size) &&
          file.size >= 0 &&
          file.size <= limit
      );
    render();
  }
  if (message.kind === "get") transmit(peer, message.id, message.token);
  if (
    transfer?.peer !== peer ||
    message.id !== transfer.file.id ||
    (message.token ?? null) !== transfer.token ||
    !transfer.started ||
    transfer.committing
  )
    return;
  if (message.kind === "abort")
    return abortTransfer("File unavailable or sender busy");
  if (message.kind === "end") finishTransfer(transfer);
}

function disconnect(id) {
  const peer = peers.get(id);
  if (!peer) return;
  peers.delete(id);
  if (peer.sending) {
    peer.sending.cancelled = true;
    peer.sending.wake?.();
  }
  updateSendProgress();
  clearTimeout(peer.timeout);
  peer.pc.close();
  if (receiving?.peer === peer) abortTransfer("Sender disconnected");
  render();
  status();
}

function attach(peer, channel) {
  peer.channel = channel;
  channel.bufferedAmountLowThreshold = transferWindow;
  channel.binaryType = "arraybuffer";
  channel.onopen = () => {
    if (peers.get(peer.id) !== peer) return;
    clearTimeout(peer.timeout);
    peer.failed = false;
    if (login.open) login.close();
    if (panel.open) panel.close();
    notify("Device connected");
    if (!dirty) sendText(peer, textState());
    send(peer, { kind: "hello", name: deviceName });
    send(peer, {
      kind: "file-capabilities",
      disk: 1,
      receiveWindow,
      chunkedText: true,
      saveReceipt: true,
    });
    send(peer, list());
    status();
  };
  channel.onmessage = (event) => {
    if (peers.get(peer.id) === peer) receive(peer, event.data);
  };
  channel.onclose = () => {
    if (peers.get(peer.id) !== peer) return;
    peer.failed = true;
    peer.files = [];
    if (receiving?.peer === peer) abortTransfer("Transfer interrupted");
    status();
    render();
  };
}

let turnServer;
function createPeer(id) {
  const pc = new RTCPeerConnection({
    iceServers: [
      { urls: "stun:stun.l.google.com:19302" },
      ...(turnServer ? [turnServer] : []),
    ],
  });
  const peer = { id, pc, files: [], pendingIce: [] };
  if (localMode) {
    pc.onicecandidate = (event) => {
      if (
        !event.candidate ||
        peers.get(id) !== peer ||
        socket?.readyState !== WebSocket.OPEN
      )
        return;
      const candidate = event.candidate.candidate;
      if (peer.signaled)
        socket.send(JSON.stringify({ kind: "ice", target: id, candidate }));
      else peer.pendingIce.push(candidate);
    };
  }
  clearTimeout(timer);
  joining = false;
  peers.set(id, peer);
  status();
  peer.timeout = setTimeout(() => {
    peer.failed = true;
    status();
  }, 20000);
  return peer;
}

function signalDescription(peer, kind) {
  if (peers.get(peer.id) !== peer || socket?.readyState !== WebSocket.OPEN)
    return;
  const sdp = peer.pc.localDescription.sdp;
  socket.send(JSON.stringify({ kind, target: peer.id, sdp }));
  peer.signaled = true;
  for (const candidate of peer.pendingIce) {
    if (!sdp.includes(candidate))
      socket.send(JSON.stringify({ kind: "ice", target: peer.id, candidate }));
  }
  peer.pendingIce.length = 0;
}

async function makeOffer(id) {
  if (peers.has(id) || !socket || socket.readyState !== WebSocket.OPEN) return;
  const peer = createPeer(id);
  try {
    attach(peer, peer.pc.createDataChannel("relay"));
    await peer.pc.setLocalDescription(await peer.pc.createOffer());
    if (!localMode) await waitForIce(peer.pc);
    signalDescription(peer, "offer");
  } catch {
    peer.failed = true;
    status();
  }
}

function waitForIce(pc) {
  if (pc.iceGatheringState === "complete") return Promise.resolve();
  return new Promise((resolve) => {
    function finish() {
      clearTimeout(timeout);
      pc.removeEventListener("icegatheringstatechange", check);
      resolve();
    }
    function check() {
      if (pc.iceGatheringState === "complete") finish();
    }
    const timeout = setTimeout(finish, 4500);
    pc.addEventListener("icegatheringstatechange", check);
    check();
  });
}

async function answerOffer(id, sdp) {
  const peer = createPeer(id);
  try {
    peer.pc.ondatachannel = (event) => attach(peer, event.channel);
    await peer.pc.setRemoteDescription({ type: "offer", sdp });
    await peer.pc.setLocalDescription(await peer.pc.createAnswer());
    if (!localMode) await waitForIce(peer.pc);
    if (peers.get(id) === peer && socket?.readyState === WebSocket.OPEN) {
      signalDescription(peer, "answer");
    }
  } catch {
    peer.failed = true;
    status();
  }
}

function clearRoom(preserve = false) {
  if (el("imageDialog").open) el("imageDialog").close();
  clearTimeout(debounce);
  clearTimeout(timer);
  turnServer = undefined;
  nearby.clear();
  socket?.close();
  socket = undefined;
  uid = undefined;
  for (const id of [...peers.keys()]) disconnect(id);
  if (!preserve) {
    offers.clear();
    note.value = "";
  }
  dirty = !!note.value;
  author = "";
  revision = 0;
  pending = undefined;
  roomCode = undefined;
  joining = false;
  el("conflict").hidden = true;
  picker.value = "";
  el("copyCode").textContent = "â€¢â€¢â€¢â€¢â€¢â€¢";
  el("share").textContent = "";
  el("qr").getContext("2d").clearRect(0, 0, 800, 800);
  el("copyCode").disabled = el("copyQR").disabled = el("share").disabled = true;
  count();
  render();
  status();
}

function connect(action, code) {
  clearRoom(true);
  joining = action === "join";
  if (joining)
    timer = setTimeout(() => {
      clearRoom(true);
      notify("Connection timed out");
    }, 25000);
  status();
  const ws = new WebSocket(
    (location.protocol === "https:" ? "wss://" : "ws://") +
      location.host +
      "/live"
  );
  socket = ws;
  updateRefreshGuard();
  ws.onopen = () => ws.send(JSON.stringify({ action, code, version: 2 }));
  // Process descriptions before the candidates that follow them.
  let processing = Promise.resolve();
  ws.onmessage = (event) => {
    processing = processing
      .then(() => handleSignal(event))
      .catch(() => {
        if (socket === ws)
          notify("Pairing interrupted", "warning", "Disconnect and try again.");
      });
  };
  async function handleSignal(event) {
    if (ws !== socket) return;
    const message = JSON.parse(event.data);
    if (message.kind === "iceConfig") {
      const { urls, username, credential } = message;
      turnServer = { urls, username, credential };
      return;
    }
    if (message.kind === "local_unavailable") localUnavailable();
    if (message.kind === "welcome") {
      if (localMode && !Array.isArray(message.nearby)) {
        ws.close();
        notify("Server update required");
        return;
      }
      uid = message.uid;
      roomCode = message.code;
      if (localMode) for (const id of message.nearby) discover(id);
      if (roomCode) showCode();
      if (dirty) publish();
      if (!localMode)
        for (const id of message.others) if (uid < id) makeOffer(id);
      status();
    }
    if (localMode) {
      const id = message.uid;
      if (message.kind === "nearby" || message.kind === "request")
        return discover(id, message.kind === "request");
      if (message.kind === "left") {
        nearby.delete(id);
        disconnect(id);
        refreshDevices();
        return;
      }
      if (!nearby.get(id)?.allowed) return;
      if (message.kind === "paired") return makeOffer(id);
      if (message.kind === "ice") {
        const peer = peers.get(id);
        if (peer?.pc.remoteDescription) {
          await peer.pc
            .addIceCandidate({ candidate: message.candidate, sdpMLineIndex: 0 })
            .catch(() => {});
        }
        return;
      }
    }
    if (message.kind === "joined" && uid < message.uid) makeOffer(message.uid);
    if (message.kind === "offer" && !peers.has(message.uid))
      return answerOffer(message.uid, message.sdp);
    if (message.kind === "answer") {
      const peer = peers.get(message.uid);
      if (peer)
        await peer.pc.setRemoteDescription({
          type: "answer",
          sdp: message.sdp,
        });
    }
    if (message.kind === "left") {
      disconnect(message.uid);
      if (!localMode && !peers.size && !login.open) clearRoom(true);
    }
    if (message.kind === "room_closed") {
      clearRoom();
      notify("Device disconnected");
    }
  }
  ws.onclose = (event) => {
    if (ws !== socket) return;
    clearRoom(true);
    if (action === "local") {
      if ([4408, 4410, 4401].includes(event.code)) {
        hint.textContent =
          event.code === 4408
            ? "This group is full."
            : "Network address unavailable. Use Locked mode.";
        notify(
          event.code === 4408
            ? "Local room full. Use Locked mode."
            : "Local discovery unavailable. Use Locked mode."
        );
        return;
      }
      notify("Local connection lost. Reconnectingâ€¦");
      retryLocal = setTimeout(() => {
        if (localMode && !socket) connect("local");
      }, 5000);
      return;
    }
    if (action === "join") {
      openDialog(true);
      notify(
        {
          4401: "Check the code and try again",
          4429: "Try again in a minute",
          4408: "Room full",
        }[event.code] || "Connection lost"
      );
      connect("create");
    } else {
      notify("Connection lost", "error", "Try connecting again.", () => {
        if (!localMode && !socket && !peers.size) {
          connect("create");
          openDialog(false);
        }
      });
    }
  };
}
function showCode() {
  const url = new URL("/", location.origin);
  url.searchParams.set("code", roomCode);
  el("copyCode").replaceChildren(
    ...[...roomCode].map((d) =>
      Object.assign(document.createElement("span"), { textContent: d })
    )
  );
  el("share").textContent = url.host + url.pathname + url.search;
  el("share").value = url.href;
  el("share").classList.toggle("long", el("share").textContent.length > 24);
  el("copyCode").disabled = el("share").disabled = false;
  QR.toCanvas(el("qr"), url.href, { width: 528, margin: 0 }, (err) => {
    el("copyQR").disabled = !!err;
  });
}
function openDialog(receive) {
  login.classList.toggle("receive", receive);
  el("incoming").hidden = !receive;
  el("outgoing").hidden = receive;
  el("host").setAttribute("aria-pressed", !receive);
  el("join").setAttribute("aria-pressed", receive);
  if (!login.open) login.showModal();
  if (receive) {
    field.focus();
    field.select();
    digits();
  }
}
el("host").onclick = () => {
  if (!socket) connect("create");
  openDialog(false);
};
el("join").onclick = () => openDialog(true);
el("connect").onclick = () => {
  if (joining || peers.size) {
    clearRoom();
    return;
  }
  if (!socket) connect("create");
  openDialog(false);
};
login.onclick = (e) => {
  if (e.target === login) login.close();
};
login.querySelector("form").onsubmit = (e) => {
  e.preventDefault();
  if (!el("incoming").hidden) {
    if (field.value.length !== 6) return notify("Enter all six digits");
    if (field.value === roomCode)
      return notify("Enter the other deviceâ€™s code");
    connect("join", field.value);
    field.value = "";
    digits();
  }
  login.close();
};
function canvasPNG(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Image unavailable"))),
      "image/png"
    );
  });
}

async function toPNG(blob) {
  if (blob.type === "image/png") return blob;
  const bitmap = await createImageBitmap(blob);
  try {
    if (bitmap.width * bitmap.height > 40_000_000)
      throw new Error("Image too large");
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    canvas.getContext("2d").drawImage(bitmap, 0, 0);
    return await canvasPNG(canvas);
  } finally {
    bitmap.close();
  }
}

async function copyImage(makePNG, success = "Image copied") {
  try {
    if (!navigator.clipboard?.write || !window.ClipboardItem)
      throw new Error("Clipboard unavailable");
    const png = makePNG();
    // Start the clipboard write in the click, before asynchronous conversion.
    await navigator.clipboard.write([new ClipboardItem({ "image/png": png })]);
    notify(success);
  } catch {
    notify(
      "Could not copy the image. Check your browser clipboard permissions."
    );
  }
}

const imageDialog = el("imageDialog");
let imageURL;
function showImagePreview(blob, name) {
  if (imageURL) URL.revokeObjectURL(imageURL);
  imageURL = URL.createObjectURL(blob);
  el("imageTitle").textContent = name;
  el("imageFull").src = imageURL;
  el("copyPreview").onclick = () => copyImage(() => toPNG(blob));
  if (!imageDialog.open) imageDialog.showModal();
}
el("closeImage").onclick = () => imageDialog.close();
imageDialog.addEventListener("close", () => {
  if (imageDialog.open) return;
  URL.revokeObjectURL(imageURL);
  imageURL = undefined;
  el("imageFull").removeAttribute("src");
  el("copyPreview").onclick = null;
});
el("copyCode").onclick = async () => {
  try {
    await navigator.clipboard.writeText(roomCode);
    notify("Code copied");
  } catch {
    notify("Could not copy the code. Select it to copy manually.");
  }
};
el("copyQR").onclick = () =>
  copyImage(() => canvasPNG(el("qr")), "QR image copied");

el("share").onclick = async () => {
  try {
    await navigator.clipboard.writeText(el("share").value);
    notify("Invite link copied");
  } catch {
    getSelection().selectAllChildren(el("share"));
    notify("Select the link and copy it");
  }
};

function pasteFiles(files) {
  const transferable = [...files].filter(
    (file) => file && file.size > 0 && file.type
  );
  if (!transferable.length) return false;
  upload(transferable);
  return true;
}

document.addEventListener("paste", (event) => {
  if (login.open) return;
  const files = [...(event.clipboardData?.items || [])]
    .filter((item) => item.kind === "file")
    .map((item) => item.getAsFile())
    .filter(Boolean);
  if (files.length) {
    event.preventDefault();
    pasteFiles(files);
  }
});

if (el("paste"))
  el("paste").onclick = async () => {
    if (!navigator.clipboard?.read)
      return notify("Use Ctrl+V here or choose a file");
    try {
      const items = await navigator.clipboard.read();
      const files = [];
      for (const item of items) {
        for (const type of item.types) {
          if (
            type.startsWith("image/") ||
            type.startsWith("video/") ||
            type === "application/pdf" ||
            type === "application/octet-stream"
          ) {
            const blob = await item.getType(type);
            files.push(
              new File(
                [blob],
                "clipboard-" +
                  Date.now() +
                  "." +
                  (extensions.get(type) || "bin"),
                { type }
              )
            );
          }
        }
      }
      if (!pasteFiles(files))
        notify("No supported file was available. Try Ctrl+V or choose a file.");
    } catch {
      notify("Allow clipboard access, then try again or choose a file.");
    }
  };

for (const id of ["copy", "paste", "clear", "closeImage"])
  if (el(id)) el(id).innerHTML = icons[id];
if (el("copy"))
  el("copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText(note.value);
      notify("Text copied");
    } catch {
      note.select();
      notify("Select the text and copy it");
    }
  };

drop.onclick = () => picker.click();
picker.onchange = () => upload(picker.files);
document.ondragover = (event) => {
  event.preventDefault();
  drop.classList.add("over");
};
document.ondragleave = () => drop.classList.remove("over");
document.ondrop = (event) => {
  event.preventDefault();
  drop.classList.remove("over");
  upload(event.dataTransfer.files);
};

function upload(files) {
  const added = [];
  if (login.open) return;
  for (const file of files) {
    if (file.size > limit || offers.size >= 100) {
      notify("Limit: 2 GB per file, 100 files");
      continue;
    }
    offers.set(crypto.randomUUID(), file);
    added.push(file.name);
  }
  if (added.length) {
    const label = added.length === 1 ? added[0] : added.length + " files";
    notify(label, "success", "Ready to share.");
  }
  picker.value = "";
  render();
  broadcast(list());
}

const queryCode = new URLSearchParams(location.search).get("code");
if (queryCode && /^\d{6}$/.test(queryCode)) {
  el("roomInput").value = queryCode;
  digits();
  history.replaceState(null, "", "/");
  openDialog(true);
}
count();
