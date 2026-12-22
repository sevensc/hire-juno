(() => {
  var __defProp = Object.defineProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // node_modules/preact/dist/preact.module.js
  var n;
  var l;
  var u;
  var t;
  var i;
  var r;
  var o;
  var e;
  var f;
  var c;
  var a;
  var s;
  var h;
  var p;
  var v;
  var y;
  var d = {};
  var w = [];
  var _ = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;
  var g = Array.isArray;
  function m(n3, l3) {
    for (var u3 in l3) n3[u3] = l3[u3];
    return n3;
  }
  function b(n3) {
    n3 && n3.parentNode && n3.parentNode.removeChild(n3);
  }
  function k(l3, u3, t4) {
    var i3, r3, o3, e3 = {};
    for (o3 in u3) "key" == o3 ? i3 = u3[o3] : "ref" == o3 ? r3 = u3[o3] : e3[o3] = u3[o3];
    if (arguments.length > 2 && (e3.children = arguments.length > 3 ? n.call(arguments, 2) : t4), "function" == typeof l3 && null != l3.defaultProps) for (o3 in l3.defaultProps) void 0 === e3[o3] && (e3[o3] = l3.defaultProps[o3]);
    return x(l3, e3, i3, r3, null);
  }
  function x(n3, t4, i3, r3, o3) {
    var e3 = { type: n3, props: t4, key: i3, ref: r3, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: null == o3 ? ++u : o3, __i: -1, __u: 0 };
    return null == o3 && null != l.vnode && l.vnode(e3), e3;
  }
  function S(n3) {
    return n3.children;
  }
  function C(n3, l3) {
    this.props = n3, this.context = l3;
  }
  function $(n3, l3) {
    if (null == l3) return n3.__ ? $(n3.__, n3.__i + 1) : null;
    for (var u3; l3 < n3.__k.length; l3++) if (null != (u3 = n3.__k[l3]) && null != u3.__e) return u3.__e;
    return "function" == typeof n3.type ? $(n3) : null;
  }
  function I(n3) {
    if (n3.__P && n3.__d) {
      var u3 = n3.__v, t4 = u3.__e, i3 = [], r3 = [], o3 = m({}, u3);
      o3.__v = u3.__v + 1, l.vnode && l.vnode(o3), q(n3.__P, o3, u3, n3.__n, n3.__P.namespaceURI, 32 & u3.__u ? [t4] : null, i3, null == t4 ? $(u3) : t4, !!(32 & u3.__u), r3), o3.__v = u3.__v, o3.__.__k[o3.__i] = o3, D(i3, o3, r3), u3.__e = u3.__ = null, o3.__e != t4 && P(o3);
    }
  }
  function P(n3) {
    if (null != (n3 = n3.__) && null != n3.__c) return n3.__e = n3.__c.base = null, n3.__k.some(function(l3) {
      if (null != l3 && null != l3.__e) return n3.__e = n3.__c.base = l3.__e;
    }), P(n3);
  }
  function A(n3) {
    (!n3.__d && (n3.__d = true) && i.push(n3) && !H.__r++ || r != l.debounceRendering) && ((r = l.debounceRendering) || o)(H);
  }
  function H() {
    try {
      for (var n3, l3 = 1; i.length; ) i.length > l3 && i.sort(e), n3 = i.shift(), l3 = i.length, I(n3);
    } finally {
      i.length = H.__r = 0;
    }
  }
  function L(n3, l3, u3, t4, i3, r3, o3, e3, f3, c3, a3) {
    var s3, h3, p3, v3, y3, _2, g2 = t4 && t4.__k || w, m4 = l3.length;
    for (f3 = T(u3, l3, g2, f3, m4), s3 = 0; s3 < m4; s3++) null != (p3 = u3.__k[s3]) && (h3 = -1 != p3.__i && g2[p3.__i] || d, p3.__i = s3, _2 = q(n3, p3, h3, i3, r3, o3, e3, f3, c3, a3), v3 = p3.__e, p3.ref && h3.ref != p3.ref && (h3.ref && J(h3.ref, null, p3), a3.push(p3.ref, p3.__c || v3, p3)), null == y3 && null != v3 && (y3 = v3), 4 & p3.__u ? (f3 = j(p3, f3, n3), h3.__e && (h3.__e = null)) : "function" == typeof p3.type && void 0 !== _2 ? f3 = _2 : v3 && (f3 = v3.nextSibling), p3.__u &= -7);
    return u3.__e = y3, f3;
  }
  function T(n3, l3, u3, t4, i3) {
    var r3, o3, e3, f3, c3, a3 = u3.length, s3 = a3, h3 = 0;
    for (n3.__k = new Array(i3), r3 = 0; r3 < i3; r3++) null != (o3 = l3[r3]) && "boolean" != typeof o3 && "function" != typeof o3 ? ("string" == typeof o3 || "number" == typeof o3 || "bigint" == typeof o3 || o3.constructor == String ? o3 = n3.__k[r3] = x(null, o3, null, null, null) : g(o3) ? o3 = n3.__k[r3] = x(S, { children: o3 }, null, null, null) : void 0 === o3.constructor && o3.__b > 0 ? o3 = n3.__k[r3] = x(o3.type, o3.props, o3.key, o3.ref ? o3.ref : null, o3.__v) : n3.__k[r3] = o3, f3 = r3 + h3, o3.__ = n3, o3.__b = n3.__b + 1, e3 = null, -1 != (c3 = o3.__i = O(o3, u3, f3, s3)) && (s3--, (e3 = u3[c3]) && (e3.__u |= 2)), null == e3 || null == e3.__v ? (-1 == c3 && (i3 > a3 ? h3-- : i3 < a3 && h3++), "function" != typeof o3.type && (o3.__u |= 4)) : c3 != f3 && (c3 == f3 - 1 ? h3-- : c3 == f3 + 1 ? h3++ : (c3 > f3 ? h3-- : h3++, o3.__u |= 4))) : n3.__k[r3] = null;
    if (s3) for (r3 = 0; r3 < a3; r3++) null != (e3 = u3[r3]) && 0 == (2 & e3.__u) && (e3.__e == t4 && (t4 = $(e3)), K(e3, e3));
    return t4;
  }
  function j(n3, l3, u3) {
    var t4, i3;
    if ("function" == typeof n3.type) {
      for (t4 = n3.__k, i3 = 0; t4 && i3 < t4.length; i3++) t4[i3] && (t4[i3].__ = n3, l3 = j(t4[i3], l3, u3));
      return l3;
    }
    n3.__e != l3 && (l3 && n3.type && !l3.parentNode && (l3 = $(n3)), l3 = u3.insertBefore(n3.__e, l3 || null));
    do {
      l3 = l3 && l3.nextSibling;
    } while (null != l3 && 8 == l3.nodeType);
    return l3;
  }
  function O(n3, l3, u3, t4) {
    var i3, r3, o3, e3 = n3.key, f3 = n3.type, c3 = l3[u3], a3 = null != c3 && 0 == (2 & c3.__u);
    if (null === c3 && null == e3 || a3 && e3 == c3.key && f3 == c3.type) return u3;
    if (t4 > (a3 ? 1 : 0)) {
      for (i3 = u3 - 1, r3 = u3 + 1; i3 >= 0 || r3 < l3.length; ) if (null != (c3 = l3[o3 = i3 >= 0 ? i3-- : r3++]) && 0 == (2 & c3.__u) && e3 == c3.key && f3 == c3.type) return o3;
    }
    return -1;
  }
  function z(n3, l3, u3) {
    "-" == l3[0] ? n3.setProperty(l3, null == u3 ? "" : u3) : n3[l3] = null == u3 ? "" : "number" != typeof u3 || _.test(l3) ? u3 : u3 + "px";
  }
  function N(n3, l3, u3, t4, i3) {
    var r3, o3;
    n: if ("style" == l3) if ("string" == typeof u3) n3.style.cssText = u3;
    else {
      if ("string" == typeof t4 && (n3.style.cssText = t4 = ""), t4) for (l3 in t4) u3 && l3 in u3 || z(n3.style, l3, "");
      if (u3) for (l3 in u3) t4 && u3[l3] == t4[l3] || z(n3.style, l3, u3[l3]);
    }
    else if ("o" == l3[0] && "n" == l3[1]) r3 = l3 != (l3 = l3.replace(s, "$1")), o3 = l3.toLowerCase(), l3 = o3 in n3 || "onFocusOut" == l3 || "onFocusIn" == l3 ? o3.slice(2) : l3.slice(2), n3.l || (n3.l = {}), n3.l[l3 + r3] = u3, u3 ? t4 ? u3[a] = t4[a] : (u3[a] = h, n3.addEventListener(l3, r3 ? v : p, r3)) : n3.removeEventListener(l3, r3 ? v : p, r3);
    else {
      if ("http://www.w3.org/2000/svg" == i3) l3 = l3.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
      else if ("width" != l3 && "height" != l3 && "href" != l3 && "list" != l3 && "form" != l3 && "tabIndex" != l3 && "download" != l3 && "rowSpan" != l3 && "colSpan" != l3 && "role" != l3 && "popover" != l3 && l3 in n3) try {
        n3[l3] = null == u3 ? "" : u3;
        break n;
      } catch (n4) {
      }
      "function" == typeof u3 || (null == u3 || false === u3 && "-" != l3[4] ? n3.removeAttribute(l3) : n3.setAttribute(l3, "popover" == l3 && 1 == u3 ? "" : u3));
    }
  }
  function V(n3) {
    return function(u3) {
      if (this.l) {
        var t4 = this.l[u3.type + n3];
        if (null == u3[c]) u3[c] = h++;
        else if (u3[c] < t4[a]) return;
        return t4(l.event ? l.event(u3) : u3);
      }
    };
  }
  function q(n3, u3, t4, i3, r3, o3, e3, f3, c3, a3) {
    var s3, h3, p3, v3, y3, d3, _2, k3, x2, M, I2, P3, A3, H2, T3, j3, F = u3.type;
    if (void 0 !== u3.constructor) return null;
    128 & t4.__u && (c3 = !!(32 & t4.__u), o3 = [f3 = u3.__e = t4.__e]), (s3 = l.__b) && s3(u3);
    n: if ("function" == typeof F) {
      h3 = e3.length;
      try {
        if (x2 = u3.props, M = F.prototype && F.prototype.render, I2 = (s3 = F.contextType) && i3[s3.__c], P3 = s3 ? I2 ? I2.props.value : s3.__ : i3, t4.__c ? k3 = (p3 = u3.__c = t4.__c).__ = p3.__E : (M ? u3.__c = p3 = new F(x2, P3) : (u3.__c = p3 = new C(x2, P3), p3.constructor = F, p3.render = Q), I2 && I2.sub(p3), p3.state || (p3.state = {}), p3.__n = i3, v3 = p3.__d = true, p3.__h = [], p3._sb = []), M && null == p3.__s && (p3.__s = p3.state), M && null != F.getDerivedStateFromProps && (p3.__s == p3.state && (p3.__s = m({}, p3.__s)), m(p3.__s, F.getDerivedStateFromProps(x2, p3.__s))), y3 = p3.props, d3 = p3.state, p3.__v = u3, v3) M && null == F.getDerivedStateFromProps && null != p3.componentWillMount && p3.componentWillMount(), M && null != p3.componentDidMount && p3.__h.push(p3.componentDidMount);
        else {
          if (M && null == F.getDerivedStateFromProps && x2 !== y3 && null != p3.componentWillReceiveProps && p3.componentWillReceiveProps(x2, P3), u3.__v == t4.__v || !p3.__e && null != p3.shouldComponentUpdate && false === p3.shouldComponentUpdate(x2, p3.__s, P3)) {
            u3.__v != t4.__v && (p3.props = x2, p3.state = p3.__s, p3.__d = false), u3.__e = t4.__e, u3.__k = t4.__k, u3.__k.some(function(n4) {
              n4 && (n4.__ = u3);
            }), w.push.apply(p3.__h, p3._sb), p3._sb = [], p3.__h.length && e3.push(p3), f3 = $(t4);
            break n;
          }
          null != p3.componentWillUpdate && p3.componentWillUpdate(x2, p3.__s, P3), M && null != p3.componentDidUpdate && p3.__h.push(function() {
            p3.componentDidUpdate(y3, d3, _2);
          });
        }
        if (p3.context = P3, p3.props = x2, p3.__P = n3, p3.__e = false, A3 = l.__r, H2 = 0, M) p3.state = p3.__s, p3.__d = false, A3 && A3(u3), s3 = p3.render(p3.props, p3.state, p3.context), w.push.apply(p3.__h, p3._sb), p3._sb = [];
        else do {
          p3.__d = false, A3 && A3(u3), s3 = p3.render(p3.props, p3.state, p3.context), p3.state = p3.__s;
        } while (p3.__d && ++H2 < 25);
        p3.state = p3.__s, null != p3.getChildContext && (i3 = m(m({}, i3), p3.getChildContext())), M && !v3 && null != p3.getSnapshotBeforeUpdate && (_2 = p3.getSnapshotBeforeUpdate(y3, d3)), T3 = null != s3 && s3.type === S && null == s3.key ? E(s3.props.children) : s3, f3 = L(n3, g(T3) ? T3 : [T3], u3, t4, i3, r3, o3, e3, f3, c3, a3), p3.base = u3.__e, u3.__u &= -161, p3.__h.length && e3.push(p3), k3 && (p3.__E = p3.__ = null);
      } catch (n4) {
        if (e3.length = h3, u3.__v = null, c3 || null != o3) {
          if (n4.then) {
            for (u3.__u |= c3 ? 160 : 128; f3 && 8 == f3.nodeType && f3.nextSibling; ) f3 = f3.nextSibling;
            null != o3 && (o3[o3.indexOf(f3)] = null), u3.__e = f3;
          } else if (null != o3) for (j3 = o3.length; j3--; ) b(o3[j3]);
        } else u3.__e = t4.__e;
        null == u3.__k && (u3.__k = t4.__k || []), n4.then || B(u3), l.__e(n4, u3, t4);
      }
    } else null == o3 && u3.__v == t4.__v ? (u3.__k = t4.__k, u3.__e = t4.__e) : f3 = u3.__e = G(t4.__e, u3, t4, i3, r3, o3, e3, c3, a3);
    return (s3 = l.diffed) && s3(u3), 128 & u3.__u ? void 0 : f3;
  }
  function B(n3) {
    n3 && (n3.__c && (n3.__c.__e = true), n3.__k && n3.__k.some(B));
  }
  function D(n3, u3, t4) {
    for (var i3 = 0; i3 < t4.length; i3++) J(t4[i3], t4[++i3], t4[++i3]);
    l.__c && l.__c(u3, n3), n3.some(function(u4) {
      try {
        n3 = u4.__h, u4.__h = [], n3.some(function(n4) {
          n4.call(u4);
        });
      } catch (n4) {
        l.__e(n4, u4.__v);
      }
    });
  }
  function E(n3) {
    return "object" != typeof n3 || null == n3 || n3.__b > 0 ? n3 : g(n3) ? n3.map(E) : void 0 !== n3.constructor ? null : m({}, n3);
  }
  function G(u3, t4, i3, r3, o3, e3, f3, c3, a3) {
    var s3, h3, p3, v3, y3, w3, _2, m4 = i3.props || d, k3 = t4.props, x2 = t4.type;
    if ("svg" == x2 ? o3 = "http://www.w3.org/2000/svg" : "math" == x2 ? o3 = "http://www.w3.org/1998/Math/MathML" : o3 || (o3 = "http://www.w3.org/1999/xhtml"), null != e3) {
      for (s3 = 0; s3 < e3.length; s3++) if ((y3 = e3[s3]) && "setAttribute" in y3 == !!x2 && (x2 ? y3.localName == x2 : 3 == y3.nodeType)) {
        u3 = y3, e3[s3] = null;
        break;
      }
    }
    if (null == u3) {
      if (null == x2) return document.createTextNode(k3);
      u3 = document.createElementNS(o3, x2, k3.is && k3), c3 && (l.__m && l.__m(t4, e3), c3 = false), e3 = null;
    }
    if (null == x2) m4 === k3 || c3 && u3.data == k3 || (u3.data = k3);
    else {
      if (e3 = "textarea" == x2 && null != k3.defaultValue ? null : e3 && n.call(u3.childNodes), !c3 && null != e3) for (m4 = {}, s3 = 0; s3 < u3.attributes.length; s3++) m4[(y3 = u3.attributes[s3]).name] = y3.value;
      for (s3 in m4) y3 = m4[s3], "dangerouslySetInnerHTML" == s3 ? p3 = y3 : "children" == s3 || s3 in k3 || "value" == s3 && "defaultValue" in k3 || "checked" == s3 && "defaultChecked" in k3 || N(u3, s3, null, y3, o3);
      for (s3 in k3) y3 = k3[s3], "children" == s3 ? v3 = y3 : "dangerouslySetInnerHTML" == s3 ? h3 = y3 : "value" == s3 ? w3 = y3 : "checked" == s3 ? _2 = y3 : c3 && "function" != typeof y3 || m4[s3] === y3 || N(u3, s3, y3, m4[s3], o3);
      if (h3) c3 || p3 && (h3.__html == p3.__html || h3.__html == u3.innerHTML) || (u3.innerHTML = h3.__html), t4.__k = [];
      else if (p3 && (u3.innerHTML = ""), L("template" == t4.type ? u3.content : u3, g(v3) ? v3 : [v3], t4, i3, r3, "foreignObject" == x2 ? "http://www.w3.org/1999/xhtml" : o3, e3, f3, e3 ? e3[0] : i3.__k && $(i3, 0), c3, a3), null != e3) for (s3 = e3.length; s3--; ) b(e3[s3]);
      c3 && "textarea" != x2 || (s3 = "value", "progress" == x2 && null == w3 ? u3.removeAttribute("value") : null != w3 && (w3 !== u3[s3] || "progress" == x2 && !w3 || "option" == x2 && w3 != m4[s3]) && N(u3, s3, w3, m4[s3], o3), s3 = "checked", null != _2 && _2 != u3[s3] && N(u3, s3, _2, m4[s3], o3));
    }
    return u3;
  }
  function J(n3, u3, t4) {
    try {
      if ("function" == typeof n3) {
        var i3 = "function" == typeof n3.__u;
        i3 && n3.__u(), i3 && null == u3 || (n3.__u = n3(u3));
      } else n3.current = u3;
    } catch (n4) {
      l.__e(n4, t4);
    }
  }
  function K(n3, u3, t4) {
    var i3, r3;
    if (l.unmount && l.unmount(n3), (i3 = n3.ref) && (i3.current && i3.current != n3.__e || J(i3, null, u3)), null != (i3 = n3.__c)) {
      if (i3.componentWillUnmount) try {
        i3.componentWillUnmount();
      } catch (n4) {
        l.__e(n4, u3);
      }
      i3.base = i3.__P = i3.__n = null;
    }
    if (i3 = n3.__k) for (r3 = 0; r3 < i3.length; r3++) i3[r3] && K(i3[r3], u3, t4 || "function" != typeof n3.type);
    t4 || b(n3.__e), n3.__c = n3.__ = n3.__e = void 0;
  }
  function Q(n3, l3, u3) {
    return this.constructor(n3, u3);
  }
  function R(u3, t4, i3) {
    var r3, o3, e3, f3;
    t4 == document && (t4 = document.documentElement), l.__ && l.__(u3, t4), o3 = (r3 = "function" == typeof i3) ? null : i3 && i3.__k || t4.__k, e3 = [], f3 = [], q(t4, u3 = (!r3 && i3 || t4).__k = k(S, null, [u3]), o3 || d, d, t4.namespaceURI, !r3 && i3 ? [i3] : o3 ? null : t4.firstChild ? n.call(t4.childNodes) : null, e3, !r3 && i3 ? i3 : o3 ? o3.__e : t4.firstChild, r3, f3), D(e3, u3, f3), u3.props.children = null;
  }
  n = w.slice, l = { __e: function(n3, l3, u3, t4) {
    for (var i3, r3, o3; l3 = l3.__; ) if ((i3 = l3.__c) && !i3.__) try {
      if ((r3 = i3.constructor) && null != r3.getDerivedStateFromError && (i3.setState(r3.getDerivedStateFromError(n3)), o3 = i3.__d), null != i3.componentDidCatch && (i3.componentDidCatch(n3, t4 || {}), o3 = i3.__d), o3) return i3.__E = i3;
    } catch (l4) {
      n3 = l4;
    }
    throw n3;
  } }, u = 0, t = function(n3) {
    return null != n3 && void 0 === n3.constructor;
  }, C.prototype.setState = function(n3, l3) {
    var u3;
    u3 = null != this.__s && this.__s != this.state ? this.__s : this.__s = m({}, this.state), "function" == typeof n3 && (n3 = n3(m({}, u3), this.props)), n3 && m(u3, n3), null != n3 && this.__v && (l3 && this._sb.push(l3), A(this));
  }, C.prototype.forceUpdate = function(n3) {
    this.__v && (this.__e = true, n3 && this.__h.push(n3), A(this));
  }, C.prototype.render = S, i = [], o = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, e = function(n3, l3) {
    return n3.__v.__b - l3.__v.__b;
  }, H.__r = 0, f = Math.random().toString(8), c = "__d" + f, a = "__a" + f, s = /(PointerCapture)$|Capture$/i, h = 0, p = V(false), v = V(true), y = 0;

  // node_modules/htm/dist/htm.module.js
  var n2 = function(t4, s3, r3, e3) {
    var u3;
    s3[0] = 0;
    for (var h3 = 1; h3 < s3.length; h3++) {
      var p3 = s3[h3++], a3 = s3[h3] ? (s3[0] |= p3 ? 1 : 2, r3[s3[h3++]]) : s3[++h3];
      3 === p3 ? e3[0] = a3 : 4 === p3 ? e3[1] = Object.assign(e3[1] || {}, a3) : 5 === p3 ? (e3[1] = e3[1] || {})[s3[++h3]] = a3 : 6 === p3 ? e3[1][s3[++h3]] += a3 + "" : p3 ? (u3 = t4.apply(a3, n2(t4, a3, r3, ["", null])), e3.push(u3), a3[0] ? s3[0] |= 2 : (s3[h3 - 2] = 0, s3[h3] = u3)) : e3.push(a3);
    }
    return e3;
  };
  var t2 = /* @__PURE__ */ new Map();
  function htm_module_default(s3) {
    var r3 = t2.get(this);
    return r3 || (r3 = /* @__PURE__ */ new Map(), t2.set(this, r3)), (r3 = n2(this, r3.get(s3) || (r3.set(s3, r3 = (function(n3) {
      for (var t4, s4, r4 = 1, e3 = "", u3 = "", h3 = [0], p3 = function(n4) {
        1 === r4 && (n4 || (e3 = e3.replace(/^\s*\n\s*|\s*\n\s*$/g, ""))) ? h3.push(0, n4, e3) : 3 === r4 && (n4 || e3) ? (h3.push(3, n4, e3), r4 = 2) : 2 === r4 && "..." === e3 && n4 ? h3.push(4, n4, 0) : 2 === r4 && e3 && !n4 ? h3.push(5, 0, true, e3) : r4 >= 5 && ((e3 || !n4 && 5 === r4) && (h3.push(r4, 0, e3, s4), r4 = 6), n4 && (h3.push(r4, n4, 0, s4), r4 = 6)), e3 = "";
      }, a3 = 0; a3 < n3.length; a3++) {
        a3 && (1 === r4 && p3(), p3(a3));
        for (var l3 = 0; l3 < n3[a3].length; l3++) t4 = n3[a3][l3], 1 === r4 ? "<" === t4 ? (p3(), h3 = [h3], r4 = 3) : e3 += t4 : 4 === r4 ? "--" === e3 && ">" === t4 ? (r4 = 1, e3 = "") : e3 = t4 + e3[0] : u3 ? t4 === u3 ? u3 = "" : e3 += t4 : '"' === t4 || "'" === t4 ? u3 = t4 : ">" === t4 ? (p3(), r4 = 1) : r4 && ("=" === t4 ? (r4 = 5, s4 = e3, e3 = "") : "/" === t4 && (r4 < 5 || ">" === n3[a3][l3 + 1]) ? (p3(), 3 === r4 && (h3 = h3[0]), r4 = h3, (h3 = h3[0]).push(2, 0, r4), r4 = 0) : " " === t4 || "	" === t4 || "\n" === t4 || "\r" === t4 ? (p3(), r4 = 2) : e3 += t4), 3 === r4 && "!--" === e3 && (r4 = 4, h3 = h3[0]);
      }
      return p3(), h3;
    })(s3)), r3), arguments, [])).length > 1 ? r3 : r3[0];
  }

  // node_modules/htm/preact/index.module.js
  var m2 = htm_module_default.bind(k);

  // node_modules/preact/hooks/dist/hooks.module.js
  var t3;
  var r2;
  var u2;
  var i2;
  var o2 = 0;
  var f2 = [];
  var c2 = l;
  var e2 = c2.__b;
  var a2 = c2.__r;
  var v2 = c2.diffed;
  var l2 = c2.__c;
  var m3 = c2.unmount;
  var p2 = c2.__;
  function s2(n3, t4) {
    c2.__h && c2.__h(r2, n3, o2 || t4), o2 = 0;
    var u3 = r2.__H || (r2.__H = { __: [], __h: [] });
    return n3 >= u3.__.length && u3.__.push({}), u3.__[n3];
  }
  function d2(n3) {
    return o2 = 1, y2(D2, n3);
  }
  function y2(n3, u3, i3) {
    var o3 = s2(t3++, 2);
    if (o3.t = n3, !o3.__c && (o3.__ = [i3 ? i3(u3) : D2(void 0, u3), function(n4) {
      var t4 = o3.__N ? o3.__N[0] : o3.__[0], r3 = o3.t(t4, n4);
      t4 !== r3 && (o3.__N = [r3, o3.__[1]], o3.__c.setState({}));
    }], o3.__c = r2, !r2.__f)) {
      var f3 = function(n4, t4, r3) {
        if (!o3.__c.__H) return true;
        var u4 = false, i4 = o3.__c.props !== n4;
        if (o3.__c.__H.__.some(function(n5) {
          if (n5.__N) {
            u4 = true;
            var t5 = n5.__[0];
            n5.__ = n5.__N, n5.__N = void 0, t5 !== n5.__[0] && (i4 = true);
          }
        }), c3) {
          var f4 = c3.call(this, n4, t4, r3);
          return u4 ? f4 || i4 : f4;
        }
        return !u4 || i4;
      };
      r2.__f = true;
      var c3 = r2.shouldComponentUpdate, e3 = r2.componentWillUpdate;
      r2.componentWillUpdate = function(n4, t4, r3) {
        if (this.__e) {
          var u4 = c3;
          c3 = void 0, f3(n4, t4, r3), c3 = u4;
        }
        e3 && e3.call(this, n4, t4, r3);
      }, r2.shouldComponentUpdate = f3;
    }
    return o3.__N || o3.__;
  }
  function h2(n3, u3) {
    var i3 = s2(t3++, 3);
    !c2.__s && C2(i3.__H, u3) && (i3.__ = n3, i3.u = u3, r2.__H.__h.push(i3));
  }
  function A2(n3) {
    return o2 = 5, T2(function() {
      return { current: n3 };
    }, []);
  }
  function T2(n3, r3) {
    var u3 = s2(t3++, 7);
    return C2(u3.__H, r3) && (u3.__ = n3(), u3.__H = r3, u3.__h = n3), u3.__;
  }
  function j2() {
    for (var n3; n3 = f2.shift(); ) {
      var t4 = n3.__H;
      if (n3.__P && t4) try {
        t4.__h.some(z2), t4.__h.some(B2), t4.__h = [];
      } catch (r3) {
        t4.__h = [], c2.__e(r3, n3.__v);
      }
    }
  }
  c2.__b = function(n3) {
    r2 = null, e2 && e2(n3);
  }, c2.__ = function(n3, t4) {
    n3 && t4.__k && t4.__k.__m && (n3.__m = t4.__k.__m), p2 && p2(n3, t4);
  }, c2.__r = function(n3) {
    a2 && a2(n3), t3 = 0;
    var i3 = (r2 = n3.__c).__H;
    i3 && (u2 === r2 ? (i3.__h = [], r2.__h = [], i3.__.some(function(n4) {
      n4.__N && (n4.__ = n4.__N), n4.u = n4.__N = void 0;
    })) : (i3.__h.some(z2), i3.__h.some(B2), i3.__h = [], t3 = 0)), u2 = r2;
  }, c2.diffed = function(n3) {
    v2 && v2(n3);
    var t4 = n3.__c;
    t4 && t4.__H && (t4.__H.__h.length && (1 !== f2.push(t4) && i2 === c2.requestAnimationFrame || ((i2 = c2.requestAnimationFrame) || w2)(j2)), t4.__H.__.some(function(n4) {
      n4.u && (n4.__H = n4.u, n4.u = void 0);
    })), u2 = r2 = null;
  }, c2.__c = function(n3, t4) {
    t4.some(function(n4) {
      try {
        n4.__h.some(z2), n4.__h = n4.__h.filter(function(n5) {
          return !n5.__ || B2(n5);
        });
      } catch (r3) {
        t4.some(function(n5) {
          n5.__h && (n5.__h = []);
        }), t4 = [], c2.__e(r3, n4.__v);
      }
    }), l2 && l2(n3, t4);
  }, c2.unmount = function(n3) {
    m3 && m3(n3);
    var t4, r3 = n3.__c;
    r3 && r3.__H && (r3.__H.__.some(function(n4) {
      try {
        z2(n4);
      } catch (n5) {
        t4 = n5;
      }
    }), r3.__H = void 0, t4 && c2.__e(t4, r3.__v));
  };
  var k2 = "function" == typeof requestAnimationFrame;
  function w2(n3) {
    var t4, r3 = function() {
      clearTimeout(u3), k2 && cancelAnimationFrame(t4), setTimeout(n3);
    }, u3 = setTimeout(r3, 35);
    k2 && (t4 = requestAnimationFrame(r3));
  }
  function z2(n3) {
    var t4 = r2, u3 = n3.__c;
    "function" == typeof u3 && (n3.__c = void 0, u3()), r2 = t4;
  }
  function B2(n3) {
    var t4 = r2;
    n3.__c = n3.__(), r2 = t4;
  }
  function C2(n3, t4) {
    return !n3 || n3.length !== t4.length || t4.some(function(t5, r3) {
      return t5 !== n3[r3];
    });
  }
  function D2(n3, t4) {
    return "function" == typeof t4 ? t4(n3) : t4;
  }

  // node_modules/mdurl/index.mjs
  var mdurl_exports = {};
  __export(mdurl_exports, {
    decode: () => decode_default,
    encode: () => encode_default,
    format: () => format,
    parse: () => parse_default
  });

  // node_modules/mdurl/lib/decode.mjs
  var decodeCache = {};
  function getDecodeCache(exclude) {
    let cache = decodeCache[exclude];
    if (cache) {
      return cache;
    }
    cache = decodeCache[exclude] = [];
    for (let i3 = 0; i3 < 128; i3++) {
      const ch = String.fromCharCode(i3);
      cache.push(ch);
    }
    for (let i3 = 0; i3 < exclude.length; i3++) {
      const ch = exclude.charCodeAt(i3);
      cache[ch] = "%" + ("0" + ch.toString(16).toUpperCase()).slice(-2);
    }
    return cache;
  }
  function decode(string, exclude) {
    if (typeof exclude !== "string") {
      exclude = decode.defaultChars;
    }
    const cache = getDecodeCache(exclude);
    return string.replace(/(%[a-f0-9]{2})+/gi, function(seq) {
      let result = "";
      for (let i3 = 0, l3 = seq.length; i3 < l3; i3 += 3) {
        const b1 = parseInt(seq.slice(i3 + 1, i3 + 3), 16);
        if (b1 < 128) {
          result += cache[b1];
          continue;
        }
        if ((b1 & 224) === 192 && i3 + 3 < l3) {
          const b2 = parseInt(seq.slice(i3 + 4, i3 + 6), 16);
          if ((b2 & 192) === 128) {
            const chr = b1 << 6 & 1984 | b2 & 63;
            if (chr < 128) {
              result += "\uFFFD\uFFFD";
            } else {
              result += String.fromCharCode(chr);
            }
            i3 += 3;
            continue;
          }
        }
        if ((b1 & 240) === 224 && i3 + 6 < l3) {
          const b2 = parseInt(seq.slice(i3 + 4, i3 + 6), 16);
          const b3 = parseInt(seq.slice(i3 + 7, i3 + 9), 16);
          if ((b2 & 192) === 128 && (b3 & 192) === 128) {
            const chr = b1 << 12 & 61440 | b2 << 6 & 4032 | b3 & 63;
            if (chr < 2048 || chr >= 55296 && chr <= 57343) {
              result += "\uFFFD\uFFFD\uFFFD";
            } else {
              result += String.fromCharCode(chr);
            }
            i3 += 6;
            continue;
          }
        }
        if ((b1 & 248) === 240 && i3 + 9 < l3) {
          const b2 = parseInt(seq.slice(i3 + 4, i3 + 6), 16);
          const b3 = parseInt(seq.slice(i3 + 7, i3 + 9), 16);
          const b4 = parseInt(seq.slice(i3 + 10, i3 + 12), 16);
          if ((b2 & 192) === 128 && (b3 & 192) === 128 && (b4 & 192) === 128) {
            let chr = b1 << 18 & 1835008 | b2 << 12 & 258048 | b3 << 6 & 4032 | b4 & 63;
            if (chr < 65536 || chr > 1114111) {
              result += "\uFFFD\uFFFD\uFFFD\uFFFD";
            } else {
              chr -= 65536;
              result += String.fromCharCode(55296 + (chr >> 10), 56320 + (chr & 1023));
            }
            i3 += 9;
            continue;
          }
        }
        result += "\uFFFD";
      }
      return result;
    });
  }
  decode.defaultChars = ";/?:@&=+$,#";
  decode.componentChars = "";
  var decode_default = decode;

  // node_modules/mdurl/lib/encode.mjs
  var encodeCache = {};
  function getEncodeCache(exclude) {
    let cache = encodeCache[exclude];
    if (cache) {
      return cache;
    }
    cache = encodeCache[exclude] = [];
    for (let i3 = 0; i3 < 128; i3++) {
      const ch = String.fromCharCode(i3);
      if (/^[0-9a-z]$/i.test(ch)) {
        cache.push(ch);
      } else {
        cache.push("%" + ("0" + i3.toString(16).toUpperCase()).slice(-2));
      }
    }
    for (let i3 = 0; i3 < exclude.length; i3++) {
      cache[exclude.charCodeAt(i3)] = exclude[i3];
    }
    return cache;
  }
  function encode(string, exclude, keepEscaped) {
    if (typeof exclude !== "string") {
      keepEscaped = exclude;
      exclude = encode.defaultChars;
    }
    if (typeof keepEscaped === "undefined") {
      keepEscaped = true;
    }
    const cache = getEncodeCache(exclude);
    let result = "";
    for (let i3 = 0, l3 = string.length; i3 < l3; i3++) {
      const code2 = string.charCodeAt(i3);
      if (keepEscaped && code2 === 37 && i3 + 2 < l3) {
        if (/^[0-9a-f]{2}$/i.test(string.slice(i3 + 1, i3 + 3))) {
          result += string.slice(i3, i3 + 3);
          i3 += 2;
          continue;
        }
      }
      if (code2 < 128) {
        result += cache[code2];
        continue;
      }
      if (code2 >= 55296 && code2 <= 57343) {
        if (code2 >= 55296 && code2 <= 56319 && i3 + 1 < l3) {
          const nextCode = string.charCodeAt(i3 + 1);
          if (nextCode >= 56320 && nextCode <= 57343) {
            result += encodeURIComponent(string[i3] + string[i3 + 1]);
            i3++;
            continue;
          }
        }
        result += "%EF%BF%BD";
        continue;
      }
      result += encodeURIComponent(string[i3]);
    }
    return result;
  }
  encode.defaultChars = ";/?:@&=+$,-_.!~*'()#";
  encode.componentChars = "-_.!~*'()";
  var encode_default = encode;

  // node_modules/mdurl/lib/format.mjs
  function format(url) {
    let result = "";
    result += url.protocol || "";
    result += url.slashes ? "//" : "";
    result += url.auth ? url.auth + "@" : "";
    if (url.hostname && url.hostname.indexOf(":") !== -1) {
      result += "[" + url.hostname + "]";
    } else {
      result += url.hostname || "";
    }
    result += url.port ? ":" + url.port : "";
    result += url.pathname || "";
    result += url.search || "";
    result += url.hash || "";
    return result;
  }

  // node_modules/mdurl/lib/parse.mjs
  function Url() {
    this.protocol = null;
    this.slashes = null;
    this.auth = null;
    this.port = null;
    this.hostname = null;
    this.hash = null;
    this.search = null;
    this.pathname = null;
  }
  var protocolPattern = /^([a-z0-9.+-]+:)/i;
  var portPattern = /:[0-9]*$/;
  var simplePathPattern = /^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/;
  var delims = ["<", ">", '"', "`", " ", "\r", "\n", "	"];
  var unwise = ["{", "}", "|", "\\", "^", "`"].concat(delims);
  var autoEscape = ["'"].concat(unwise);
  var nonHostChars = ["%", "/", "?", ";", "#"].concat(autoEscape);
  var hostEndingChars = ["/", "?", "#"];
  var hostnameMaxLen = 255;
  var hostnamePartPattern = /^[+a-z0-9A-Z_-]{0,63}$/;
  var hostnamePartStart = /^([+a-z0-9A-Z_-]{0,63})(.*)$/;
  var hostlessProtocol = {
    javascript: true,
    "javascript:": true
  };
  var slashedProtocol = {
    http: true,
    https: true,
    ftp: true,
    gopher: true,
    file: true,
    "http:": true,
    "https:": true,
    "ftp:": true,
    "gopher:": true,
    "file:": true
  };
  function urlParse(url, slashesDenoteHost) {
    if (url && url instanceof Url) return url;
    const u3 = new Url();
    u3.parse(url, slashesDenoteHost);
    return u3;
  }
  Url.prototype.parse = function(url, slashesDenoteHost) {
    let lowerProto, hec, slashes;
    let rest = url;
    rest = rest.trim();
    if (!slashesDenoteHost && url.split("#").length === 1) {
      const simplePath = simplePathPattern.exec(rest);
      if (simplePath) {
        this.pathname = simplePath[1];
        if (simplePath[2]) {
          this.search = simplePath[2];
        }
        return this;
      }
    }
    let proto = protocolPattern.exec(rest);
    if (proto) {
      proto = proto[0];
      lowerProto = proto.toLowerCase();
      this.protocol = proto;
      rest = rest.substr(proto.length);
    }
    if (slashesDenoteHost || proto || rest.match(/^\/\/[^@\/]+@[^@\/]+/)) {
      slashes = rest.substr(0, 2) === "//";
      if (slashes && !(proto && hostlessProtocol[proto])) {
        rest = rest.substr(2);
        this.slashes = true;
      }
    }
    if (!hostlessProtocol[proto] && (slashes || proto && !slashedProtocol[proto])) {
      let hostEnd = -1;
      for (let i3 = 0; i3 < hostEndingChars.length; i3++) {
        hec = rest.indexOf(hostEndingChars[i3]);
        if (hec !== -1 && (hostEnd === -1 || hec < hostEnd)) {
          hostEnd = hec;
        }
      }
      let auth, atSign;
      if (hostEnd === -1) {
        atSign = rest.lastIndexOf("@");
      } else {
        atSign = rest.lastIndexOf("@", hostEnd);
      }
      if (atSign !== -1) {
        auth = rest.slice(0, atSign);
        rest = rest.slice(atSign + 1);
        this.auth = auth;
      }
      hostEnd = -1;
      for (let i3 = 0; i3 < nonHostChars.length; i3++) {
        hec = rest.indexOf(nonHostChars[i3]);
        if (hec !== -1 && (hostEnd === -1 || hec < hostEnd)) {
          hostEnd = hec;
        }
      }
      if (hostEnd === -1) {
        hostEnd = rest.length;
      }
      if (rest[hostEnd - 1] === ":") {
        hostEnd--;
      }
      const host = rest.slice(0, hostEnd);
      rest = rest.slice(hostEnd);
      this.parseHost(host);
      this.hostname = this.hostname || "";
      const ipv6Hostname = this.hostname[0] === "[" && this.hostname[this.hostname.length - 1] === "]";
      if (!ipv6Hostname) {
        const hostparts = this.hostname.split(/\./);
        for (let i3 = 0, l3 = hostparts.length; i3 < l3; i3++) {
          const part = hostparts[i3];
          if (!part) {
            continue;
          }
          if (!part.match(hostnamePartPattern)) {
            let newpart = "";
            for (let j3 = 0, k3 = part.length; j3 < k3; j3++) {
              if (part.charCodeAt(j3) > 127) {
                newpart += "x";
              } else {
                newpart += part[j3];
              }
            }
            if (!newpart.match(hostnamePartPattern)) {
              const validParts = hostparts.slice(0, i3);
              const notHost = hostparts.slice(i3 + 1);
              const bit = part.match(hostnamePartStart);
              if (bit) {
                validParts.push(bit[1]);
                notHost.unshift(bit[2]);
              }
              if (notHost.length) {
                rest = notHost.join(".") + rest;
              }
              this.hostname = validParts.join(".");
              break;
            }
          }
        }
      }
      if (this.hostname.length > hostnameMaxLen) {
        this.hostname = "";
      }
      if (ipv6Hostname) {
        this.hostname = this.hostname.substr(1, this.hostname.length - 2);
      }
    }
    const hash = rest.indexOf("#");
    if (hash !== -1) {
      this.hash = rest.substr(hash);
      rest = rest.slice(0, hash);
    }
    const qm = rest.indexOf("?");
    if (qm !== -1) {
      this.search = rest.substr(qm);
      rest = rest.slice(0, qm);
    }
    if (rest) {
      this.pathname = rest;
    }
    if (slashedProtocol[lowerProto] && this.hostname && !this.pathname) {
      this.pathname = "";
    }
    return this;
  };
  Url.prototype.parseHost = function(host) {
    let port = portPattern.exec(host);
    if (port) {
      port = port[0];
      if (port !== ":") {
        this.port = port.substr(1);
      }
      host = host.substr(0, host.length - port.length);
    }
    if (host) {
      this.hostname = host;
    }
  };
  var parse_default = urlParse;

  // node_modules/uc.micro/build/index.mjs
  var build_exports = {};
  __export(build_exports, {
    Any: () => Any,
    Cc: () => Cc,
    Cf: () => Cf,
    P: () => P2,
    S: () => S2,
    Z: () => Z
  });
  var Any = /[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/;
  var Cc = /[\0-\x1F\x7F-\x9F]/;
  var Cf = /[\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F]/;
  var P2 = /[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061D-\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B4E\u1B4F\u1B5A-\u1B60\u1B7D-\u1B7F\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u2E52-\u2E5D\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDD6E\uDEAD\uDED0\uDF55-\uDF59\uDF86-\uDF89]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9\uDFD4\uDFD5\uDFD7\uDFD8]|\uD805[\uDC4B-\uDC4F\uDC5A\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDEB9\uDF3C-\uDF3E]|\uD806[\uDC3B\uDD44-\uDD46\uDDE2\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2\uDF00-\uDF09\uDFE1]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8\uDF43-\uDF4F\uDFFF]|\uD809[\uDC70-\uDC74]|\uD80B[\uDFF1\uDFF2]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDD6D-\uDD6F\uDE97-\uDE9A\uDFE2]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD839\uDDFF|\uD83A[\uDD5E\uDD5F]/;
  var S2 = /[\$\+<->\^`\|~\xA2-\xA6\xA8\xA9\xAC\xAE-\xB1\xB4\xB8\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0384\u0385\u03F6\u0482\u058D-\u058F\u0606-\u0608\u060B\u060E\u060F\u06DE\u06E9\u06FD\u06FE\u07F6\u07FE\u07FF\u0888\u09F2\u09F3\u09FA\u09FB\u0AF1\u0B70\u0BF3-\u0BFA\u0C7F\u0D4F\u0D79\u0E3F\u0F01-\u0F03\u0F13\u0F15-\u0F17\u0F1A-\u0F1F\u0F34\u0F36\u0F38\u0FBE-\u0FC5\u0FC7-\u0FCC\u0FCE\u0FCF\u0FD5-\u0FD8\u109E\u109F\u1390-\u1399\u166D\u17DB\u1940\u19DE-\u19FF\u1B61-\u1B6A\u1B74-\u1B7C\u1FBD\u1FBF-\u1FC1\u1FCD-\u1FCF\u1FDD-\u1FDF\u1FED-\u1FEF\u1FFD\u1FFE\u2044\u2052\u207A-\u207C\u208A-\u208C\u20A0-\u20C1\u2100\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A\u218B\u2190-\u2307\u230C-\u2328\u232B-\u2429\u2440-\u244A\u249C-\u24E9\u2500-\u2767\u2794-\u27C4\u27C7-\u27E5\u27F0-\u2982\u2999-\u29D7\u29DC-\u29FB\u29FE-\u2B73\u2B76-\u2BFF\u2CE5-\u2CEA\u2E50\u2E51\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u2FF0-\u2FFF\u3004\u3012\u3013\u3020\u3036\u3037\u303E\u303F\u309B\u309C\u3190\u3191\u3196-\u319F\u31C0-\u31E5\u31EF\u3200-\u321E\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA490-\uA4C6\uA700-\uA716\uA720\uA721\uA789\uA78A\uA828-\uA82B\uA836-\uA839\uAA77-\uAA79\uAB5B\uAB6A\uAB6B\uFB29\uFBB2-\uFBD2\uFD40-\uFD4F\uFD90\uFD91\uFDC8-\uFDCF\uFDFC-\uFDFF\uFE62\uFE64-\uFE66\uFE69\uFF04\uFF0B\uFF1C-\uFF1E\uFF3E\uFF40\uFF5C\uFF5E\uFFE0-\uFFE6\uFFE8-\uFFEE\uFFFC\uFFFD]|\uD800[\uDD37-\uDD3F\uDD79-\uDD89\uDD8C-\uDD8E\uDD90-\uDD9C\uDDA0\uDDD0-\uDDFC]|\uD802[\uDC77\uDC78\uDEC8]|\uD803[\uDD8E\uDD8F\uDED1-\uDED8]|\uD805\uDF3F|\uD807[\uDFD5-\uDFF1]|\uD81A[\uDF3C-\uDF3F\uDF45]|\uD82F\uDC9C|\uD833[\uDC00-\uDCEF\uDCFA-\uDCFC\uDD00-\uDEB3\uDEBA-\uDED0\uDEE0-\uDEF0\uDF50-\uDFC3]|\uD834[\uDC00-\uDCF5\uDD00-\uDD26\uDD29-\uDD64\uDD6A-\uDD6C\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDDEA\uDE00-\uDE41\uDE45\uDF00-\uDF56]|\uD835[\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85\uDE86]|\uD838[\uDD4F\uDEFF]|\uD83B[\uDCAC\uDCB0\uDD2E\uDEF0\uDEF1]|\uD83C[\uDC00-\uDC2B\uDC30-\uDC93\uDCA0-\uDCAE\uDCB1-\uDCBF\uDCC1-\uDCCF\uDCD1-\uDCF5\uDD0D-\uDDAD\uDDE6-\uDE02\uDE10-\uDE3B\uDE40-\uDE48\uDE50\uDE51\uDE60-\uDE65\uDF00-\uDFFF]|\uD83D[\uDC00-\uDED8\uDEDC-\uDEEC\uDEF0-\uDEFC\uDF00-\uDFD9\uDFE0-\uDFEB\uDFF0]|\uD83E[\uDC00-\uDC0B\uDC10-\uDC47\uDC50-\uDC59\uDC60-\uDC87\uDC90-\uDCAD\uDCB0-\uDCBB\uDCC0\uDCC1\uDCD0-\uDCD8\uDD00-\uDE57\uDE60-\uDE6D\uDE70-\uDE7C\uDE80-\uDE8A\uDE8E-\uDEC6\uDEC8\uDECD-\uDEDC\uDEDF-\uDEEA\uDEEF-\uDEF8\uDF00-\uDF92\uDF94-\uDFEF\uDFFA]/;
  var Z = /[ \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/;

  // node_modules/entities/dist/decode-codepoint.js
  var c1 = [
    8364,
    0,
    8218,
    402,
    8222,
    8230,
    8224,
    8225,
    710,
    8240,
    352,
    8249,
    338,
    0,
    381,
    0,
    0,
    8216,
    8217,
    8220,
    8221,
    8226,
    8211,
    8212,
    732,
    8482,
    353,
    8250,
    339,
    0,
    382,
    376
  ];
  function isInvalidCodePoint(codePoint) {
    return codePoint === 0 || codePoint >= 55296 && codePoint <= 57343 || codePoint > 1114111;
  }
  function replaceCodePoint(codePoint) {
    if (isInvalidCodePoint(codePoint)) {
      return 65533;
    }
    if (codePoint >= 128 && codePoint <= 159) {
      return c1[codePoint - 128] || codePoint;
    }
    return codePoint;
  }
  function codePointToString(codePoint) {
    return codePoint - 1 >>> 0 < 127 || codePoint - 160 >>> 0 < 55136 ? String.fromCharCode(codePoint) : String.fromCodePoint(replaceCodePoint(codePoint));
  }

  // node_modules/entities/dist/internal/decode-shared.js
  var BASE91_INVERSE = /* @__PURE__ */ (() => {
    const table2 = new Uint8Array(127);
    let code2 = 0;
    for (let char = 33; char <= 126; char++) {
      if (char !== 34 && char !== 36 && char !== 92) {
        table2[char] = code2++;
      }
    }
    return table2;
  })();
  function decodeTrieDict(input2, resultLength, atomCount, dict1AtomCount, ngramCount, dictSize) {
    const base2 = 91;
    const inputLength = input2.length;
    const twoCharBias = dictSize * (base2 - 1);
    let pos = 0;
    const readSlotCode = () => {
      const c12 = BASE91_INVERSE[input2.charCodeAt(pos++)];
      return c12 < dictSize ? c12 : c12 * base2 - twoCharBias + BASE91_INVERSE[input2.charCodeAt(pos++)];
    };
    const dict2AtomCount = atomCount - dict1AtomCount;
    const slotCount = atomCount + ngramCount;
    const single = new Int32Array(slotCount);
    single.fill(-1, dict1AtomCount, dictSize);
    single.fill(-1, dictSize + dict2AtomCount, slotCount);
    const start = new Int32Array(slotCount);
    const length = new Int32Array(slotCount);
    function decodeDelta(count, off) {
      let previous = 0;
      let slot = off;
      const end = off + count;
      while (slot < end) {
        const code2 = BASE91_INVERSE[input2.charCodeAt(pos++)];
        if (code2 < 89) {
          previous += code2;
          single[slot++] = previous;
        } else if (code2 === 89) {
          let runLength = BASE91_INVERSE[input2.charCodeAt(pos++)] + 2;
          while (runLength--)
            single[slot++] = ++previous;
        } else {
          const next = BASE91_INVERSE[input2.charCodeAt(pos++)];
          previous += 89 + // eslint-disable-next-line unicorn/prefer-minimal-ternary -- branches read a different number of side-effecting input bytes
          (next < 90 ? next * base2 + BASE91_INVERSE[input2.charCodeAt(pos++)] : BASE91_INVERSE[input2.charCodeAt(pos++)] * 8281 + BASE91_INVERSE[input2.charCodeAt(pos++)] * base2 + BASE91_INVERSE[input2.charCodeAt(pos++)]);
          single[slot++] = previous;
        }
      }
    }
    decodeDelta(dict1AtomCount, 0);
    decodeDelta(dict2AtomCount, dictSize);
    const references = new Int32Array(ngramCount * 2);
    let poolSize = 0;
    let ngramIndex = 0;
    function readNgramReferences(count, startSlot) {
      for (let index = 0; index < count; index++) {
        const slot = startSlot + index;
        const a3 = readSlotCode();
        const b2 = readSlotCode();
        references[ngramIndex * 2] = a3;
        references[ngramIndex * 2 + 1] = b2;
        ngramIndex += 1;
        start[slot] = poolSize;
        const entryLength = (single[a3] < 0 ? length[a3] : 1) + (single[b2] < 0 ? length[b2] : 1);
        length[slot] = entryLength;
        poolSize += entryLength;
      }
    }
    readNgramReferences(ngramCount - dictSize + dict1AtomCount, dictSize + dict2AtomCount);
    readNgramReferences(dictSize - dict1AtomCount, dict1AtomCount);
    const pool = new Uint16Array(poolSize);
    let write = 0;
    for (let index = 0; index < ngramIndex; index++) {
      for (let half = 0; half < 2; half++) {
        const source = references[index * 2 + half];
        const value = single[source];
        if (value < 0) {
          let read = start[source];
          const readEnd = read + length[source];
          while (read < readEnd)
            pool[write++] = pool[read++];
        } else {
          pool[write++] = value;
        }
      }
    }
    const out = new Uint16Array(resultLength);
    let outIndex = 0;
    while (pos < inputLength) {
      let slot = BASE91_INVERSE[input2.charCodeAt(pos++)];
      if (slot >= dictSize) {
        slot = slot * base2 - twoCharBias + BASE91_INVERSE[input2.charCodeAt(pos++)];
      }
      const value = single[slot];
      if (value < 0) {
        let read = start[slot];
        const readEnd = read + length[slot];
        while (read < readEnd)
          out[outIndex++] = pool[read++];
      } else {
        out[outIndex++] = value;
      }
    }
    return out;
  }

  // node_modules/entities/dist/generated/decode-data-html.js
  var htmlDecodeTree = /* @__PURE__ */ decodeTrieDict("!}.&u%}'&}*'~!6*)%&,~!J~!J~%L~y<~!R,~~%Lu~~#GD~~#|)1#%}^%}2%+#.##%##%}&%##%'#%##&%#%#'%#&#%#&#'#%%#&#%##%#)%''%&%#%#'%#%%#%%}%%%#%#&(23#%%#&-%0%('1#(##%#'##+%'*.:1}#%#6-+(%'%%#%%%}#L'2351&('%}&/N'(0(/*-%(%%}#'+&T%7.2}#&%&#%#36/5##%&%%#&#%%#))2%%##%&&'0~!#*+&'%1~!%).'3q?&%'1~!.##%6(~!+%%%(Gw'rT~!E#<nA%#jZ~!H%(~!42##~!*31&~!G%U~#)5~#`3~!J~!Z~%]~%Y~%C~!q~!u~#kz~%#~!6'~!D~!U~!?~#T~!c%~!G#'~%7|~!G~!J~!G&~#pb~(Df}#%}*&}#%##%##%##&#-}&'#'&%#.++}%mI,#,@&(}*%}*'%&##&#%##%}&0}#.},U},%}+%}&%}#%##&}B%(}(%}+%)})%##%#&}&%##%&}<%}>%#%&}*%}(%}9%}/%})%}*%}*%}?&}&%}3%}&*#%})%#%#)}#&#-#+*%E%%'%'#%}#*V##&##I}#&&##%&%#&&Qf%%))w/0+&%#(#.%-''''++++7}>%4'',##1,#%#&%##&#'##&#*#9)%&%}#*}%,#+P(%A&%#'&##wSD',9E00#y#@}(+}&%&>~!#~!X}#*}(&&}(&}(,%}%&#+&}#&}I%#%}%)#(},'%#*}4%%#%}(''}#/##(##),%-##%%)#&}(.}&%#&}%%}*&#%},&&}&%}#%*'#%})%}D&}&%}-&}6&#&}-,%}#%})-(~+`~,=?~I9'9%~!,#%})%})%}@%}?%}(~!?~#<~#pP~#BG~#=1#%K+~#?#~%;)~#A~#mF1~#A'~'X%'~#lR~#N~'N~#r~#m#-~#i'?%#'%~#B%##%,%#~#_%#0%~#]732~,w~2+#:&#%&'0%&>%}#>##F+)#%&&#(+_}4&}-%}(&}@&}O7Fdf0@+/v4}&WU##&/0#&'('B#%}.%}'+#%}#%%&#&%#%##+#&#)#6#'#.},%}c%},%#%##%&#&%#&~#>'*-.%##%##%}#%%}%'~#)D1}#%*&~#_%%'(~#S2%'.}#~#=##*'*-%}&'%'##&&~'E%.#&~#M4}%%##&'%#~#O1##%&#'+~#<B%##%%'%+~#;#@%}#&%#&&%#(~#H1}'%'##&&~#?A}&'~#D#%32}'&&&&~#[}'(#%}'~#;C})&}%%#%~#=&%,3}%'(#%%~#^'#&&)#%'~#Y%-~#d-%'~#^%%&#&&&}#~#b~2t*&'~&(~&@~0%~e~3}%*''0})&}+~!9##-}#%-hD*)1fC#%/&/fB#40~!+#)*4~!+~!K'&:~!/*7~!.#~!H~!L':~%x&~!H#~!*~%1~!I#~!+A~#p'~!F~~#-#~,,(~.Z~!V~%;'B'mq-W~!N~%I%#&&#&}#%},%%}'%}+X#%}#&}(%}'%}<%}#%}%%'}'%}:~![)9@~%>~#UA%-%##&~!C%~!-.9:~!1~!-^2/:a~!y,D*J#-5)/4~%23,~#G~!L1~!0X3`~!2+~!!0-~&E~!W~!o,>Y&]~%cZx_&~#O*9#A#'#+I'%#)~!0B*-5A+-((F&*M#)(-7-5+'-3a5Vi~!Y~!?+[)%3),ERHm~!+:D,VG.+)?fB%%*(%)'(#&80%1'8`K8?`+'Z#&O&'H5#*9)A%%5&3))0%39+.*7#()&&*=4@**L)<'_&*+..;(#*+)./&0#3)%')-8(4ixD(&.}%,('aI:,)%,k2231T)I'#/-W7,/'Q#.'Y24+h')37</31&83##&0#),H(?'&?/1##%#&&#%''-%&&&#(&''&#.-'%#%%(,')*'&#&#'##%(%(#%('#&##%%%%('%#%#%%#%#&%##h>w+v<ayvyvcg.uuhKr}g/v|g>u9i[~>g5uI~=RvdwEg;v/g;uk!!TTSx]@RT!U!#!@VBRUU!'UTe-d0c`e&gSdicedFcrdTaqb.kYcAohdYd@a3e+d}dMdtd.aJ#bqcK`dle/e.e'dwdPdodddjbEb}ogd^ofdpduc6j?l%d{drdqc)d7bacOdQ%T#Y)X.sR[yH>6Vyv3[xwLu>vo'!*.[yBacahoj>6Rew3[xqdZa#!a&#^(X-[yG>6Vyu3[xvg3sEr|g.u/Ri9db0T#^(Xa)!-[y;>6Vylg4wKs{JwNZt3@3r=c4Z([xlg;wKt!cpq's@v7A'*a(a+!-a#[y<3Dt?3Dt'>6Vym3[xmg9rxsNJwLZt4~?r?db1T#`-!(Xa,!0[yS>6Vz%NuQs.g4wKtnJwNZtS@3r>c4Z([y%g;wKtrdga8!a(!#&T*Y-Xa#!a0<or[yc3Dtq>6Vz43[y3JwNZtf@3s!Ju}!%Dti:pm3c_%X#tjB5pkd6q!r]u?voC'*-a.a2!0a&a+[yI3DtI3Ds~3DtH>6Vyw3[xx;:s#~<5pKJwNZtE@3r~d`a)!a2T#a.(!+U.X1[yT3Dt`3Dtv>6Vz&3[y&g9rxwzcxstPu.<rAJwLZtT~?r@dZa%!a.&^*Za(/Reu[ya>6Vz23[y1g3sEr}wkg{NuQRg{ci(U#5@b`~,cg#U(2WnH5wugcRh7dX#T(Y,a'Ta!!a,[yZ<]mj>6Vz,3[y+Pv#5ReZKu+=,%!H}7ABwkaS?Rh:BcW(X#<]mrj:ubv/ARekdg%!(!a.*Ta(Y.X1!#sP>Rl*Dt6[y>>6Vyo3Wf*jOvuumvuRgRJuq*!:9<B@bX~3jVv&v@s@5Re[d/rQt{uAvo&a&a*)a2!,0Wf!3Dt0=Bs'>6Re}3[xy~<5s%JwJZt1~Gs)c;&!#2sJkNuXvzq7rxu,Re8dka4!a8(aEZ+a@Y.X1Xa)[yd=Bs(3DtP>6Vz53[y4cX#X&Re:avRe9~<5s&JwJZtQ~Gs*i^rzvdRg+Jv{%!2sbB@bX}kdga,!Za?&^*T1/!a'Dt+[y6>6Vyf3Wf%g/u;s4hGu6?Rh-JvZ,!c%#&RoX54Rivj7uyvf8RgTKvZB%*!2sGh<vu5Rgq<=C::9bb~#dZ#T&Ta6Y.X*Dt>[y93Wf)coZ(T,6VyifluvRgC@95@B@bX~/hFu34cC#T,k/unq8w8Q5RkUklwQuzunq8w8Q5Rk8d/rJu?v8w9)-&!a0a;a&aIWejg3sEr/h1s<DtDJvyZqY5aws3Jvy!&Wei~Hr1:au5@Bag>23E~5c:Z&bX};kKv?w&unuVu5Rjc;>bs)#~@:Rh.=ay<a]C;b`}Vd6s/t{uAvoaxa()!a,a7%-a#a2Dt,[yF2Wo[>6Vyt3[xuNuPRi&NuPwpi#RoWh?vf8Ri%Jv]!%Ri:KvxD!.'2WeAjZu`q9rxu,Re7woeAg-unLq(qA_/*2Wg_g3u5q^9:4E}/jTrxrzv=Wkkd~0UX#^^Xa-a1a5T&a=U1a'*aEa]!a*aPaA-adok[y54Rn>;:p3~Dp5g9rpsFNvZqjg3uJp4~<5p0Pw;5qlJwNZt*@3p1Pw:5p/Ou!5p2JvG'!6Vye=<qnJvh_[xhg3v,Rh3kOwOw-sDuev/Re^dha[a%!%!a+#Ta7)-5TaCaO!aka!a)sf[yb2>Rl!9ARiq5E}Qg=ucRkBE|oJrJ_@Wk~@Wk{JrJ_@Wk|@WkyJrJ_@Wk}@WkzJvO_[y2g-vMRmiKuYC!)&>Ri;>Ri<@3RkNc](X#@9Rk=g5vuRmhKvDB!+'=]meg3u4Rmgd)#Y'Vz3CARmfd`a+!%T'!+#Ta1Ta6TaM-sTDt9[yA9sYd'%Y#s[[xpj:ueunaXRgEjRq,v-vuqdd2'`#6Rev<32@5>:2<E}5xIo9a*X#Y(;5RePJvD_g>vyRgNj8w)v8<wggs:RgXiZt|vjx,hSq3ah!-(~@:Ro/Ou!5RhWj^v(pyw8unRhUdx-UY#^Ua.a3a70!)%UX1TaDa)'omRiRRhE[y:3Dsz=Br,>6Vyj3[xkg6ruwjcqsrPw;5r*Ku]D'Zt-@3r(~?r.i[vwv]dU1a--U#`a4(g/vsRhPOu!5RhLj:rmu9Wo!~@:wdh@g/vsRiTjXuvvNr}:RhBj^v(pyw8unRn]dz1UYa'a+^Y(!aETZalaRY.Ta?a4[yDJw1!#qLsW>6Vyrfzq-pLflpwRe|Js>%!Dt@3Dt&Jvy_[xs~HrnjMuwpsw'RecKu+D#'!t<~Grl~?rjg5u-x,gwp{ah!-(~@:Rg~Ou!5Rh'jXuvvNr}:Rh#cW#X/c;&!#2sLi[v7u7RgpJv)(!iLrxu,Re6j7v@s@5Se[e7d`aW!Za(a`T.a#!a3!&aDa-!9)Dt_=6s+3[x~~DR|h~DS6avhGun5RkZj3w)v-]mkKunB!&*]kb97R|i<ARk<c:Z(6Vy}Juh'!wziMRoS:F|vkLuauJv5vtvQRh1d='T+Y#VyO~DR|jcF#T'7R|g97R|kJv3'!ay<Rj,Jvh&!:ReXcsa6*a+#a#_aIRf9aLRf?c,Z&Rf5Rf7c.Z&Rf;Rf>cQ#%T'p-Rf8Rf=ct#%'(*!,p,Rf4p+Rf6Rf:Rf<d~'Ua%U*^UYa(!a,-!#a4YaTalaEX0a8a<Weo3Dt/3Dsx=Br93Wen~Dr;~<5p<JwNZt2@3p=Pw:5p;Ou!5r3c7&!#:p>3Ds}KvGB)_6Vyk2sM=<r7x'eovA(!hFu1ARf}cV#X&@r5j6rvwQa^Rf3c=Za'wkghJv__g;unRggA53B9=b^}%j6uduo5Jq;!(hIv%2Re`Ou4ARe_e%a#^^^Xa&!a*a2!&a6YaP!*ad!#a:aE/5Rn?[y@>6Vyp;:pE~DrY~<5pBJwNZt8@3pCh=rt3rWPw:5pAJup_[xoNuPpF9c!#'45pD5ARn)d8#X'X*3@rU72s]h>v<<sSjJpqvewOJq/(!hNw'5ReBk0s2u3w/w'5ReE5@Jq.!a+JQ!&WeU23d(#Y&RjG5]jBk!u7w&u0udARjEe#+^^^Ub#!a2/a`Z(agT1!a-a;|@TaG!aS[yV=Re~fow'RguNuPRe?bz#'>RoUWeL>:Cbb|?JwPZtVg6ruRmzJvD'!6Vz(g/vmRh~Jvy_[y(g9voRgyx*cy(#2>Ri2B9b]~9kIw9u7rluJu3Rg]dI#a%UY'@=p%CAx.gQZ&RhwwygtRm{x5g_Z'+ABqR9Woa=Bp&dV#^*Xa'!&@o{g4v]Rk;Jv{!%Rk[wkkiA5RkiwwfUB=x,fUuqC&*!>RfTg8v0RfV~ARfSd;rJsAuAv9wR'ae+/aO!a@aza/a#[yQ@Wg!2Wemg3sEr0JvB_g>uvReWg2v+Re=KupB_+[y!2AbY~-~Hr2AJwD!(h<~El>h<~El?Kun@+_:9b`}Kg-v/Ri3g;vtwyk_9]k_d=&T#*U.6qh@Ab`|K9:H|CJv[!&3Dtex'fDwC%!Rf[9WlMd[(^X,!a%Z06Vz!@WgBg=v~Rgvg,QRe@awd,#Y+jTv|Q~EfWj]uNr|~FRfXdy#Y&^Ua%!aO.!(a)Ua;=!a@aKap!a-,a!Ta]a[rSa]p?[y82sK=Bq~;:p:~<5p8Pw:5p7d'#Y'Wf(;RnRi[u4w&RgJJvG'!6Vyh=<r#ijuuv/sIKuYD'ZtG@3p9~Gr&d2#`(g<vtRgFj`u5w&rqpxRf2CJuY!+:wfnTOu!5Rg}jNs1ucv&RfwJvA!&3@q|BDcC#T,k/unq8w8Q5RkTklwQuzunq8w8Q5Rk9dga#!a'!a=#a0!:+Tb*b@aO.a4!aba8aFJv^}?!VyR~Dr<g;u%Rn.~<5p[x'e`wNZtR@3p]Pw:5pZhNvjBp.woe_g5u-r4JwF!%DtO3:ooc7&!#:p^3DtpLuGw(!+%)Dtk6Vz#2sd=<r8d'#Y([y#<x3gJt`w@!)%}MRiowzikRij=]ilxAf3,U(#B2Rf#g0v-Rm[ck{`U#]giKv3>)!&6Ri154s,KuGB_%@r68r:dJ|t`#X(9<E|u2@H|rx3gJu?w'!+'1Nu7Reg4=H~+9<wxgY95Rm]xLggZ-`(X}U2:Ri4h<uOawRmsJv__5@bb{jbV~3dka#a'a]!,#a+U=a>b6a3b%!/aKa/)!arwve^VyJ;:pR~DpTg3uJpS~<5pOPw;5qmPw:5pNOu!5pQJvG'!6Vyx=<qoJvA!{~Jup!%@qk7Rn/KvyD!}''[xz;>wkh'?Rh,x8gyt`w5D!&),(SgyccRgztJ@3pPB5p#d'(Y#<]mmifubw&RgoJvE&!82s^JvF&!8Rf,ADb]~;x=h'rNu]vK!,%'*0RnORh)4Rh*AqQg-vaRnNg;wHwkh'ba~4cE#Ta*x3gctyw@'!+%RnFRnD<4Rn@hFvK5RnCxWg[#`&a0Ua()`1Rm75Rg[c]%X#qi8Rg^NvdRj>BwzgZauwji7Rm6A4wgg]d1#&(*,.0a#Rm;Rm<Rm=Rm>Rm?Rm@RmARmBe%#^^^Xaea?aC/b+(,!a+a#!a/!>a&Ta<aKbD!2wphBRnk[yPw}hE|.=Br-3Dtm>6Vy~g6urRf.x,hPrNav!%'RnqRo%Ro#Nu;q[Pw;5r+JwNZtM@3r)d'#Y'Weh;xChL#`&RnmRnoKu}>%(!Rne~Bs-;2wjcussJv+'!aYSO}6@B<5?ba~8LrNvj!.%*ROwungw~ng~:9;Ri^>wtnig;wHRnixDh@|(UZ.x1h@|)!#:2<H|*xHn]#-UX'3Ro)z=iT}6ARns=Bwsn_wpnaRncw]aR(#UXa&Ua*a/=]iPd'#Y&Ro'WnXf{QRm2hNvj]nZd`'T~&1`{|`#9b]{}c:'!#Wl{>@=be}]?cl{{U#:5Abb}Jds#^YaF!a*b4a#a3aPa>&Tb!bH!*a_!Eau?/a&RjY<]gj>6Vz*;:pe~DrZg,QRj1JwNZtX@wihspcJvZ&!VyX9WmOJu|!|N2WmHJvh&!]ht~Bpbcn&T(!#RmQ<s7Nu;padH#X'`+WmJ@>RmKCARhnKup=!)&Wf+:RhqNuPpf9c!#'45pd5AwghpARn(Ls@w!%,)!RmP@Wfe<E|IJva!&WmNg8vsRmLd`*.`#Y'Xa!axRn*]hrA8Rhug5s@rXg8u!RmMd8#X'X*3@rV72smdI*#UY&RmICARho~GsgxVgd)Ta'U-Y&Xa!T#RnEWnA@Wffg1uDRi0hFvK5RnBxGnG&#`%owp)@wsf+bX}Ze-*1!a*^^^Ua|!#a.aq&Ya2!a>.a6!a:aO`aJDtL[y`@Wg#>6Vz12@wzoYRoZNuPRi!NuPRhzg=ucRi,@=b`{Yg=ucRi-ACJvB!&Sh[ebSh]ebi`wUuFRm4Jw2_[y0JvB!.<Ju(!&SoG}6Shd}6<Ju(!&SoH}6She}6Kur@._g5vHRieJvx!{L2G{Kx6gd'T#?Rh82Wi5cZ#X(g1w)Rm5dW-Y(Ta#!a)!#aYa=wnfE=su2>>bU{0j9udv:<svj8uQv-7RgHdE%#^'sq9sp=>Bb_{TJv`!&g/r|snj6v(us5d,#Y(56H}[978H}]Jw5!&g1rushJvB!+j;v{u5?zDhd}6}bj;v{u5?zDhe}6}ce*#`(^^^a[aea!=!a6a*aoXb1a.!aAbL!b>,b'aL!aV@Wf|2Wlg3[y/JwNZt^@3piPw:5pgJunZou3@rsJva&!Vy_g<v~Rm#JvG'!6Vz0=<r{Ju{%!:pj@WfsiXuJu3Rm:JvZ&!WfA~Bph@c4Z&Dtwax5rubx(#:awRk1@d,#Y&RfjRfid1#,Y(@Wfp2Wlrg5s@ryKu[@!,'=]ig9wlk?Rk>g5u-rqJvy'!@9RkQcH(T#=>Ri~@<wkj(Wj(KuZB*!&<7rw@9RkRcH(T#=>Ri}@<wkj)Wj)dg(Ta2Xa9X#`-!a*CARhg@@=I}d9x;c~#X%so=<sj>2@@=aybb}XjWv0Q~EfEj3vLv;<d,#Y(56H}`978H}_dgaPaFa'a/!#a3Y0a_a;a|!1(a7-[yE3[xt;:pJNvZrrg3uJrvJwNZt=@3pIh=rt3rxPw:5pGOu!5rpJvG'!6Vys=<rz@c4Z&Dt(ax5rtJvZ!&~BpH@wsfNg-vaRlNci*U#=<wei<F}a5@Jq.!a*JQ!%@qZ23d(#Y&RjH5]jCk!u7w&u0udARjFd/prq=tyvpaEa(a:.!a1aZ(@@=I}:9wpd%=<sX55w_h}@@=I{t=ay<aU@@=I}T=ay<2@@=I})?C9:9au@9Cb]}DP~=x-fAZ(2Wl1=ay<aU@@=I}>5@d##Y+jTv|vV~EfFj]uNpn~FRfGdgaK!Z2&!a8a-Tb({E!acTbM*!a(DtY[yYd'%Y#sl[y*hHvh>Re5x2c{Z}.j4uCvcawRiMd+#X+_x&d!},<5RkX;2Hzw@x,gavfB-!{CcF&T#Roe;RodwWbBg5urRgaKvHC*_6Vz+<4opieuew&Rmq@d]&Y)X,T#X0Rh}<BqP=4qS9:ReMg/ujReNJw0!/<Jui%!bd{kawwnemRelAxUa?a3#*.&UX(Ya+a/RhvRnQ<o}9Wmtd-#Y&RgSRmw9;Rmxay=Rmyg-vaRmuxEhSrNu,v-voC!%(aR.a(a7+1Ro1>Ro5CE{A9b]{@;5x#eO{:g;urRi+KrNA!%(Ro3>Ro79;Ri_Ku@>{;&!x%gX|{KunA_+g5QRj/g3u5Rj#g>uERj%wio/xRhS&!,!#^1U}wba{8>>@=be}qC@:D5ba{7Ku+A&!}x?ba}t>>@=be}se(aA^^^Uat!b0#{pa+awUazbGa#aLb9bgaWac'a5TbS=Br!d1#`%scp_Jvl!#rT>Re0JvX&!VyN=H{Fcm#U&:pY=ReaJv2&!]h0=]nUJvG'!6Vy|=<r%JrM_=]h2@Wlud'#)U'Wf'b]{i=]h/Jvh!&~BpWg=v]RnMx+ny#'Nu;pVwjnu=]nwxJnx,T#`&Reqwjnt=]nvieu9vrRjLLuYwP(#+!th@wih5pX~Gr'g5v/Rh4KunA'!-CARnP@wwiN:Rm_9x'cvw>!|l=<saKvAA!0&3@q}>w^e1bp#&Re2Re3BDx7gH#T|f5H|eKuZ>!%(:qNAH{]Jv6!+3B2B9=b^{X<5<B92:E{ZLvhwA(a;a%!igQuyRmad+#Y}m@3Rh5d8#X'X*:AqUAHzmaxwbh<aXRnVcF}RT#Nw&cj#U(BWnug/vsRntdka)(a3+.Zb7aYYan1!bVa@Xa}[y^@b[{G=H{+hFu73Rj&Pv#5ReQcK%T#sig1v{Rj'Ku+D#'!t]~Grm~?rkKuMB!01d5#`'Vy.ta3Dtu~Hroc8#'{^45s85AwZbP&!#Rn!wghxWn#KvEA!)&2RlA2RlBx:h|#(T,=]j09Wobz>x]z/@awRoTd+#Y(az]hFhCrm4d,#Y+jTv|Q~EfMj]uNr|~FRfOdCa!Xa9_X#@<plJvf!%b`{(9;Rgwc;.!#2x7cw#T|UDb]|T5Ju={(!=@E{&Jv)&!Ab`{'awJvf!~*>>@=be{#KuY>!+&4Ezyi[ugv&RjIdea+T)#UXa&T-T&a!Rh9auRmW=]kLg5vuRn+g3u4Rn-Ow6ARn,hHus5xNk?#UX(U~)/g8v0RkD~AwkkF?Ri.OuNBwkkA?Ri/d|a2`a*^UYa.!aBTZaTa'Xa;!(!2!-a#b2[yC>6Vyq3[xr2Wi?g1rusVh%s?DtF~<5rbJs;%!DtBfswKtCj[uvuSsEu3RgVx3o:u+wN'*Zt;@3rd~Grh~?rfg8w)Lq)qE&-a%!>bI|`jWv0vV~EfCjTv|vV~Ef@j]uNpn~FRfBcK#T']gWNu7x,k7q4ai(0!hHv8<RhmkMu9vrsBuev/RhlCJvB!,g<v{wchh~@:Rhji[vrv{wchi~@:RhkdS&a5UY#Ta!RgPwwiI5BwciI~@:Rh`x'iJvj'!5]iJPu8Bwch]~@:Rhach)U#h3rp]gLh@t|Ax,hTq3ah!-(~@:Ro0Ou!5RhXj^v(pyw8unRhVd|)`,^UYas!a?/a2Z'a^Ta{Tb7Ta(a#!a,Wf&9sZ3DtAadamov=Bqt3[xig8vsRm~>waiL2b`{QJv*_Ouv2qgj<v]v2BqfdR'X*X#Y-@3qr~Gqv~?p6hHv-]glPup5Lq+q?_%*b_{qF{n9b^{rOu4ARhpKvCD!+&~Bqp:5Dbb}nwoiKl&unuTuBv]v+ueunaXRf0=Jvh!0nKufu8v1w&w7q%w&uHrz:Rgnj5w,uxDJq/(!hNw'5ReCk0s2u3w/w'5ReFd>Za&!*UaA=<wkgsRnSJv^!%Refifw3vyRgOKu_B'!,<]gkiiu:w&Rh<=C@a^<B57@2F{[<B5@aW:=3away9A5aW=<B=C@a^<B57@2F{Ie-#`(^^^bCara.b8aza6!/bZ,!adTbnTbOb+aFaS!aAT9@Wf~2Wli3Dtl2@d,#Y&RfnRfmJwJZtN~GqyJva&!VyMg<v~Rm%iXuJu3Rm9Jv[_=]ih9wlkDRkCd1#`(@Wg>2Wls3cH#T(@<Rj*=>Ri|b~'#23s9h<~El.d'#Y&Dtxi^rzvdRl#d*#U%(o|B2s`hJwSaxRmDKv4B&!1:Rmdd5#`'Vx}to~Hq{x'f1v3(!BA5ba|bJv_&!Wfug1v]ReIdO+U/Y#&G}-8wze=Rh{g1v]ReHg/uQRf/by#)ibQwERl/cH#T(@<Rj+=>Ri{cNu+vlax-!(#a0qa9<Rii2;;bU{H;x<i=&X#Rk`<4wwi=C9H~8xAI(Y#<azRi@45wXI<B9;5bb~7dL(X#Xa(+!aL6Vy{g5QqOau:5au2@ay547EzbxOcU(UX-T#Ta#:Cbb|A?wjh/b_|SOw6ARgtihr}u7Rhy<d1#T)X1@@=I|~=ay<2@@=aybb}Sj3vLv;<d,#Y(56H}A978H}@dGpvs@uAu`vcw9*!aFa+ai%(b!aXa8.a?a[ozWey=sU2@G}Nch&U#Rf_WexKu+D#'!t:~Gr`~?r^j]uNr|~FRg*j^psurwJt|RmcKv)@&!)7Rkv~Br[@wxfO:Rl3co#U'6Rezj_q#vIuavjRltwzeyh@vr5JqD0!>aY?C9:9au@9Cb]}9cl#U*5;5<H||jbuus1ucv&Rfvg1v~d/pppzqFr^a--a~!aMat1(hFv;Wiz@@=Izoj5uuv-7Rix~Cw`fk2WlVcZ#X,k)u3vWs@u2]ktg;wEx'fBq(_2Wg/jTv|vV~EfoJv]!15x'hzqG!(P~EfU~CRl_j6v(us5x4i-#T(2WmZ?C2F|d>Kq<aj1!*jTqIsBv=Wl`~Cw`fi2WlWj`v0u*~>RlR=c>Z,k#u3vWs@u2]kr<c1Z+jTqIsBv=Wla~Cw`fm2WlXdmb3!a{(arZa`bkTa%TbQTa-a9+c'!aM!/[yL=Bqug.w'RifhFvyDRj.g>vgwyk^9]k^Jv3_@WfbAARkhJw2_[x|JvB_wkoIRoKwkoJRoLd'(Y#<]gm=<9<H|yd'%_X#skDtb3awwqkgNulRkgdB#^',9:p'hJwSaxRmEBwVb8@4=H|qLu+w50&!)@3qs~?pU>Awwn;;Rn=c:Z'ARn<=<qwKvC@!/&~BqqJv6!&]eVb^z^xRge'/a%+^`#Sge}6<4Rn3=]n0Pw2>Rn8Jw0!&>Rn:>Rn6cY#a7+!a&=<wkaNw~h3z_c5Z{=wjh#=]nLKv^D!&)Vyz=bW|swYb<WetcG#T(2wxa@qVx@gD#Y&b^|V5JwG&!5bb|pg/w&RgD@x=kHs=uAvn!a%%/'+RmSRh694Ro`g-vaRmRhHv-]mlxCcS#`&ba~.5cD#Ta)P~=d,#Y(56H{>978H{Dd_#{2^Y%_+qbbb{6g3sERhsbU{?dfa.,`a(Xa<!aiX#(55RiG54RiHcI#T'WiU3RiVNvdwtfcRlKNvdd,#Y&RlHRlExQgf.1*^T'X#Sgf}6Wn4=]hfPrk>Rn7Jw0!&>Rn5>Rn9Lunw?&a2!,5<oq@@wqfdRlJj5Q~=d,#Y(~ARfcOuN]fdDKw;ay(}i!547E}j?cI#T(@5bV}iCbV}hdv(^^Tb?a40,b##Tbo!a*bR!a<b|a/!aKai!aU[yK=]o^g:v>ReGJwPZtK<7Rh+h<~El,Pv#5ReR@awwxjCg,ulRjDJv6&!]j!z?aQeeg>w=Sh<eeJw;!&axEzOg,Qosc!#*:wkeJ]eJ>x'h-u(!%Ro.w~h.zPdNZ(X,Ya![x{;9ReY;wkgxRiF:x?ap#Y&RmUg<s2Rkod]+UY0TZ'!a&A9sw<=bczLNvuw{gqzNhJwSaxRmCKuLay!#&s_Rf-55b^{uJvZa!!c%#(55Ri654wmiu5RiuawLu,vp!+}^%b_}Y9;wkgxba}o>A9:=b^}zKuh=a''!3awRk3c*'!#aHRk6c+Z&Rk5Rk4Jv)&!awRjSawd9*`#0?C2@EzMj8u<uJ5RmbjQrquJu3x,k>uq@_+=ayb^|W~ARkEOuN]k@7dhzV^X/X&a-#zRzSb`zXcJzTT#2WkVKvDBzW!%FzY9;5bbzWjQrquJu3Jw3%!b`zU=ayb^zQd:#X(T-a!6Vyywxh}=b]{Jg=u1RiAdGp~qHtzv!w(wA+a+a;<!aJaYai'anasb(=azRmV:Cbb{MLq2vb!%')RjuRjrRjtRjqx3jnqCw3!%')Rk(Rk+Rk&Rk)Lq2vb!%')Rj{RjxRjzRjwLq2vb!%')RjsRjpRjfRjex3jcqCw3!%')Rk'Rk*RjkRjl9<CbbzfOu4ARhxLq2vb!%')RjyRjvRjhRjgx=joq*uKvb!%')+-Rk.Rk%Rj~Rk-Rk#Rj}x=jdq*uKvb!%')+-Rk,Rk!Rj|RjmRjjRjidAq&qKs@uAv8Aa.'*-a@a&0!aM@a5[y73Dsy3Ds|3Dt):wxgI2sHJwJZt.~Gqxwsf0ikrzt}Rl0Jvy_[xj~HqzKv_A|D!&WfP8axRoVcf,U#k(v]v+ueunaXRf1Ju}'!g8u#Ri=jQw!sCunLprq>!,')~<5qeGzq9F{W=c##%s5au:5aU3CBE|;d4#X(D!a&6Vygx(b;#(=]ed?C2F{N<capoq2r[a&!aPa9,'Pw;5s:@@=I|,55w_h|@@=IzcP~=x'fCqB_2Wl2>aU@@=I|1OuNBc1Z+jTqIsBv=Wlc~Cw`fl2WlZ~AcTa%!Z+jTqIsBv=Wlb~Cw`fh2WlYk+uNqJsBv=WlSg,u3dca3#UXaMYa)TaB-=cM|7T#<bI}l5@B932:aV2G{BOuNBJq:|M!5Ezt=<B=C@a^<B57@2F{v>cB{/T#=ay<bI{3Jv6!a.6BKq0ah&+!5E}HP~Ef{978BaU@@=Iza<7d#.Y#978BaU@@=IzH~AJq0!(@@=IzG978BaU@@=IzFe,aU*Y&^^^bvJb,b:bFad!a,c2Ta>aL.bo6!a#CbTa'T#Re{2Wlh2@G{yg6t~Ro_NvdRfticuRQRllJv3&!x&c|zs@Jw3!%RflwpfkRlpKuL;%(!Re<@G|C2GzdhIvuBwgjAg-u0RjAKQB%!(GzZ@G|5NuuRl7d='T+Y#Vy[g<v~Rm!==G|>JvA!)@wma=]m1ifuaw&RmnLs@vT'!|/+[y,g:v>ReTJw1!#qX=x!eC{bLu+wT&)ZtZauq_~Graci&U#F|89:r_Lupvq!.)&2RlG8RfaC=x!eF{_h?rpWlmd&'!#X|&]k::xJey#`'T|+<E|&2@H|%dE#(^,g;u.RiEg6vjRiC9xCkA{O|zY#g=ucRmXKs0@!&*@G|m@awRknJuh!,3d(}gY}eJvj!%Rm):Jw3!%Rm+Rm-Ls0w(&!a(a#@b[|6cZ#X'7RkxWgAOu4ARn'dH'U#Y*Vz-Wm'CARm}d]*#a%^a*T'aK!a<9bV{PC=p*Jw4!&SgxcbB5r]idw(wBRmF7xFkt#&`(Rm/Rm8E|!JuY_9:Rl5=wrgr2:bbxd@xXfB(a*#T+!.X0X1Ta/a'T&RlDRfL>RlyARl9b[z[>RfZ:RlL:RfRwlg/ARl;9;RlxKv,A/!%7s69<74=BA5ba{-8Bde#`a<XaKYa1,a'P~=wxfB2bZ}}?C972@@=I}r8@55B9;5bb}G978B2@@=aybb}3j3vLv;<Jw3&!>Rfk=ayb^}4~Ad1#`*@@=aybb{w2@>==<bbz]dx+UY#^UaF!a9!bB'Ya1.!ajXa#%olRhD[y=3Dt#Ov5BrHKuMB%!(Rf^Wep~HrJwkiQjKr|~FRg)Ku+D#'!t5~GrF~?rDdV)UY,Z/_7RkuG{<~BrBg,rlsO:235B@bX}|d?a1!#`(6Vyn5@d##Y+jTv|vV~EfIj]uNpn~FRfH7Lq2vb1!a9-978BaU@@=Iz9978BbU}#~AJq0!(@@=Iz8978BaU@@=Iz7~AJQ|}!978BbU}!JvkaK!AdUa21-U#`a+(g/vsRn~Ou!5RPj:rmu9WhOjXuvvNr}:RhAj^v(pyw8unRn[kPr}p|u7vwv]RiSBd;pppzq@qHQa?(b.!a.a`@.|xa(hFv;Wiyj5uuv-7Riw~Cw`fg2WlU978BbU|wOuNBJqG!(P~EfD~CRlQcZ#X,k)u3vWs@u2]ksg;wEx'f@q1_2Wg.j]uNpn~FRfqJv]!15x'h{qG!(@@=IzK~CRl^j6v(us5x4i,#T(2WmY?C2F{1>Kq<aj1!*jTqIsBv=Wld~Cw`fj2Wl[j`v0u*~>RlT=c>Z,k#u3vWs@u2]kq<c1Z+jTqIsBv=Wle~Cw`fn2Wl]dn1#c(a(b^a2!b/bAT(bj!aDa7bu,a_a{c0!2T0g:v>ReD2@G{42@G{5~DpM~<5rc=Bx6i>{RT#RnI@zCx]y]z:2Jv[!zr5Awyk]9]k]dD(Y+X#6Vz.g=wKtgwhaCwgmTWj2Lu,w%_+/[y-B;b^xeg3u3Rj-2@bX{*KrJ<!+'@Wg(g?QRlC@Jv`!%b[zIwsfII}8JQ_@w|kW|=Jv(%!AqcOuNBJvEzh!bYzjLs@wP#(0!oy@>RkdJwMZtc3Dtd@BcG#T'9bWxg2@2Fznd*#Y+;2x'c}w<zizixNgwa#Z'U+!/!a'!a+w~g~z6wcn{Rn}wcnzRn|5Rh%=]nJg5vuRmvNvdRlvcprJu}w*az*a#!%.a.'Bot9qT]kj@Wg'ay2Gzv@Jv`!%b[zEwsfHI}1;ck#Ux`<Cbbx_Lu+w!a&0*!wko*wwo,So,}6Juqxf!E}PigQuyRm`d3(`#8>Rn%:A5B;bZ~%KvhCa!a2!x>k7#Uxb@b{#xaRk7Jw0!)>wwhlShl}6>wwhmShm}6CJvB!.x'hhvj{!!5Bwkhhbaz}x'hivjz~!5Bwkhibaz|xEhTrNu,v-vpD!a%&/)a3a.,%Ro2t[CE{)@3re9b]{%wjo09:rgc:Z&Ro6=<riifuaw&RmoKrNA!%(Ro4>Ro89;Ri`dSaL'UYzxZb)7Rka3xRhT&!,!#^1U}vbaz{>>@=be}yC@:D5bazzKu+A&!}{?ba}y>>@=be}wxBh[t`u~vJvr!%a!a()a,a0a4RoC=]o;Ju(!%RoGRhdwjh`=]oAg>w#Ro?g5vuRo=NvdRl|Ku]C.!&;RoEJvB!%RoORoMBx'h[v+_?w~h`}~5?w~hd~!xKh]oiptu-utv.vp!#%&a30a@a'a+(a/aOp(o~p!RoDJu(!%RoHRhewjha=]oBNvdRl}g>w#Ro@g5vuRo>c[#X']o<CauRoRAd-#Y':RkpauRoQKu]C.!&;RoFJvB!%RoNRoPBx'h]v+_?w~ha}t5?w~he}ue!/UbhYacXaW^Tc&a;b:a-c/#b&aja1(!cL+!bKbt!bmcRc9aIc?8[yW3Dtt94Rg`Jv}!&SiRMzBhEebShEMNuPRe>x7gL#TzuwjirRipc<Z&>on;>z=h-MSh.Mwqczx'a7vj&!>Re4@=ResJt__NuPRi*NuPRi)j]uNr|~FRfzKrJ>_+@Wfy@Wf]2WocKrJ<!+'@Wg%g/QRl@@Jv`!&awRl<wsfFIzgLu(w*!.*&ShBMwvhIRhI9;RhNx1hK'!#Sn]Mx1hK~0!#:2<H~7cNu+w7D*'1ZtW>Rn1~?rOc:Z&Rn2=<rQ<7wjh&=BSnLMc]#X(6Vz)w[b=a!U#9wzgMc3#&(RgMRitRis<x,gKt`ax!&+SioM=BSilMc3#&(RgKRinRimKurB,!&SiQMzBhDebShDM6BJQ!(P~Efx978B2@@=I}WLrJw!!,a*&@G}O@9wkibRid@@x'fKwC!&SlDMSfLMjUv~Q~EfKKv3@a+!(hFv-]mpx/hYZ(C5RiWz<o/MwkhY?So/M@x,gbvfB*&!SgEM:SoeeehFu3:Rgbda(,^TZa)X/7Sg[eb:2RgI~BrMC@wgkc:wwkcRerx3h(uUvK!&*,SnOM4Sh*MArRg;wHRh(x=h;rJvPwI!a4',a'0@Wg&=BSh/Mg>w=Rh=g3w*wwgGRgGcW(X#;Sg}M2Gzk@Jv`!&awRl=wsfGIz`dKZ*T'Y-:RhR7RhQg5u-p`j6v(us5d,#Y+~Awkia?RicOuNBwkibba}Ld6p~tyu_vbAa'a+!a/'a3aEa8a!>Sh,ebJv{!&Sh@ebSaReb9;SgwebNuPRi(NvdRl)NuPRi'hHu^<Rm^Jvv_@Wl(g;u1Si/ebKu'B&!*Sh?eb@Wl'z@aPeb95Si.ebcpputyvjB)!,&a+0a%ShAMWeK@G}C@WfJ9;RhMwvhH9w{ia}ix,hJvRA1(!zAn[MRhHx1hJ~*!#hFv(BSn[MBJQ!(@@=I~'978B2@@=I}2db.Ua<'X}+T#a0XaG2G}E;wkg|wuh!Rh!x,hZu,@)!&So0MVy)C5RiXACJvB!&5RiY5RiZg8w)cG}*T#2@bU}=KsA>(!a.3wkhZba~(x,h^u(A!&(SoCMRhb5Bz=h[eb?w~hb~6x,h_u(A!&(SoDMRhc5Bz=h]eb?w~hc~6e)aA1T#T,^^^c-bMb&blcPaP(a/!0!bA=b5c@a(!bfbrc#2afwmhARnjwchORnp2Wlf3DtsNvdRl-2@wpa<]m0bx(#:awRk2@Jw3!%RfhwpfgRlnKQB%!(G{V@G|'NuuRl6d='T+Y#VyUg<v~Rl~==G|<Jv+'!aYShC}6@B<5?ba~8@Jw3'!g2QRljhLrpWlOd+#Y'g.w'rIg>w*wgj@g-u0Rj@Lu+wT&)ZtUauq]~GrGci&U#F|39:rELrNvj!.%*RhCwunfw~nf~:9;Ri]>wtnhg;wHRnhx3hDs@v~!/+'@Wfr@9RkSNu&Rlo=@<5GzoKs0@_+@Wl+@awRkmJuh!-3d(}pY#qWJvj!%Rm(:Jw3!%Rm,Rm*de&!1U-U#`)Re;@G|.@9Ri82@wjfvRlq=@<5GzpLvOvr!).&2RlF8Rf`C=x!eE{.Jw3_g2QRlkhLrpWlPde(!#U{s,UXa*Ta'[y'g:v>ReS;x0PZ&RnlRnn~HrKJw1}f!=x!eB|2w]aP(#Xa&a*Ta.Ua2a7=]iOd'#Y&Ro&WnWg;u.RiDg6vjRiBNvdRlzhNvj]nYJuW_2Wm3x)kFze{9d])!a.!,Y01!#&aC!a3RndC=ox~BrC@2b^{pg,rlse7x'ksuq!%Rm.E{xidw(wBRmGx9o+)X#wwo-So-}69:Rl4@xSf@a#XZ'X)X,Ta(/ARl8b[xc>RfY:RlI:RfQwlg.ARl:9;Rlwdn'#^XafaQa1X1TaHTa)@b[{zcZ#X'7RkwWg@Ou4ARn&x)kG#{,g7u/RkGdH'U#Y*Vz'Wm&CARm|bx#(A]gUbUzJj9Q~=d,#Y(56H}l978H{U7d,0#U*2>ABb_xZ978BbU{e~AJQ{g!978BbU{hxMh?ad{oUYZ.x1h?{l!#:2<H{mx3n[t{vl!,&a%3Ro(z=iS}6ARnr=Bwsn^wvn`Rnbd`*T}B0!#^X'BG{c9b]{a>>@=be}F?JvS!&BG{d7BG}(Bde#`a1X,Ya@!a'P~=wxf@2bZ}I56B2@@=aybb}08@55B9;5bb}<j3vLv;<Jw3&!>Rfg=ayb^}&OuNBKuLA!)a!P~=x#fD{f2@>==<bbzl?C972@@=Ix^d6rSu,v7w*C(0a)a6#B+a%!sQ[y?3Dt%3[xn~<5rLOu!5p@Ku+D#'!t7~GrP~?rNKvlaya7'!h+v-5qMg=t|cd,U#5AAaa5Abb{S@52B5@a[@52B5Gx[iXueu;d<#`a(!/549C;ag>23ExY5@Dah89b^~689Jv)!~2b[~1Lv'w(%*!a#bX|aPrmawRe]keu7uhv-q6rxu,q`xTo]/a5aU!bNaDXbi!b-!ao!b<bwA!#5@B932:aV2G|:d-)Y#hJrL>RhG<7@C5<H|_=Cau:5aj5@B932:bJ|ng>vIbs)#?C2F|9jPv0w.vISh-MKvUaz(.!9ABbb|[5;5<H|Eg>unwfh;9:4E|YjQsBt|vjx'hYq3!(?C2F|J:2<BaY?C2F|GOu!5x,g|p{ah!-(?C2F|c9:4E|OjXuvvNr}:Rh&i[w*t|cd+U#jJvsu)vsSn~Mkfrmu9p}u7vwv]So!McW#Xa!ax5@A5aY:5;5<H|>kJv~vYrquJu3x4ib#T)2@SmZM?C2F|Bj:rmu9@xPhI(a*a#U#`a3-5Abb|L~@:RhK9:4E|0@52B5G|#C::aY?C2F|-:2<BaY?C2F|.5Jvk!a)javYrquJu3x4ia#T)2@SmYM?C2F|HAxPhH(!a#U#`a*-5Abb|4~@:RhJ9:4E|R@52B5G|F:2<BaY?C2F|Sc^#Xa2j=Qq5CJvB!-g<v{z;hhM?C2F|Zi[vrv{z;hiM?C2F|XKsA>!a)-g<v{z;h[eb?C2F|]i[vrv{z;h]eb?C2F|^iZu.vix,hZq3ah!.(?C2F|QOu!5ShXM:2<BaY?C2F|P", 13494, 2713, 49, 25, 61);

  // node_modules/entities/dist/internal/bin-trie-flags.js
  var BinTrieFlags;
  (function(BinTrieFlags2) {
    BinTrieFlags2[BinTrieFlags2["VALUE_LENGTH"] = 49152] = "VALUE_LENGTH";
    BinTrieFlags2[BinTrieFlags2["FLAG13"] = 8192] = "FLAG13";
    BinTrieFlags2[BinTrieFlags2["BRANCH_LENGTH"] = 8064] = "BRANCH_LENGTH";
    BinTrieFlags2[BinTrieFlags2["JUMP_TABLE"] = 127] = "JUMP_TABLE";
    BinTrieFlags2[BinTrieFlags2["VALUE_MASK"] = 8191] = "VALUE_MASK";
  })(BinTrieFlags || (BinTrieFlags = {}));

  // node_modules/entities/dist/decode.js
  var CharCodes;
  (function(CharCodes2) {
    CharCodes2[CharCodes2["AMP"] = 38] = "AMP";
    CharCodes2[CharCodes2["NUM"] = 35] = "NUM";
    CharCodes2[CharCodes2["SEMI"] = 59] = "SEMI";
    CharCodes2[CharCodes2["EQUALS"] = 61] = "EQUALS";
    CharCodes2[CharCodes2["ZERO"] = 48] = "ZERO";
    CharCodes2[CharCodes2["NINE"] = 57] = "NINE";
    CharCodes2[CharCodes2["LOWER_A"] = 97] = "LOWER_A";
    CharCodes2[CharCodes2["LOWER_X"] = 120] = "LOWER_X";
  })(CharCodes || (CharCodes = {}));
  var TO_LOWER_BIT = 32;
  var CONSUMED_SHIFT = 21;
  var CODE_POINT_MASK = 2097151;
  var CONSUMED_OVERFLOW = 2047;
  var longNumericConsumed = 0;
  function unpackConsumed(packed) {
    const consumed = packed >>> CONSUMED_SHIFT;
    return consumed === CONSUMED_OVERFLOW ? longNumericConsumed : consumed;
  }
  function isNumber(code2) {
    return code2 - CharCodes.ZERO >>> 0 <= 9;
  }
  function isHexadecimalCharacter(code2) {
    return (code2 | TO_LOWER_BIT) - CharCodes.LOWER_A >>> 0 <= 5;
  }
  function isAlpha(code2) {
    return (code2 | TO_LOWER_BIT) - CharCodes.LOWER_A >>> 0 <= 25;
  }
  function isEntityInAttributeInvalidEnd(code2) {
    return code2 === CharCodes.EQUALS || isAlpha(code2) || isNumber(code2);
  }
  var EntityDecoderState;
  (function(EntityDecoderState2) {
    EntityDecoderState2[EntityDecoderState2["EntityStart"] = 0] = "EntityStart";
    EntityDecoderState2[EntityDecoderState2["NumericStart"] = 1] = "NumericStart";
    EntityDecoderState2[EntityDecoderState2["NumericDecimal"] = 2] = "NumericDecimal";
    EntityDecoderState2[EntityDecoderState2["NumericHex"] = 3] = "NumericHex";
    EntityDecoderState2[EntityDecoderState2["NamedEntity"] = 4] = "NamedEntity";
  })(EntityDecoderState || (EntityDecoderState = {}));
  var DecodingMode;
  (function(DecodingMode2) {
    DecodingMode2[DecodingMode2["Legacy"] = 0] = "Legacy";
    DecodingMode2[DecodingMode2["Strict"] = 1] = "Strict";
    DecodingMode2[DecodingMode2["Attribute"] = 2] = "Attribute";
  })(DecodingMode || (DecodingMode = {}));
  function determineBranch(decodeTree, current, nodeIndex, char) {
    const branchCount = (current & BinTrieFlags.BRANCH_LENGTH) >> 7;
    const jumpOffset = current & BinTrieFlags.JUMP_TABLE;
    if (jumpOffset) {
      if (branchCount === 0) {
        return char === jumpOffset ? nodeIndex : -1;
      }
      const slot = char - jumpOffset;
      if (slot >>> 0 >= branchCount)
        return -1;
      const stored = decodeTree[nodeIndex + slot];
      return stored === 0 ? -1 : nodeIndex + branchCount + stored - 1 & 65535;
    }
    if (branchCount === 0)
      return -1;
    const packedKeySlots = branchCount + 1 >> 1;
    const branchEnd = nodeIndex + packedKeySlots + branchCount;
    for (let index = 0; index < branchCount; index++) {
      const packed = decodeTree[nodeIndex + (index >> 1)];
      const key = packed >> ((index & 1) << 3) & 255;
      if (key === char) {
        const pointerIndex = nodeIndex + packedKeySlots + index;
        return branchEnd + decodeTree[pointerIndex] & 65535;
      }
      if (key > char)
        return -1;
    }
    return -1;
  }
  function readTrieValue(decodeTree, nodeIndex, valueLength) {
    if (valueLength === 1) {
      return String.fromCharCode(decodeTree[nodeIndex] & BinTrieFlags.VALUE_MASK);
    }
    if (valueLength === 2) {
      return String.fromCharCode(decodeTree[nodeIndex + 1]);
    }
    return String.fromCharCode(decodeTree[nodeIndex + 1], decodeTree[nodeIndex + 2]);
  }
  function parseNumericEntity(input2, numberStart, inputLength) {
    let offset = numberStart + 1;
    let cp = 0;
    let digitStart = offset;
    if (offset < inputLength && (input2.charCodeAt(offset) | TO_LOWER_BIT) === CharCodes.LOWER_X) {
      offset += 1;
      digitStart = offset;
      while (offset < inputLength) {
        const char = input2.charCodeAt(offset);
        if (isNumber(char)) {
          cp = cp * 16 + (char - CharCodes.ZERO);
        } else if (isHexadecimalCharacter(char)) {
          cp = cp * 16 + ((char | TO_LOWER_BIT) - CharCodes.LOWER_A + 10);
        } else {
          break;
        }
        offset += 1;
      }
    } else {
      while (offset < inputLength) {
        const digit = input2.charCodeAt(offset) - CharCodes.ZERO;
        if (digit >>> 0 > 9)
          break;
        cp = cp * 10 + digit;
        offset += 1;
      }
    }
    if (offset === digitStart)
      return 0;
    if (offset < inputLength && input2.charCodeAt(offset) === CharCodes.SEMI) {
      offset += 1;
    }
    if (cp > 1114111)
      cp = 1114112;
    let consumed = offset - numberStart;
    if (consumed >= CONSUMED_OVERFLOW) {
      longNumericConsumed = consumed;
      consumed = CONSUMED_OVERFLOW;
    }
    return consumed << CONSUMED_SHIFT | cp;
  }
  function decodeWithTrie(input2, isStrict, isAttribute) {
    const decodeTree = htmlDecodeTree;
    let offset = input2.indexOf("&");
    if (offset < 0)
      return input2;
    const inputLength = input2.length;
    let chunkStart = 0;
    let result = "";
    const root = decodeTree[0];
    const rootJumpOffset = root & BinTrieFlags.JUMP_TABLE;
    const rootBranchCount = (root & BinTrieFlags.BRANCH_LENGTH) >> 7;
    do {
      const entityStart = offset + 1;
      const firstChar = input2.charCodeAt(entityStart);
      let consumed;
      let value;
      if (firstChar === CharCodes.NUM) {
        const packed = parseNumericEntity(input2, entityStart, inputLength);
        consumed = unpackConsumed(packed);
        if (isStrict && consumed > 0 && input2.charCodeAt(entityStart + consumed - 1) !== CharCodes.SEMI) {
          consumed = 0;
        }
        value = consumed === 0 ? "" : codePointToString(packed & CODE_POINT_MASK);
      } else if (isAlpha(firstChar)) {
        consumed = 0;
        value = "";
        const rootSlotIndex = firstChar - rootJumpOffset;
        let nodeIndex;
        if (rootSlotIndex >>> 0 < rootBranchCount) {
          const stored = decodeTree[1 + rootSlotIndex];
          nodeIndex = stored === 0 ? -1 : rootBranchCount + stored & 65535;
        } else {
          nodeIndex = -1;
        }
        let bestNodeIndex = 0;
        let bestValueLength = 0;
        let current = nodeIndex < 0 ? 0 : decodeTree[nodeIndex];
        let index = entityStart + 1;
        trie: while (index < inputLength) {
          while (
            // Value-less, non-run node with a nonzero jump offset.
            (current & (BinTrieFlags.VALUE_LENGTH | BinTrieFlags.FLAG13)) === 0 && (current & BinTrieFlags.JUMP_TABLE) !== 0
          ) {
            const jumpOffset = current & BinTrieFlags.JUMP_TABLE;
            const branchCount = (current & BinTrieFlags.BRANCH_LENGTH) >> 7;
            if (branchCount === 0) {
              if (input2.charCodeAt(index) !== jumpOffset)
                break trie;
              nodeIndex += 1;
            } else {
              const slot = input2.charCodeAt(index) - jumpOffset;
              if (slot >>> 0 >= branchCount)
                break trie;
              const stored = decodeTree[nodeIndex + 1 + slot];
              if (stored === 0)
                break trie;
              nodeIndex = nodeIndex + branchCount + stored & 65535;
            }
            current = decodeTree[nodeIndex];
            index += 1;
            if (index >= inputLength)
              break trie;
          }
          if ((current & (BinTrieFlags.VALUE_LENGTH | BinTrieFlags.FLAG13)) === BinTrieFlags.FLAG13) {
            const runLength = (current & BinTrieFlags.BRANCH_LENGTH) >> 7;
            if (input2.charCodeAt(index) !== (current & BinTrieFlags.JUMP_TABLE)) {
              break;
            }
            index += 1;
            const remaining = runLength - 1;
            let wordIndex = nodeIndex + 1;
            let charIndexInPacked = 0;
            for (; charIndexInPacked + 1 < remaining; charIndexInPacked += 2) {
              const packed = decodeTree[wordIndex];
              if (input2.charCodeAt(index) !== (packed & 255))
                break trie;
              index += 1;
              if (input2.charCodeAt(index) !== (packed >> 8 & 255))
                break trie;
              index += 1;
              wordIndex += 1;
            }
            if (charIndexInPacked < remaining) {
              if (input2.charCodeAt(index) !== (decodeTree[wordIndex] & 255))
                break;
              index += 1;
            }
            nodeIndex += 1 + (runLength >> 1);
            current = decodeTree[nodeIndex];
            continue;
          }
          const valueLength = current >>> 14;
          const char = input2.charCodeAt(index);
          if (valueLength !== 0) {
            if (char === CharCodes.SEMI) {
              consumed = index - entityStart + 1;
              value = valueLength === 1 ? String.fromCharCode(current & BinTrieFlags.VALUE_MASK) : readTrieValue(decodeTree, nodeIndex, valueLength);
              break;
            }
            if (!isStrict && (current & BinTrieFlags.FLAG13) === 0) {
              consumed = index - entityStart;
              bestNodeIndex = nodeIndex;
              bestValueLength = valueLength;
            }
            if (valueLength === 1)
              break;
          }
          const next = determineBranch(decodeTree, current, nodeIndex + (valueLength || 1), char);
          if (next < 0)
            break;
          nodeIndex = next;
          current = decodeTree[nodeIndex];
          index += 1;
        }
        if (value === "") {
          const finalVL = current >>> 14;
          if (finalVL !== 0 && !isStrict && (current & BinTrieFlags.FLAG13) === 0) {
            consumed = index - entityStart;
            bestNodeIndex = nodeIndex;
            bestValueLength = finalVL;
          }
          if (consumed > 0) {
            value = readTrieValue(decodeTree, bestNodeIndex, bestValueLength);
          }
        }
      } else {
        consumed = 0;
        value = "";
      }
      if (consumed === 0 || isAttribute && firstChar !== CharCodes.NUM && input2.charCodeAt(entityStart + consumed - 1) !== CharCodes.SEMI && entityStart + consumed < inputLength && isEntityInAttributeInvalidEnd(input2.charCodeAt(entityStart + consumed))) {
        offset = entityStart;
      } else {
        if (chunkStart < offset) {
          result += input2.slice(chunkStart, offset);
        }
        result += value;
        offset = chunkStart = entityStart + consumed;
      }
      if (input2.charCodeAt(offset) !== CharCodes.AMP) {
        offset = input2.indexOf("&", offset);
      }
    } while (offset >= 0);
    return result + input2.slice(chunkStart);
  }
  function decodeHTMLStrict(htmlString) {
    return decodeWithTrie(htmlString, true, false);
  }

  // node_modules/entities/dist/index.js
  var EntityLevel;
  (function(EntityLevel2) {
    EntityLevel2[EntityLevel2["XML"] = 0] = "XML";
    EntityLevel2[EntityLevel2["HTML"] = 1] = "HTML";
  })(EntityLevel || (EntityLevel = {}));
  var EncodingMode;
  (function(EncodingMode2) {
    EncodingMode2[EncodingMode2["UTF8"] = 0] = "UTF8";
    EncodingMode2[EncodingMode2["ASCII"] = 1] = "ASCII";
    EncodingMode2[EncodingMode2["Extensive"] = 2] = "Extensive";
    EncodingMode2[EncodingMode2["Attribute"] = 3] = "Attribute";
    EncodingMode2[EncodingMode2["Text"] = 4] = "Text";
  })(EncodingMode || (EncodingMode = {}));

  // node_modules/linkify-it/build/index.mjs
  var REBuilder = class {
    src_Any = Any.source;
    src_Cc = Cc.source;
    src_Z = Z.source;
    src_P = P2.source;
    src_ZPCc = [
      this.src_Z,
      this.src_P,
      this.src_Cc
    ].join("|");
    src_ZCc = [this.src_Z, this.src_Cc].join("|");
    cache = {};
    opts = {
      maxLength: 1e4,
      urlAuth: false,
      schema_names: []
    };
    constructor(opts = {}) {
      this.opts = {
        ...this.opts,
        ...opts
      };
    }
    set(opts = {}) {
      this.opts = {
        ...this.opts,
        ...opts
      };
      this.cache = {};
      return this;
    }
    escapeRE(str) {
      return str.replace(/[.?*+^$[\]\\(){}|-]/g, "\\$&");
    }
    nestedPairRE(open, close, depth = 4) {
      const openRE = this.escapeRE(open);
      const closeRE = this.escapeRE(close);
      const atom = `(?:(?!${this.src_ZCc}|${openRE}|${closeRE}).)`;
      let pair = `${openRE}${atom}{0,1000}${closeRE}`;
      for (let level = 2; level <= depth; level++) pair = `${openRE}(?:${atom}|${pair}){0,1000}${closeRE}`;
      return pair;
    }
    get_text_separators() {
      return this.cache.text_separators ??= /[><\uff5c]/;
    }
    get_pseudo_letter() {
      return this.cache.src_pseudo_letter ??= new RegExp(`(?:(?!${this.get_text_separators().source}|${this.src_ZPCc})${this.src_Any})`);
    }
    get_ipv4_addr() {
      return this.cache.src_ip4 ??= /* @__PURE__ */ new RegExp("(?:(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])[.]){3}(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])");
    }
    get_ipv6_addr() {
      const h16 = "[0-9A-Fa-f]{1,4}";
      const ls32 = `(?:(?:${h16}:${h16})|${this.get_ipv4_addr().source})`;
      return this.cache.src_ip6_addr ??= new RegExp(`(?:(?:${h16}:){6}${ls32}|::(?:${h16}:){5}${ls32}|(?:${h16})?::(?:${h16}:){4}${ls32}|(?:(?:${h16}:){0,1}${h16})?::(?:${h16}:){3}${ls32}|(?:(?:${h16}:){0,2}${h16})?::(?:${h16}:){2}${ls32}|(?:(?:${h16}:){0,3}${h16})?::${h16}:${ls32}|(?:(?:${h16}:){0,4}${h16})?::${ls32}|(?:(?:${h16}:){0,5}${h16})?::${h16}|(?:(?:${h16}:){0,6}${h16})?::)`);
    }
    get_ipv6_url_host() {
      return this.cache.src_ip6_host ??= new RegExp(`\\[${this.get_ipv6_addr().source}\\]`);
    }
    get_ipv6_mail_host() {
      return this.cache.src_ipv6_mail_host ??= new RegExp(`\\[IPv6:${this.get_ipv6_addr().source}\\]`);
    }
    get_auth() {
      return this.cache.src_auth ??= new RegExp(`(?:(?:(?!${this.src_ZCc}|[@/\\[\\]()]).){1,50}@)?`);
    }
    get_port() {
      return this.cache.src_port ??= /* @__PURE__ */ new RegExp("(?::(?:6(?:[0-4]\\d{3}|5(?:[0-4]\\d{2}|5(?:[0-2]\\d|3[0-5])))|[1-5]?\\d{1,4}))?");
    }
    get_host_terminator() {
      return this.cache.src_host_terminator ??= new RegExp(`(?=$|${this.get_text_separators().source}|${this.src_ZPCc})(?!${this.opts["---"] ? "-(?!--)|" : "-|"}_|:\\d|\\.-|\\.(?!$|${this.src_ZPCc}))`);
    }
    get_path_terminator() {
      return this.cache.src_path_terminator ??= new RegExp(`${this.src_ZPCc}|${this.get_text_separators().source}`);
    }
    get_path() {
      return this.cache.src_path ??= new RegExp(`(?:[/?#](?:${this.nestedPairRE("[", "]")}|${this.nestedPairRE("(", ")")}|${this.nestedPairRE("{", "}")}|\\"(?:(?!${this.src_ZCc}|["]).){1,100}\\"|\\'(?:(?!${this.src_ZCc}|[']).){1,100}\\'|\\'(?=${this.get_pseudo_letter().source}|[-])|\\.{2,20}[:]?[a-zA-Z0-9%/&]|\\.(?!${this.src_ZCc}|[.]|$)|` + (this.opts["---"] ? "\\-(?!--(?:[^-]|$))(?:-{0,19})|" : "\\-{1,20}|") + `,(?!${this.src_ZCc}|$)|;(?!${this.src_ZCc}|$)|\\!{1,20}(?!${this.src_ZCc}|[!]|$)|\\?(?!${this.src_ZCc}|[?]|$)|` + this.get_path_extra().source + `[\\\\/:%@#&=_~*]|(?!${this.get_path_terminator().source}).){1,${this.opts.maxLength}}|\\/)?`);
    }
    get_mail_name() {
      return this.cache.src_mail_name ??= /* @__PURE__ */ new RegExp("[-!#$%&'*+/=?^_`{|}~a-zA-Z0-9](?:[-!#$%&'*+/=?^_`{|}~a-zA-Z0-9]|[.](?=[-!#$%&'*+/=?^_`{|}~a-zA-Z0-9])){0,63}");
    }
    get_xn() {
      return this.cache.src_xn ??= /* @__PURE__ */ new RegExp("xn--[a-z0-9\\-]{1,59}");
    }
    get_tld() {
      if (this.cache.tld) return this.cache.tld;
      const tlds_src = [...new Set(this.opts.tlds || [])].sort().reverse().join("|");
      this.cache.tld = new RegExp(`${tlds_src || "$#none#$"}|${this.get_xn().source}`);
      return this.cache.tld;
    }
    get_domain_root() {
      return this.cache.src_domain_root ??= new RegExp("(?:" + this.get_xn().source + `|${this.get_pseudo_letter().source}{1,63})`);
    }
    get_domain() {
      return this.cache.src_domain ??= new RegExp("(?:" + this.get_xn().source + `|(?:${this.get_pseudo_letter().source})|(?:${this.get_pseudo_letter().source}(?:-|${this.get_pseudo_letter().source}){0,61}${this.get_pseudo_letter().source}))`);
    }
    get_url_host_port() {
      return this.cache.url_host_port ??= new RegExp("(?:" + this.get_ipv6_url_host().source + `|(?:(?:(?:${this.get_domain().source})\\.){0,10}${this.get_domain().source}))` + this.get_port().source + this.get_host_terminator().source);
    }
    get_fuzzy_url_host_port() {
      return this.cache.fuzzy_url_host_port ??= new RegExp("(?:" + (this.opts.fuzzyIP ? this.get_ipv4_addr().source + "|" : "") + `(?:(?:(?:${this.get_domain().source})\\.){1,10}(?:${this.get_tld().source})))` + this.get_host_terminator().source);
    }
    get_mail_host() {
      return this.cache.src_mail_host ??= new RegExp("(?:" + this.get_ipv6_mail_host().source + `|(?:(?:(?:${this.get_domain().source})\\.){0,4}${this.get_domain().source}))` + this.get_host_terminator().source);
    }
    get_fuzzy_mail_host() {
      return this.cache.src_fuzzy_mail_host ??= new RegExp("(?:" + this.get_ipv6_mail_host().source + `|(?:(?:(?:${this.get_domain().source})[.]){1,4}${this.get_domain_root().source}))` + this.get_host_terminator().source);
    }
    get_path_extra() {
      return this.cache.src_path_extra ??= /* @__PURE__ */ new RegExp("");
    }
    get_fuzzy_mail_host_search() {
      return this.cache.mail_fuzzy_host_search ??= new RegExp(`@${this.get_fuzzy_mail_host().source}`, "ig");
    }
    get_fuzzy_link_search() {
      return this.cache.link_fuzzy_search ??= new RegExp(`(^|(?![.:/\\-_@])(?:[$+<=>^\`|\uFF5C]|${this.src_ZPCc}))(?:(?![$+<=>^\`|\uFF5C])${this.get_fuzzy_url_host_port().source}${this.get_path().source})`, "ig");
    }
    get_http_validator() {
      return this.cache.http_validator ??= new RegExp("\\/\\/" + (this.opts.urlAuth ? this.get_auth().source : "") + this.get_url_host_port().source + this.get_path().source, "iy");
    }
    get_relative_proto_validator() {
      return this.cache.relative_proto_validator ??= new RegExp((this.opts.urlAuth ? this.get_auth().source : "") + `(?:localhost|${this.get_ipv6_url_host().source}|(?:(?:${this.get_domain().source})[.]){1,10}${this.get_domain_root().source})` + this.get_port().source + this.get_host_terminator().source + this.get_path().source, "iy");
    }
    get_mail_name_validator() {
      return this.cache.mail_name_validator ??= new RegExp(`(?:^|${this.get_text_separators().source}|"|\\(|${this.src_ZCc})(${this.get_mail_name().source})$`);
    }
    get_mailto_validator() {
      return this.cache.mailto_validator ??= new RegExp(`${this.get_mail_name().source}@${this.get_mail_host().source}`, "iy");
    }
    get_schema_names() {
      return this.cache.schema_names ??= new RegExp((this.opts.schema_names || []).map((name) => this.escapeRE(name)).join("|"));
    }
    get_schema_search() {
      return this.cache.schema_search ??= new RegExp(`(^|(?!_)(?:[><\uFF5C]|${this.src_ZPCc}))(${this.get_schema_names().source})`, "ig");
    }
    get_schema_at_start() {
      return this.cache.schema_at_start ??= new RegExp(`^${this.get_schema_search().source}`, "i");
    }
  };
  var web_schema = {
    validate: (text2, pos, self) => {
      const re = self.re.get_http_validator();
      re.lastIndex = pos;
      const m4 = re.exec(text2);
      return m4 ? m4[0].length : 0;
    },
    normalize: (match, self) => self.normalize(match)
  };
  var defaultSchemas = {
    "http:": web_schema,
    "https:": web_schema,
    "ftp:": web_schema,
    "//": {
      validate: function(text2, pos, self) {
        const re = self.re.get_relative_proto_validator();
        re.lastIndex = pos;
        const m4 = re.exec(text2);
        if (m4) {
          if (pos >= 3 && text2[pos - 3] === ":") return 0;
          if (pos >= 3 && text2[pos - 3] === "/") return 0;
          return m4[0].length;
        }
        return 0;
      },
      normalize: (match, self) => self.normalize(match)
    },
    "mailto:": {
      validate: function(text2, pos, self) {
        const re = self.re.get_mailto_validator();
        re.lastIndex = pos;
        const m4 = re.exec(text2);
        return m4 ? m4[0].length : 0;
      },
      normalize: (match, self) => self.normalize(match)
    }
  };
  var tlds_2ch = "a:cdefgilmnoqrstuwxz|b:abdefghijmnorstvwyz|c:acdfghiklmnoruvwxyz|d:ejkmoz|e:cegrstu|f:ijkmor|g:abdefghilmnpqrstuwy|h:kmnrtu|i:delmnoqrst|j:emop|k:eghimnprwyz|l:abcikrstuvy|m:acdeghklmnopqrstuvwxyz|n:acefgilopruz|o:m|p:aefghklmnrstwy|q:a|r:eosuw|s:abcdeghijklmnortuvxyz|t:cdfghjklmnortvwz|u:agksyz|v:aceginu|w:fs|y:et|z:amw";
  var tlds_default = "biz|com|edu|gov|net|org|pro|web|xxx|aero|asia|coop|info|museum|name|shop|\u0440\u0444";
  function unpackTlds() {
    const result = tlds_default.split("|");
    tlds_2ch.split("|").forEach((item) => {
      const sep = item.indexOf(":");
      const prefix = item.slice(0, sep);
      for (const suffix of item.slice(sep + 1)) result.push(prefix + suffix);
    });
    return result;
  }
  var defaultOptions = {
    fuzzyLink: false,
    fuzzyEmail: true,
    fuzzyIP: false,
    "---": false,
    tlds: unpackTlds(),
    urlAuth: false,
    maxLength: 1e4
  };
  var Match = class {
    /** Prefix (protocol) for matched string. Empty for fuzzy links. */
    schema;
    /** First position of matched string. */
    index;
    /** Next position after matched string. */
    lastIndex;
    /** Matched string. */
    raw;
    /** Normalized text of matched string. */
    text;
    /** Normalized URL of matched string. */
    url;
    constructor(text2, schema, index, lastIndex) {
      const raw = text2.slice(index, lastIndex);
      this.schema = schema.toLowerCase();
      this.index = index;
      this.lastIndex = lastIndex;
      this.raw = raw;
      this.text = raw;
      this.url = raw;
    }
  };
  var LinkifyIt = class {
    __opts__;
    __schemas__;
    re;
    /**
    * Creates new linkifier instance.
    *
    * By default understands:
    *
    * - `http(s)://...` , `ftp://...`, `mailto:...` & `//...` links
    * - "fuzzy" emails (foo@bar.com).
    *
    * See {@link LinkifyConstructorOptions} for available options.
    *
    * @param options Recognition options.
    *
    * @example
    * ```javascript
    * import { LinkifyIt } from 'linkify-it'
    *
    * const linkify = new LinkifyIt({ fuzzyLink: true })
    *
    * linkify
    *   .tlds(require('tlds'))       // Reload with full TLD list
    *   .tlds('onion', true)         // Add unofficial `.onion` domain
    *   .add('ftp:', null)           // Disable `ftp:` protocol
    *   .set({ fuzzyIP: true })      // Enable IPs in fuzzy links
    *
    * console.log(linkify.test('Site github.com!')) // true
    * console.log(linkify.match('Site github.com!'))
    * ```
    */
    constructor(options = {}) {
      const { rebuilder, ...linkifyOptions } = options;
      this.__opts__ = {
        ...defaultOptions,
        ...linkifyOptions
      };
      this.__schemas__ = { ...defaultSchemas };
      this.re = rebuilder || new REBuilder();
      this.re.set({
        ...this.__opts__,
        schema_names: Object.keys(this.__schemas__)
      });
    }
    /**
    * Add new rule definition.
    *
    * `schema` is a link prefix (usually, protocol name with `:` at the end,
    * `skype:` for example). `linkify-it` makes sure that prefix is not
    * preceded with alphanumeric char and symbols. Only whitespaces and
    * punctuation allowed.
    *
    * `definition` is a rule to check tail after link prefix. To disable an
    * existing rule, pass `null`.
    *
    * @param schema Rule name (fixed pattern prefix).
    * @param definition Schema definition, or `null` to disable the rule.
    *
    * See [twitter mentions example](https://github.com/markdown-it/linkify-it/blob/master/examples/twitter.mjs).
    */
    add(schema, definition = null) {
      if (!definition) delete this.__schemas__[schema];
      else {
        const def = {
          normalize: (match, self) => self.normalize(match),
          ...definition
        };
        this.__schemas__[schema] = def;
      }
      this.re.set({
        ...this.__opts__,
        schema_names: Object.keys(this.__schemas__)
      });
      return this;
    }
    /**
    * Set recognition options for links without schema.
    *
    * @param options Recognition options.
    */
    set(options = {}) {
      this.__opts__ = {
        ...this.__opts__,
        ...options
      };
      this.re.set({
        ...this.__opts__,
        schema_names: Object.keys(this.__schemas__)
      });
      return this;
    }
    /**
    * Searches linkifiable pattern and returns `true` on success or `false` on fail.
    *
    * @param text Text to scan.
    */
    test(text2) {
      if (!text2.length) return false;
      let m4, re;
      re = this.re.get_schema_search();
      re.lastIndex = 0;
      while ((m4 = re.exec(text2)) !== null) if (this.testSchemaAt(text2, m4[2], re.lastIndex)) return true;
      if (this.__opts__.fuzzyLink && this.__schemas__["http:"]) {
        re = this.re.get_fuzzy_link_search();
        re.lastIndex = 0;
        if (re.exec(text2) !== null) return true;
      }
      if (this.__opts__.fuzzyEmail && this.__schemas__["mailto:"]) {
        if (text2.indexOf("@") >= 0) {
          const mailHostRe = this.re.get_fuzzy_mail_host_search();
          const mailNameRe = this.re.get_mail_name_validator();
          mailHostRe.lastIndex = 0;
          while ((m4 = mailHostRe.exec(text2)) !== null) {
            const name = text2.slice(Math.max(0, m4.index - 65), m4.index);
            if (mailNameRe.test(name)) return true;
          }
        }
      }
      return false;
    }
    /**
    * Similar to {@link LinkifyIt.test} but checks only specific protocol tail exactly
    * at given position. Returns length of found pattern (0 on fail).
    *
    * @param text Text to scan.
    * @param schema Rule (schema) name.
    * @param pos Text offset to check from.
    */
    testSchemaAt(text2, schema, pos) {
      if (!this.__schemas__[schema.toLowerCase()]) return 0;
      return this.__schemas__[schema.toLowerCase()].validate(text2.slice(0, pos + this.__opts__.maxLength), pos, this);
    }
    /**
    * Returns array of found link descriptions or `null` on fail. We strongly
    * recommend to use {@link LinkifyIt.test} first, for best speed.
    *
    * @param text Text to scan.
    */
    match(text2) {
      const result = [];
      const schemaRe = this.re.get_schema_search();
      let fuzzyLinkRe;
      let mailHostRe;
      let mailNameRe;
      let fuzzyLinkCandidate;
      let fuzzyEmailCandidate;
      let schemaPrefix;
      let schemaDone = false;
      let fuzzyLinkDone = false;
      let fuzzyEmailDone = false;
      let pos = 0;
      if (!text2.length) return null;
      schemaRe.lastIndex = 0;
      if (this.__opts__.fuzzyLink && this.__schemas__["http:"]) {
        fuzzyLinkRe = this.re.get_fuzzy_link_search();
        fuzzyLinkRe.lastIndex = 0;
      }
      if (this.__opts__.fuzzyEmail && this.__schemas__["mailto:"]) {
        mailHostRe = this.re.get_fuzzy_mail_host_search();
        mailHostRe.lastIndex = 0;
        mailNameRe = this.re.get_mail_name_validator();
      }
      for (; ; ) {
        const scanFrom = Math.max(pos - 1, 0);
        if (mailHostRe && mailNameRe && !fuzzyEmailDone && (!fuzzyEmailCandidate || fuzzyEmailCandidate.index < pos)) {
          if (mailHostRe.lastIndex < scanFrom) mailHostRe.lastIndex = scanFrom;
          for (; ; ) {
            const m4 = mailHostRe.exec(text2);
            if (!m4) {
              fuzzyEmailDone = true;
              fuzzyEmailCandidate = void 0;
              break;
            }
            const name = mailNameRe.exec(text2.slice(Math.max(0, m4.index - 65), m4.index));
            if (!name) continue;
            fuzzyEmailCandidate = {
              schema: "mailto:",
              index: m4.index - name[1].length,
              lastIndex: m4.index + m4[0].length
            };
            if (fuzzyEmailCandidate.index >= pos) break;
            if (mailHostRe.lastIndex < scanFrom) mailHostRe.lastIndex = scanFrom;
          }
        }
        if (fuzzyLinkRe && !fuzzyLinkDone && (!fuzzyLinkCandidate || fuzzyLinkCandidate.index < pos)) {
          if (fuzzyLinkRe.lastIndex < scanFrom) fuzzyLinkRe.lastIndex = scanFrom;
          for (; ; ) {
            const m4 = fuzzyLinkRe.exec(text2);
            if (!m4) {
              fuzzyLinkDone = true;
              fuzzyLinkCandidate = void 0;
              break;
            }
            fuzzyLinkCandidate = {
              schema: "",
              index: m4.index + m4[1].length,
              lastIndex: m4.index + m4[0].length
            };
            if (fuzzyLinkCandidate.index >= pos) break;
            if (fuzzyLinkRe.lastIndex < scanFrom) fuzzyLinkRe.lastIndex = scanFrom;
          }
        }
        let fuzzyCandidate = fuzzyEmailCandidate;
        if (!fuzzyCandidate || fuzzyLinkCandidate && (fuzzyLinkCandidate.index < fuzzyCandidate.index || fuzzyLinkCandidate.index === fuzzyCandidate.index && fuzzyLinkCandidate.lastIndex > fuzzyCandidate.lastIndex)) fuzzyCandidate = fuzzyLinkCandidate;
        let schemaCandidate;
        if (!schemaDone) for (; ; ) {
          if (!schemaPrefix) {
            if (schemaRe.lastIndex < scanFrom) schemaRe.lastIndex = scanFrom;
            const m4 = schemaRe.exec(text2);
            if (!m4) {
              schemaDone = true;
              break;
            }
            schemaPrefix = {
              schema: m4[2],
              index: m4.index + m4[1].length,
              lastIndex: m4.index + m4[0].length
            };
          }
          if (schemaPrefix.index < pos) {
            schemaPrefix = void 0;
            continue;
          }
          if (fuzzyCandidate && schemaPrefix.index > fuzzyCandidate.index) break;
          const prefix = schemaPrefix;
          schemaPrefix = void 0;
          const len = this.testSchemaAt(text2, prefix.schema, prefix.lastIndex);
          if (len) {
            schemaCandidate = {
              schema: prefix.schema,
              index: prefix.index,
              lastIndex: prefix.lastIndex + len
            };
            break;
          }
        }
        let candidate = schemaCandidate;
        if (!candidate || fuzzyEmailCandidate && (fuzzyEmailCandidate.index < candidate.index || fuzzyEmailCandidate.index === candidate.index && fuzzyEmailCandidate.lastIndex > candidate.lastIndex)) candidate = fuzzyEmailCandidate;
        if (!candidate || fuzzyLinkCandidate && (fuzzyLinkCandidate.index < candidate.index || fuzzyLinkCandidate.index === candidate.index && fuzzyLinkCandidate.lastIndex > candidate.lastIndex)) candidate = fuzzyLinkCandidate;
        if (!candidate) break;
        if (candidate === fuzzyEmailCandidate) fuzzyEmailCandidate = void 0;
        else if (candidate === fuzzyLinkCandidate) fuzzyLinkCandidate = void 0;
        const match = new Match(text2, candidate.schema, candidate.index, candidate.lastIndex);
        if (match.schema) this.__schemas__[match.schema].normalize(match, this);
        else this.normalize(match);
        result.push(match);
        pos = candidate.lastIndex;
      }
      if (result.length) return result;
      return null;
    }
    /**
    * Returns fully-formed (not fuzzy) link if it starts at the beginning
    * of the string, and null otherwise.
    *
    * @param text Text to scan.
    */
    matchAtStart(text2) {
      if (!text2.length) return null;
      const m4 = this.re.get_schema_at_start().exec(text2);
      if (!m4) return null;
      const len = this.testSchemaAt(text2, m4[2], m4[0].length);
      if (!len) return null;
      const match = new Match(text2, m4[2], m4.index + m4[1].length, m4.index + m4[0].length + len);
      this.__schemas__[match.schema].normalize(match, this);
      return match;
    }
    /**
    * Load (or merge) new TLDs list. Those are used for fuzzy links (without
    * prefix) to avoid false positives. By default this algorithm is used:
    *
    * - hostname with any 2-letter root zones are ok.
    * - biz|com|edu|gov|net|org|pro|web|xxx|aero|asia|coop|info|museum|name|shop|рф
    *   are ok.
    * - encoded (`xn--...`) root zones are ok.
    *
    * If list is replaced, then exact match for 2-chars root zones will be checked.
    *
    * @param list List of TLDs.
    * @param keepOld Merge with current list if `true` (`false` by default).
    */
    tlds(list2, keepOld = false) {
      list2 = Array.isArray(list2) ? list2 : [list2];
      if (!keepOld) this.__opts__.tlds = list2;
      else this.__opts__.tlds = this.__opts__.tlds.concat(list2);
      this.re.set({
        ...this.__opts__,
        schema_names: Object.keys(this.__schemas__)
      });
      return this;
    }
    /**
    * Default normalizer (if schema does not define its own).
    *
    * @param match Match to normalize.
    */
    normalize(match) {
      if (!match.schema) match.url = `http://${match.url}`;
      if (match.schema === "mailto:" && !/^mailto:/i.test(match.url)) match.url = `mailto:${match.url}`;
    }
  };

  // node_modules/punycode.js/punycode.es6.js
  var maxInt = 2147483647;
  var base = 36;
  var tMin = 1;
  var tMax = 26;
  var skew = 38;
  var damp = 700;
  var initialBias = 72;
  var initialN = 128;
  var delimiter = "-";
  var regexPunycode = /^xn--/;
  var regexNonASCII = /[^\0-\x7F]/;
  var regexSeparators = /[\x2E\u3002\uFF0E\uFF61]/g;
  var errors = {
    "overflow": "Overflow: input needs wider integers to process",
    "not-basic": "Illegal input >= 0x80 (not a basic code point)",
    "invalid-input": "Invalid input"
  };
  var baseMinusTMin = base - tMin;
  var floor = Math.floor;
  var stringFromCharCode = String.fromCharCode;
  function error(type) {
    throw new RangeError(errors[type]);
  }
  function map(array, callback) {
    const result = [];
    let length = array.length;
    while (length--) {
      result[length] = callback(array[length]);
    }
    return result;
  }
  function mapDomain(domain, callback) {
    const parts = domain.split("@");
    let result = "";
    if (parts.length > 1) {
      result = parts[0] + "@";
      domain = parts[1];
    }
    domain = domain.replace(regexSeparators, ".");
    const labels = domain.split(".");
    const encoded = map(labels, callback).join(".");
    return result + encoded;
  }
  function ucs2decode(string) {
    const output = [];
    let counter = 0;
    const length = string.length;
    while (counter < length) {
      const value = string.charCodeAt(counter++);
      if (value >= 55296 && value <= 56319 && counter < length) {
        const extra = string.charCodeAt(counter++);
        if ((extra & 64512) == 56320) {
          output.push(((value & 1023) << 10) + (extra & 1023) + 65536);
        } else {
          output.push(value);
          counter--;
        }
      } else {
        output.push(value);
      }
    }
    return output;
  }
  var ucs2encode = (codePoints) => String.fromCodePoint(...codePoints);
  var basicToDigit = function(codePoint) {
    if (codePoint >= 48 && codePoint < 58) {
      return 26 + (codePoint - 48);
    }
    if (codePoint >= 65 && codePoint < 91) {
      return codePoint - 65;
    }
    if (codePoint >= 97 && codePoint < 123) {
      return codePoint - 97;
    }
    return base;
  };
  var digitToBasic = function(digit, flag) {
    return digit + 22 + 75 * (digit < 26) - ((flag != 0) << 5);
  };
  var adapt = function(delta, numPoints, firstTime) {
    let k3 = 0;
    delta = firstTime ? floor(delta / damp) : delta >> 1;
    delta += floor(delta / numPoints);
    for (; delta > baseMinusTMin * tMax >> 1; k3 += base) {
      delta = floor(delta / baseMinusTMin);
    }
    return floor(k3 + (baseMinusTMin + 1) * delta / (delta + skew));
  };
  var decode2 = function(input2) {
    const output = [];
    const inputLength = input2.length;
    let i3 = 0;
    let n3 = initialN;
    let bias = initialBias;
    let basic = input2.lastIndexOf(delimiter);
    if (basic < 0) {
      basic = 0;
    }
    for (let j3 = 0; j3 < basic; ++j3) {
      if (input2.charCodeAt(j3) >= 128) {
        error("not-basic");
      }
      output.push(input2.charCodeAt(j3));
    }
    for (let index = basic > 0 ? basic + 1 : 0; index < inputLength; ) {
      const oldi = i3;
      for (let w3 = 1, k3 = base; ; k3 += base) {
        if (index >= inputLength) {
          error("invalid-input");
        }
        const digit = basicToDigit(input2.charCodeAt(index++));
        if (digit >= base) {
          error("invalid-input");
        }
        if (digit > floor((maxInt - i3) / w3)) {
          error("overflow");
        }
        i3 += digit * w3;
        const t4 = k3 <= bias ? tMin : k3 >= bias + tMax ? tMax : k3 - bias;
        if (digit < t4) {
          break;
        }
        const baseMinusT = base - t4;
        if (w3 > floor(maxInt / baseMinusT)) {
          error("overflow");
        }
        w3 *= baseMinusT;
      }
      const out = output.length + 1;
      bias = adapt(i3 - oldi, out, oldi == 0);
      if (floor(i3 / out) > maxInt - n3) {
        error("overflow");
      }
      n3 += floor(i3 / out);
      i3 %= out;
      output.splice(i3++, 0, n3);
    }
    return String.fromCodePoint(...output);
  };
  var encode2 = function(input2) {
    const output = [];
    input2 = ucs2decode(input2);
    const inputLength = input2.length;
    let n3 = initialN;
    let delta = 0;
    let bias = initialBias;
    for (const currentValue of input2) {
      if (currentValue < 128) {
        output.push(stringFromCharCode(currentValue));
      }
    }
    const basicLength = output.length;
    let handledCPCount = basicLength;
    if (basicLength) {
      output.push(delimiter);
    }
    while (handledCPCount < inputLength) {
      let m4 = maxInt;
      for (const currentValue of input2) {
        if (currentValue >= n3 && currentValue < m4) {
          m4 = currentValue;
        }
      }
      const handledCPCountPlusOne = handledCPCount + 1;
      if (m4 - n3 > floor((maxInt - delta) / handledCPCountPlusOne)) {
        error("overflow");
      }
      delta += (m4 - n3) * handledCPCountPlusOne;
      n3 = m4;
      for (const currentValue of input2) {
        if (currentValue < n3 && ++delta > maxInt) {
          error("overflow");
        }
        if (currentValue === n3) {
          let q2 = delta;
          for (let k3 = base; ; k3 += base) {
            const t4 = k3 <= bias ? tMin : k3 >= bias + tMax ? tMax : k3 - bias;
            if (q2 < t4) {
              break;
            }
            const qMinusT = q2 - t4;
            const baseMinusT = base - t4;
            output.push(
              stringFromCharCode(digitToBasic(t4 + qMinusT % baseMinusT, 0))
            );
            q2 = floor(qMinusT / baseMinusT);
          }
          output.push(stringFromCharCode(digitToBasic(q2, 0)));
          bias = adapt(delta, handledCPCountPlusOne, handledCPCount === basicLength);
          delta = 0;
          ++handledCPCount;
        }
      }
      ++delta;
      ++n3;
    }
    return output.join("");
  };
  var toUnicode = function(input2) {
    return mapDomain(input2, function(string) {
      return regexPunycode.test(string) ? decode2(string.slice(4).toLowerCase()) : string;
    });
  };
  var toASCII = function(input2) {
    return mapDomain(input2, function(string) {
      return regexNonASCII.test(string) ? "xn--" + encode2(string) : string;
    });
  };
  var punycode = {
    /**
     * A string representing the current Punycode.js version number.
     * @memberOf punycode
     * @type String
     */
    "version": "2.3.1",
    /**
     * An object of methods to convert from JavaScript's internal character
     * representation (UCS-2) to Unicode code points, and back.
     * @see <https://mathiasbynens.be/notes/javascript-encoding>
     * @memberOf punycode
     * @type Object
     */
    "ucs2": {
      "decode": ucs2decode,
      "encode": ucs2encode
    },
    "decode": decode2,
    "encode": encode2,
    "toASCII": toASCII,
    "toUnicode": toUnicode
  };
  var punycode_es6_default = punycode;

  // node_modules/markdown-it/dist/markdown-it.mjs
  var __defProp2 = Object.defineProperty;
  var __exportAll = (all, no_symbols) => {
    let target = {};
    for (var name in all) __defProp2(target, name, {
      get: all[name],
      enumerable: true
    });
    if (!no_symbols) __defProp2(target, Symbol.toStringTag, { value: "Module" });
    return target;
  };
  var utils_exports = /* @__PURE__ */ __exportAll({
    arrayReplaceAt: () => arrayReplaceAt,
    asciiTrim: () => asciiTrim,
    callable: () => callable,
    escapeHtml: () => escapeHtml,
    escapeRE: () => escapeRE,
    fromCodePoint: () => fromCodePoint,
    isMdAsciiPunct: () => isMdAsciiPunct,
    isPunctChar: () => isPunctChar,
    isPunctCharCode: () => isPunctCharCode,
    isSpace: () => isSpace,
    isValidEntityCode: () => isValidEntityCode,
    isWhiteSpace: () => isWhiteSpace,
    lib: () => lib,
    normalizeReference: () => normalizeReference,
    unescapeAll: () => unescapeAll,
    unescapeMd: () => unescapeMd
  });
  function callable(cls) {
    const wrapper = function(...args) {
      return Reflect.construct(cls, args, new.target && new.target !== wrapper ? new.target : cls);
    };
    Object.defineProperty(wrapper, "name", { value: cls.name });
    Object.setPrototypeOf(wrapper, cls);
    wrapper.prototype = cls.prototype;
    return wrapper;
  }
  function arrayReplaceAt(src, pos, newElements) {
    return [].concat(src.slice(0, pos), newElements, src.slice(pos + 1));
  }
  function isValidEntityCode(c3) {
    if (c3 >= 55296 && c3 <= 57343) return false;
    if (c3 >= 64976 && c3 <= 65007) return false;
    if ((c3 & 65535) === 65535 || (c3 & 65535) === 65534) return false;
    if (c3 >= 0 && c3 <= 8) return false;
    if (c3 === 11) return false;
    if (c3 >= 14 && c3 <= 31) return false;
    if (c3 >= 127 && c3 <= 159) return false;
    if (c3 > 1114111) return false;
    return true;
  }
  function fromCodePoint(c3) {
    if (c3 > 65535) {
      c3 -= 65536;
      const surrogate1 = 55296 + (c3 >> 10);
      const surrogate2 = 56320 + (c3 & 1023);
      return String.fromCharCode(surrogate1, surrogate2);
    }
    return String.fromCharCode(c3);
  }
  var UNESCAPE_MD_RE = /\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g;
  var UNESCAPE_ALL_RE = new RegExp(`${UNESCAPE_MD_RE.source}|${/&([a-z#][a-z0-9]{1,31});/gi.source}`, "gi");
  var DIGITAL_ENTITY_TEST_RE = /^#((?:x[a-f0-9]{1,8}|[0-9]{1,8}))$/i;
  function replaceEntityPattern(match, name) {
    if (name.charCodeAt(0) === 35 && DIGITAL_ENTITY_TEST_RE.test(name)) {
      const code2 = name[1].toLowerCase() === "x" ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
      if (isValidEntityCode(code2)) return fromCodePoint(code2);
      return match;
    }
    const decoded = decodeHTMLStrict(match);
    if (decoded !== match) return decoded;
    return match;
  }
  function unescapeMd(str) {
    if (str.indexOf("\\") < 0) return str;
    return str.replace(UNESCAPE_MD_RE, "$1");
  }
  function unescapeAll(str) {
    if (str.indexOf("\\") < 0 && str.indexOf("&") < 0) return str;
    return str.replace(UNESCAPE_ALL_RE, function(match, escaped, entity2) {
      if (escaped) return escaped;
      return replaceEntityPattern(match, entity2);
    });
  }
  var HTML_ESCAPE_TEST_RE = /[&<>"]/;
  var HTML_ESCAPE_REPLACE_RE = /[&<>"]/g;
  var HTML_REPLACEMENTS = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
  };
  function replaceUnsafeChar(ch) {
    return HTML_REPLACEMENTS[ch];
  }
  function escapeHtml(str) {
    if (HTML_ESCAPE_TEST_RE.test(str)) return str.replace(HTML_ESCAPE_REPLACE_RE, replaceUnsafeChar);
    return str;
  }
  var REGEXP_ESCAPE_RE = /[.?*+^$[\]\\(){}|-]/g;
  function escapeRE(str) {
    return str.replace(REGEXP_ESCAPE_RE, "\\$&");
  }
  function isSpace(code2) {
    switch (code2) {
      case 9:
      case 32:
        return true;
    }
    return false;
  }
  function isWhiteSpace(code2) {
    if (code2 >= 8192 && code2 <= 8202) return true;
    switch (code2) {
      case 9:
      case 10:
      case 11:
      case 12:
      case 13:
      case 32:
      case 160:
      case 5760:
      case 8239:
      case 8287:
      case 12288:
        return true;
    }
    return false;
  }
  function isPunctChar(ch) {
    return P2.test(ch) || S2.test(ch);
  }
  function isPunctCharCode(code2) {
    return isPunctChar(fromCodePoint(code2));
  }
  function isMdAsciiPunct(ch) {
    switch (ch) {
      case 33:
      case 34:
      case 35:
      case 36:
      case 37:
      case 38:
      case 39:
      case 40:
      case 41:
      case 42:
      case 43:
      case 44:
      case 45:
      case 46:
      case 47:
      case 58:
      case 59:
      case 60:
      case 61:
      case 62:
      case 63:
      case 64:
      case 91:
      case 92:
      case 93:
      case 94:
      case 95:
      case 96:
      case 123:
      case 124:
      case 125:
      case 126:
        return true;
      default:
        return false;
    }
  }
  function normalizeReference(str) {
    str = str.trim().replace(/\s+/g, " ");
    return str.toLowerCase().toUpperCase();
  }
  function isAsciiTrimmable(c3) {
    return c3 === 32 || c3 === 9 || c3 === 10 || c3 === 13;
  }
  function asciiTrim(str) {
    let start = 0;
    for (; start < str.length; start++) if (!isAsciiTrimmable(str.charCodeAt(start))) break;
    let end = str.length - 1;
    for (; end >= start; end--) if (!isAsciiTrimmable(str.charCodeAt(end))) break;
    return str.slice(start, end + 1);
  }
  var lib = {
    mdurl: mdurl_exports,
    ucmicro: build_exports
  };
  function parseLinkLabel(state, start, disableNested) {
    let level, found, marker, prevPos;
    const max = state.posMax;
    const oldPos = state.pos;
    state.pos = start + 1;
    level = 1;
    while (state.pos < max) {
      marker = state.src.charCodeAt(state.pos);
      if (marker === 93) {
        level--;
        if (level === 0) {
          found = true;
          break;
        }
      }
      prevPos = state.pos;
      state.md.inline.skipToken(state);
      if (marker === 91) {
        if (prevPos === state.pos - 1) level++;
        else if (disableNested) {
          state.pos = oldPos;
          return -1;
        }
      }
    }
    let labelEnd = -1;
    if (found) labelEnd = state.pos;
    state.pos = oldPos;
    return labelEnd;
  }
  function parseLinkDestination(str, start, max) {
    let code2;
    let pos = start;
    const result = {
      ok: false,
      pos: 0,
      str: ""
    };
    if (str.charCodeAt(pos) === 60) {
      pos++;
      while (pos < max) {
        code2 = str.charCodeAt(pos);
        if (code2 === 10) return result;
        if (code2 === 60) return result;
        if (code2 === 62) {
          result.pos = pos + 1;
          result.str = unescapeAll(str.slice(start + 1, pos));
          result.ok = true;
          return result;
        }
        if (code2 === 92 && pos + 1 < max) {
          pos += 2;
          continue;
        }
        pos++;
      }
      return result;
    }
    let level = 0;
    while (pos < max) {
      code2 = str.charCodeAt(pos);
      if (code2 === 32) break;
      if (code2 < 32 || code2 === 127) break;
      if (code2 === 92 && pos + 1 < max) {
        if (str.charCodeAt(pos + 1) === 32) {
          pos++;
          continue;
        }
        pos += 2;
        continue;
      }
      if (code2 === 40) {
        level++;
        if (level > 32) return result;
      }
      if (code2 === 41) {
        if (level === 0) break;
        level--;
      }
      pos++;
    }
    if (start === pos) return result;
    if (level !== 0) return result;
    result.str = unescapeAll(str.slice(start, pos));
    result.pos = pos;
    result.ok = true;
    return result;
  }
  function parseLinkTitle(str, start, max, prev_state) {
    let code2;
    let pos = start;
    const state = {
      ok: false,
      can_continue: false,
      pos: 0,
      str: "",
      marker: 0
    };
    if (prev_state) {
      state.str = prev_state.str;
      state.marker = prev_state.marker;
    } else {
      if (pos >= max) return state;
      let marker = str.charCodeAt(pos);
      if (marker !== 34 && marker !== 39 && marker !== 40) return state;
      start++;
      pos++;
      if (marker === 40) marker = 41;
      state.marker = marker;
    }
    while (pos < max) {
      code2 = str.charCodeAt(pos);
      if (code2 === state.marker) {
        state.pos = pos + 1;
        state.str += unescapeAll(str.slice(start, pos));
        state.ok = true;
        return state;
      } else if (code2 === 40 && state.marker === 41) return state;
      else if (code2 === 92 && pos + 1 < max) pos++;
      pos++;
    }
    state.can_continue = true;
    state.str += unescapeAll(str.slice(start, pos));
    return state;
  }
  var helpers_exports = /* @__PURE__ */ __exportAll({
    parseLinkDestination: () => parseLinkDestination,
    parseLinkLabel: () => parseLinkLabel,
    parseLinkTitle: () => parseLinkTitle
  });
  function _typeof(o3) {
    "@babel/helpers - typeof";
    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o4) {
      return typeof o4;
    } : function(o4) {
      return o4 && "function" == typeof Symbol && o4.constructor === Symbol && o4 !== Symbol.prototype ? "symbol" : typeof o4;
    }, _typeof(o3);
  }
  function toPrimitive(t4, r3) {
    if ("object" != _typeof(t4) || !t4) return t4;
    var e3 = t4[Symbol.toPrimitive];
    if (void 0 !== e3) {
      var i3 = e3.call(t4, r3 || "default");
      if ("object" != _typeof(i3)) return i3;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r3 ? String : Number)(t4);
  }
  function toPropertyKey(t4) {
    var i3 = toPrimitive(t4, "string");
    return "symbol" == _typeof(i3) ? i3 : i3 + "";
  }
  function _defineProperty(e3, r3, t4) {
    return (r3 = toPropertyKey(r3)) in e3 ? Object.defineProperty(e3, r3, {
      value: t4,
      enumerable: true,
      configurable: true,
      writable: true
    }) : e3[r3] = t4, e3;
  }
  var Token = class {
    constructor(type, tag, nesting) {
      _defineProperty(
        this,
        /**
        * Source map info. Format: `[ line_begin, line_end ]`
        */
        "map",
        null
      );
      _defineProperty(
        this,
        /**
        * nesting level, the same as `state.level`
        */
        "level",
        0
      );
      _defineProperty(
        this,
        /**
        * An array of child nodes (inline and img tokens)
        */
        "children",
        null
      );
      _defineProperty(
        this,
        /**
        * In a case of self-closing tag (code, html, fence, etc.),
        * it has contents of this tag.
        */
        "content",
        ""
      );
      _defineProperty(
        this,
        /**
        * '*' or '_' for emphasis, fence string for fence, etc.
        */
        "markup",
        ""
      );
      _defineProperty(
        this,
        /**
        * Additional information:
        *
        * - Info string for "fence" tokens
        * - The value "auto" for autolink "link_open" and "link_close" tokens
        * - The string value of the item marker for ordered-list "list_item_open" tokens
        */
        "info",
        ""
      );
      _defineProperty(
        this,
        /**
        * True for block-level tokens, false for inline tokens.
        * Used in renderer to calculate line breaks
        */
        "block",
        false
      );
      _defineProperty(
        this,
        /**
        * If it's true, ignore this element when rendering. Used for tight lists
        * to hide paragraphs.
        */
        "hidden",
        false
      );
      this.type = type;
      this.tag = tag;
      this.attrs = null;
      this.nesting = nesting;
      this.meta = null;
    }
    /**
    * Search attribute index by name.
    */
    attrIndex(name) {
      if (!this.attrs) return -1;
      const attrs = this.attrs;
      for (let i3 = 0, len = attrs.length; i3 < len; i3++) if (attrs[i3][0] === name) return i3;
      return -1;
    }
    /**
    * Add `[ name, value ]` attribute to list. Init attrs if necessary
    */
    attrPush(attrData) {
      if (this.attrs) this.attrs.push(attrData);
      else this.attrs = [attrData];
    }
    /**
    * Set `name` attribute to `value`. Override old value if exists.
    */
    attrSet(name, value) {
      const idx = this.attrIndex(name);
      const attrData = [name, value];
      if (idx < 0) this.attrPush(attrData);
      else this.attrs[idx] = attrData;
    }
    /**
    * Get the value of attribute `name`, or null if it does not exist.
    */
    attrGet(name) {
      const idx = this.attrIndex(name);
      let value = null;
      if (idx >= 0) value = this.attrs[idx][1];
      return value;
    }
    /**
    * Join value to existing attribute via space. Or create new attribute if not
    * exists. Useful to operate with token classes.
    */
    attrJoin(name, value) {
      const idx = this.attrIndex(name);
      if (idx < 0) this.attrPush([name, value]);
      else this.attrs[idx][1] = `${this.attrs[idx][1]} ${value}`;
    }
  };
  var Ruler = class {
    constructor() {
      _defineProperty(
        this,
        /** @internal */
        "__rules__",
        []
      );
      _defineProperty(
        this,
        /** @internal */
        "__cache__",
        null
      );
    }
    /** @internal */
    __find__(name) {
      for (let i3 = 0; i3 < this.__rules__.length; i3++) if (this.__rules__[i3].name === name) return i3;
      return -1;
    }
    /** @internal */
    __compile__() {
      const chains = /* @__PURE__ */ new Set();
      this.__rules__.forEach((rule) => {
        if (!rule.enabled) return;
        rule.alt.forEach((altName) => {
          if (altName) chains.add(altName);
        });
      });
      this.__cache__ = /* @__PURE__ */ Object.create(null);
      this.__cache__[""] = [];
      this.__rules__.forEach((rule) => {
        if (rule.enabled) this.__cache__[""].push(rule.fn);
      });
      chains.forEach((chain) => {
        this.__cache__[chain] = [];
        this.__rules__.forEach((rule) => {
          if (rule.enabled && rule.alt.indexOf(chain) >= 0) this.__cache__[chain].push(rule.fn);
        });
      });
    }
    /**
    * Replace rule by name with new function & options. Throws error if name not
    * found.
    *
    * @example Replace existing typographer replacement rule with new one
    * ```javascript
    * import MarkdownIt from 'markdown-it'
    * const md = new MarkdownIt()
    *
    * md.core.ruler.at('replacements', function replace(state) {
    *   //...
    * });
    * ```
    */
    at(name, fn, options = {}) {
      const index = this.__find__(name);
      if (index === -1) throw new Error(`Parser rule not found: ${name}`);
      this.__rules__[index].fn = fn;
      this.__rules__[index].alt = options.alt || [];
      this.__cache__ = null;
    }
    /**
    * Add new rule to chain before one with given name. See also
    * {@link Ruler.after}, {@link Ruler.push}.
    *
    * @example
    * ```javascript
    * import MarkdownIt from 'markdown-it'
    * const md = new MarkdownIt()
    *
    * md.block.ruler.before('paragraph', 'my_rule', function replace(state) {
    *   //...
    * });
    * ```
    */
    before(beforeName, ruleName, fn, options = {}) {
      const index = this.__find__(beforeName);
      if (index === -1) throw new Error(`Parser rule not found: ${beforeName}`);
      this.__rules__.splice(index, 0, {
        name: ruleName,
        enabled: true,
        fn,
        alt: options.alt || []
      });
      this.__cache__ = null;
    }
    /**
    * Add new rule to chain after one with given name. See also
    * {@link Ruler.before}, {@link Ruler.push}.
    *
    * @example
    * ```javascript
    * import MarkdownIt from 'markdown-it'
    * const md = new MarkdownIt()
    *
    * md.inline.ruler.after('text', 'my_rule', function replace(state) {
    *   //...
    * });
    * ```
    */
    after(afterName, ruleName, fn, options = {}) {
      const index = this.__find__(afterName);
      if (index === -1) throw new Error(`Parser rule not found: ${afterName}`);
      this.__rules__.splice(index + 1, 0, {
        name: ruleName,
        enabled: true,
        fn,
        alt: options.alt || []
      });
      this.__cache__ = null;
    }
    /**
    * Push new rule to the end of chain. See also
    * {@link Ruler.before}, {@link Ruler.after}.
    *
    * @example
    * ```javascript
    * import MarkdownIt from 'markdown-it'
    * const md = new MarkdownIt()
    *
    * md.core.ruler.push('my_rule', function replace(state) {
    *   //...
    * });
    * ```
    */
    push(ruleName, fn, options = {}) {
      this.__rules__.push({
        name: ruleName,
        enabled: true,
        fn,
        alt: options.alt || []
      });
      this.__cache__ = null;
    }
    /**
    * Enable rules with given names. If any rule name not found - throw Error.
    * Errors can be disabled by second param.
    *
    * See also {@link Ruler.disable}, {@link Ruler.enableOnly}.
    *
    * Returns list of found rule names (if no exception happened).
    */
    enable(list2, ignoreInvalid = false) {
      if (!Array.isArray(list2)) list2 = [list2];
      const result = [];
      list2.forEach((name) => {
        const idx = this.__find__(name);
        if (idx < 0) {
          if (ignoreInvalid) return;
          throw new Error(`Rules manager: invalid rule name ${name}`);
        }
        this.__rules__[idx].enabled = true;
        result.push(name);
      });
      this.__cache__ = null;
      return result;
    }
    /**
    * Enable rules with given names, and disable everything else. If any rule name
    * not found - throw Error. Errors can be disabled by second param.
    *
    * See also {@link Ruler.disable}, {@link Ruler.enable}.
    */
    enableOnly(list2, ignoreInvalid = false) {
      if (!Array.isArray(list2)) list2 = [list2];
      this.__rules__.forEach((rule) => {
        rule.enabled = false;
      });
      this.enable(list2, ignoreInvalid);
    }
    /**
    * Disable rules with given names. If any rule name not found - throw Error.
    * Errors can be disabled by second param.
    *
    * See also {@link Ruler.enable}, {@link Ruler.enableOnly}.
    *
    * Returns list of found rule names (if no exception happened).
    */
    disable(list2, ignoreInvalid = false) {
      if (!Array.isArray(list2)) list2 = [list2];
      const result = [];
      list2.forEach((name) => {
        const idx = this.__find__(name);
        if (idx < 0) {
          if (ignoreInvalid) return;
          throw new Error(`Rules manager: invalid rule name ${name}`);
        }
        this.__rules__[idx].enabled = false;
        result.push(name);
      });
      this.__cache__ = null;
      return result;
    }
    /**
    * Return array of active functions (rules) for given chain name. It analyzes
    * rules configuration, compiles caches if not exists and returns result.
    *
    * Default chain name is `''` (empty string). It can't be skipped. That's
    * done intentionally, to keep signature monomorphic for high speed.
    */
    getRules(chainName) {
      if (!this.__cache__) this.__compile__();
      return this.__cache__[chainName] || [];
    }
  };
  var default_rules = {};
  default_rules.code_inline = function(tokens, idx, options, env, slf) {
    const token = tokens[idx];
    return `<code${slf.renderAttrs(token)}>${escapeHtml(token.content)}</code>`;
  };
  default_rules.code_block = function(tokens, idx, options, env, slf) {
    const token = tokens[idx];
    return `<pre${slf.renderAttrs(token)}><code>${escapeHtml(tokens[idx].content)}</code></pre>
`;
  };
  default_rules.fence = function(tokens, idx, options, env, slf) {
    const token = tokens[idx];
    const info = token.info ? unescapeAll(token.info).trim() : "";
    let langName = "";
    let langAttrs = "";
    if (info) {
      const arr = info.split(/(\s+)/g);
      langName = arr[0];
      langAttrs = arr.slice(2).join("");
    }
    let highlighted;
    if (options.highlight) highlighted = options.highlight(token.content, langName, langAttrs) || escapeHtml(token.content);
    else highlighted = escapeHtml(token.content);
    if (highlighted.indexOf("<pre") === 0) return highlighted + "\n";
    if (info) {
      const i3 = token.attrIndex("class");
      const tmpAttrs = token.attrs ? token.attrs.slice() : [];
      if (i3 < 0) tmpAttrs.push(["class", `${options.langPrefix}${langName}`]);
      else {
        tmpAttrs[i3] = [tmpAttrs[i3][0], tmpAttrs[i3][1]];
        tmpAttrs[i3][1] += ` ${options.langPrefix}${langName}`;
      }
      const tmpToken = { attrs: tmpAttrs };
      return `<pre><code${slf.renderAttrs(tmpToken)}>${highlighted}</code></pre>
`;
    }
    return `<pre><code${slf.renderAttrs(token)}>${highlighted}</code></pre>
`;
  };
  default_rules.image = function(tokens, idx, options, env, slf) {
    const token = tokens[idx];
    token.attrs[token.attrIndex("alt")][1] = slf.renderInlineAsText(token.children, options, env);
    return slf.renderToken(tokens, idx, options);
  };
  default_rules.hardbreak = function(tokens, idx, options) {
    return options.xhtmlOut ? "<br />\n" : "<br>\n";
  };
  default_rules.softbreak = function(tokens, idx, options) {
    return options.breaks ? options.xhtmlOut ? "<br />\n" : "<br>\n" : "\n";
  };
  default_rules.text = function(tokens, idx) {
    return escapeHtml(tokens[idx].content);
  };
  default_rules.html_block = function(tokens, idx) {
    return tokens[idx].content;
  };
  default_rules.html_inline = function(tokens, idx) {
    return tokens[idx].content;
  };
  var Renderer = class {
    constructor() {
      _defineProperty(
        this,
        /**
        * Contains render rules for tokens. Can be updated and extended.
        *
        * See [source code](https://github.com/markdown-it/markdown-it/blob/master/src/renderer.ts)
        * for more details and examples.
        *
        * @example Custom render rules
        * ```javascript
        * import MarkdownIt from 'markdown-it'
        * const md = new MarkdownIt()
        *
        * md.renderer.rules.strong_open  = function () { return '<b>'; };
        * md.renderer.rules.strong_close = function () { return '</b>'; };
        *
        * const result = md.renderInline(...);
        * ```
        *
        * @example Each rule is called as independent static function with fixed signature
        * ```javascript
        * function my_token_render(tokens, idx, options, env, renderer) {
        *   // ...
        *   return renderedHTML;
        * }
        * ```
        */
        "rules",
        Object.assign({}, default_rules)
      );
    }
    /**
    * Render token attributes to string.
    */
    renderAttrs(token) {
      let i3, l3, result;
      if (!token.attrs) return "";
      result = "";
      for (i3 = 0, l3 = token.attrs.length; i3 < l3; i3++) result += ` ${escapeHtml(token.attrs[i3][0])}="${escapeHtml(String(token.attrs[i3][1]))}"`;
      return result;
    }
    /**
    * Default token renderer. Can be overriden by custom function
    * in {@link Renderer.rules}.
    */
    renderToken(tokens, idx, options) {
      const token = tokens[idx];
      let result = "";
      if (token.hidden) return "";
      let prev = idx - 1;
      while (prev >= 0 && tokens[prev].hidden && tokens[prev].nesting === 0) prev--;
      if (token.block && token.nesting !== -1 && prev >= 0 && tokens[prev].hidden && tokens[prev].nesting === -1) result += "\n";
      result += (token.nesting === -1 ? "</" : "<") + token.tag;
      result += this.renderAttrs(token);
      if (token.nesting === 0 && options.xhtmlOut) result += " /";
      let needLf = false;
      if (token.block) {
        needLf = true;
        if (token.nesting === 1) {
          let next = idx + 1;
          while (next < tokens.length && tokens[next].hidden && tokens[next].nesting === 0) next++;
          if (next < tokens.length) {
            const nextToken = tokens[next];
            if (nextToken.type === "inline" || nextToken.hidden) needLf = false;
            else if (nextToken.nesting === -1 && nextToken.tag === token.tag) needLf = false;
          }
        }
      }
      result += needLf ? ">\n" : ">";
      return result;
    }
    /**
    * The same as {@link Renderer.render}, but for single token of `inline` type.
    */
    renderInline(tokens, options, env) {
      let result = "";
      const rules = this.rules;
      for (let i3 = 0, len = tokens.length; i3 < len; i3++) {
        const type = tokens[i3].type;
        if (typeof rules[type] !== "undefined") result += rules[type](tokens, i3, options, env, this);
        else result += this.renderToken(tokens, i3, options);
      }
      return result;
    }
    /**
    * Special kludge for image `alt` attributes to conform CommonMark spec.
    * Don't try to use it! Spec requires to show `alt` content with stripped markup,
    * instead of simple escaping.
    */
    renderInlineAsText(tokens, options, env) {
      let result = "";
      for (let i3 = 0, len = tokens.length; i3 < len; i3++) switch (tokens[i3].type) {
        case "text":
        case "code_inline":
          result += tokens[i3].content;
          break;
        case "image":
          result += this.renderInlineAsText(tokens[i3].children, options, env);
          break;
        case "html_inline":
        case "html_block":
          result += tokens[i3].content;
          break;
        case "softbreak":
        case "hardbreak":
          result += "\n";
      }
      return result;
    }
    /**
    * Takes token stream and generates HTML. Probably, you will never need to call
    * this method directly.
    */
    render(tokens, options, env) {
      let result = "";
      const rules = this.rules;
      for (let i3 = 0, len = tokens.length; i3 < len; i3++) {
        const type = tokens[i3].type;
        if (type === "inline") result += this.renderInline(tokens[i3].children, options, env);
        else if (typeof rules[type] !== "undefined") result += rules[type](tokens, i3, options, env, this);
        else result += this.renderToken(tokens, i3, options);
      }
      return result;
    }
  };
  var StateCore = class {
    constructor(src, md2, env) {
      _defineProperty(this, "tokens", []);
      _defineProperty(this, "inlineMode", false);
      _defineProperty(this, "Token", Token);
      this.src = src;
      this.env = env;
      this.md = md2;
    }
  };
  var UNNORMALIZED_NEWLINE_RE = /\r\n?/g;
  var NULL_RE = /\0/g;
  function normalize(state) {
    let str;
    str = state.src.replace(UNNORMALIZED_NEWLINE_RE, "\n");
    str = str.replace(NULL_RE, "\uFFFD");
    state.src = str;
  }
  function block(state) {
    let token;
    if (state.inlineMode) {
      token = new state.Token("inline", "", 0);
      token.content = state.src;
      token.map = [0, 1];
      token.children = [];
      state.tokens.push(token);
    } else state.md.block.parse(state.src, state.md, state.env, state.tokens);
  }
  function strip_references(state) {
    const tokens = state.tokens;
    let last = 0;
    for (let curr = 0; curr < tokens.length; curr++) {
      if (tokens[curr].type === "reference_definition") continue;
      if (curr !== last) tokens[last] = tokens[curr];
      last++;
    }
    if (tokens.length !== last) tokens.length = last;
  }
  function inline(state) {
    const tokens = state.tokens;
    for (let i3 = 0, l3 = tokens.length; i3 < l3; i3++) {
      const tok = tokens[i3];
      if (tok.type === "inline") state.md.inline.parse(tok.content, state.md, state.env, tok.children);
    }
  }
  function isLinkOpen$1(str) {
    return /^<a[>\s]/i.test(str);
  }
  function isLinkClose$1(str) {
    return /^<\/a\s*>/i.test(str);
  }
  function linkify$1(state) {
    const blockTokens = state.tokens;
    if (!state.md.options.linkify) return;
    for (let j3 = 0, l3 = blockTokens.length; j3 < l3; j3++) {
      if (blockTokens[j3].type !== "inline" || !state.md.linkify.test(blockTokens[j3].content)) continue;
      const tokens = blockTokens[j3].children;
      const replacements = [];
      let htmlLinkLevel = 0;
      for (let i3 = tokens.length - 1; i3 >= 0; i3--) {
        const currentToken = tokens[i3];
        if (currentToken.type === "link_close") {
          i3--;
          while (tokens[i3].level !== currentToken.level && tokens[i3].type !== "link_open") i3--;
          continue;
        }
        if (currentToken.type === "html_inline") {
          if (isLinkOpen$1(currentToken.content) && htmlLinkLevel > 0) htmlLinkLevel--;
          if (isLinkClose$1(currentToken.content)) htmlLinkLevel++;
        }
        if (htmlLinkLevel > 0) continue;
        if (currentToken.type === "text" && state.md.linkify.test(currentToken.content)) {
          const text2 = currentToken.content;
          let links = state.md.linkify.match(text2);
          const nodes = [];
          let level = currentToken.level;
          let lastPos = 0;
          if (links.length > 0 && links[0].index === 0 && i3 > 0 && tokens[i3 - 1].type === "text_special") links = links.slice(1);
          for (let ln = 0; ln < links.length; ln++) {
            const url = links[ln].url;
            const fullUrl = state.md.normalizeLink(url);
            if (!state.md.validateLink(fullUrl)) continue;
            let urlText = links[ln].text;
            if (!links[ln].schema) urlText = state.md.normalizeLinkText(`http://${urlText}`).replace(/^http:\/\//, "");
            else if (links[ln].schema === "mailto:" && !/^mailto:/i.test(urlText)) urlText = state.md.normalizeLinkText(`mailto:${urlText}`).replace(/^mailto:/, "");
            else urlText = state.md.normalizeLinkText(urlText);
            const pos = links[ln].index;
            if (pos > lastPos) {
              const token = new state.Token("text", "", 0);
              token.content = text2.slice(lastPos, pos);
              token.level = level;
              nodes.push(token);
            }
            const token_o = new state.Token("link_open", "a", 1);
            token_o.attrs = [["href", fullUrl]];
            token_o.level = level++;
            token_o.markup = "linkify";
            token_o.info = "auto";
            nodes.push(token_o);
            const token_t = new state.Token("text", "", 0);
            token_t.content = urlText;
            token_t.level = level;
            nodes.push(token_t);
            const token_c = new state.Token("link_close", "a", -1);
            token_c.level = --level;
            token_c.markup = "linkify";
            token_c.info = "auto";
            nodes.push(token_c);
            lastPos = links[ln].lastIndex;
          }
          if (lastPos < text2.length) {
            const token = new state.Token("text", "", 0);
            token.content = text2.slice(lastPos);
            token.level = level;
            nodes.push(token);
          }
          replacements.push({
            index: i3,
            nodes
          });
        }
      }
      if (replacements.length > 0) {
        let newTokensLength = tokens.length;
        for (const replacement of replacements) newTokensLength += replacement.nodes.length - 1;
        const newTokens = new Array(newTokensLength);
        let replacementIndex = 0;
        let newTokenIndex = 0;
        replacements.reverse();
        for (let i3 = 0; i3 < tokens.length; i3++) {
          const replacement = replacements[replacementIndex];
          if ((replacement === null || replacement === void 0 ? void 0 : replacement.index) === i3) {
            for (const node of replacement.nodes) newTokens[newTokenIndex++] = node;
            replacementIndex++;
          } else newTokens[newTokenIndex++] = tokens[i3];
        }
        blockTokens[j3].children = newTokens;
      }
    }
  }
  var RARE_RE = /\+-|\.\.|\?\?\?\?|!!!!|,,|--/;
  var SCOPED_ABBR_TEST_RE = /\((c|tm|r)\)/i;
  var SCOPED_ABBR_RE = /\((c|tm|r)\)/gi;
  var SCOPED_ABBR = {
    c: "\xA9",
    r: "\xAE",
    tm: "\u2122"
  };
  function replaceFn(match, name) {
    return SCOPED_ABBR[name.toLowerCase()];
  }
  function replace_scoped(inlineTokens) {
    let inside_autolink = 0;
    for (let i3 = inlineTokens.length - 1; i3 >= 0; i3--) {
      const token = inlineTokens[i3];
      if (token.type === "text" && !inside_autolink) token.content = token.content.replace(SCOPED_ABBR_RE, replaceFn);
      if (token.type === "link_open" && token.info === "auto") inside_autolink--;
      if (token.type === "link_close" && token.info === "auto") inside_autolink++;
    }
  }
  function replace_rare(inlineTokens) {
    let inside_autolink = 0;
    for (let i3 = inlineTokens.length - 1; i3 >= 0; i3--) {
      const token = inlineTokens[i3];
      if (token.type === "text" && !inside_autolink) {
        if (RARE_RE.test(token.content)) token.content = token.content.replace(/\+-/g, "\xB1").replace(/\.{2,}/g, "\u2026").replace(/([?!])…/g, "$1..").replace(/([?!]){4,}/g, "$1$1$1").replace(/,{2,}/g, ",").replace(/(^|[^-])---(?=[^-]|$)/gm, "$1\u2014").replace(/(^|\s)--(?=\s|$)/gm, "$1\u2013").replace(/(^|[^-\s])--(?=[^-\s]|$)/gm, "$1\u2013");
      }
      if (token.type === "link_open" && token.info === "auto") inside_autolink--;
      if (token.type === "link_close" && token.info === "auto") inside_autolink++;
    }
  }
  function replace(state) {
    let blkIdx;
    if (!state.md.options.typographer) return;
    for (blkIdx = state.tokens.length - 1; blkIdx >= 0; blkIdx--) {
      if (state.tokens[blkIdx].type !== "inline") continue;
      if (SCOPED_ABBR_TEST_RE.test(state.tokens[blkIdx].content)) replace_scoped(state.tokens[blkIdx].children);
      if (RARE_RE.test(state.tokens[blkIdx].content)) replace_rare(state.tokens[blkIdx].children);
    }
  }
  var QUOTE_TEST_RE = /['"]/;
  var QUOTE_RE = /['"]/g;
  var APOSTROPHE = "\u2019";
  var MAX_OPENERS = 1e3;
  function truncateStack(stack, heads, length) {
    while (stack.length > length) {
      const item = stack.pop();
      if (item.isSingleQuote) heads.single = item.prevSameQuoteIdx;
      else heads.double = item.prevSameQuoteIdx;
    }
  }
  function addReplacement(replacements, tokenIdx, pos, ch) {
    if (!replacements[tokenIdx]) replacements[tokenIdx] = [];
    replacements[tokenIdx].push({
      pos,
      ch
    });
  }
  function applyReplacements(str, replacements) {
    let result = "";
    let lastPos = 0;
    replacements.sort((a3, b2) => a3.pos - b2.pos);
    for (let i3 = 0; i3 < replacements.length; i3++) {
      const replacement = replacements[i3];
      result += str.slice(lastPos, replacement.pos) + replacement.ch;
      lastPos = replacement.pos + 1;
    }
    return result + str.slice(lastPos);
  }
  function process_inlines(tokens, state) {
    let j3;
    const stack = [];
    const heads = {
      single: -1,
      double: -1
    };
    const replacements = {};
    for (let i3 = 0; i3 < tokens.length; i3++) {
      const token = tokens[i3];
      const thisLevel = tokens[i3].level;
      for (j3 = stack.length - 1; j3 >= 0; j3--) if (stack[j3].level <= thisLevel) break;
      truncateStack(stack, heads, j3 + 1);
      if (token.type !== "text") continue;
      const text2 = token.content;
      let pos = 0;
      const max = text2.length;
      OUTER: while (pos < max) {
        QUOTE_RE.lastIndex = pos;
        const t4 = QUOTE_RE.exec(text2);
        if (!t4) break;
        let canOpen = true;
        let canClose = true;
        pos = t4.index + 1;
        const isSingle = t4[0] === "'";
        let lastChar = 32;
        if (t4.index - 1 >= 0) lastChar = text2.charCodeAt(t4.index - 1);
        else for (j3 = i3 - 1; j3 >= 0; j3--) {
          if (tokens[j3].type === "softbreak" || tokens[j3].type === "hardbreak") break;
          if (!tokens[j3].content) continue;
          lastChar = tokens[j3].content.charCodeAt(tokens[j3].content.length - 1);
          break;
        }
        let nextChar = 32;
        if (pos < max) nextChar = text2.charCodeAt(pos);
        else for (j3 = i3 + 1; j3 < tokens.length; j3++) {
          if (tokens[j3].type === "softbreak" || tokens[j3].type === "hardbreak") break;
          if (!tokens[j3].content) continue;
          nextChar = tokens[j3].content.charCodeAt(0);
          break;
        }
        const isLastPunctChar = isMdAsciiPunct(lastChar) || isPunctCharCode(lastChar);
        const isNextPunctChar = isMdAsciiPunct(nextChar) || isPunctCharCode(nextChar);
        const isLastWhiteSpace = isWhiteSpace(lastChar);
        const isNextWhiteSpace = isWhiteSpace(nextChar);
        if (isNextWhiteSpace) canOpen = false;
        else if (isNextPunctChar) {
          if (!(isLastWhiteSpace || isLastPunctChar)) canOpen = false;
        }
        if (isLastWhiteSpace) canClose = false;
        else if (isLastPunctChar) {
          if (!(isNextWhiteSpace || isNextPunctChar)) canClose = false;
        }
        if (nextChar === 34 && t4[0] === '"') {
          if (lastChar >= 48 && lastChar <= 57) canClose = canOpen = false;
        }
        if (canOpen && canClose) {
          canOpen = isLastPunctChar;
          canClose = isNextPunctChar;
        }
        if (!canOpen && !canClose) {
          if (isSingle) addReplacement(replacements, i3, t4.index, APOSTROPHE);
          continue;
        }
        if (canClose) {
          j3 = isSingle ? heads.single : heads.double;
          if (j3 >= 0 && stack[j3].level === thisLevel) {
            const item = stack[j3];
            let openQuote;
            let closeQuote;
            if (isSingle) {
              openQuote = state.md.options.quotes[2];
              closeQuote = state.md.options.quotes[3];
            } else {
              openQuote = state.md.options.quotes[0];
              closeQuote = state.md.options.quotes[1];
            }
            addReplacement(replacements, i3, t4.index, closeQuote);
            addReplacement(replacements, item.tokenIdx, item.contentPos, openQuote);
            truncateStack(stack, heads, j3);
            continue OUTER;
          }
        }
        if (canOpen) {
          if (stack.length >= MAX_OPENERS) return;
          stack.push({
            tokenIdx: i3,
            contentPos: t4.index,
            isSingleQuote: isSingle,
            level: thisLevel,
            prevSameQuoteIdx: isSingle ? heads.single : heads.double
          });
          if (isSingle) heads.single = stack.length - 1;
          else heads.double = stack.length - 1;
        } else if (canClose && isSingle) addReplacement(replacements, i3, t4.index, APOSTROPHE);
      }
    }
    Object.keys(replacements).forEach(function(tokenIdx) {
      const idx = Number(tokenIdx);
      tokens[idx].content = applyReplacements(tokens[idx].content, replacements[tokenIdx]);
    });
  }
  function smartquotes(state) {
    if (!state.md.options.typographer) return;
    for (let blkIdx = state.tokens.length - 1; blkIdx >= 0; blkIdx--) {
      if (state.tokens[blkIdx].type !== "inline" || !QUOTE_TEST_RE.test(state.tokens[blkIdx].content)) continue;
      process_inlines(state.tokens[blkIdx].children, state);
    }
  }
  function join_alt(tokens) {
    let curr, last;
    const max = tokens.length;
    for (curr = 0; curr < max; curr++) if (tokens[curr].type === "text_special") tokens[curr].type = "text";
    for (curr = last = 0; curr < max; curr++) if (tokens[curr].type === "text" && curr + 1 < max && tokens[curr + 1].type === "text") tokens[curr + 1].content = tokens[curr].content + tokens[curr + 1].content;
    else {
      if (curr !== last) tokens[last] = tokens[curr];
      last++;
    }
    if (curr !== last) tokens.length = last;
  }
  function text_join(state) {
    let curr, last;
    const blockTokens = state.tokens;
    const l3 = blockTokens.length;
    for (let j3 = 0; j3 < l3; j3++) {
      if (blockTokens[j3].type !== "inline") continue;
      const tokens = blockTokens[j3].children;
      const max = tokens.length;
      for (curr = 0; curr < max; curr++) {
        if (tokens[curr].type === "text_special") tokens[curr].type = "text";
        if (tokens[curr].children) join_alt(tokens[curr].children);
      }
      for (curr = last = 0; curr < max; curr++) if (tokens[curr].type === "text" && curr + 1 < max && tokens[curr + 1].type === "text") tokens[curr + 1].content = tokens[curr].content + tokens[curr + 1].content;
      else {
        if (curr !== last) tokens[last] = tokens[curr];
        last++;
      }
      if (curr !== last) tokens.length = last;
    }
  }
  var _rules$2 = [
    ["normalize", normalize],
    ["block", block],
    ["strip_references", strip_references],
    ["inline", inline],
    ["linkify", linkify$1],
    ["replacements", replace],
    ["smartquotes", smartquotes],
    ["text_join", text_join]
  ];
  var ParserCore = class {
    constructor() {
      _defineProperty(
        this,
        /**
        * {@link Ruler} instance. Keep configuration of core rules.
        */
        "ruler",
        new Ruler()
      );
      _defineProperty(this, "State", StateCore);
      for (let i3 = 0; i3 < _rules$2.length; i3++) this.ruler.push(_rules$2[i3][0], _rules$2[i3][1]);
    }
    /**
    * Executes core chain rules.
    */
    process(state) {
      const rules = this.ruler.getRules("");
      for (let i3 = 0, l3 = rules.length; i3 < l3; i3++) rules[i3](state);
    }
  };
  var StateBlock = class {
    constructor(src, md2, env, tokens) {
      _defineProperty(this, "bMarks", []);
      _defineProperty(this, "eMarks", []);
      _defineProperty(this, "tShift", []);
      _defineProperty(this, "sCount", []);
      _defineProperty(this, "bsCount", []);
      _defineProperty(this, "blkIndent", 0);
      _defineProperty(this, "line", 0);
      _defineProperty(this, "lineMax", 0);
      _defineProperty(this, "tight", false);
      _defineProperty(this, "listIndent", -1);
      _defineProperty(this, "parentType", "root");
      _defineProperty(this, "level", 0);
      _defineProperty(this, "Token", Token);
      this.src = src;
      this.md = md2;
      this.env = env;
      this.tokens = tokens;
      const s3 = this.src;
      for (let start = 0, pos = 0, indent = 0, offset = 0, len = s3.length, indent_found = false; pos < len; pos++) {
        const ch = s3.charCodeAt(pos);
        if (!indent_found) {
          if (isSpace(ch)) {
            indent++;
            if (ch === 9) offset += 4 - offset % 4;
            else offset++;
            continue;
          } else indent_found = true;
        }
        if (ch === 10 || pos === len - 1) {
          if (ch !== 10) pos++;
          this.bMarks.push(start);
          this.eMarks.push(pos);
          this.tShift.push(indent);
          this.sCount.push(offset);
          this.bsCount.push(0);
          indent_found = false;
          indent = 0;
          offset = 0;
          start = pos + 1;
        }
      }
      this.bMarks.push(s3.length);
      this.eMarks.push(s3.length);
      this.tShift.push(0);
      this.sCount.push(0);
      this.bsCount.push(0);
      this.lineMax = this.bMarks.length - 1;
    }
    push(type, tag, nesting) {
      const token = new Token(type, tag, nesting);
      token.block = true;
      if (nesting < 0) this.level--;
      token.level = this.level;
      if (nesting > 0) this.level++;
      this.tokens.push(token);
      return token;
    }
    isEmpty(line) {
      return this.bMarks[line] + this.tShift[line] >= this.eMarks[line];
    }
    skipEmptyLines(from) {
      for (let max = this.lineMax; from < max; from++) if (this.bMarks[from] + this.tShift[from] < this.eMarks[from]) break;
      return from;
    }
    skipSpaces(pos) {
      for (let max = this.src.length; pos < max; pos++) if (!isSpace(this.src.charCodeAt(pos))) break;
      return pos;
    }
    skipSpacesBack(pos, min) {
      if (pos <= min) return pos;
      while (pos > min) if (!isSpace(this.src.charCodeAt(--pos))) return pos + 1;
      return pos;
    }
    skipChars(pos, code2) {
      for (let max = this.src.length; pos < max; pos++) if (this.src.charCodeAt(pos) !== code2) break;
      return pos;
    }
    skipCharsBack(pos, code2, min) {
      if (pos <= min) return pos;
      while (pos > min) if (code2 !== this.src.charCodeAt(--pos)) return pos + 1;
      return pos;
    }
    getLines(begin, end, indent, keepLastLF) {
      if (begin >= end) return "";
      const queue = new Array(end - begin);
      for (let i3 = 0, line = begin; line < end; line++, i3++) {
        let lineIndent = 0;
        const lineStart = this.bMarks[line];
        let first = lineStart;
        let last;
        if (line + 1 < end || keepLastLF) last = this.eMarks[line] + 1;
        else last = this.eMarks[line];
        while (first < last && lineIndent < indent) {
          const ch = this.src.charCodeAt(first);
          if (isSpace(ch)) {
            if (ch === 9) lineIndent += 4 - (lineIndent + this.bsCount[line]) % 4;
            else lineIndent++;
          } else if (first - lineStart < this.tShift[line]) lineIndent++;
          else break;
          first++;
        }
        if (lineIndent > indent) queue[i3] = new Array(lineIndent - indent + 1).join(" ") + this.src.slice(first, last);
        else queue[i3] = this.src.slice(first, last);
      }
      return queue.join("");
    }
  };
  var MAX_AUTOCOMPLETED_CELLS = 65536;
  function getLine(state, line) {
    const pos = state.bMarks[line] + state.tShift[line];
    const max = state.eMarks[line];
    return state.src.slice(pos, max);
  }
  function escapedSplit(str) {
    const result = [];
    const max = str.length;
    let pos = 0;
    let ch = str.charCodeAt(pos);
    let isEscaped = false;
    let lastPos = 0;
    let current = "";
    while (pos < max) {
      if (ch === 124) {
        if (!isEscaped) {
          result.push(current + str.substring(lastPos, pos));
          current = "";
          lastPos = pos + 1;
        } else {
          current += str.substring(lastPos, pos - 1);
          lastPos = pos;
        }
      }
      isEscaped = ch === 92;
      pos++;
      ch = str.charCodeAt(pos);
    }
    result.push(current + str.substring(lastPos));
    return result;
  }
  function table(state, startLine, endLine, silent) {
    if (startLine + 2 > endLine) return false;
    let nextLine = startLine + 1;
    if (state.sCount[nextLine] < state.blkIndent) return false;
    if (state.sCount[nextLine] - state.blkIndent >= 4) return false;
    let pos = state.bMarks[nextLine] + state.tShift[nextLine];
    if (pos >= state.eMarks[nextLine]) return false;
    const firstCh = state.src.charCodeAt(pos++);
    if (firstCh !== 124 && firstCh !== 45 && firstCh !== 58) return false;
    if (pos >= state.eMarks[nextLine]) return false;
    const secondCh = state.src.charCodeAt(pos++);
    if (secondCh !== 124 && secondCh !== 45 && secondCh !== 58 && !isSpace(secondCh)) return false;
    if (firstCh === 45 && isSpace(secondCh)) return false;
    while (pos < state.eMarks[nextLine]) {
      const ch = state.src.charCodeAt(pos);
      if (ch !== 124 && ch !== 45 && ch !== 58 && !isSpace(ch)) return false;
      pos++;
    }
    let lineText = getLine(state, startLine + 1);
    let columns = lineText.split("|");
    const aligns = [];
    for (let i3 = 0; i3 < columns.length; i3++) {
      const t4 = columns[i3].trim();
      if (!t4) {
        if (i3 === 0 || i3 === columns.length - 1) continue;
        else return false;
      }
      if (!/^:?-+:?$/.test(t4)) return false;
      if (t4.charCodeAt(t4.length - 1) === 58) aligns.push(t4.charCodeAt(0) === 58 ? "center" : "right");
      else if (t4.charCodeAt(0) === 58) aligns.push("left");
      else aligns.push("");
    }
    lineText = getLine(state, startLine).trim();
    if (lineText.indexOf("|") === -1) return false;
    if (state.sCount[startLine] - state.blkIndent >= 4) return false;
    columns = escapedSplit(lineText);
    if (columns.length && columns[0] === "") columns.shift();
    if (columns.length && columns[columns.length - 1] === "") columns.pop();
    const columnCount = columns.length;
    if (columnCount === 0 || columnCount !== aligns.length) return false;
    if (silent) return true;
    const oldParentType = state.parentType;
    state.parentType = "table";
    const terminatorRules = state.md.block.ruler.getRules("blockquote");
    const token_to = state.push("table_open", "table", 1);
    const tableLines = [startLine, 0];
    token_to.map = tableLines;
    const token_tho = state.push("thead_open", "thead", 1);
    token_tho.map = [startLine, startLine + 1];
    const token_htro = state.push("tr_open", "tr", 1);
    token_htro.map = [startLine, startLine + 1];
    for (let i3 = 0; i3 < columns.length; i3++) {
      const token_ho = state.push("th_open", "th", 1);
      if (aligns[i3]) token_ho.attrs = [["style", `text-align:${aligns[i3]}`]];
      const token_il = state.push("inline", "", 0);
      token_il.content = columns[i3].trim();
      token_il.children = [];
      state.push("th_close", "th", -1);
    }
    state.push("tr_close", "tr", -1);
    state.push("thead_close", "thead", -1);
    let tbodyLines;
    let autocompletedCells = 0;
    for (nextLine = startLine + 2; nextLine < endLine; nextLine++) {
      if (state.sCount[nextLine] < state.blkIndent) break;
      let terminate = false;
      for (let i3 = 0, l3 = terminatorRules.length; i3 < l3; i3++) if (terminatorRules[i3](state, nextLine, endLine, true)) {
        terminate = true;
        break;
      }
      if (terminate) break;
      lineText = getLine(state, nextLine).trim();
      if (!lineText) break;
      if (state.sCount[nextLine] - state.blkIndent >= 4) break;
      columns = escapedSplit(lineText);
      if (columns.length && columns[0] === "") columns.shift();
      if (columns.length && columns[columns.length - 1] === "") columns.pop();
      autocompletedCells += columnCount - columns.length;
      if (autocompletedCells > MAX_AUTOCOMPLETED_CELLS) break;
      if (nextLine === startLine + 2) {
        const token_tbo = state.push("tbody_open", "tbody", 1);
        token_tbo.map = tbodyLines = [startLine + 2, 0];
      }
      const token_tro = state.push("tr_open", "tr", 1);
      token_tro.map = [nextLine, nextLine + 1];
      for (let i3 = 0; i3 < columnCount; i3++) {
        const token_tdo = state.push("td_open", "td", 1);
        if (aligns[i3]) token_tdo.attrs = [["style", `text-align:${aligns[i3]}`]];
        const token_il = state.push("inline", "", 0);
        token_il.content = columns[i3] ? columns[i3].trim() : "";
        token_il.children = [];
        state.push("td_close", "td", -1);
      }
      state.push("tr_close", "tr", -1);
    }
    if (tbodyLines) {
      state.push("tbody_close", "tbody", -1);
      tbodyLines[1] = nextLine;
    }
    state.push("table_close", "table", -1);
    tableLines[1] = nextLine;
    state.parentType = oldParentType;
    state.line = nextLine;
    return true;
  }
  function code(state, startLine, endLine) {
    if (state.sCount[startLine] - state.blkIndent < 4) return false;
    let nextLine = startLine + 1;
    let last = nextLine;
    while (nextLine < endLine) {
      if (state.isEmpty(nextLine)) {
        nextLine++;
        continue;
      }
      if (state.sCount[nextLine] - state.blkIndent >= 4) {
        nextLine++;
        last = nextLine;
        continue;
      }
      break;
    }
    state.line = last;
    const token = state.push("code_block", "code", 0);
    token.content = state.getLines(startLine, last, 4 + state.blkIndent, false) + "\n";
    token.map = [startLine, state.line];
    return true;
  }
  function fence(state, startLine, endLine, silent) {
    let pos = state.bMarks[startLine] + state.tShift[startLine];
    let max = state.eMarks[startLine];
    if (state.sCount[startLine] - state.blkIndent >= 4) return false;
    if (pos + 3 > max) return false;
    const marker = state.src.charCodeAt(pos);
    if (marker !== 126 && marker !== 96) return false;
    let mem = pos;
    pos = state.skipChars(pos, marker);
    let len = pos - mem;
    if (len < 3) return false;
    const markup = state.src.slice(mem, pos);
    const params = state.src.slice(pos, max);
    if (marker === 96) {
      if (params.indexOf(String.fromCharCode(marker)) >= 0) return false;
    }
    if (silent) return true;
    let nextLine = startLine;
    let haveEndMarker = false;
    for (; ; ) {
      nextLine++;
      if (nextLine >= endLine) break;
      pos = mem = state.bMarks[nextLine] + state.tShift[nextLine];
      max = state.eMarks[nextLine];
      if (pos < max && state.sCount[nextLine] < state.blkIndent) break;
      if (state.src.charCodeAt(pos) !== marker) continue;
      if (state.sCount[nextLine] - state.blkIndent >= 4) continue;
      pos = state.skipChars(pos, marker);
      if (pos - mem < len) continue;
      pos = state.skipSpaces(pos);
      if (pos < max) continue;
      haveEndMarker = true;
      break;
    }
    len = state.sCount[startLine];
    state.line = nextLine + (haveEndMarker ? 1 : 0);
    const token = state.push("fence", "code", 0);
    token.info = params;
    token.content = state.getLines(startLine + 1, nextLine, len, true);
    token.markup = markup;
    token.map = [startLine, state.line];
    return true;
  }
  function blockquote(state, startLine, endLine, silent) {
    let pos = state.bMarks[startLine] + state.tShift[startLine];
    let max = state.eMarks[startLine];
    const oldLineMax = state.lineMax;
    if (state.sCount[startLine] - state.blkIndent >= 4) return false;
    if (state.src.charCodeAt(pos) !== 62) return false;
    if (silent) return true;
    const oldBMarks = [];
    const oldBSCount = [];
    const oldSCount = [];
    const oldTShift = [];
    const terminatorRules = state.md.block.ruler.getRules("blockquote");
    const oldParentType = state.parentType;
    state.parentType = "blockquote";
    let lastLineEmpty = false;
    let nextLine;
    for (nextLine = startLine; nextLine < endLine; nextLine++) {
      const isOutdented = state.sCount[nextLine] < state.blkIndent;
      pos = state.bMarks[nextLine] + state.tShift[nextLine];
      max = state.eMarks[nextLine];
      if (pos >= max) break;
      if (state.src.charCodeAt(pos++) === 62 && !isOutdented) {
        let initial = state.sCount[nextLine] + 1;
        let spaceAfterMarker;
        let adjustTab;
        if (state.src.charCodeAt(pos) === 32) {
          pos++;
          initial++;
          adjustTab = false;
          spaceAfterMarker = true;
        } else if (state.src.charCodeAt(pos) === 9) {
          spaceAfterMarker = true;
          if ((state.bsCount[nextLine] + initial) % 4 === 3) {
            pos++;
            initial++;
            adjustTab = false;
          } else adjustTab = true;
        } else spaceAfterMarker = false;
        let offset = initial;
        oldBMarks.push(state.bMarks[nextLine]);
        state.bMarks[nextLine] = pos;
        while (pos < max) {
          const ch = state.src.charCodeAt(pos);
          if (isSpace(ch)) {
            if (ch === 9) offset += 4 - (offset + state.bsCount[nextLine] + (adjustTab ? 1 : 0)) % 4;
            else offset++;
          } else break;
          pos++;
        }
        lastLineEmpty = pos >= max;
        oldBSCount.push(state.bsCount[nextLine]);
        state.bsCount[nextLine] = state.sCount[nextLine] + 1 + (spaceAfterMarker ? 1 : 0);
        oldSCount.push(state.sCount[nextLine]);
        state.sCount[nextLine] = offset - initial;
        oldTShift.push(state.tShift[nextLine]);
        state.tShift[nextLine] = pos - state.bMarks[nextLine];
        continue;
      }
      if (lastLineEmpty) break;
      let terminate = false;
      for (let i3 = 0, l3 = terminatorRules.length; i3 < l3; i3++) if (terminatorRules[i3](state, nextLine, endLine, true)) {
        terminate = true;
        break;
      }
      if (terminate) {
        state.lineMax = nextLine;
        if (state.blkIndent !== 0) {
          oldBMarks.push(state.bMarks[nextLine]);
          oldBSCount.push(state.bsCount[nextLine]);
          oldTShift.push(state.tShift[nextLine]);
          oldSCount.push(state.sCount[nextLine]);
          state.sCount[nextLine] -= state.blkIndent;
        }
        break;
      }
      oldBMarks.push(state.bMarks[nextLine]);
      oldBSCount.push(state.bsCount[nextLine]);
      oldTShift.push(state.tShift[nextLine]);
      oldSCount.push(state.sCount[nextLine]);
      state.sCount[nextLine] = -1;
    }
    const oldIndent = state.blkIndent;
    state.blkIndent = 0;
    const token_o = state.push("blockquote_open", "blockquote", 1);
    token_o.markup = ">";
    const lines = [startLine, 0];
    token_o.map = lines;
    state.md.block.tokenize(state, startLine, nextLine);
    const token_c = state.push("blockquote_close", "blockquote", -1);
    token_c.markup = ">";
    state.lineMax = oldLineMax;
    state.parentType = oldParentType;
    lines[1] = state.line;
    for (let i3 = 0; i3 < oldTShift.length; i3++) {
      state.bMarks[i3 + startLine] = oldBMarks[i3];
      state.tShift[i3 + startLine] = oldTShift[i3];
      state.sCount[i3 + startLine] = oldSCount[i3];
      state.bsCount[i3 + startLine] = oldBSCount[i3];
    }
    state.blkIndent = oldIndent;
    return true;
  }
  function hr(state, startLine, endLine, silent) {
    const max = state.eMarks[startLine];
    if (state.sCount[startLine] - state.blkIndent >= 4) return false;
    let pos = state.bMarks[startLine] + state.tShift[startLine];
    const marker = state.src.charCodeAt(pos++);
    if (marker !== 42 && marker !== 45 && marker !== 95) return false;
    let cnt = 1;
    while (pos < max) {
      const ch = state.src.charCodeAt(pos++);
      if (ch !== marker && !isSpace(ch)) return false;
      if (ch === marker) cnt++;
    }
    if (cnt < 3) return false;
    if (silent) return true;
    state.line = startLine + 1;
    const token = state.push("hr", "hr", 0);
    token.map = [startLine, state.line];
    token.markup = Array(cnt + 1).join(String.fromCharCode(marker));
    return true;
  }
  function skipBulletListMarker(state, startLine) {
    const max = state.eMarks[startLine];
    let pos = state.bMarks[startLine] + state.tShift[startLine];
    const marker = state.src.charCodeAt(pos++);
    if (marker !== 42 && marker !== 45 && marker !== 43) return -1;
    if (pos < max) {
      if (!isSpace(state.src.charCodeAt(pos))) return -1;
    }
    return pos;
  }
  function skipOrderedListMarker(state, startLine) {
    const start = state.bMarks[startLine] + state.tShift[startLine];
    const max = state.eMarks[startLine];
    let pos = start;
    if (pos + 1 >= max) return -1;
    let ch = state.src.charCodeAt(pos++);
    if (ch < 48 || ch > 57) return -1;
    for (; ; ) {
      if (pos >= max) return -1;
      ch = state.src.charCodeAt(pos++);
      if (ch >= 48 && ch <= 57) {
        if (pos - start >= 10) return -1;
        continue;
      }
      if (ch === 41 || ch === 46) break;
      return -1;
    }
    if (pos < max) {
      ch = state.src.charCodeAt(pos);
      if (!isSpace(ch)) return -1;
    }
    return pos;
  }
  function markTightParagraphs(state, idx) {
    const level = state.level + 2;
    for (let i3 = idx + 2, l3 = state.tokens.length - 2; i3 < l3; i3++) if (state.tokens[i3].level === level && state.tokens[i3].type === "paragraph_open") {
      state.tokens[i3 + 2].hidden = true;
      state.tokens[i3].hidden = true;
      i3 += 2;
    }
  }
  function list(state, startLine, endLine, silent) {
    let max, pos, start, token;
    let nextLine = startLine;
    let tight = true;
    if (state.sCount[nextLine] - state.blkIndent >= 4) return false;
    if (state.listIndent >= 0 && state.sCount[nextLine] - state.listIndent >= 4 && state.sCount[nextLine] < state.blkIndent) return false;
    let isTerminatingParagraph = false;
    if (silent && state.parentType === "paragraph") {
      if (state.sCount[nextLine] >= state.blkIndent) isTerminatingParagraph = true;
    }
    let isOrdered;
    let markerValue;
    let posAfterMarker;
    if ((posAfterMarker = skipOrderedListMarker(state, nextLine)) >= 0) {
      isOrdered = true;
      start = state.bMarks[nextLine] + state.tShift[nextLine];
      markerValue = Number(state.src.slice(start, posAfterMarker - 1));
      if (isTerminatingParagraph && markerValue !== 1) return false;
    } else if ((posAfterMarker = skipBulletListMarker(state, nextLine)) >= 0) isOrdered = false;
    else return false;
    if (isTerminatingParagraph) {
      if (state.skipSpaces(posAfterMarker) >= state.eMarks[nextLine]) return false;
    }
    if (silent) return true;
    const markerCharCode = state.src.charCodeAt(posAfterMarker - 1);
    const listTokIdx = state.tokens.length;
    if (isOrdered) {
      token = state.push("ordered_list_open", "ol", 1);
      if (markerValue !== 1) token.attrs = [["start", markerValue]];
    } else token = state.push("bullet_list_open", "ul", 1);
    const listLines = [nextLine, 0];
    token.map = listLines;
    token.markup = String.fromCharCode(markerCharCode);
    let prevEmptyEnd = false;
    const terminatorRules = state.md.block.ruler.getRules("list");
    const oldParentType = state.parentType;
    state.parentType = "list";
    while (nextLine < endLine) {
      pos = posAfterMarker;
      max = state.eMarks[nextLine];
      const initial = state.sCount[nextLine] + posAfterMarker - (state.bMarks[nextLine] + state.tShift[nextLine]);
      let offset = initial;
      while (pos < max) {
        const ch = state.src.charCodeAt(pos);
        if (ch === 9) offset += 4 - (offset + state.bsCount[nextLine]) % 4;
        else if (ch === 32) offset++;
        else break;
        pos++;
      }
      const contentStart = pos;
      let indentAfterMarker;
      if (contentStart >= max) indentAfterMarker = 1;
      else indentAfterMarker = offset - initial;
      if (indentAfterMarker > 4) indentAfterMarker = 1;
      const indent = initial + indentAfterMarker;
      token = state.push("list_item_open", "li", 1);
      token.markup = String.fromCharCode(markerCharCode);
      const itemLines = [nextLine, 0];
      token.map = itemLines;
      if (isOrdered) token.info = state.src.slice(start, posAfterMarker - 1);
      const oldTight = state.tight;
      const oldTShift = state.tShift[nextLine];
      const oldSCount = state.sCount[nextLine];
      const oldListIndent = state.listIndent;
      state.listIndent = state.blkIndent;
      state.blkIndent = indent;
      state.tight = true;
      state.tShift[nextLine] = contentStart - state.bMarks[nextLine];
      state.sCount[nextLine] = offset;
      if (contentStart >= max && state.isEmpty(nextLine + 1)) state.line = Math.min(state.line + 2, endLine);
      else state.md.block.tokenize(state, nextLine, endLine);
      if (!state.tight || prevEmptyEnd) tight = false;
      prevEmptyEnd = state.line - nextLine > 1 && state.isEmpty(state.line - 1);
      state.blkIndent = state.listIndent;
      state.listIndent = oldListIndent;
      state.tShift[nextLine] = oldTShift;
      state.sCount[nextLine] = oldSCount;
      state.tight = oldTight;
      token = state.push("list_item_close", "li", -1);
      token.markup = String.fromCharCode(markerCharCode);
      nextLine = state.line;
      itemLines[1] = nextLine;
      if (nextLine >= endLine) break;
      if (state.sCount[nextLine] < state.blkIndent) break;
      if (state.sCount[nextLine] - state.blkIndent >= 4) break;
      let terminate = false;
      for (let i3 = 0, l3 = terminatorRules.length; i3 < l3; i3++) if (terminatorRules[i3](state, nextLine, endLine, true)) {
        terminate = true;
        break;
      }
      if (terminate) break;
      if (isOrdered) {
        posAfterMarker = skipOrderedListMarker(state, nextLine);
        if (posAfterMarker < 0) break;
        start = state.bMarks[nextLine] + state.tShift[nextLine];
      } else {
        posAfterMarker = skipBulletListMarker(state, nextLine);
        if (posAfterMarker < 0) break;
      }
      if (markerCharCode !== state.src.charCodeAt(posAfterMarker - 1)) break;
    }
    if (isOrdered) token = state.push("ordered_list_close", "ol", -1);
    else token = state.push("bullet_list_close", "ul", -1);
    token.markup = String.fromCharCode(markerCharCode);
    listLines[1] = nextLine;
    state.line = nextLine;
    state.parentType = oldParentType;
    if (tight) markTightParagraphs(state, listTokIdx);
    return true;
  }
  var MAX_LABEL_LENGTH = 999;
  function countCodePoints(str) {
    let length = str.length;
    for (let i3 = 0; i3 < str.length - 1; i3++) {
      const high = str.charCodeAt(i3);
      if (high < 55296 || high > 56319) continue;
      const low = str.charCodeAt(i3 + 1);
      if (low >= 56320 && low <= 57343) {
        length--;
        i3++;
      }
    }
    return length;
  }
  function lineEnd(state, line) {
    return Math.min(state.eMarks[line] + 1, state.src.length);
  }
  function getNextLinePos(state, nextLine) {
    const endLine = state.lineMax;
    if (nextLine >= endLine || state.isEmpty(nextLine)) return -1;
    let isContinuation = false;
    if (state.sCount[nextLine] - state.blkIndent > 3) isContinuation = true;
    if (state.sCount[nextLine] < 0) isContinuation = true;
    if (!isContinuation) {
      const terminatorRules = state.md.block.ruler.getRules("reference");
      const oldParentType = state.parentType;
      state.parentType = "reference";
      let terminate = false;
      for (let i3 = 0, l3 = terminatorRules.length; i3 < l3; i3++) if (terminatorRules[i3](state, nextLine, endLine, true)) {
        terminate = true;
        break;
      }
      state.parentType = oldParentType;
      if (terminate) return -1;
    }
    return state.bMarks[nextLine] + state.tShift[nextLine];
  }
  function reference(state, startLine, _endLine, silent) {
    const src = state.src;
    let pos = state.bMarks[startLine] + state.tShift[startLine];
    let nextLine = startLine + 1;
    if (state.sCount[startLine] - state.blkIndent >= 4) return false;
    if (src.charCodeAt(pos) !== 91) return false;
    let max = lineEnd(state, startLine);
    let rawLabel = "";
    let labelEnd = -1;
    let segmentStart = ++pos;
    while (pos < max) {
      if (rawLabel.length + pos - segmentStart > MAX_LABEL_LENGTH * 2) return false;
      let ch = src.charCodeAt(pos);
      if (ch === 91) return false;
      if (ch === 93) {
        labelEnd = pos;
        break;
      }
      if (ch === 92) ch = src.charCodeAt(++pos);
      if (ch === 10 && pos < max) {
        const nextPos = getNextLinePos(state, nextLine);
        if (nextPos < 0) return false;
        rawLabel += src.slice(segmentStart, max);
        pos = segmentStart = nextPos;
        max = lineEnd(state, nextLine++);
        continue;
      }
      pos++;
    }
    if (labelEnd < 0 || src.charCodeAt(labelEnd + 1) !== 58) return false;
    rawLabel += src.slice(segmentStart, labelEnd);
    if (rawLabel.length > MAX_LABEL_LENGTH && countCodePoints(rawLabel) > MAX_LABEL_LENGTH) return false;
    pos = labelEnd + 2;
    while (pos < max) {
      const ch = src.charCodeAt(pos);
      if (ch === 10) {
        const nextPos = getNextLinePos(state, nextLine);
        if (nextPos < 0) break;
        pos = nextPos;
        max = lineEnd(state, nextLine++);
      } else if (isSpace(ch)) pos++;
      else break;
    }
    const destRes = state.md.helpers.parseLinkDestination(src, pos, max);
    if (!destRes.ok) return false;
    const href = state.md.normalizeLink(destRes.str);
    if (!state.md.validateLink(href)) return false;
    pos = destRes.pos;
    const destEndPos = pos;
    const destEndMax = max;
    const destEndLineNo = nextLine;
    while (pos < max) {
      const ch = src.charCodeAt(pos);
      if (ch === 10) {
        const nextPos = getNextLinePos(state, nextLine);
        if (nextPos < 0) break;
        pos = nextPos;
        max = lineEnd(state, nextLine++);
      } else if (isSpace(ch)) pos++;
      else break;
    }
    const titleStart = pos;
    let titleRes = state.md.helpers.parseLinkTitle(src, pos, max);
    while (titleRes.can_continue) {
      const nextPos = getNextLinePos(state, nextLine);
      if (nextPos < 0) break;
      pos = nextPos;
      max = lineEnd(state, nextLine++);
      titleRes = state.md.helpers.parseLinkTitle(src, pos, max, titleRes);
    }
    let title;
    if (titleStart !== destEndPos && titleRes.ok) {
      title = titleRes.str;
      pos = titleRes.pos;
    } else {
      title = "";
      pos = destEndPos;
      max = destEndMax;
      nextLine = destEndLineNo;
    }
    while (pos < max) {
      if (!isSpace(src.charCodeAt(pos))) break;
      pos++;
    }
    if (pos < max && src.charCodeAt(pos) !== 10) {
      if (title) {
        title = "";
        pos = destEndPos;
        max = destEndMax;
        nextLine = destEndLineNo;
        while (pos < max) {
          if (!isSpace(src.charCodeAt(pos))) break;
          pos++;
        }
      }
    }
    if (pos < max && src.charCodeAt(pos) !== 10) return false;
    const label = normalizeReference(rawLabel);
    if (!label) return false;
    if (silent) return true;
    if (typeof state.env.references === "undefined") state.env.references = {};
    if (typeof state.env.references[label] === "undefined") state.env.references[label] = {
      title,
      href
    };
    const token = state.push("reference_definition", "", 0);
    token.map = [startLine, nextLine];
    token.hidden = true;
    const meta = /* @__PURE__ */ Object.create(null);
    meta.label = label;
    token.meta = meta;
    state.line = nextLine;
    return true;
  }
  var html_blocks_default = [
    "address",
    "article",
    "aside",
    "base",
    "basefont",
    "blockquote",
    "body",
    "caption",
    "center",
    "col",
    "colgroup",
    "dd",
    "details",
    "dialog",
    "dir",
    "div",
    "dl",
    "dt",
    "fieldset",
    "figcaption",
    "figure",
    "footer",
    "form",
    "frame",
    "frameset",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "head",
    "header",
    "hr",
    "html",
    "iframe",
    "legend",
    "li",
    "link",
    "main",
    "menu",
    "menuitem",
    "nav",
    "noframes",
    "ol",
    "optgroup",
    "option",
    "p",
    "param",
    "search",
    "section",
    "summary",
    "table",
    "tbody",
    "td",
    "tfoot",
    "th",
    "thead",
    "title",
    "tr",
    "track",
    "ul"
  ];
  var open_tag = `<[A-Za-z][A-Za-z0-9\\-]*(?:\\s+[a-zA-Z_:][a-zA-Z0-9:._-]*(?:\\s*=\\s*(?:[^"'=<>\`\\x00-\\x20]+|'[^']*'|"[^"]*"))?)*\\s*\\/?>`;
  var close_tag = "<\\/[A-Za-z][A-Za-z0-9\\-]*\\s*>";
  new RegExp(`^(?:${open_tag}|${close_tag}|<!---?>|<!--(?:[^-]|-[^-]|--[^>])*-->|<[?][\\s\\S]*?[?]>|<![A-Za-z][^>]*>|<!\\[CDATA\\[[\\s\\S]*?\\]\\]>)`);
  var HTML_OPEN_CLOSE_TAG_RE = new RegExp(`^(?:${open_tag}|${close_tag})`);
  var HTML_SEQUENCES = [
    [
      /^<(script|pre|style|textarea)(?=(\s|>|$))/i,
      /<\/(script|pre|style|textarea)>/i,
      true
    ],
    [
      /^<!--/,
      /-->/,
      true
    ],
    [
      /^<\?/,
      /\?>/,
      true
    ],
    [
      /^<![A-Za-z]/,
      />/,
      true
    ],
    [
      /^<!\[CDATA\[/,
      /\]\]>/,
      true
    ],
    [
      new RegExp(`^</?(${html_blocks_default.join("|")})(?=(\\s|/?>|$))`, "i"),
      /^$/,
      true
    ],
    [
      new RegExp(`${HTML_OPEN_CLOSE_TAG_RE.source}\\s*$`),
      /^$/,
      false
    ]
  ];
  function html_block(state, startLine, endLine, silent) {
    let pos = state.bMarks[startLine] + state.tShift[startLine];
    let max = state.eMarks[startLine];
    if (state.sCount[startLine] - state.blkIndent >= 4) return false;
    if (!state.md.options.html) return false;
    if (state.src.charCodeAt(pos) !== 60) return false;
    let lineText = state.src.slice(pos, max);
    let i3 = 0;
    for (; i3 < HTML_SEQUENCES.length; i3++) if (HTML_SEQUENCES[i3][0].test(lineText)) break;
    if (i3 === HTML_SEQUENCES.length) return false;
    if (silent) return HTML_SEQUENCES[i3][2];
    let nextLine = startLine + 1;
    const endsOnBlankLine = HTML_SEQUENCES[i3][1].test("");
    if (!HTML_SEQUENCES[i3][1].test(lineText)) for (; nextLine < endLine; nextLine++) {
      if (state.sCount[nextLine] < state.blkIndent) {
        if (endsOnBlankLine || !state.isEmpty(nextLine)) break;
      }
      pos = state.bMarks[nextLine] + state.tShift[nextLine];
      max = state.eMarks[nextLine];
      lineText = state.src.slice(pos, max);
      if (HTML_SEQUENCES[i3][1].test(lineText)) {
        if (lineText.length !== 0) nextLine++;
        break;
      }
    }
    state.line = nextLine;
    const token = state.push("html_block", "", 0);
    token.map = [startLine, nextLine];
    token.content = state.getLines(startLine, nextLine, state.blkIndent, true);
    return true;
  }
  function heading(state, startLine, endLine, silent) {
    let pos = state.bMarks[startLine] + state.tShift[startLine];
    let max = state.eMarks[startLine];
    if (state.sCount[startLine] - state.blkIndent >= 4) return false;
    let ch = state.src.charCodeAt(pos);
    if (ch !== 35 || pos >= max) return false;
    let level = 1;
    ch = state.src.charCodeAt(++pos);
    while (ch === 35 && pos < max && level <= 6) {
      level++;
      ch = state.src.charCodeAt(++pos);
    }
    if (level > 6 || pos < max && !isSpace(ch)) return false;
    if (silent) return true;
    max = state.skipSpacesBack(max, pos);
    const tmp = state.skipCharsBack(max, 35, pos);
    if (tmp > pos && isSpace(state.src.charCodeAt(tmp - 1))) max = tmp;
    state.line = startLine + 1;
    const token_o = state.push("heading_open", `h${level}`, 1);
    token_o.markup = "########".slice(0, level);
    token_o.map = [startLine, state.line];
    const token_i = state.push("inline", "", 0);
    token_i.content = asciiTrim(state.src.slice(pos, max));
    token_i.map = [startLine, state.line];
    token_i.children = [];
    const token_c = state.push("heading_close", `h${level}`, -1);
    token_c.markup = "########".slice(0, level);
    return true;
  }
  function lheading(state, startLine, endLine) {
    const terminatorRules = state.md.block.ruler.getRules("paragraph");
    if (state.sCount[startLine] - state.blkIndent >= 4) return false;
    const oldParentType = state.parentType;
    state.parentType = "paragraph";
    let level = 0;
    let marker;
    let nextLine = startLine + 1;
    for (; nextLine < endLine && !state.isEmpty(nextLine); nextLine++) {
      if (state.sCount[nextLine] - state.blkIndent > 3) continue;
      if (state.sCount[nextLine] >= state.blkIndent) {
        let pos = state.bMarks[nextLine] + state.tShift[nextLine];
        const max = state.eMarks[nextLine];
        if (pos < max) {
          marker = state.src.charCodeAt(pos);
          if (marker === 45 || marker === 61) {
            pos = state.skipChars(pos, marker);
            pos = state.skipSpaces(pos);
            if (pos >= max) {
              level = marker === 61 ? 1 : 2;
              break;
            }
          }
        }
      }
      if (state.sCount[nextLine] < 0) continue;
      let terminate = false;
      for (let i3 = 0, l3 = terminatorRules.length; i3 < l3; i3++) if (terminatorRules[i3](state, nextLine, endLine, true)) {
        terminate = true;
        break;
      }
      if (terminate) break;
    }
    if (!level) {
      state.parentType = oldParentType;
      return false;
    }
    const content = asciiTrim(state.getLines(startLine, nextLine, state.blkIndent, false));
    state.line = nextLine + 1;
    const token_o = state.push("heading_open", `h${level}`, 1);
    token_o.markup = String.fromCharCode(marker);
    token_o.map = [startLine, state.line];
    const token_i = state.push("inline", "", 0);
    token_i.content = content;
    token_i.map = [startLine, state.line - 1];
    token_i.children = [];
    const token_c = state.push("heading_close", `h${level}`, -1);
    token_c.markup = String.fromCharCode(marker);
    state.parentType = oldParentType;
    return true;
  }
  function paragraph(state, startLine, endLine) {
    const terminatorRules = state.md.block.ruler.getRules("paragraph");
    const oldParentType = state.parentType;
    let nextLine = startLine + 1;
    state.parentType = "paragraph";
    for (; nextLine < endLine && !state.isEmpty(nextLine); nextLine++) {
      if (state.sCount[nextLine] - state.blkIndent > 3) continue;
      if (state.sCount[nextLine] < 0) continue;
      let terminate = false;
      for (let i3 = 0, l3 = terminatorRules.length; i3 < l3; i3++) if (terminatorRules[i3](state, nextLine, endLine, true)) {
        terminate = true;
        break;
      }
      if (terminate) break;
    }
    const content = asciiTrim(state.getLines(startLine, nextLine, state.blkIndent, false));
    state.line = nextLine;
    const token_o = state.push("paragraph_open", "p", 1);
    token_o.map = [startLine, state.line];
    const token_i = state.push("inline", "", 0);
    token_i.content = content;
    token_i.map = [startLine, state.line];
    token_i.children = [];
    state.push("paragraph_close", "p", -1);
    state.parentType = oldParentType;
    return true;
  }
  var _rules$1 = [
    [
      "table",
      table,
      ["paragraph", "reference"]
    ],
    ["code", code],
    [
      "fence",
      fence,
      [
        "paragraph",
        "reference",
        "blockquote",
        "list"
      ]
    ],
    [
      "blockquote",
      blockquote,
      [
        "paragraph",
        "reference",
        "blockquote",
        "list"
      ]
    ],
    [
      "hr",
      hr,
      [
        "paragraph",
        "reference",
        "blockquote",
        "list"
      ]
    ],
    [
      "list",
      list,
      [
        "paragraph",
        "reference",
        "blockquote"
      ]
    ],
    ["reference", reference],
    [
      "html_block",
      html_block,
      [
        "paragraph",
        "reference",
        "blockquote"
      ]
    ],
    [
      "heading",
      heading,
      [
        "paragraph",
        "reference",
        "blockquote"
      ]
    ],
    ["lheading", lheading],
    ["paragraph", paragraph]
  ];
  var ParserBlock = class {
    constructor() {
      _defineProperty(
        this,
        /**
        * {@link Ruler} instance. Keep configuration of block rules.
        */
        "ruler",
        new Ruler()
      );
      _defineProperty(this, "State", StateBlock);
      for (let i3 = 0; i3 < _rules$1.length; i3++) this.ruler.push(_rules$1[i3][0], _rules$1[i3][1], { alt: (_rules$1[i3][2] || []).slice() });
    }
    tokenize(state, startLine, endLine) {
      const rules = this.ruler.getRules("");
      const len = rules.length;
      const maxNesting = state.md.options.maxNesting;
      let line = startLine;
      let hasEmptyLines = false;
      while (line < endLine) {
        state.line = line = state.skipEmptyLines(line);
        if (line >= endLine) break;
        if (state.sCount[line] < state.blkIndent) break;
        if (state.level >= maxNesting) {
          state.line = endLine;
          break;
        }
        const prevLine = state.line;
        let ok = false;
        for (let i3 = 0; i3 < len; i3++) {
          ok = rules[i3](state, line, endLine, false);
          if (ok) {
            if (prevLine >= state.line) throw new Error("block rule didn't increment state.line");
            break;
          }
        }
        if (!ok) throw new Error("none of the block rules matched");
        state.tight = !hasEmptyLines;
        if (state.isEmpty(state.line - 1)) hasEmptyLines = true;
        line = state.line;
        if (line < endLine && state.isEmpty(line)) {
          hasEmptyLines = true;
          line++;
          state.line = line;
        }
      }
    }
    /**
    * Process input string and push block tokens into `outTokens`
    */
    parse(src, md2, env, outTokens) {
      if (!src) return;
      const state = new this.State(src, md2, env, outTokens);
      this.tokenize(state, state.line, state.lineMax);
    }
  };
  var StateInline = class {
    constructor(src, md2, env, outTokens) {
      _defineProperty(this, "pos", 0);
      _defineProperty(this, "level", 0);
      _defineProperty(this, "pending", "");
      _defineProperty(this, "pendingLevel", 0);
      _defineProperty(this, "cache", {});
      _defineProperty(this, "backticks", {});
      _defineProperty(this, "backticksScanned", false);
      _defineProperty(this, "skipHtmlSpecial", false);
      _defineProperty(this, "linkLevel", 0);
      _defineProperty(this, "delimiters", []);
      _defineProperty(this, "_prev_delimiters", []);
      _defineProperty(this, "Token", Token);
      this.src = src;
      this.env = env;
      this.md = md2;
      this.tokens = outTokens;
      this.tokens_meta = Array(outTokens.length);
      this.posMax = this.src.length;
    }
    pushPending() {
      const token = new Token("text", "", 0);
      token.content = this.pending;
      token.level = this.pendingLevel;
      this.tokens.push(token);
      this.pending = "";
      return token;
    }
    push(type, tag, nesting) {
      if (this.pending) this.pushPending();
      const token = new Token(type, tag, nesting);
      let token_meta = void 0;
      if (nesting < 0) {
        this.level--;
        this.delimiters = this._prev_delimiters.pop();
      }
      token.level = this.level;
      if (nesting > 0) {
        this.level++;
        this._prev_delimiters.push(this.delimiters);
        this.delimiters = [];
        token_meta = { delimiters: this.delimiters };
      }
      this.pendingLevel = this.level;
      this.tokens.push(token);
      this.tokens_meta.push(token_meta);
      return token;
    }
    scanDelims(start, canSplitWord) {
      const max = this.posMax;
      const marker = this.src.charCodeAt(start);
      let lastChar;
      if (start === 0) lastChar = 32;
      else if (start === 1) {
        lastChar = this.src.charCodeAt(0);
        if ((lastChar & 63488) === 55296) lastChar = 65533;
      } else {
        lastChar = this.src.charCodeAt(start - 1);
        if ((lastChar & 64512) === 56320) {
          const highSurr = this.src.charCodeAt(start - 2);
          lastChar = (highSurr & 64512) === 55296 ? 65536 + (highSurr - 55296 << 10) + (lastChar - 56320) : 65533;
        } else if ((lastChar & 64512) === 55296) lastChar = 65533;
      }
      let pos = start;
      while (pos < max && this.src.charCodeAt(pos) === marker) pos++;
      const count = pos - start;
      let nextChar = pos < max ? this.src.charCodeAt(pos) : 32;
      if ((nextChar & 64512) === 55296) {
        const lowSurr = this.src.charCodeAt(pos + 1);
        nextChar = (lowSurr & 64512) === 56320 ? 65536 + (nextChar - 55296 << 10) + (lowSurr - 56320) : 65533;
      } else if ((nextChar & 64512) === 56320) nextChar = 65533;
      const isLastPunctChar = isMdAsciiPunct(lastChar) || isPunctCharCode(lastChar);
      const isNextPunctChar = isMdAsciiPunct(nextChar) || isPunctCharCode(nextChar);
      const isLastWhiteSpace = isWhiteSpace(lastChar);
      const isNextWhiteSpace = isWhiteSpace(nextChar);
      const left_flanking = !isNextWhiteSpace && (!isNextPunctChar || isLastWhiteSpace || isLastPunctChar);
      const right_flanking = !isLastWhiteSpace && (!isLastPunctChar || isNextWhiteSpace || isNextPunctChar);
      return {
        can_open: left_flanking && (canSplitWord || !right_flanking || isLastPunctChar),
        can_close: right_flanking && (canSplitWord || !left_flanking || isNextPunctChar),
        length: count
      };
    }
  };
  function isTerminatorChar(ch) {
    switch (ch) {
      case 10:
      case 33:
      case 35:
      case 36:
      case 37:
      case 38:
      case 42:
      case 43:
      case 45:
      case 58:
      case 60:
      case 61:
      case 62:
      case 64:
      case 91:
      case 92:
      case 93:
      case 94:
      case 95:
      case 96:
      case 123:
      case 125:
      case 126:
        return true;
      default:
        return false;
    }
  }
  function text(state, silent) {
    let pos = state.pos;
    while (pos < state.posMax && !isTerminatorChar(state.src.charCodeAt(pos))) pos++;
    if (pos === state.pos) return false;
    if (!silent) state.pending += state.src.slice(state.pos, pos);
    state.pos = pos;
    return true;
  }
  function isAsciiAlpha(code2) {
    return code2 >= 65 && code2 <= 90 || code2 >= 97 && code2 <= 122;
  }
  function isSchemeChar(code2) {
    return code2 >= 65 && code2 <= 90 || code2 >= 97 && code2 <= 122 || code2 >= 48 && code2 <= 57 || code2 === 43 || code2 === 45 || code2 === 46;
  }
  function linkify(state, silent) {
    if (!state.md.options.linkify) return false;
    if (state.linkLevel > 0) return false;
    const pos = state.pos;
    const max = state.posMax;
    if (pos + 3 > max) return false;
    if (state.src.charCodeAt(pos) !== 58) return false;
    if (state.src.charCodeAt(pos + 1) !== 47) return false;
    if (state.src.charCodeAt(pos + 2) !== 47) return false;
    const protoMin = pos - Math.min(10, state.pending.length, pos);
    let protoStart = pos;
    while (protoStart > protoMin && isSchemeChar(state.src.charCodeAt(protoStart - 1))) protoStart--;
    if (protoStart === pos || !isAsciiAlpha(state.src.charCodeAt(protoStart))) return false;
    const protoLength = pos - protoStart;
    const link2 = state.md.linkify.matchAtStart(state.src.slice(protoStart));
    if (!link2) return false;
    let url = link2.url;
    if (url.length <= protoLength) return false;
    let urlEnd = url.length;
    while (urlEnd > 0 && url.charCodeAt(urlEnd - 1) === 42) urlEnd--;
    if (urlEnd !== url.length) url = url.slice(0, urlEnd);
    const fullUrl = state.md.normalizeLink(url);
    if (!state.md.validateLink(fullUrl)) return false;
    if (!silent) {
      state.pending = state.pending.slice(0, -protoLength);
      const token_o = state.push("link_open", "a", 1);
      token_o.attrs = [["href", fullUrl]];
      token_o.markup = "linkify";
      token_o.info = "auto";
      const token_t = state.push("text", "", 0);
      token_t.content = state.md.normalizeLinkText(url);
      const token_c = state.push("link_close", "a", -1);
      token_c.markup = "linkify";
      token_c.info = "auto";
    }
    state.pos += url.length - protoLength;
    return true;
  }
  function newline(state, silent) {
    let pos = state.pos;
    if (state.src.charCodeAt(pos) !== 10) return false;
    const pmax = state.pending.length - 1;
    const max = state.posMax;
    if (!silent) {
      if (pmax >= 0 && state.pending.charCodeAt(pmax) === 32) {
        if (pmax >= 1 && state.pending.charCodeAt(pmax - 1) === 32) {
          let ws = pmax - 1;
          while (ws >= 1 && state.pending.charCodeAt(ws - 1) === 32) ws--;
          state.pending = state.pending.slice(0, ws);
          state.push("hardbreak", "br", 0);
        } else {
          state.pending = state.pending.slice(0, -1);
          state.push("softbreak", "br", 0);
        }
      } else state.push("softbreak", "br", 0);
    }
    pos++;
    while (pos < max && isSpace(state.src.charCodeAt(pos))) pos++;
    state.pos = pos;
    return true;
  }
  var ESCAPED = [];
  for (let i3 = 0; i3 < 256; i3++) ESCAPED.push(0);
  "\\!\"#$%&'()*+,./:;<=>?@[]^_`{|}~-".split("").forEach(function(ch) {
    ESCAPED[ch.charCodeAt(0)] = 1;
  });
  function escape(state, silent) {
    let pos = state.pos;
    const max = state.posMax;
    if (state.src.charCodeAt(pos) !== 92) return false;
    pos++;
    if (pos >= max) return false;
    let ch1 = state.src.charCodeAt(pos);
    if (ch1 === 10) {
      if (!silent) state.push("hardbreak", "br", 0);
      pos++;
      while (pos < max) {
        ch1 = state.src.charCodeAt(pos);
        if (!isSpace(ch1)) break;
        pos++;
      }
      state.pos = pos;
      return true;
    }
    if (ch1 === 32) {
      if (!silent) {
        const token = state.push("text_special", "", 0);
        token.content = "\\";
        token.markup = "\\";
        token.info = "escape";
      }
      state.pos = pos;
      return true;
    }
    let escapedStr = state.src[pos];
    if (ch1 >= 55296 && ch1 <= 56319 && pos + 1 < max) {
      const ch2 = state.src.charCodeAt(pos + 1);
      if (ch2 >= 56320 && ch2 <= 57343) {
        escapedStr += state.src[pos + 1];
        pos++;
      }
    }
    const origStr = "\\" + escapedStr;
    if (!silent) {
      const token = state.push("text_special", "", 0);
      if (ch1 < 256 && ESCAPED[ch1] !== 0) token.content = escapedStr;
      else token.content = origStr;
      token.markup = origStr;
      token.info = "escape";
    }
    state.pos = pos + 1;
    return true;
  }
  function buildLastRuns(src) {
    const lastRuns = {};
    let pos = 0;
    while ((pos = src.indexOf("`", pos)) !== -1) {
      const start = pos;
      while (src.charCodeAt(++pos) === 96) ;
      lastRuns[pos - start] = start;
    }
    return lastRuns;
  }
  function backtick(state, silent) {
    var _state$backticks$open;
    const start = state.pos;
    if (state.src.charCodeAt(start) !== 96) return false;
    const max = state.posMax;
    let pos = start + 1;
    while (pos < max && state.src.charCodeAt(pos) === 96) pos++;
    const marker = state.src.slice(start, pos);
    const openerLength = marker.length;
    if (!state.backticksScanned) {
      state.backticks = buildLastRuns(state.src);
      state.backticksScanned = true;
    }
    if (((_state$backticks$open = state.backticks[openerLength]) !== null && _state$backticks$open !== void 0 ? _state$backticks$open : -1) >= pos) {
      let matchEnd = pos;
      let matchStart;
      while ((matchStart = state.src.indexOf("`", matchEnd)) !== -1 && matchStart < max) {
        matchEnd = matchStart + 1;
        while (state.src.charCodeAt(matchEnd) === 96) matchEnd++;
        if (matchEnd > max) break;
        if (matchEnd - matchStart === openerLength) {
          if (!silent) {
            const token = state.push("code_inline", "code", 0);
            token.markup = marker;
            let content = state.src.slice(pos, matchStart).replace(/\n/g, " ");
            if (content.startsWith(" ") && content.endsWith(" ") && /[^ ]/.test(content)) content = content.slice(1, -1);
            token.content = content;
          }
          state.pos = matchEnd;
          return true;
        }
      }
    }
    if (!silent) state.pending += marker;
    state.pos = pos;
    return true;
  }
  function strikethrough_tokenize(state, silent) {
    const start = state.pos;
    const marker = state.src.charCodeAt(start);
    if (silent) return false;
    if (marker !== 126) return false;
    const scanned = state.scanDelims(state.pos, true);
    let len = scanned.length;
    const ch = String.fromCharCode(marker);
    if (len < 2) return false;
    let token;
    if (len % 2) {
      token = state.push("text", "", 0);
      token.content = ch;
      len--;
    }
    for (let i3 = 0; i3 < len; i3 += 2) {
      token = state.push("text", "", 0);
      token.content = ch + ch;
      state.delimiters.push({
        marker,
        length: 0,
        token: state.tokens.length - 1,
        end: -1,
        open: scanned.can_open,
        close: scanned.can_close
      });
    }
    state.pos += scanned.length;
    return true;
  }
  function postProcess$1(state, delimiters) {
    let token;
    const loneMarkers = [];
    const max = delimiters.length;
    for (let i3 = 0; i3 < max; i3++) {
      const startDelim = delimiters[i3];
      if (startDelim.marker !== 126) continue;
      if (startDelim.end === -1) continue;
      const endDelim = delimiters[startDelim.end];
      token = state.tokens[startDelim.token];
      token.type = "s_open";
      token.tag = "s";
      token.nesting = 1;
      token.markup = "~~";
      token.content = "";
      token = state.tokens[endDelim.token];
      token.type = "s_close";
      token.tag = "s";
      token.nesting = -1;
      token.markup = "~~";
      token.content = "";
      if (state.tokens[endDelim.token - 1].type === "text" && state.tokens[endDelim.token - 1].content === "~") loneMarkers.push(endDelim.token - 1);
    }
    while (loneMarkers.length) {
      const i3 = loneMarkers.pop();
      let j3 = i3 + 1;
      while (j3 < state.tokens.length && state.tokens[j3].type === "s_close") j3++;
      j3--;
      if (i3 !== j3) {
        token = state.tokens[j3];
        state.tokens[j3] = state.tokens[i3];
        state.tokens[i3] = token;
      }
    }
  }
  function strikethrough_postProcess(state) {
    const tokens_meta = state.tokens_meta;
    const max = state.tokens_meta.length;
    postProcess$1(state, state.delimiters);
    for (let curr = 0; curr < max; curr++) {
      var _tokens_meta$curr;
      const delimiters = (_tokens_meta$curr = tokens_meta[curr]) === null || _tokens_meta$curr === void 0 ? void 0 : _tokens_meta$curr.delimiters;
      if (delimiters) postProcess$1(state, delimiters);
    }
  }
  var strikethrough_default = {
    tokenize: strikethrough_tokenize,
    postProcess: strikethrough_postProcess
  };
  function emphasis_tokenize(state, silent) {
    const start = state.pos;
    const marker = state.src.charCodeAt(start);
    if (silent) return false;
    if (marker !== 95 && marker !== 42) return false;
    const scanned = state.scanDelims(state.pos, marker === 42);
    for (let i3 = 0; i3 < scanned.length; i3++) {
      const token = state.push("text", "", 0);
      token.content = String.fromCharCode(marker);
      state.delimiters.push({
        marker,
        length: scanned.length,
        token: state.tokens.length - 1,
        end: -1,
        open: scanned.can_open,
        close: scanned.can_close
      });
    }
    state.pos += scanned.length;
    return true;
  }
  function postProcess(state, delimiters) {
    const max = delimiters.length;
    for (let i3 = max - 1; i3 >= 0; i3--) {
      const startDelim = delimiters[i3];
      if (startDelim.marker !== 95 && startDelim.marker !== 42) continue;
      if (startDelim.end === -1) continue;
      const endDelim = delimiters[startDelim.end];
      const isStrong = i3 > 0 && delimiters[i3 - 1].end === startDelim.end + 1 && delimiters[i3 - 1].marker === startDelim.marker && delimiters[i3 - 1].token === startDelim.token - 1 && delimiters[startDelim.end + 1].token === endDelim.token + 1;
      const ch = String.fromCharCode(startDelim.marker);
      const token_o = state.tokens[startDelim.token];
      token_o.type = isStrong ? "strong_open" : "em_open";
      token_o.tag = isStrong ? "strong" : "em";
      token_o.nesting = 1;
      token_o.markup = isStrong ? ch + ch : ch;
      token_o.content = "";
      const token_c = state.tokens[endDelim.token];
      token_c.type = isStrong ? "strong_close" : "em_close";
      token_c.tag = isStrong ? "strong" : "em";
      token_c.nesting = -1;
      token_c.markup = isStrong ? ch + ch : ch;
      token_c.content = "";
      if (isStrong) {
        state.tokens[delimiters[i3 - 1].token].content = "";
        state.tokens[delimiters[startDelim.end + 1].token].content = "";
        i3--;
      }
    }
  }
  function emphasis_post_process(state) {
    const tokens_meta = state.tokens_meta;
    const max = state.tokens_meta.length;
    postProcess(state, state.delimiters);
    for (let curr = 0; curr < max; curr++) {
      var _tokens_meta$curr;
      const delimiters = (_tokens_meta$curr = tokens_meta[curr]) === null || _tokens_meta$curr === void 0 ? void 0 : _tokens_meta$curr.delimiters;
      if (delimiters) postProcess(state, delimiters);
    }
  }
  var emphasis_default = {
    tokenize: emphasis_tokenize,
    postProcess: emphasis_post_process
  };
  function link(state, silent) {
    let code2, label, res, ref;
    let href = "";
    let title = "";
    let start = state.pos;
    let parseReference = true;
    if (state.src.charCodeAt(state.pos) !== 91) return false;
    const oldPos = state.pos;
    const max = state.posMax;
    const labelStart = state.pos + 1;
    const labelEnd = state.md.helpers.parseLinkLabel(state, state.pos, true);
    if (labelEnd < 0) return false;
    let pos = labelEnd + 1;
    if (pos < max && state.src.charCodeAt(pos) === 40) {
      parseReference = false;
      pos++;
      for (; pos < max; pos++) {
        code2 = state.src.charCodeAt(pos);
        if (!isSpace(code2) && code2 !== 10) break;
      }
      if (pos >= max) return false;
      start = pos;
      res = state.md.helpers.parseLinkDestination(state.src, pos, state.posMax);
      if (res.ok) {
        href = state.md.normalizeLink(res.str);
        if (state.md.validateLink(href)) pos = res.pos;
        else href = "";
        start = pos;
        for (; pos < max; pos++) {
          code2 = state.src.charCodeAt(pos);
          if (!isSpace(code2) && code2 !== 10) break;
        }
        res = state.md.helpers.parseLinkTitle(state.src, pos, state.posMax);
        if (pos < max && start !== pos && res.ok) {
          title = res.str;
          pos = res.pos;
          for (; pos < max; pos++) {
            code2 = state.src.charCodeAt(pos);
            if (!isSpace(code2) && code2 !== 10) break;
          }
        }
      }
      if (pos >= max || state.src.charCodeAt(pos) !== 41) parseReference = true;
      pos++;
    }
    if (parseReference) {
      if (typeof state.env.references === "undefined") return false;
      if (pos < max && state.src.charCodeAt(pos) === 91) {
        start = pos + 1;
        pos = state.md.helpers.parseLinkLabel(state, pos);
        if (pos >= 0) label = state.src.slice(start, pos++);
        else pos = labelEnd + 1;
      } else pos = labelEnd + 1;
      if (!label) label = state.src.slice(labelStart, labelEnd);
      label = normalizeReference(label);
      ref = state.env.references[label];
      if (!ref) {
        state.pos = oldPos;
        return false;
      }
      href = ref.href;
      title = ref.title;
    }
    if (!silent) {
      state.pos = labelStart;
      state.posMax = labelEnd;
      const token_o = state.push("link_open", "a", 1);
      const attrs = [["href", href]];
      token_o.attrs = attrs;
      if (title) attrs.push(["title", title]);
      if (label) {
        const meta = /* @__PURE__ */ Object.create(null);
        meta.label = label;
        token_o.meta = meta;
      }
      state.linkLevel++;
      state.md.inline.tokenize(state);
      state.linkLevel--;
      state.push("link_close", "a", -1);
    }
    state.pos = pos;
    state.posMax = max;
    return true;
  }
  function image(state, silent) {
    let code2, content, label, pos, ref, res, title, start;
    let href = "";
    const oldPos = state.pos;
    const max = state.posMax;
    if (state.src.charCodeAt(state.pos) !== 33) return false;
    if (state.src.charCodeAt(state.pos + 1) !== 91) return false;
    const labelStart = state.pos + 2;
    const labelEnd = state.md.helpers.parseLinkLabel(state, state.pos + 1, false);
    if (labelEnd < 0) return false;
    pos = labelEnd + 1;
    if (pos < max && state.src.charCodeAt(pos) === 40) {
      pos++;
      for (; pos < max; pos++) {
        code2 = state.src.charCodeAt(pos);
        if (!isSpace(code2) && code2 !== 10) break;
      }
      if (pos >= max) return false;
      start = pos;
      res = state.md.helpers.parseLinkDestination(state.src, pos, state.posMax);
      if (res.ok) {
        href = state.md.normalizeLink(res.str);
        if (state.md.validateLink(href)) pos = res.pos;
        else href = "";
      }
      start = pos;
      for (; pos < max; pos++) {
        code2 = state.src.charCodeAt(pos);
        if (!isSpace(code2) && code2 !== 10) break;
      }
      res = state.md.helpers.parseLinkTitle(state.src, pos, state.posMax);
      if (pos < max && start !== pos && res.ok) {
        title = res.str;
        pos = res.pos;
        for (; pos < max; pos++) {
          code2 = state.src.charCodeAt(pos);
          if (!isSpace(code2) && code2 !== 10) break;
        }
      } else title = "";
      if (pos >= max || state.src.charCodeAt(pos) !== 41) {
        state.pos = oldPos;
        return false;
      }
      pos++;
    } else {
      if (typeof state.env.references === "undefined") return false;
      if (pos < max && state.src.charCodeAt(pos) === 91) {
        start = pos + 1;
        pos = state.md.helpers.parseLinkLabel(state, pos);
        if (pos >= 0) label = state.src.slice(start, pos++);
        else pos = labelEnd + 1;
      } else pos = labelEnd + 1;
      if (!label) label = state.src.slice(labelStart, labelEnd);
      label = normalizeReference(label);
      ref = state.env.references[label];
      if (!ref) {
        state.pos = oldPos;
        return false;
      }
      href = ref.href;
      title = ref.title;
    }
    if (!silent) {
      content = state.src.slice(labelStart, labelEnd);
      const tokens = [];
      state.md.inline.parse(content, state.md, state.env, tokens);
      const token = state.push("image", "img", 0);
      const attrs = [["src", href], ["alt", ""]];
      token.attrs = attrs;
      token.children = tokens;
      token.content = content;
      if (title) attrs.push(["title", title]);
      if (label) {
        const meta = /* @__PURE__ */ Object.create(null);
        meta.label = label;
        token.meta = meta;
      }
    }
    state.pos = pos;
    state.posMax = max;
    return true;
  }
  var EMAIL_RE = /^([a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)$/;
  var AUTOLINK_RE = /^([a-zA-Z][a-zA-Z0-9+.-]{1,31}):([^<>\x00-\x20]*)$/;
  function autolink(state, silent) {
    let pos = state.pos;
    if (state.src.charCodeAt(pos) !== 60) return false;
    const start = state.pos;
    const max = state.posMax;
    for (; ; ) {
      if (++pos >= max) return false;
      const ch = state.src.charCodeAt(pos);
      if (ch === 60) return false;
      if (ch === 62) break;
    }
    const url = state.src.slice(start + 1, pos);
    if (AUTOLINK_RE.test(url)) {
      const fullUrl = state.md.normalizeLink(url);
      if (!state.md.validateLink(fullUrl)) return false;
      if (!silent) {
        const token_o = state.push("link_open", "a", 1);
        token_o.attrs = [["href", fullUrl]];
        token_o.markup = "autolink";
        token_o.info = "auto";
        const token_t = state.push("text", "", 0);
        token_t.content = state.md.normalizeLinkText(url);
        const token_c = state.push("link_close", "a", -1);
        token_c.markup = "autolink";
        token_c.info = "auto";
      }
      state.pos += url.length + 2;
      return true;
    }
    if (EMAIL_RE.test(url)) {
      const fullUrl = state.md.normalizeLink(`mailto:${url}`);
      if (!state.md.validateLink(fullUrl)) return false;
      if (!silent) {
        const token_o = state.push("link_open", "a", 1);
        token_o.attrs = [["href", fullUrl]];
        token_o.markup = "autolink";
        token_o.info = "auto";
        const token_t = state.push("text", "", 0);
        token_t.content = state.md.normalizeLinkText(url);
        const token_c = state.push("link_close", "a", -1);
        token_c.markup = "autolink";
        token_c.info = "auto";
      }
      state.pos += url.length + 2;
      return true;
    }
    return false;
  }
  function isLinkOpen(str) {
    return /^<a[>\s]/i.test(str);
  }
  function isLinkClose(str) {
    return /^<\/a\s*>/i.test(str);
  }
  function isLetter(ch) {
    const lc = ch | 32;
    return lc >= 97 && lc <= 122;
  }
  function scanSpecial(state, pos) {
    const src = state.src;
    let start;
    let terminator;
    if (src.startsWith("<!--", pos)) {
      if (src.startsWith(">", pos + 4)) return pos + 5;
      if (src.startsWith("->", pos + 4)) return pos + 6;
      start = pos + 4;
      terminator = "-->";
    } else if (src.startsWith("<![CDATA[", pos)) {
      start = pos + 9;
      terminator = "]]>";
    } else if (src.charCodeAt(pos + 1) === 63) {
      start = pos + 2;
      terminator = "?>";
    } else if (isLetter(src.charCodeAt(pos + 2))) {
      start = pos + 3;
      terminator = ">";
    } else return -1;
    if (state.skipHtmlSpecial) return -1;
    const end = src.indexOf(terminator, start);
    if (end < 0) {
      state.skipHtmlSpecial = true;
      return -1;
    }
    return end + terminator.length;
  }
  function html_inline(state, silent) {
    if (!state.md.options.html) return false;
    const max = state.posMax;
    const pos = state.pos;
    if (state.src.charCodeAt(pos) !== 60 || pos + 2 >= max) return false;
    let end;
    const ch = state.src.charCodeAt(pos + 1);
    if (ch === 33 || ch === 63) end = scanSpecial(state, pos);
    else if (ch === 47 || isLetter(ch)) {
      const match = state.src.slice(pos).match(HTML_OPEN_CLOSE_TAG_RE);
      end = match ? pos + match[0].length : -1;
    } else return false;
    if (end < 0) return false;
    if (!silent) {
      const token = state.push("html_inline", "", 0);
      token.content = state.src.slice(pos, end);
      if (isLinkOpen(token.content)) state.linkLevel++;
      if (isLinkClose(token.content)) state.linkLevel--;
    }
    state.pos = end;
    return true;
  }
  var DIGITAL_RE = /^&#((?:x[a-f0-9]{1,6}|[0-9]{1,7}));/i;
  var NAMED_RE = /^&([a-z][a-z0-9]{1,31});/i;
  function entity(state, silent) {
    const pos = state.pos;
    const max = state.posMax;
    if (state.src.charCodeAt(pos) !== 38) return false;
    if (pos + 1 >= max) return false;
    if (state.src.charCodeAt(pos + 1) === 35) {
      const match = state.src.slice(pos).match(DIGITAL_RE);
      if (match) {
        if (!silent) {
          const code2 = match[1][0].toLowerCase() === "x" ? parseInt(match[1].slice(1), 16) : parseInt(match[1], 10);
          const token = state.push("text_special", "", 0);
          token.content = isValidEntityCode(code2) ? fromCodePoint(code2) : fromCodePoint(65533);
          token.markup = match[0];
          token.info = "entity";
        }
        state.pos += match[0].length;
        return true;
      }
    } else {
      const match = state.src.slice(pos).match(NAMED_RE);
      if (match) {
        const decoded = decodeHTMLStrict(match[0]);
        if (decoded !== match[0]) {
          if (!silent) {
            const token = state.push("text_special", "", 0);
            token.content = decoded;
            token.markup = match[0];
            token.info = "entity";
          }
          state.pos += match[0].length;
          return true;
        }
      }
    }
    return false;
  }
  function processDelimiters(delimiters) {
    const openersBottom = {};
    const max = delimiters.length;
    if (!max) return;
    let headerIdx = 0;
    let lastTokenIdx = -2;
    const jumps = [];
    for (let closerIdx = 0; closerIdx < max; closerIdx++) {
      const closer = delimiters[closerIdx];
      jumps.push(0);
      if (delimiters[headerIdx].marker !== closer.marker || lastTokenIdx !== closer.token - 1) headerIdx = closerIdx;
      lastTokenIdx = closer.token;
      closer.length = closer.length || 0;
      if (!closer.close) continue;
      if (!openersBottom.hasOwnProperty(closer.marker)) openersBottom[closer.marker] = [
        -1,
        -1,
        -1,
        -1,
        -1,
        -1
      ];
      const minOpenerIdx = openersBottom[closer.marker][(closer.open ? 3 : 0) + closer.length % 3];
      let openerIdx = headerIdx - jumps[headerIdx] - 1;
      let newMinOpenerIdx = openerIdx;
      for (; openerIdx > minOpenerIdx; openerIdx -= jumps[openerIdx] + 1) {
        const opener = delimiters[openerIdx];
        if (opener.marker !== closer.marker) continue;
        if (opener.open && opener.end < 0) {
          let isOddMatch = false;
          if (opener.close || closer.open) {
            if ((opener.length + closer.length) % 3 === 0) {
              if (opener.length % 3 !== 0 || closer.length % 3 !== 0) isOddMatch = true;
            }
          }
          if (!isOddMatch) {
            const lastJump = openerIdx > 0 && !delimiters[openerIdx - 1].open ? jumps[openerIdx - 1] + 1 : 0;
            jumps[closerIdx] = closerIdx - openerIdx + lastJump;
            jumps[openerIdx] = lastJump;
            closer.open = false;
            opener.end = closerIdx;
            opener.close = false;
            newMinOpenerIdx = -1;
            lastTokenIdx = -2;
            break;
          }
        }
      }
      if (newMinOpenerIdx !== -1) openersBottom[closer.marker][(closer.open ? 3 : 0) + (closer.length || 0) % 3] = newMinOpenerIdx;
    }
  }
  function link_pairs(state) {
    const tokens_meta = state.tokens_meta;
    const max = state.tokens_meta.length;
    processDelimiters(state.delimiters);
    for (let curr = 0; curr < max; curr++) {
      var _tokens_meta$curr;
      const delimiters = (_tokens_meta$curr = tokens_meta[curr]) === null || _tokens_meta$curr === void 0 ? void 0 : _tokens_meta$curr.delimiters;
      if (delimiters) processDelimiters(delimiters);
    }
  }
  function fragments_join(state) {
    let curr, last;
    let level = 0;
    const tokens = state.tokens;
    const max = state.tokens.length;
    for (curr = last = 0; curr < max; curr++) {
      if (tokens[curr].nesting < 0) level--;
      tokens[curr].level = level;
      if (tokens[curr].nesting > 0) level++;
      if (tokens[curr].type === "text" && curr + 1 < max && tokens[curr + 1].type === "text") tokens[curr + 1].content = tokens[curr].content + tokens[curr + 1].content;
      else {
        if (curr !== last) tokens[last] = tokens[curr];
        last++;
      }
    }
    if (curr !== last) tokens.length = last;
  }
  var _rules = [
    ["text", text],
    ["linkify", linkify],
    ["newline", newline],
    ["escape", escape],
    ["backticks", backtick],
    ["strikethrough", strikethrough_default.tokenize],
    ["emphasis", emphasis_default.tokenize],
    ["link", link],
    ["image", image],
    ["autolink", autolink],
    ["html_inline", html_inline],
    ["entity", entity]
  ];
  var _rules2 = [
    ["balance_pairs", link_pairs],
    ["strikethrough", strikethrough_default.postProcess],
    ["emphasis", emphasis_default.postProcess],
    ["fragments_join", fragments_join]
  ];
  var ParserInline = class {
    constructor() {
      _defineProperty(
        this,
        /**
        * {@link Ruler} instance. Keep configuration of inline rules.
        */
        "ruler",
        new Ruler()
      );
      _defineProperty(
        this,
        /**
        * {@link Ruler} instance. Second ruler used for post-processing
        * (e.g. in emphasis-like rules).
        */
        "ruler2",
        new Ruler()
      );
      _defineProperty(this, "State", StateInline);
      for (let i3 = 0; i3 < _rules.length; i3++) this.ruler.push(_rules[i3][0], _rules[i3][1]);
      for (let i3 = 0; i3 < _rules2.length; i3++) this.ruler2.push(_rules2[i3][0], _rules2[i3][1]);
    }
    skipToken(state) {
      const pos = state.pos;
      const rules = this.ruler.getRules("");
      const len = rules.length;
      const maxNesting = state.md.options.maxNesting;
      const cache = state.cache;
      if (typeof cache[pos] !== "undefined") {
        state.pos = cache[pos];
        return;
      }
      let ok = false;
      if (state.level < maxNesting) for (let i3 = 0; i3 < len; i3++) {
        state.level++;
        ok = rules[i3](state, true);
        state.level--;
        if (ok) {
          if (pos >= state.pos) throw new Error("inline rule didn't increment state.pos");
          break;
        }
      }
      else state.pos = state.posMax;
      if (!ok) state.pos++;
      cache[pos] = state.pos;
    }
    tokenize(state) {
      const rules = this.ruler.getRules("");
      const len = rules.length;
      const end = state.posMax;
      const maxNesting = state.md.options.maxNesting;
      while (state.pos < end) {
        const prevPos = state.pos;
        let ok = false;
        if (state.level < maxNesting) for (let i3 = 0; i3 < len; i3++) {
          ok = rules[i3](state, false);
          if (ok) {
            if (prevPos >= state.pos) throw new Error("inline rule didn't increment state.pos");
            break;
          }
        }
        if (ok) {
          if (state.pos >= end) break;
          continue;
        }
        state.pending += state.src[state.pos++];
      }
      if (state.pending) state.pushPending();
    }
    /**
    * Process input string and push inline tokens into `outTokens`
    */
    parse(str, md2, env, outTokens) {
      const state = new this.State(str, md2, env, outTokens);
      this.tokenize(state);
      const rules = this.ruler2.getRules("");
      const len = rules.length;
      for (let i3 = 0; i3 < len; i3++) rules[i3](state);
    }
  };
  var config = {
    default: {
      options: {
        html: false,
        xhtmlOut: false,
        breaks: false,
        langPrefix: "language-",
        linkify: false,
        typographer: false,
        quotes: "\u201C\u201D\u2018\u2019",
        highlight: null,
        maxNesting: 100
      },
      components: {
        core: {},
        block: {},
        inline: {}
      }
    },
    zero: {
      options: {
        html: false,
        xhtmlOut: false,
        breaks: false,
        langPrefix: "language-",
        linkify: false,
        typographer: false,
        quotes: "\u201C\u201D\u2018\u2019",
        highlight: null,
        maxNesting: 20
      },
      components: {
        core: { rules: [
          "normalize",
          "block",
          "strip_references",
          "inline",
          "text_join"
        ] },
        block: { rules: ["paragraph"] },
        inline: {
          rules: ["text"],
          rules2: ["balance_pairs", "fragments_join"]
        }
      }
    },
    commonmark: {
      options: {
        html: true,
        xhtmlOut: true,
        breaks: false,
        langPrefix: "language-",
        linkify: false,
        typographer: false,
        quotes: "\u201C\u201D\u2018\u2019",
        highlight: null,
        maxNesting: 20
      },
      components: {
        core: { rules: [
          "normalize",
          "block",
          "strip_references",
          "inline",
          "text_join"
        ] },
        block: { rules: [
          "blockquote",
          "code",
          "fence",
          "heading",
          "hr",
          "html_block",
          "lheading",
          "list",
          "reference",
          "paragraph"
        ] },
        inline: {
          rules: [
            "autolink",
            "backticks",
            "emphasis",
            "entity",
            "escape",
            "html_inline",
            "image",
            "link",
            "newline",
            "text"
          ],
          rules2: [
            "balance_pairs",
            "emphasis",
            "fragments_join"
          ]
        }
      }
    }
  };
  var BAD_PROTO_RE = /^(vbscript|javascript|file|data):/;
  var GOOD_DATA_RE = /^data:image\/(gif|png|jpeg|webp);/;
  var RECODE_HOSTNAME_FOR = [
    "http:",
    "https:",
    "mailto:"
  ];
  var MarkdownIt = class {
    /**
    * Link validation function. CommonMark allows too much in links. By default
    * we disable `javascript:`, `vbscript:`, `file:` schemas, and almost all `data:...` schemas
    * except some embedded image types.
    *
    * You can change this behaviour:
    *
    * @example
    * ```javascript
    * import MarkdownIt from 'markdown-it'
    * const md = new MarkdownIt()
    *
    * // enable everything
    * md.validateLink = function () { return true; }
    * ```
    */
    validateLink(url) {
      const str = url.trim().toLowerCase();
      return BAD_PROTO_RE.test(str) ? GOOD_DATA_RE.test(str) : true;
    }
    /**
    * Function used to encode link url to a machine-readable format,
    * which includes url-encoding, punycode, etc.
    */
    normalizeLink(url) {
      const parsed = parse_default(url, true);
      if (parsed.hostname) {
        if (!parsed.protocol || RECODE_HOSTNAME_FOR.indexOf(parsed.protocol) >= 0) try {
          parsed.hostname = punycode_es6_default.toASCII(parsed.hostname);
        } catch (er) {
        }
      }
      if (parsed.auth) parsed.auth = encode_default(parsed.auth);
      if (parsed.hostname) parsed.hostname = encode_default(parsed.hostname);
      if (parsed.pathname) parsed.pathname = encode_default(parsed.pathname);
      if (parsed.search) parsed.search = encode_default(parsed.search);
      if (parsed.hash) parsed.hash = encode_default(parsed.hash);
      return format(parsed);
    }
    /**
    * Function used to decode link url to a human-readable format`
    */
    normalizeLinkText(url) {
      const parsed = parse_default(url, true);
      if (parsed.hostname) {
        if (!parsed.protocol || RECODE_HOSTNAME_FOR.indexOf(parsed.protocol) >= 0) try {
          parsed.hostname = punycode_es6_default.toUnicode(parsed.hostname);
        } catch (er) {
        }
      }
      return decode_default(format(parsed), decode_default.defaultChars + "%");
    }
    constructor(...args) {
      _defineProperty(
        this,
        /**
        * Instance of {@link ParserInline}. You may need it to add new rules when
        * writing plugins. For simple rules control use {@link MarkdownIt.disable}
        * and {@link MarkdownIt.enable}.
        */
        "inline",
        new ParserInline()
      );
      _defineProperty(
        this,
        /**
        * Instance of {@link ParserBlock}. You may need it to add new rules when
        * writing plugins. For simple rules control use {@link MarkdownIt.disable}
        * and {@link MarkdownIt.enable}.
        */
        "block",
        new ParserBlock()
      );
      _defineProperty(
        this,
        /**
        * Instance of {@link ParserCore} chain executor. You may need it to add new
        * rules when writing plugins. For simple rules control use
        * {@link MarkdownIt.disable} and {@link MarkdownIt.enable}.
        */
        "core",
        new ParserCore()
      );
      _defineProperty(
        this,
        /**
        * Instance of {@link Renderer}. Use it to modify output look. Or to add rendering
        * rules for new token types, generated by plugins.
        *
        * See {@link Renderer} docs and
        * [source code](https://github.com/markdown-it/markdown-it/blob/master/src/renderer.ts).
        *
        * @example
        * ```javascript
        * import MarkdownIt from 'markdown-it'
        * const md = new MarkdownIt()
        *
        * function myToken(tokens, idx, options, env, self) {
        *   //...
        *   return result;
        * };
        *
        * md.renderer.rules['my_token'] = myToken
        * ```
        */
        "renderer",
        new Renderer()
      );
      _defineProperty(
        this,
        /**
        * [linkify-it](https://github.com/markdown-it/linkify-it) instance.
        * Used by [linkify](https://github.com/markdown-it/markdown-it/blob/master/src/rules_core/linkify.ts)
        * rule.
        */
        "linkify",
        new LinkifyIt()
      );
      _defineProperty(
        this,
        /**
        * Assorted utility functions, useful to write plugins. See details
        * [here](https://github.com/markdown-it/markdown-it/blob/master/src/common/utils.ts).
        */
        "utils",
        utils_exports
      );
      _defineProperty(
        this,
        /**
        * Link components parser functions, useful to write plugins. See details
        * [here](https://github.com/markdown-it/markdown-it/blob/master/src/helpers).
        */
        "helpers",
        Object.assign({}, helpers_exports)
      );
      const [presetNameOrOptions, options] = args;
      if (typeof presetNameOrOptions === "string") {
        this.configure(presetNameOrOptions);
        if (options) this.set(options);
      } else {
        this.configure("default");
        this.set(presetNameOrOptions || {});
      }
    }
    /**
    * Set parser options (in the same format as in constructor). Probably, you
    * will never need it, but you can change options after constructor call.
    *
    * __Note:__ To achieve the best possible performance, don't modify a
    * `markdown-it` instance options on the fly. If you need multiple configurations
    * it's best to create multiple instances and initialize each with separate
    * config.
    *
    * @example
    * ```javascript
    * import MarkdownIt from 'markdown-it'
    *
    * const md = new MarkdownIt()
    *   .set({ html: true, breaks: true })
    *   .set({ typographer: true })
    * ```
    */
    set(options) {
      Object.assign(this.options, options);
      return this;
    }
    /**
    * Batch load of all options and compenent settings. This is internal method,
    * and you probably will not need it. But if you will - see available presets
    * and data structure [here](https://github.com/markdown-it/markdown-it/tree/master/src/presets)
    *
    * We strongly recommend to use presets instead of direct config loads. That
    * will give better compatibility with next versions.
    */
    configure(presets) {
      let p3;
      if (typeof presets === "string") {
        const presetName = presets;
        p3 = config[presetName];
        if (!p3) throw new Error(`Wrong 'markdown-it' preset "${presetName}", check name`);
      } else p3 = presets;
      if (!p3) throw new Error("Wrong `markdown-it` preset, can't be empty");
      if (p3.options) this.options = { ...p3.options };
      const components = p3.components;
      if (components) {
        var _components$inline;
        [
          "core",
          "block",
          "inline"
        ].forEach((name) => {
          var _components$name;
          const rules = (_components$name = components[name]) === null || _components$name === void 0 ? void 0 : _components$name.rules;
          if (rules) this[name].ruler.enableOnly(rules);
        });
        const rules2 = (_components$inline = components.inline) === null || _components$inline === void 0 ? void 0 : _components$inline.rules2;
        if (rules2) this.inline.ruler2.enableOnly(rules2);
      }
      return this;
    }
    /**
    * Enable list or rules. It will automatically find appropriate components,
    * containing rules with given names. If rule not found, and `ignoreInvalid`
    * not set - throws exception.
    *
    * @example
    * ```javascript
    * import MarkdownIt from 'markdown-it'
    *
    * const md = new MarkdownIt()
    *   .enable(['sub', 'sup'])
    *   .disable('smartquotes')
    * ```
    */
    enable(list2, ignoreInvalid = false) {
      let result = [];
      if (!Array.isArray(list2)) list2 = [list2];
      [
        "core",
        "block",
        "inline"
      ].forEach((chain) => {
        result = result.concat(this[chain].ruler.enable(list2, true));
      });
      result = result.concat(this.inline.ruler2.enable(list2, true));
      const missed = list2.filter((name) => result.indexOf(name) < 0);
      if (missed.length && !ignoreInvalid) throw new Error(`MarkdownIt. Failed to enable unknown rule(s): ${missed}`);
      return this;
    }
    /**
    * The same as {@link MarkdownIt.enable}, but turn specified rules off.
    */
    disable(list2, ignoreInvalid = false) {
      let result = [];
      if (!Array.isArray(list2)) list2 = [list2];
      [
        "core",
        "block",
        "inline"
      ].forEach((chain) => {
        result = result.concat(this[chain].ruler.disable(list2, true));
      });
      result = result.concat(this.inline.ruler2.disable(list2, true));
      const missed = list2.filter((name) => result.indexOf(name) < 0);
      if (missed.length && !ignoreInvalid) throw new Error(`MarkdownIt. Failed to disable unknown rule(s): ${missed}`);
      return this;
    }
    /**
    * Load specified plugin with given params into current parser instance.
    * It's just a sugar to call `plugin(md, params)` with curring.
    *
    * @example
    * ```javascript
    * import MarkdownIt from 'markdown-it'
    * import iterator from 'markdown-it-for-inline'
    *
    * const md = new MarkdownIt()
    *   .use(iterator, 'foo_replace', 'text', function (tokens, idx) {
    *     tokens[idx].content = tokens[idx].content.replace(/foo/g, 'bar')
    *   })
    * ```
    */
    use(plugin, ...params) {
      plugin.apply(plugin, [this, ...params]);
      return this;
    }
    /**
    * Parse input string and return list of block tokens (special token type
    * "inline" will contain list of inline tokens). You should not call this
    * method directly, until you write custom renderer (for example, to produce
    * AST).
    *
    * `env` is used to pass data between "distributed" rules and return additional
    * metadata like reference info, needed for the renderer. It also can be used to
    * inject data in specific cases. Usually, you will be ok to pass `{}`,
    * and then pass updated object to renderer.
    */
    parse(src, env) {
      if (typeof src !== "string") throw new Error("Input data should be a String");
      const state = new this.core.State(src, this, env);
      this.core.process(state);
      return state.tokens;
    }
    /**
    * Render markdown string into html. It does all magic for you :).
    *
    * `env` can be used to inject additional metadata (`{}` by default).
    * But you will not need it with high probability. See also comment
    * in {@link MarkdownIt.parse}.
    */
    render(src, env = {}) {
      return this.renderer.render(this.parse(src, env), this.options, env);
    }
    /**
    * The same as {@link MarkdownIt.parse} but skip all block rules. It returns
    * the block tokens list with the single `inline` element, containing parsed
    * inline tokens in `children` property. Also updates `env` object.
    */
    parseInline(src, env) {
      const state = new this.core.State(src, this, env);
      state.inlineMode = true;
      this.core.process(state);
      return state.tokens;
    }
    /**
    * Similar to {@link MarkdownIt.render} but for single paragraph content.
    * Result will NOT be wrapped into `<p>` tags.
    */
    renderInline(src, env = {}) {
      return this.renderer.render(this.parseInline(src, env), this.options, env);
    }
  };
  _defineProperty(MarkdownIt, "Token", Token);
  _defineProperty(MarkdownIt, "Ruler", Ruler);
  _defineProperty(MarkdownIt, "Renderer", Renderer);
  _defineProperty(MarkdownIt, "ParserCore", ParserCore);
  _defineProperty(MarkdownIt, "StateCore", StateCore);
  _defineProperty(MarkdownIt, "ParserBlock", ParserBlock);
  _defineProperty(MarkdownIt, "StateBlock", StateBlock);
  _defineProperty(MarkdownIt, "ParserInline", ParserInline);
  _defineProperty(MarkdownIt, "StateInline", StateInline);
  var MarkdownItCallable = callable(MarkdownIt);

  // chat/src/markdown.js
  var md = new MarkdownItCallable({ html: false, linkify: true, breaks: true });
  md.disable("image");
  var defaultLinkOpen = md.renderer.rules.link_open || ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options));
  md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
    tokens[idx].attrSet("target", "_blank");
    tokens[idx].attrSet("rel", "noopener noreferrer");
    return defaultLinkOpen(tokens, idx, options, env, self);
  };
  function shiftedHeading(token) {
    const level = Number(token.tag.slice(1));
    return `h${Math.min(level + 2, 6)}`;
  }
  md.renderer.rules.heading_open = (tokens, idx, options, env, self) => {
    tokens[idx].tag = shiftedHeading(tokens[idx]);
    return self.renderToken(tokens, idx, options);
  };
  md.renderer.rules.heading_close = (tokens, idx, options, env, self) => {
    tokens[idx].tag = shiftedHeading(tokens[idx]);
    return self.renderToken(tokens, idx, options);
  };
  var copyButton = '<button type="button" class="code-copy" aria-label="Copy code">Copy</button>';
  for (const rule of ["fence", "code_block"]) {
    const original = md.renderer.rules[rule];
    md.renderer.rules[rule] = (...args) => `<div class="code-block">${copyButton}${original(...args)}</div>`;
  }
  var plainFence = md.renderer.rules.fence;
  md.renderer.rules.fence = (tokens, idx, options, env, self) => {
    const token = tokens[idx];
    if (token.info.trim().split(/\s+/)[0].toLowerCase() !== "mermaid") return plainFence(tokens, idx, options, env, self);
    const source = md.utils.escapeHtml(token.content);
    return `<div class="diagram" data-diagram="mermaid"><div class="diagram__canvas"></div><button type="button" class="diagram__toggle" aria-expanded="false">Code</button><div class="code-block diagram__source">${copyButton}<pre><code>${source}</code></pre></div></div>`;
  };
  md.renderer.rules.table_open = () => '<div class="table-scroll"><table>\n';
  md.renderer.rules.table_close = () => "</table></div>\n";
  function renderMarkdown(text2) {
    return md.render(text2).replace(/>\n/g, ">");
  }

  // chat/src/youtube.js
  var ID = /^[A-Za-z0-9_-]{11}$/;
  var HOSTS = /* @__PURE__ */ new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com", "youtube-nocookie.com", "www.youtube-nocookie.com"]);
  function youtubeId(href) {
    let url;
    try {
      url = new URL(href);
    } catch {
      return null;
    }
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    const host = url.hostname.toLowerCase();
    let id = null;
    if (host === "youtu.be") {
      id = url.pathname.split("/")[1];
    } else if (HOSTS.has(host)) {
      const parts = url.pathname.split("/").filter(Boolean);
      if (parts[0] === "watch") id = url.searchParams.get("v");
      else if (["shorts", "live", "embed"].includes(parts[0])) id = parts[1];
    }
    return id && ID.test(id) ? id : null;
  }
  function youtubeStart(href) {
    let url;
    try {
      url = new URL(href);
    } catch {
      return 0;
    }
    const raw = url.searchParams.get("t") || url.searchParams.get("start") || "";
    if (/^\d+s?$/.test(raw)) return parseInt(raw, 10);
    const m4 = raw.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/);
    return m4 && raw ? Number(m4[1] || 0) * 3600 + Number(m4[2] || 0) * 60 + Number(m4[3] || 0) : 0;
  }
  function youtubeVideos(text2, max = 3) {
    const out = [];
    for (const match of String(text2 || "").matchAll(/https?:\/\/[^\s<>()"'\]]+/g)) {
      const id = youtubeId(match[0]);
      if (id && !out.some((v3) => v3.id === id)) out.push({ id, start: youtubeStart(match[0]) });
      if (out.length >= max) break;
    }
    return out;
  }
  function youtubeEmbedUrl({ id, start = 0 }) {
    const params = new URLSearchParams({ autoplay: "1", playsinline: "1", rel: "0" });
    if (start) params.set("start", String(start));
    return `https://www.youtube-nocookie.com/embed/${id}?${params}`;
  }
  function youtubeThumbnail(id) {
    return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  }

  // chat/src/github-links.js
  var OWNER = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/;
  var REPO = /^[A-Za-z0-9._-]{1,100}$/;
  function githubRef(href) {
    let url;
    try {
      url = new URL(href);
    } catch {
      return null;
    }
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    const host = url.hostname.toLowerCase();
    if (host !== "github.com" && host !== "www.github.com") return null;
    const [owner, repo, section, number] = url.pathname.split("/").filter(Boolean);
    if (!OWNER.test(owner || "") || !REPO.test(repo || "") || repo === "." || repo === "..") return null;
    const kind = section === "issues" ? "issue" : section === "pull" ? "pull" : null;
    if (!kind || !/^\d{1,9}$/.test(number || "")) return null;
    return { owner, repo, kind, number: Number(number), url: `https://github.com/${owner}/${repo}/${section}/${number}` };
  }
  function githubRefs(text2, max = 3) {
    const out = [];
    for (const match of String(text2 || "").matchAll(/https?:\/\/[^\s<>()"'\]]+/g)) {
      const ref = githubRef(match[0].replace(/[.,;:!?]+$/, ""));
      const key = ref && `${ref.owner}/${ref.repo}#${ref.number}`.toLowerCase();
      if (ref && !out.some((r3) => `${r3.owner}/${r3.repo}#${r3.number}`.toLowerCase() === key)) out.push(ref);
      if (out.length >= max) break;
    }
    return out;
  }
  function relativeTime(iso, now = Date.now()) {
    const t4 = Date.parse(iso || "");
    if (!Number.isFinite(t4)) return "";
    const s3 = Math.max(0, Math.round((now - t4) / 1e3));
    if (s3 < 60) return "just now";
    if (s3 < 3600) return `${Math.floor(s3 / 60)} min ago`;
    if (s3 < 86400) return `${Math.floor(s3 / 3600)} h ago`;
    if (s3 < 30 * 86400) {
      const d3 = Math.floor(s3 / 86400);
      return `${d3} ${d3 === 1 ? "day" : "days"} ago`;
    }
    return new Date(t4).toLocaleDateString();
  }

  // chat/src/send-kind.js
  function pickSendKind({ typing, requested }) {
    return typing && requested === "queue" ? "queue" : "send";
  }
  function nextMenuIndex(current, key, count) {
    if (count <= 0) return null;
    if (key === "ArrowDown") return (current + 1) % count;
    if (key === "ArrowUp") return (current - 1 + count) % count;
    if (key === "Home") return 0;
    if (key === "End") return count - 1;
    return null;
  }

  // chat/src/open-conversation.js
  var STORAGE_KEY = "hire-juno-chat:open-conversation";
  function rememberOpenConversation(value, storage = globalThis.localStorage) {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(value));
    } catch {
    }
  }
  function recallOpenConversation(storage = globalThis.localStorage) {
    try {
      return JSON.parse(storage.getItem(STORAGE_KEY));
    } catch {
      return null;
    }
  }
  function pickConversationToRestore(saved, { colleagueIds, channelIds, sessionIdsByColleague, defaultSessionId }) {
    if (!saved || typeof saved !== "object") return null;
    if (typeof saved.channelId === "string") {
      return channelIds.includes(saved.channelId) ? { channelId: saved.channelId } : null;
    }
    if (typeof saved.colleagueId === "string" && colleagueIds.includes(saved.colleagueId)) {
      const sessionId = typeof saved.sessionId === "string" ? saved.sessionId : defaultSessionId;
      const known = sessionId === defaultSessionId || (sessionIdsByColleague[saved.colleagueId] ?? []).includes(sessionId);
      return { colleagueId: saved.colleagueId, sessionId: known ? sessionId : defaultSessionId };
    }
    return null;
  }

  // chat/src/issue-link.js
  var ISSUE_URL = "https://github.com/sevensc/hire-juno/issues/new";
  var BROWSERS = [
    ["Edge", /\b(?:Edg|EdgA|EdgiOS)\/(\d+)/],
    ["Opera", /\bOPR\/(\d+)/],
    ["Firefox", /\b(?:Firefox|FxiOS)\/(\d+)/],
    ["Chrome", /(?:Chrome|CriOS)\/(\d+)/],
    ["Safari", /\bVersion\/(\d+)[^]*\bSafari\//]
  ];
  function browserFromUserAgent(ua = "") {
    for (const [name, re] of BROWSERS) {
      const m4 = re.exec(ua);
      if (m4) return `${name} ${m4[1]}`;
    }
    return "unknown";
  }
  function osFamilyFromUserAgent(ua = "") {
    if (/Android/.test(ua)) return "Android";
    if (/iPhone|iPad|iPod/.test(ua)) return "iOS";
    if (/Windows/.test(ua)) return "Windows";
    if (/Mac OS X|Macintosh/.test(ua)) return "macOS";
    if (/CrOS/.test(ua)) return "ChromeOS";
    if (/Linux|X11/.test(ua)) return "Linux";
    return "unknown";
  }
  function buildIssueUrl({ version, userAgent } = {}) {
    const url = new URL(ISSUE_URL);
    const body = [
      "### What happened",
      "",
      "",
      "### What you expected",
      "",
      "",
      "### Environment",
      "",
      `- hire-juno: ${version || "unknown"}`,
      `- Browser: ${browserFromUserAgent(userAgent)}`,
      `- OS: ${osFamilyFromUserAgent(userAgent)}`,
      ""
    ].join("\n");
    url.searchParams.set("body", body);
    return url.toString();
  }

  // chat/src/limit-notice.js
  function formatTime(ms, now, locale) {
    const date = new Date(ms);
    const time = date.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
    if (date.toDateString() === new Date(now).toDateString()) return time;
    return `${date.toLocaleDateString(locale, { weekday: "short" })} ${time}`;
  }
  function limitNoticeText(update, { now = Date.now(), locale } = {}) {
    if (update.status === "allowed_warning") {
      const util = update.utilization;
      const percent = typeof util === "number" ? Math.round(util <= 1 ? util * 100 : util) : null;
      return { line: null, warning: percent === null ? "Usage limit close" : `Usage at ${percent} %` };
    }
    let line = "Usage limit reached.";
    if (typeof update.resetsAt === "number") line += ` Resets at ${formatTime(update.resetsAt, now, locale)}.`;
    else if (update.resetText) line += ` ${update.resetText.replace(/^resets\b/i, "Resets").replace(/\.?$/, ".")}`;
    return { line, warning: null };
  }

  // chat/src/theme.js
  var THEME_STORAGE_KEY = "hire-juno-chat:theme";
  var THEME_CHOICES = ["system", "light", "dark"];
  function normalizeThemePreference(value) {
    return THEME_CHOICES.includes(value) ? value : "system";
  }
  function readThemePreference(storage = globalThis.localStorage) {
    try {
      return normalizeThemePreference(storage.getItem(THEME_STORAGE_KEY));
    } catch {
      return "system";
    }
  }
  function writeThemePreference(value, storage = globalThis.localStorage) {
    const choice = normalizeThemePreference(value);
    try {
      if (choice === "system") storage.removeItem(THEME_STORAGE_KEY);
      else storage.setItem(THEME_STORAGE_KEY, choice);
    } catch {
    }
    return choice;
  }
  function applyTheme(value, doc = globalThis.document) {
    const choice = normalizeThemePreference(value);
    const root = doc?.documentElement;
    if (!root) return choice;
    if (choice === "system") delete root.dataset.theme;
    else root.dataset.theme = choice;
    const meta = doc.querySelector?.('meta[name="color-scheme"]');
    if (meta) meta.setAttribute("content", choice === "system" ? "light dark" : choice);
    return choice;
  }

  // chat/src/hide-activity.js
  var HIDE_ACTIVITY_KEY = "hire-juno-chat:hide-activity";
  function readHideActivity(storage = globalThis.localStorage) {
    try {
      return storage.getItem(HIDE_ACTIVITY_KEY) === "1";
    } catch {
      return false;
    }
  }
  function writeHideActivity(hidden, storage = globalThis.localStorage) {
    try {
      if (hidden) storage.setItem(HIDE_ACTIVITY_KEY, "1");
      else storage.removeItem(HIDE_ACTIVITY_KEY);
    } catch {
    }
    return Boolean(hidden);
  }
  function applyHideActivity(hidden, root = globalThis.document?.documentElement) {
    root?.classList.toggle("hide-activity", Boolean(hidden));
    return Boolean(hidden);
  }

  // chat/src/call-quality.js
  var VIDEO_PRESETS = {
    low: { label: "Low (360p)", width: 640, height: 360, frameRate: 24, maxBitrate: 6e5 },
    standard: { label: "Standard (480p)", width: 854, height: 480, frameRate: 30, maxBitrate: 1e6 },
    high: { label: "High (720p)", width: 1280, height: 720, frameRate: 30, maxBitrate: 18e5 },
    full: { label: "Full HD (1080p)", width: 1920, height: 1080, frameRate: 30, maxBitrate: 35e5 }
  };
  var AUDIO_PRESETS = {
    standard: { label: "Standard (32 kbit/s)", maxBitrate: 32e3 },
    high: { label: "High (64 kbit/s)", maxBitrate: 64e3 },
    studio: { label: "Studio (128 kbit/s)", maxBitrate: 128e3 }
  };
  function defaultQuality(onPhone2 = false) {
    return { video: onPhone2 ? "standard" : "high", audio: "high" };
  }
  function cleanQuality(value, onPhone2 = false) {
    const fallback = defaultQuality(onPhone2);
    return {
      video: Object.hasOwn(VIDEO_PRESETS, value?.video) ? value.video : fallback.video,
      audio: Object.hasOwn(AUDIO_PRESETS, value?.audio) ? value.audio : fallback.audio
    };
  }
  function cameraConstraints(quality) {
    const p3 = VIDEO_PRESETS[quality.video] || VIDEO_PRESETS.high;
    return { width: { ideal: p3.width }, height: { ideal: p3.height }, frameRate: { ideal: p3.frameRate } };
  }
  async function limitSender(sender, { maxBitrate, maxFramerate }) {
    if (!sender?.getParameters || !sender.setParameters) return false;
    try {
      const params = sender.getParameters();
      if (!params.encodings?.length) params.encodings = [{}];
      params.encodings[0].maxBitrate = maxBitrate;
      if (maxFramerate) params.encodings[0].maxFramerate = maxFramerate;
      await sender.setParameters(params);
      return true;
    } catch {
      return false;
    }
  }

  // chat/src/call.js
  function createCallController({ sendSignal, fetchIce, onChange, onEvent, loadBlur, loadNoise, quality: initialQuality }) {
    let quality = cleanQuality(initialQuality);
    const tab = Math.random().toString(36).slice(2, 10);
    let me = null;
    let local = null;
    let iceServers = [];
    const peers = /* @__PURE__ */ new Map();
    const others = /* @__PURE__ */ new Map();
    let joined = false;
    let micOn = true;
    let camOn = true;
    let rawCam = null;
    let blur = null;
    let blurOn = false;
    let blurBusy = false;
    let blurFailed = false;
    let rawMic = null;
    let noise = null;
    let noiseOn = false;
    let noiseBusy = false;
    let noiseFailed = false;
    let micBusy = false;
    const attempts = /* @__PURE__ */ new Map();
    const waitingFor = /* @__PURE__ */ new Map();
    let screen = null;
    const sharingPeers = /* @__PURE__ */ new Set();
    const transcribing = /* @__PURE__ */ new Map();
    const transcriptPaused = /* @__PURE__ */ new Set();
    const away = /* @__PURE__ */ new Set();
    const key = (member, t4) => `${member}:${t4}`;
    const myKey = () => key(me, tab);
    const changed = () => onChange?.(state());
    const happened = (name, detail = {}) => onEvent?.(name, detail);
    function state() {
      for (const [k3, o3] of others) if (Date.now() - o3.seen > 9e4) others.delete(k3);
      return {
        joined,
        me,
        transcribedBy: [...new Set(transcribing.values())],
        transcriptPaused: transcriptPaused.size > 0,
        micOn,
        camOn,
        quality,
        canBlur: Boolean(loadBlur),
        blurOn,
        blurBusy,
        blurFailed,
        canFilterNoise: Boolean(loadNoise),
        noiseOn,
        noiseBusy,
        noiseFailed,
        local,
        screen,
        canShareScreen: Boolean(navigator.mediaDevices?.getDisplayMedia),
        peers: [...peers.values()].map((p3) => ({
          key: key(p3.member, p3.tab),
          member: p3.member,
          stream: p3.stream,
          screenStream: sharingPeers.has(key(p3.member, p3.tab)) ? p3.screenStream : null,
          sharing: sharingPeers.has(key(p3.member, p3.tab)),
          paused: away.has(key(p3.member, p3.tab)) || Boolean(p3.stream?.getVideoTracks()[0]?.muted)
        })),
        runningWithout: !joined && others.size > 0,
        othersInCall: [...new Set([...others.values()].map((o3) => o3.member))]
      };
    }
    function send(to, data) {
      sendSignal(to, { ...data, tab });
    }
    function peerFor(member, peerTab) {
      const k3 = key(member, peerTab);
      if (peers.has(k3)) return peers.get(k3);
      const pc = new RTCPeerConnection({ iceServers });
      const peer = { member, tab: peerTab, pc, stream: null, screenStream: null, camSender: null, micSender: null, screenTx: null };
      peers.set(k3, peer);
      for (const track of local.getTracks()) {
        const sender = pc.addTrack(track, local);
        if (track.kind === "video") peer.camSender = sender;
        else peer.micSender = sender;
      }
      if (screen) send(member, { kind: "sharing", on: true, toTab: peerTab });
      pc.onicecandidate = (event) => {
        if (event.candidate) send(member, { kind: "ice", toTab: peerTab, candidate: event.candidate.toJSON() });
      };
      pc.ontrack = (event) => {
        if (event.track.kind === "video" && event.transceiver.sender !== peer.camSender) {
          peer.screenStream = new MediaStream([event.track]);
          changed();
          return;
        }
        if (peer.stream && !peer.stream.getTracks().includes(event.track)) peer.stream.addTrack(event.track);
        else if (!peer.stream) peer.stream = event.streams[0] || new MediaStream([event.track]);
        event.track.onmute = changed;
        event.track.onunmute = changed;
        changed();
      };
      peer.timer = setTimeout(() => {
        if (peers.get(k3) === peer && pc.connectionState !== "connected") retry(k3, peer);
      }, 1e4);
      pc.onconnectionstatechange = () => {
        if (pc.connectionState === "connected") {
          clearTimeout(peer.timer);
          attempts.delete(k3);
          limitPeer(peer);
          changed();
        } else if (["failed", "closed"].includes(pc.connectionState)) {
          if (peers.get(k3) === peer) retry(k3, peer);
        } else changed();
      };
      changed();
      return peer;
    }
    function limitPeer(peer) {
      const v3 = VIDEO_PRESETS[quality.video];
      const a3 = AUDIO_PRESETS[quality.audio];
      limitSender(peer.camSender, { maxBitrate: v3.maxBitrate, maxFramerate: v3.frameRate });
      limitSender(peer.micSender, { maxBitrate: a3.maxBitrate });
    }
    function retry(k3, peer) {
      const { member, tab: peerTab } = peer;
      dropPeer(k3);
      const n3 = (attempts.get(k3) || 0) + 1;
      attempts.set(k3, n3);
      if (n3 > 3 || !joined || !others.has(k3)) return;
      console.warn(`call: connection to ${k3} did not come up, trying again (${n3}/3)`);
      if (myKey() > k3) meet(member, peerTab);
      else send(member, { kind: "redo", toTab: peerTab });
    }
    function waitForOffer(member, peerTab) {
      const k3 = key(member, peerTab);
      clearTimeout(waitingFor.get(k3));
      waitingFor.set(k3, setTimeout(() => {
        waitingFor.delete(k3);
        if (!joined || !others.has(k3) || peers.has(k3)) return;
        const n3 = (attempts.get(k3) || 0) + 1;
        attempts.set(k3, n3);
        if (n3 > 3) return;
        console.warn(`call: no offer from ${k3}, asking for one (${n3}/3)`);
        send(member, { kind: "redo", toTab: peerTab });
        waitForOffer(member, peerTab);
      }, 8e3));
    }
    function dropPeer(k3) {
      const peer = peers.get(k3);
      if (!peer) return;
      clearTimeout(peer.timer);
      peers.delete(k3);
      sharingPeers.delete(k3);
      transcribing.delete(k3);
      transcriptPaused.delete(k3);
      away.delete(k3);
      try {
        peer.pc.close();
      } catch {
      }
      changed();
    }
    async function openScreenChannel(peer, transceiver) {
      peer.screenTx = transceiver;
      transceiver.direction = "sendrecv";
      if (screen) await transceiver.sender.replaceTrack(screen.getVideoTracks()[0]).catch(() => {
      });
    }
    async function offerTo(member, peerTab) {
      const peer = peerFor(member, peerTab);
      await openScreenChannel(peer, peer.pc.addTransceiver("video", { direction: "sendrecv" }));
      const offer = await peer.pc.createOffer();
      await peer.pc.setLocalDescription(offer);
      send(member, { kind: "offer", toTab: peerTab, sdp: peer.pc.localDescription.toJSON() });
    }
    function meet(member, peerTab) {
      if (!joined) return;
      const old = peers.get(key(member, peerTab));
      if (old && ["failed", "closed", "disconnected"].includes(old.pc.connectionState)) dropPeer(key(member, peerTab));
      if (peers.has(key(member, peerTab))) return;
      if (myKey() > key(member, peerTab)) offerTo(member, peerTab).catch(() => dropPeer(key(member, peerTab)));
      else waitForOffer(member, peerTab);
    }
    async function handle(from, data) {
      if (!data || typeof data.tab !== "string") return;
      if (data.toTab && data.toTab !== tab) return;
      const k3 = key(from, data.tab);
      switch (data.kind) {
        case "probe":
          if (joined) send(from, { kind: "here", toTab: data.tab });
          return;
        case "join":
          if (joined && !others.has(k3) && !peers.has(k3)) happened("peer-joined", { member: from });
          others.set(k3, { member: from, seen: Date.now() });
          if (joined) {
            send(from, { kind: "here", toTab: data.tab });
            meet(from, data.tab);
          }
          changed();
          return;
        case "here":
          others.set(k3, { member: from, seen: Date.now() });
          meet(from, data.tab);
          changed();
          return;
        case "redo":
          if (joined) {
            others.set(k3, { member: from, seen: Date.now() });
            dropPeer(k3);
            meet(from, data.tab);
          }
          return;
        case "away":
          if (data.on) away.add(k3);
          else away.delete(k3);
          changed();
          return;
        case "transcribing": {
          const on = Boolean(data.on);
          const wasPaused = transcriptPaused.has(k3);
          const nowPaused = on && Boolean(data.paused);
          if (joined && on !== transcribing.has(k3)) happened("transcribing", { on, member: from });
          else if (joined && on && nowPaused !== wasPaused) happened("transcribing", { on: !nowPaused, member: from });
          if (on) transcribing.set(k3, from);
          else transcribing.delete(k3);
          if (nowPaused) transcriptPaused.add(k3);
          else transcriptPaused.delete(k3);
          changed();
          return;
        }
        case "sharing":
          if (data.on) sharingPeers.add(k3);
          else sharingPeers.delete(k3);
          changed();
          return;
        case "leave":
          if (joined && (others.has(k3) || peers.has(k3))) happened("peer-left", { member: from });
          others.delete(k3);
          clearTimeout(waitingFor.get(k3));
          waitingFor.delete(k3);
          dropPeer(k3);
          changed();
          return;
        case "offer": {
          if (!joined) return;
          dropPeer(k3);
          clearTimeout(waitingFor.get(k3));
          waitingFor.delete(k3);
          const peer = peerFor(from, data.tab);
          await peer.pc.setRemoteDescription(data.sdp);
          const extra = peer.pc.getTransceivers().find((t4) => t4.receiver.track.kind === "video" && t4.sender !== peer.camSender);
          if (extra && !peer.screenTx) await openScreenChannel(peer, extra);
          const answer = await peer.pc.createAnswer();
          await peer.pc.setLocalDescription(answer);
          send(from, { kind: "answer", toTab: data.tab, sdp: peer.pc.localDescription.toJSON() });
          return;
        }
        case "answer": {
          const peer = peers.get(k3);
          if (peer) await peer.pc.setRemoteDescription(data.sdp);
          return;
        }
        case "ice": {
          const peer = peers.get(k3);
          if (peer && data.candidate) await peer.pc.addIceCandidate(data.candidate).catch(() => {
          });
          return;
        }
        default:
      }
    }
    async function setScreenTrack(track) {
      const camera = local?.getVideoTracks()[0] || null;
      await Promise.all([...peers.values()].map((peer) => {
        if (peer.screenTx) return peer.screenTx.sender.replaceTrack(track).catch(() => {
        });
        return peer.camSender ? peer.camSender.replaceTrack(track || camera).catch(() => {
        }) : null;
      }));
    }
    async function swapCamera(track) {
      track.enabled = camOn;
      for (const old of local.getVideoTracks()) local.removeTrack(old);
      local.addTrack(track);
      await Promise.all([...peers.values()].map((peer) => {
        if (!peer.screenTx && screen) return null;
        return peer.camSender?.replaceTrack(track).catch(() => {
        });
      }));
    }
    async function swapMicrophone(track) {
      track.enabled = micOn;
      for (const old of local.getAudioTracks()) local.removeTrack(old);
      local.addTrack(track);
      await Promise.all([...peers.values()].map((peer) => peer.micSender?.replaceTrack(track).catch(() => {
      })));
    }
    return {
      tab,
      state,
      // Called with every 'call_signal' the chat's WebSocket delivers.
      onSignal(from, data) {
        handle(from, data).catch((err) => console.warn(`call: signal ${data?.kind} from ${from} failed:`, err));
      },
      // Changes the quality during the call (or before it): the camera is asked
      // for the new size, every connection gets the new limits.
      async setQuality(next) {
        quality = cleanQuality({ ...quality, ...next });
        if (joined && rawCam?.applyConstraints) await rawCam.applyConstraints(cameraConstraints(quality)).catch(() => {
        });
        for (const peer of peers.values()) limitPeer(peer);
        changed();
      },
      // Asks whether a call is running (when the team room is opened).
      probe() {
        sendSignal("*", { kind: "probe", tab });
      },
      async join() {
        if (joined) return;
        const ice = await fetchIce();
        me = ice.you?.id || "me";
        iceServers = ice.iceServers || [];
        local = await navigator.mediaDevices.getUserMedia({ audio: true, video: { facingMode: "user", ...cameraConstraints(quality) } });
        rawCam = local.getVideoTracks()[0] || null;
        rawMic = local.getAudioTracks()[0] || null;
        noiseOn = false;
        noiseBusy = false;
        noiseFailed = false;
        joined = true;
        micOn = true;
        camOn = true;
        blurOn = false;
        blurBusy = false;
        blurFailed = false;
        send("*", { kind: "join" });
        changed();
        happened("joined");
      },
      // Sends the screen to everyone in the call on the second video channel;
      // the camera keeps running.
      async shareScreen() {
        if (!joined || screen) return;
        screen = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
        const track = screen.getVideoTracks()[0];
        track.onended = () => this.stopScreen();
        await setScreenTrack(track);
        send("*", { kind: "sharing", on: true });
        changed();
      },
      async stopScreen() {
        if (!screen) return;
        for (const t4 of screen.getTracks()) t4.stop();
        screen = null;
        await setScreenTrack(null);
        send("*", { kind: "sharing", on: false });
        changed();
      },
      // Tells the others that this app went to the background or came back.
      setAway(on) {
        if (joined) send("*", { kind: "away", on });
      },
      // Tells everyone in the call that this tab writes a transcript, or stopped;
      // `paused` says it is not listening for the moment.
      announceTranscribing(on, paused = false) {
        send("*", { kind: "transcribing", on, paused: on && paused });
      },
      leave() {
        if (!joined) return;
        if (screen) {
          for (const t4 of screen.getTracks()) t4.stop();
          screen = null;
        }
        send("*", { kind: "leave" });
        for (const timer of waitingFor.values()) clearTimeout(timer);
        waitingFor.clear();
        for (const k3 of [...peers.keys()]) dropPeer(k3);
        for (const track of local?.getTracks() || []) track.stop();
        rawCam?.stop();
        rawMic?.stop();
        blur?.stop();
        noise?.stop();
        rawMic = null;
        noise = null;
        noiseOn = false;
        noiseBusy = false;
        rawCam = null;
        blur = null;
        blurOn = false;
        blurBusy = false;
        local = null;
        joined = false;
        changed();
        happened("left");
      },
      // A phone stops the microphone while the app is in the background and does
      // not always start it again: get a new one and put it on every connection.
      async refreshMicrophone() {
        if (!joined || !rawMic || micBusy || !navigator.mediaDevices) return;
        if (rawMic.readyState === "live" && !rawMic.muted) return;
        micBusy = true;
        try {
          const fresh = (await navigator.mediaDevices.getUserMedia({ audio: true })).getAudioTracks()[0];
          if (!joined) {
            fresh.stop();
            return;
          }
          const old = rawMic;
          const oldNoise = noise;
          rawMic = fresh;
          fresh.enabled = micOn;
          if (noiseOn && loadNoise) {
            noise = await loadNoise(fresh);
            await swapMicrophone(noise.track);
          } else {
            await swapMicrophone(fresh);
          }
          oldNoise?.stop();
          old.stop();
        } catch (err) {
          console.warn("call: could not get the microphone back:", err);
        } finally {
          micBusy = false;
          changed();
        }
      },
      toggleMic() {
        micOn = !micOn;
        if (micOn) this.refreshMicrophone();
        for (const track of local?.getAudioTracks() || []) track.enabled = micOn;
        if (rawMic) rawMic.enabled = micOn;
        changed();
        happened("mic", { on: micOn });
      },
      toggleCam() {
        camOn = !camOn;
        for (const track of local?.getVideoTracks() || []) track.enabled = camOn;
        if (rawCam) rawCam.enabled = camOn;
        changed();
      },
      // Sends the voice through a noise filter instead of the plain microphone (or back).
      async setNoiseFilter(on) {
        if (!loadNoise || !joined || !rawMic || on === noiseOn || noiseBusy) return;
        noiseBusy = true;
        noiseFailed = false;
        changed();
        try {
          if (on) {
            const handle2 = await loadNoise(rawMic);
            if (!joined) {
              handle2.stop();
              return;
            }
            noise = handle2;
            await swapMicrophone(handle2.track);
          } else {
            await swapMicrophone(rawMic);
            noise?.stop();
            noise = null;
          }
          noiseOn = on;
        } catch {
          noiseFailed = true;
        } finally {
          noiseBusy = false;
          changed();
        }
      },
      // Sends a blurred picture of the camera instead of the plain one (or back).
      async setBlur(on) {
        if (!loadBlur || !joined || !rawCam || on === blurOn || blurBusy) return;
        blurBusy = true;
        blurFailed = false;
        changed();
        try {
          if (on) {
            const handle2 = await loadBlur(rawCam);
            if (!joined) {
              handle2.stop();
              return;
            }
            blur = handle2;
            await swapCamera(handle2.track);
          } else {
            await swapCamera(rawCam);
            blur?.stop();
            blur = null;
          }
          blurOn = on;
        } catch {
          blurFailed = true;
        } finally {
          blurBusy = false;
          changed();
        }
      }
    };
  }

  // chat/src/plain-field.js
  function textNodesOf(el) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const out = [];
    while (walker.nextNode()) out.push(walker.currentNode);
    return out;
  }
  function insertText(text2) {
    if (document.execCommand && document.execCommand("insertText", false, text2)) return;
    const sel = window.getSelection();
    if (!sel.rangeCount) return;
    const range = sel.getRangeAt(0);
    range.deleteContents();
    const node = document.createTextNode(text2);
    range.insertNode(node);
    range.setStartAfter(node);
    range.collapse(true);
    sel.removeAllRanges();
    sel.addRange(range);
  }
  function plainTextField(el) {
    el.setAttribute("contenteditable", "true");
    el.setAttribute("role", "textbox");
    el.setAttribute("aria-multiline", "true");
    el.addEventListener("beforeinput", (event) => {
      if (event.inputType === "insertParagraph" || event.inputType === "insertLineBreak") {
        event.preventDefault();
        insertText("\n");
      }
    });
    el.addEventListener("paste", (event) => {
      const items = [...event.clipboardData?.items || []];
      if (items.some((item) => item.type.startsWith("image/"))) return;
      const text2 = event.clipboardData?.getData("text/plain");
      if (text2 == null) return;
      event.preventDefault();
      insertText(text2);
    });
    const field = {
      get value() {
        return el.innerText.replace(/\n$/, "");
      },
      set value(text2) {
        el.textContent = text2;
      },
      get disabled() {
        return el.getAttribute("contenteditable") !== "true";
      },
      set disabled(off) {
        el.setAttribute("contenteditable", off ? "false" : "true");
        el.setAttribute("aria-disabled", off ? "true" : "false");
        el.classList.toggle("is-disabled", Boolean(off));
      },
      get placeholder() {
        return el.dataset.placeholder || "";
      },
      set placeholder(text2) {
        el.dataset.placeholder = text2;
        el.setAttribute("aria-placeholder", text2);
      },
      // Caret position as an offset into `value`.
      get selectionStart() {
        const sel = window.getSelection();
        if (!sel.rangeCount || !el.contains(sel.focusNode)) return field.value.length;
        const range = document.createRange();
        range.setStart(el, 0);
        range.setEnd(sel.focusNode, sel.focusOffset);
        return range.toString().length;
      },
      setSelectionRange(start, end = start) {
        const nodes = textNodesOf(el);
        const place = (offset) => {
          let left = offset;
          for (const node of nodes) {
            if (left <= node.length) return [node, left];
            left -= node.length;
          }
          return nodes.length ? [nodes[nodes.length - 1], nodes[nodes.length - 1].length] : [el, 0];
        };
        const range = document.createRange();
        range.setStart(...place(start));
        range.setEnd(...place(end));
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      },
      focus: () => el.focus(),
      blur: () => el.blur(),
      addEventListener: (...args) => el.addEventListener(...args),
      removeEventListener: (...args) => el.removeEventListener(...args),
      get style() {
        return el.style;
      },
      get scrollHeight() {
        return el.scrollHeight;
      },
      element: el
    };
    return field;
  }

  // chat/src/call-sounds.js
  var SOUNDS = {
    start: [{ f: 523.25, at: 0, d: 0.14 }, { f: 783.99, at: 0.12, d: 0.24 }],
    end: [{ f: 783.99, at: 0, d: 0.14 }, { f: 587.33, at: 0.12, d: 0.14 }, { f: 392, at: 0.24, d: 0.3 }],
    peerJoin: [{ f: 659.25, at: 0, d: 0.12 }, { f: 880, at: 0.1, d: 0.2 }],
    peerLeave: [{ f: 659.25, at: 0, d: 0.12 }, { f: 493.88, at: 0.1, d: 0.2 }],
    mute: [{ f: 392, at: 0, d: 0.1 }, { f: 293.66, at: 0.08, d: 0.14 }],
    unmute: [{ f: 440, at: 0, d: 0.1 }, { f: 587.33, at: 0.08, d: 0.14 }],
    transcriptOn: [{ f: 880, at: 0, d: 0.09 }, { f: 880, at: 0.16, d: 0.09 }, { f: 1174.66, at: 0.32, d: 0.16 }],
    transcriptOff: [{ f: 1174.66, at: 0, d: 0.09 }, { f: 880, at: 0.14, d: 0.09 }, { f: 659.25, at: 0.28, d: 0.2 }]
  };
  var SOUND_NAMES = Object.keys(SOUNDS);
  var LEVEL = 0.09;
  var REPEAT_MS = 250;
  function createCallSounds({ makeContext = () => new (globalThis.AudioContext || globalThis.webkitAudioContext)(), enabled = () => true, now = () => Date.now() } = {}) {
    let context = null;
    const lastPlayed = /* @__PURE__ */ new Map();
    function audio() {
      if (!context) context = makeContext();
      if (context.state === "suspended") context.resume?.();
      return context;
    }
    return {
      // Called from a click (joining the call): a browser lets audio start
      // only after a gesture, and later events then play without one.
      prime() {
        try {
          audio();
        } catch {
        }
      },
      play(name) {
        if (!enabled() || !SOUNDS[name]) return false;
        const t4 = now();
        if (t4 - (lastPlayed.get(name) ?? -Infinity) < REPEAT_MS) return false;
        lastPlayed.set(name, t4);
        try {
          const ctx = audio();
          const start = ctx.currentTime + 0.02;
          for (const note of SOUNDS[name]) {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.value = note.f;
            const from = start + note.at;
            gain.gain.setValueAtTime(1e-4, from);
            gain.gain.exponentialRampToValueAtTime(LEVEL, from + 0.012);
            gain.gain.exponentialRampToValueAtTime(1e-4, from + note.d);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(from);
            osc.stop(from + note.d + 0.03);
          }
          return true;
        } catch {
          return false;
        }
      }
    };
  }

  // chat/src/transcribe.js
  var RATE = 16e3;
  var MAX_SECONDS = 20;
  var MIN_SECONDS = 2;
  var PAUSE_SECONDS = 0.8;
  var QUIET = 8e-3;
  var STALL_MS = 12e4;
  var INVENTED = [
    /danke (fürs|für's|für das) (zuschauen|zusehen|zuhören)/i,
    /vielen dank (fürs|für's|für das) (zuschauen|zusehen|zuhören)/i,
    /das war'?s( für heute)?/i,
    /bis zum nächsten mal/i,
    /untertitel/i,
    /amara\.org/i,
    /abonniert?/i,
    /tschüss/i,
    /^vielen dank\.?$/i
  ];
  function cleanPiece(text2) {
    const sentences = text2.replace(/\s+/g, " ").trim().split(/(?<=[.!?])\s+/).filter(Boolean);
    const kept = [];
    for (const s3 of sentences) {
      if (/^[[(].*[\])]$/.test(s3)) continue;
      if (INVENTED.some((re) => re.test(s3)) && s3.length < 60) continue;
      if (kept[kept.length - 1] === s3) continue;
      kept.push(s3);
    }
    return kept.join(" ");
  }
  function createTranscriber({ language = "german", onChange, onLine, stallMs = STALL_MS } = {}) {
    let worker = null;
    let ready = null;
    let device = null;
    let modelName = null;
    let progress = null;
    const lines = [];
    const sources = /* @__PURE__ */ new Map();
    const queue = [];
    let busy = false;
    let nextId = 1;
    let startedAt = null;
    let stopping = false;
    let paused = false;
    let lastMs = null;
    let lastProgressAt = Date.now();
    const changed = () => onChange?.(state());
    function state() {
      return { running: Boolean(startedAt), paused, finishing: stopping, device, model: modelName, progress, lines: lines.length, queued: queue.length + (busy ? 1 : 0), backlogSeconds: Math.round(queue.reduce((sum, p3) => sum + p3.audio.length / RATE, 0)), lastMs, ready: Boolean(device) };
    }
    function loadWorker() {
      if (ready) return ready;
      worker = new Worker(new URL("transcribe-worker.js", location.href), { type: "module" });
      ready = new Promise((resolve, reject) => {
        worker.onmessage = (event) => {
          const msg = event.data;
          if (msg.type === "progress") {
            progress = Math.round(msg.loaded / msg.total * 100);
            changed();
          } else if (msg.type === "ready") {
            device = msg.device;
            modelName = msg.model;
            progress = null;
            changed();
            resolve();
          } else if (msg.type === "error" && !device) {
            reject(new Error(msg.message));
          } else {
            onResult(msg);
          }
        };
      });
      worker.postMessage({ type: "load" });
      return ready;
    }
    const pending = /* @__PURE__ */ new Map();
    function onResult(msg) {
      const meta = pending.get(msg.id);
      pending.delete(msg.id);
      busy = false;
      lastProgressAt = Date.now();
      if (msg.type === "text") {
        lastMs = msg.ms;
        const text2 = cleanPiece(msg.text);
        if (meta && text2) {
          const line = { at: meta.at, speaker: meta.speaker, text: text2 };
          lines.push(line);
          onLine?.(line);
        }
      }
      pump();
      changed();
    }
    function pump() {
      if (busy || !queue.length || !device) return;
      const piece = queue.shift();
      busy = true;
      const id = nextId++;
      pending.set(id, { at: piece.at, speaker: piece.speaker });
      worker.postMessage({ type: "chunk", id, audio: piece.audio, language }, [piece.audio.buffer]);
    }
    function attach(key, stream, speaker) {
      if (sources.has(key) || !stream?.getAudioTracks().length) return;
      const ctx = new AudioContext();
      const src = ctx.createMediaStreamSource(new MediaStream(stream.getAudioTracks()));
      const node = ctx.createScriptProcessor(4096, 1, 1);
      const ratio = ctx.sampleRate / RATE;
      let buf = [];
      let quietFor = 0;
      let voiced = 0;
      let pieceStart = null;
      const flush = () => {
        const seconds = buf.length / RATE;
        if (seconds >= MIN_SECONDS && voiced > 0.4 * RATE) {
          queue.push({ audio: Float32Array.from(buf), speaker, at: pieceStart });
          pump();
          changed();
        }
        buf = [];
        voiced = 0;
        quietFor = 0;
        pieceStart = null;
      };
      node.onaudioprocess = (event) => {
        const input2 = event.inputBuffer.getChannelData(0);
        let sum = 0;
        for (let i3 = 0; i3 < input2.length; i3++) sum += input2[i3] * input2[i3];
        const rms = Math.sqrt(sum / input2.length);
        const block2 = [];
        for (let i3 = 0; i3 < input2.length / ratio; i3++) block2.push(input2[Math.floor(i3 * ratio)]);
        if (rms >= QUIET) {
          if (pieceStart === null) pieceStart = Date.now();
          voiced += block2.length;
          quietFor = 0;
        } else {
          quietFor += block2.length / RATE;
        }
        if (pieceStart !== null) buf.push(...block2);
        if (buf.length / RATE >= MAX_SECONDS || pieceStart !== null && quietFor >= PAUSE_SECONDS) flush();
      };
      src.connect(node);
      node.connect(ctx.destination);
      sources.set(key, { ctx, node, src, flush });
    }
    function detach(key) {
      const s3 = sources.get(key);
      if (!s3) return;
      s3.flush();
      s3.src.disconnect();
      s3.node.disconnect();
      s3.ctx.close().catch(() => {
      });
      sources.delete(key);
    }
    return {
      state,
      // The last minutes of the call as plain text, one line per piece spoken.
      recent(ms, maxChars = 4e3) {
        const since = Date.now() - ms;
        const text2 = [...lines].filter((l3) => l3.at >= since).sort((a3, b2) => a3.at - b2.at).map((l3) => `${l3.speaker}: ${l3.text}`).join("\n");
        return text2.length > maxChars ? text2.slice(-maxChars) : text2;
      },
      async start() {
        await loadWorker();
        startedAt = Date.now();
        paused = false;
        lines.length = 0;
        changed();
      },
      // Keeps the set of transcribed tracks equal to the call's participants.
      sync(participants) {
        if (!startedAt || paused) return;
        const keys = new Set(participants.map((p3) => p3.key));
        for (const p3 of participants) attach(p3.key, p3.stream, p3.name);
        for (const k3 of [...sources.keys()]) if (!keys.has(k3)) detach(k3);
      },
      // Stops listening without ending the transcript: what is said meanwhile
      // is not written down, what was said so far stays. Pieces already being
      // recognised still land in the transcript.
      pause() {
        if (!startedAt || paused || stopping) return;
        paused = true;
        for (const k3 of [...sources.keys()]) detach(k3);
        changed();
      },
      // Listens again; the next sync() picks the call's tracks up.
      resume() {
        if (!startedAt || !paused) return;
        paused = false;
        changed();
      },
      // What has been written down so far, same shape as stop() returns; for
      // the backup that survives a crash of the page.
      snapshot() {
        if (!startedAt) return null;
        return { startedAt, endedAt: Date.now(), model: modelName, lines: [...lines].sort((a3, b2) => a3.at - b2.at) };
      },
      // Stops listening, waits for the pieces still queued, returns the lines.
      async stop() {
        if (!startedAt || stopping) return null;
        stopping = true;
        for (const k3 of [...sources.keys()]) detach(k3);
        changed();
        lastProgressAt = Date.now();
        while ((queue.length || busy) && Date.now() - lastProgressAt < stallMs) await new Promise((r3) => setTimeout(r3, 200));
        const dropped = queue.length + (busy ? 1 : 0);
        queue.length = 0;
        const result = { startedAt, endedAt: Date.now(), model: modelName, lines: [...lines].sort((a3, b2) => a3.at - b2.at), dropped };
        startedAt = null;
        stopping = false;
        paused = false;
        changed();
        return result;
      }
    };
  }
  var BACKUP_KEY = "callTranscriptBackup";
  function saveTranscriptBackup(snapshot, storage = globalThis.localStorage) {
    try {
      if (snapshot) storage.setItem(BACKUP_KEY, JSON.stringify(snapshot));
    } catch {
    }
  }
  function loadTranscriptBackup(storage = globalThis.localStorage) {
    try {
      const value = JSON.parse(storage.getItem(BACKUP_KEY));
      return value && Array.isArray(value.lines) && value.startedAt ? value : null;
    } catch {
      return null;
    }
  }
  function clearTranscriptBackup(storage = globalThis.localStorage) {
    try {
      storage.removeItem(BACKUP_KEY);
    } catch {
    }
  }
  function transcriptArtifact({ startedAt, endedAt, model, lines, dropped = 0 }) {
    const date = new Date(startedAt).toLocaleDateString([], { day: "2-digit", month: "2-digit", year: "numeric" });
    const time = (ms) => new Date(ms).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const title = `Call transcript ${date}, ${time(startedAt)}\u2013${time(endedAt)}`;
    const speakers = [...new Set(lines.map((l3) => l3.speaker))];
    const parts = [`# ${title}`, "", `Speakers: ${speakers.join(", ") || "\u2013"}${model ? ` \xB7 Recognised with ${model} on the device that recorded it` : ""}`, ""];
    if (!lines.length) parts.push("Nothing was recognised.");
    if (dropped > 0) parts.push(`*Note: ${dropped} ${dropped === 1 ? "piece" : "pieces"} at the end could not be recognised in time and ${dropped === 1 ? "is" : "are"} missing.*`, "");
    let last = null;
    for (const line of lines) {
      if (line.speaker !== last) parts.push("", `**${line.speaker}** (${time(line.at)})`);
      parts.push(line.text);
      last = line.speaker;
    }
    return { title, content: parts.join("\n").trim() + "\n" };
  }

  // chat/src/wake-word.js
  var GREETINGS = /* @__PURE__ */ new Set(["hey", "hay", "hei", "hej", "hi", "hallo", "ok", "okay", "okey", "ey", "he", "heya", "heyy"]);
  var LINKING = /* @__PURE__ */ new Set(["dass", "und", "oder", "aber", "weil", "damit", "denn", "sondern", "wenn", "ob", "sowie", "that", "and", "or", "but", "because", "if", "then", "to", "for", "of", "the", "a", "ein", "eine", "einen", "der", "die", "den", "dem"]);
  var MIN_REQUEST_WORDS = 2;
  function plain(text2) {
    return text2.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss");
  }
  function distance(a3, b2) {
    const row = Array.from({ length: b2.length + 1 }, (_2, i3) => i3);
    for (let i3 = 1; i3 <= a3.length; i3 += 1) {
      let diagonal = row[0];
      row[0] = i3;
      for (let j3 = 1; j3 <= b2.length; j3 += 1) {
        const above = row[j3];
        row[j3] = Math.min(row[j3] + 1, row[j3 - 1] + 1, diagonal + (a3[i3 - 1] === b2[j3 - 1] ? 0 : 1));
        diagonal = above;
      }
    }
    return row[b2.length];
  }
  function colleagueFor(word, colleagues) {
    const names = colleagues.map((c3) => ({ colleague: c3, name: plain(String(c3.name || "").split(/\s+/)[0]) })).filter((n3) => n3.name);
    const exact = names.filter((n3) => n3.name === word);
    if (exact.length) return exact.length === 1 ? exact[0].colleague : null;
    for (const [slack, minLength] of [[1, 5], [2, 5]]) {
      const near = names.filter((n3) => n3.name.length >= minLength && distance(n3.name, word) <= slack);
      if (near.length === 1) return near[0].colleague;
      if (near.length > 1) return null;
    }
    return null;
  }
  function findWake(text2, colleagues) {
    const words = [...String(text2).matchAll(/[\p{L}]+/gu)];
    for (let i3 = 0; i3 + 1 < words.length; i3 += 1) {
      const first = plain(words[i3][0]);
      const joined = [...GREETINGS].find((g2) => g2.length >= 2 && first.length > g2.length + 2 && first.startsWith(g2));
      if (joined && i3 >= 0) {
        const merged = colleagueFor(first.slice(joined.length), colleagues);
        if (merged) {
          const end2 = words[i3].index + words[i3][0].length;
          return { colleague: merged, request: String(text2).slice(end2).replace(/^[\s,.:;!?–—-]+/, "").trim() };
        }
      }
      if (!GREETINGS.has(first)) continue;
      const colleague = colleagueFor(plain(words[i3 + 1][0]), colleagues);
      if (!colleague) continue;
      const end = words[i3 + 1].index + words[i3 + 1][0].length;
      return { colleague, request: String(text2).slice(end).replace(/^[\s,.:;!?–—-]+/, "").trim() };
    }
    return null;
  }
  var wordCount = (text2) => (text2.match(/[\p{L}\p{N}]+/gu) || []).length;
  function isOpen(text2) {
    const t4 = text2.trim();
    if (/[,:;–—-]$|…$|\.\.\.$/u.test(t4)) return true;
    if (/[.!?]["')»“”]*$/u.test(t4)) return false;
    const last = [...t4.matchAll(/[\p{L}]+/gu)].pop();
    return Boolean(last) && LINKING.has(plain(last[0]));
  }
  var END_WORDS = /* @__PURE__ */ new Set(["ende", "end"]);
  var CANCEL_WORDS = /* @__PURE__ */ new Set(["abbrechen", "abbruch", "stopp", "stop"]);
  function findClosing(text2, colleague) {
    const words = [...String(text2).matchAll(/[\p{L}]+/gu)];
    for (let i3 = 0; i3 < words.length; i3 += 1) {
      const word = plain(words[i3][0]);
      const kind = END_WORDS.has(word) ? "end" : CANCEL_WORDS.has(word) ? "cancel" : null;
      if (!kind) continue;
      const named = (w3) => w3 && colleagueFor(plain(w3[0]), [colleague]) !== null;
      const nameAt = named(words[i3 - 1]) ? i3 - 1 : named(words[i3 + 1]) ? i3 : -1;
      if (nameAt < 0) continue;
      const first = named(words[i3 - 1]) ? words[i3 - 1] : words[i3];
      return { kind, before: String(text2).slice(0, first.index).replace(/[\s,.:;!?–—-]+$/, "").trim() };
    }
    return null;
  }
  function createWakeListener({ colleagues, now = Date.now, followUpMs = 2e4, collectMs = 5 * 60 * 1e3 }) {
    const waiting = /* @__PURE__ */ new Map();
    let session = null;
    const ask = (speaker, colleague, parts) => ({ kind: "ask", speaker, colleague, request: parts.join("\n") });
    function begin(speaker, colleague, text2, t4) {
      const dictation = /^diktat\b[\s,.:;!?–—-]*/iu.exec(text2);
      const request = dictation ? text2.slice(dictation[0].length).trim() : text2;
      if (!dictation && request && !isOpen(request)) return ask(speaker, colleague, [request]);
      session = { speaker, colleague, parts: request ? [request] : [], since: t4 };
      return { kind: "listening", speaker, colleague };
    }
    return {
      // Who is being dictated to right now, or null.
      active() {
        if (session && now() - session.since > collectMs) session = null;
        return session ? { speaker: session.speaker, colleague: session.colleague } : null;
      },
      // One transcript line in; out: { kind: 'ask', speaker, colleague, request },
      // { kind: 'listening', ... } when a collecting phase opens, { kind: 'cancelled' },
      // or null while nothing happens.
      feed({ speaker, text: text2 }) {
        const t4 = now();
        for (const [who, w3] of waiting) if (t4 - w3.since > followUpMs) waiting.delete(who);
        if (!this.active()) session = null;
        if (session) {
          const closing = findClosing(text2, session.colleague);
          const said = closing ? closing.before : text2.trim();
          if (said) session.parts.push(speaker === session.speaker ? said : `${speaker}: ${said}`);
          if (!closing) return null;
          const done = session;
          session = null;
          if (closing.kind === "cancel" || !done.parts.length) return { kind: "cancelled", speaker: done.speaker, colleague: done.colleague };
          return ask(done.speaker, done.colleague, done.parts);
        }
        const wake = findWake(text2, colleagues());
        if (wake) {
          waiting.delete(speaker);
          const closing = findClosing(wake.request, wake.colleague);
          if (closing) return closing.kind === "end" && closing.before ? ask(speaker, wake.colleague, [closing.before]) : null;
          if (wordCount(wake.request) < MIN_REQUEST_WORDS && !/^diktat\b/iu.test(wake.request)) {
            waiting.set(speaker, { colleague: wake.colleague, request: wake.request, since: t4 });
            return null;
          }
          return begin(speaker, wake.colleague, wake.request, t4);
        }
        const pending = waiting.get(speaker);
        if (!pending) return null;
        waiting.delete(speaker);
        return begin(speaker, pending.colleague, [pending.request, text2.trim()].filter(Boolean).join(" "), t4);
      }
    };
  }

  // chat/src/app.js
  var paneEl = document.getElementById("pane");
  var paneHeaderEl = document.getElementById("pane-header");
  var hiringModeBannerEl = document.getElementById("hiring-mode-banner");
  var messagesEl = document.getElementById("messages");
  var scrollToBottomButtonEl = document.getElementById("scroll-to-bottom");
  var sidebarEl = document.getElementById("sidebar");
  var notifyPermissionButtonEl = document.getElementById("notify-permission-button");
  var noPersistenceBannerEl = document.getElementById("no-persistence-banner");
  var settingsButtonEl = document.getElementById("settings-button");
  var settingsBackdropEl = document.getElementById("settings-backdrop");
  var settingsModalEl = document.getElementById("settings-modal");
  var settingsCloseEl = document.getElementById("settings-close");
  var usageSummaryEl = document.getElementById("usage-summary");
  var usageTableEl = document.getElementById("usage-table");
  var permissionsListEl = document.getElementById("permissions-list");
  var workforceSwitcherEl = document.getElementById("workforce-switcher");
  var workforceMenuEl = document.getElementById("workforce-menu");
  var workforceListEl = document.getElementById("workforce-list");
  var workforceAddFormEl = document.getElementById("workforce-add-form");
  var workforceAddInputEl = document.getElementById("workforce-add-input");
  var workforceErrorEl = document.getElementById("workforce-error");
  var issueLinkEl = document.getElementById("issue-link");
  var settingsNotifyRowEl = document.getElementById("settings-notify-row");
  {
    const themeChoiceEl = document.getElementById("theme-choice");
    const stored = applyTheme(readThemePreference());
    const checked = themeChoiceEl.querySelector(`input[value="${stored}"]`);
    if (checked) checked.checked = true;
    themeChoiceEl.addEventListener("change", (event) => {
      applyTheme(writeThemePreference(event.target.value));
      redrawDiagrams();
    });
  }
  {
    const input2 = document.getElementById("hide-activity-input");
    input2.checked = applyHideActivity(readHideActivity());
    input2.addEventListener("change", () => {
      applyHideActivity(writeHideActivity(input2.checked));
      if (isNearBottom()) scrollMessagesToBottom();
    });
  }
  var usageLimitsEl = document.getElementById("usage-limits");
  var sidebarSearchInputEl = document.getElementById("sidebar-search-input");
  var convSettingsBackdropEl = document.getElementById("conv-settings-backdrop");
  var convSettingsModalEl = document.getElementById("conv-settings-modal");
  var convSettingsTitleEl = document.getElementById("conv-settings-modal__title");
  var convSettingsCloseEl = document.getElementById("conv-settings-close");
  var convSettingsPermissionsEl = document.getElementById("conv-settings-permissions");
  var convSettingsNewSessionSectionEl = document.getElementById("conv-settings-new-session-section");
  var sessionTabsEl = document.getElementById("session-tabs");
  var teamNotifySectionEl = document.getElementById("conv-settings-team-notify-section");
  var teamNotifyFieldsetEl = document.getElementById("conv-settings-team-notify");
  var convSettingsNewSessionEl = document.getElementById("conv-settings-new-session");
  var convSettingsModelSectionEl = document.getElementById("conv-settings-model-section");
  var convSettingsModelEl = document.getElementById("conv-settings-model");
  var convSettingsWorktreeSectionEl = document.getElementById("conv-settings-worktree-section");
  var convSettingsWorktreeEl = document.getElementById("conv-settings-worktree");
  var convSettingsTerminalSectionEl = document.getElementById("conv-settings-terminal-section");
  var convSettingsTerminalEl = document.getElementById("conv-settings-terminal");
  var handoverNoticeEl = document.getElementById("handover-notice");
  var convSearchInputEl = document.getElementById("conv-search-input");
  var convSearchResultsEl = document.getElementById("conv-search-results");
  var convResetContextEl = document.getElementById("conv-reset-context");
  var convClearChatEl = document.getElementById("conv-clear-chat");
  var convClearChatLabelEl = document.getElementById("conv-clear-chat-label");
  var form = document.getElementById("composer");
  var input = plainTextField(document.getElementById("composer-input"));
  var fileInput = document.getElementById("composer-file");
  var attachmentPreviewEl = document.getElementById("attachment-preview");
  var sendButton = document.getElementById("send-button");
  var queueButtonEl = document.getElementById("queue-button");
  var sendMenuButtonEl = document.getElementById("send-menu-button");
  var sendMenuEl = document.getElementById("send-menu");
  var attachButtonEl = document.getElementById("attach-button");
  var imageLightboxEl = document.getElementById("image-lightbox");
  var imageLightboxImgEl = document.getElementById("image-lightbox-img");
  var diffButtonEl = document.getElementById("diff-button");
  var diffBackdropEl = document.getElementById("diff-backdrop");
  var diffModalEl = document.getElementById("diff-modal");
  var diffCloseEl = document.getElementById("diff-close");
  var diffRefreshEl = document.getElementById("diff-refresh");
  var diffModalCwdEl = document.getElementById("diff-modal__cwd");
  var diffFileListEl = document.getElementById("diff-file-list");
  var diffContentEl = document.getElementById("diff-content");
  var appEl = document.getElementById("app");
  var mobileBackButtonEl = document.getElementById("mobile-back-button");
  mobileBackButtonEl.addEventListener("click", () => appEl.classList.remove("pane-active"));
  document.getElementById("mobile-tab-chats").addEventListener("click", () => appEl.classList.remove("pane-active"));
  document.getElementById("mobile-tab-changes").addEventListener("click", () => openDiffModal());
  document.getElementById("mobile-tab-settings").addEventListener("click", () => openSettingsModal());
  var brandNameEl = document.getElementById("brand-name");
  var brandLogoEl = document.getElementById("brand-logo");
  var brandingLogoPreviewEl = document.getElementById("branding-logo-preview");
  var brandingLogoFileEl = document.getElementById("branding-logo-file");
  var brandingUploadButtonEl = document.getElementById("branding-upload-button");
  var brandingErrorEl = document.getElementById("branding-error");
  var claudeTokenSectionEl = document.getElementById("claude-token-section");
  var claudeTokenStatusEl = document.getElementById("claude-token-status");
  var claudeTokenFormEl = document.getElementById("claude-token-form");
  var claudeTokenInputEl = document.getElementById("claude-token-input");
  var claudeTokenRemoveEl = document.getElementById("claude-token-remove");
  var claudeTokenErrorEl = document.getElementById("claude-token-error");
  var DEFAULT_SESSION_ID = "default";
  var NEW_SESSION = "__new__";
  function convKey(colleagueId, sessionId) {
    return `${colleagueId}::${sessionId || DEFAULT_SESSION_ID}`;
  }
  function channelKey(colleagueId, channelId) {
    return `${colleagueId}::${channelId}`;
  }
  var activeColleagueId = null;
  var activeSessionId = DEFAULT_SESSION_ID;
  var activeChannelId = null;
  function activeConvKey() {
    if (!activeColleagueId) return null;
    return isSubagentThread(activeColleagueId) ? activeColleagueId : convKey(activeColleagueId, activeSessionId);
  }
  var showChannelForm = false;
  var colleagueSessions = /* @__PURE__ */ new Map();
  var lastSessionByColleague = /* @__PURE__ */ new Map();
  function sessionKeysFor(colleagueId) {
    return [
      convKey(colleagueId, DEFAULT_SESSION_ID),
      ...(colleagueSessions.get(colleagueId) || []).map((s3) => convKey(colleagueId, s3.id))
    ];
  }
  var showSessionForm = /* @__PURE__ */ new Set();
  var pendingFirstMessage = null;
  var permissionStates = /* @__PURE__ */ new Map();
  var unreadConversations = /* @__PURE__ */ new Set();
  var UNREAD_CHANNEL_PREFIX = "channel:";
  function channelConvKey(channelId) {
    return UNREAD_CHANNEL_PREFIX + channelId;
  }
  var drafts = /* @__PURE__ */ new Map();
  function currentDraftKey() {
    if (activeChannelId) return channelConvKey(activeChannelId);
    if (activeColleagueId && !isSubagentThread(activeColleagueId)) return convKey(activeColleagueId, activeSessionId);
    return null;
  }
  function saveDraft() {
    const key = currentDraftKey();
    if (!key) return;
    if (input.value) drafts.set(key, input.value);
    else drafts.delete(key);
  }
  var BASE_TITLE = document.title;
  function refreshUnreadTitle() {
    const addressed = unreadMentionCount();
    const mark = addressed ? `(@${addressed}) ` : unreadConversations.size > 0 ? `(${unreadConversations.size}) ` : "";
    document.title = `${mark}${BASE_TITLE}`;
  }
  var channelsById = /* @__PURE__ */ new Map();
  var limitWarnings = /* @__PURE__ */ new Map();
  var channelMessages = /* @__PURE__ */ new Map();
  var channelTyping = /* @__PURE__ */ new Map();
  var peopleTyping = /* @__PURE__ */ new Map();
  var PERSON_TYPING_MS = 5e3;
  var remoteAgentTyping = /* @__PURE__ */ new Map();
  var AGENT_TYPING_MS = 45e3;
  var lastTypingSentAt = 0;
  var channelStreaming = /* @__PURE__ */ new Map();
  var channelThinkingStreaming = /* @__PURE__ */ new Map();
  var channelPendingTrail = /* @__PURE__ */ new Map();
  var channelPendingPermission = /* @__PURE__ */ new Map();
  var colleagueStats = /* @__PURE__ */ new Map();
  var gatekeeperUsage = { calls: 0, inputTokens: 0, outputTokens: 0, totalTokens: 0, costUsd: 0 };
  function formatMessageTime(createdAt) {
    if (!createdAt) return "";
    const date = new Date(createdAt);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  function formatTokenCount(n3) {
    if (typeof n3 !== "number") return "?";
    if (n3 >= 1e6) return (n3 / 1e6).toFixed(1) + "M";
    if (n3 >= 1e3) return (n3 / 1e3).toFixed(1) + "k";
    return String(n3);
  }
  function formatCost(usd) {
    return typeof usd === "number" ? `$${usd.toFixed(4)}` : "\u2013";
  }
  function describeConvKey(key) {
    const [colleagueId, sessionId] = key.split("::");
    const name = colleaguesById.get(colleagueId)?.name || colleagueId;
    if (channelsById.has(sessionId)) return `${name} in #${channelsById.get(sessionId).name}`;
    if (sessionId === DEFAULT_SESSION_ID) return name;
    const session = (colleagueSessions.get(colleagueId) || []).find((s3) => s3.id === sessionId);
    return `${name} \u2014 ${session?.title || sessionId}`;
  }
  function statsLine(colleagueId) {
    const stats = colleagueStats.get(colleagueId);
    if (!stats) return null;
    const parts = [];
    if (stats.model) parts.push(stats.model);
    if (stats.effort) parts.push(`effort: ${stats.effort}`);
    if (typeof stats.totalTokens === "number") parts.push(`${formatTokenCount(stats.totalTokens)} tokens`);
    if (typeof stats.costUsd === "number") parts.push(formatCost(stats.costUsd));
    return parts.length ? parts.join(" \xB7 ") : null;
  }
  function allowAllOn(key) {
    return Boolean(permissionStates.get(key)?.allowAll);
  }
  function alwaysAllowedFor(key) {
    return [...permissionStates.get(key)?.tools || []];
  }
  function applyPermissionState({ key, allowAll, tools }) {
    if (!allowAll && !tools.length) permissionStates.delete(key);
    else permissionStates.set(key, { allowAll, tools: new Set(tools) });
  }
  function permissionTarget(key) {
    const [colleagueId, rest] = key.split("::");
    return channelsById.has(rest) ? { colleagueId, channelId: rest } : { colleagueId, sessionId: rest };
  }
  function setAllowAll(key, enabled) {
    socket.send(JSON.stringify({ type: "set_allow_all", ...permissionTarget(key), enabled }));
  }
  function setAlwaysAllow(key, tool, enabled) {
    socket.send(JSON.stringify({ type: "set_always_allow", ...permissionTarget(key), tool, enabled }));
  }
  function resetContext() {
    if (activeChannelId) {
      socket.send(JSON.stringify({ type: "reset_context", channelId: activeChannelId }));
      return;
    }
    if (activeColleagueId && !isSubagentThread(activeColleagueId)) {
      socket.send(JSON.stringify({ type: "reset_context", colleagueId: activeColleagueId, sessionId: activeSessionId }));
    }
  }
  function convSettingsPermissionsBlock(key, colleague) {
    const block2 = document.createElement("div");
    block2.className = "permissions-block";
    const row = document.createElement("label");
    row.className = "auto-mode-toggle";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = allowAllOn(key);
    checkbox.addEventListener("change", () => setAllowAll(key, checkbox.checked));
    const nameSpan = document.createElement("span");
    nameSpan.textContent = colleague ? ` ${colleague.name} \u2014 Allow all tools` : " Allow all tools";
    row.append(checkbox, nameSpan);
    block2.appendChild(row);
    const note = document.createElement("p");
    note.className = "permissions-note";
    note.textContent = "Edits files, runs commands and uses the web without asking.";
    block2.appendChild(note);
    const tools = alwaysAllowedFor(key);
    const list2 = document.createElement("ul");
    list2.className = "settings-list";
    list2.setAttribute("aria-label", colleague ? `Always allowed for ${colleague.name}` : "Always allowed");
    if (!tools.length) {
      const li = document.createElement("li");
      li.className = "empty-note";
      li.textContent = 'No tool is always allowed. Use "Always allow" on a request to add one.';
      list2.appendChild(li);
    }
    for (const tool of tools) {
      const li = document.createElement("li");
      const label = document.createElement("span");
      label.className = "settings-list__label";
      label.textContent = `Always allow ${tool}`;
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "Revoke";
      button.setAttribute("aria-label", `Revoke always allow ${tool}`);
      button.addEventListener("click", () => setAlwaysAllow(key, tool, false));
      li.append(label, button);
      list2.appendChild(li);
    }
    block2.appendChild(list2);
    return block2;
  }
  function renderConvSettingsPermissions() {
    convSettingsPermissionsEl.innerHTML = "";
    if (activeColleagueId && !isSubagentThread(activeColleagueId)) {
      convSettingsPermissionsEl.appendChild(convSettingsPermissionsBlock(activeConvKey(), null));
      return;
    }
    if (activeChannelId) {
      const channel = channelsById.get(activeChannelId);
      for (const id of channel?.memberIds || []) {
        convSettingsPermissionsEl.appendChild(
          convSettingsPermissionsBlock(channelKey(id, activeChannelId), colleaguesById.get(id))
        );
      }
    }
  }
  var modelPicker = null;
  async function renderConvSettingsModel() {
    convSettingsModelEl.innerHTML = "";
    modelPicker = null;
    if (!activeColleagueId || isSubagentThread(activeColleagueId)) {
      convSettingsModelSectionEl.hidden = true;
      return;
    }
    const colleagueId = activeColleagueId;
    const sessionId = activeSessionId;
    convSettingsModelSectionEl.hidden = false;
    const loading = document.createElement("p");
    loading.className = "model-picker__hint";
    loading.textContent = "Loading models\u2026";
    convSettingsModelEl.appendChild(loading);
    let data;
    try {
      const res = await fetch(`api/models?colleagueId=${encodeURIComponent(colleagueId)}&sessionId=${encodeURIComponent(sessionId)}`);
      data = await res.json();
    } catch {
      data = { supported: false };
    }
    if (convSettingsBackdropEl.hidden || colleagueId !== activeColleagueId || sessionId !== activeSessionId) return;
    convSettingsModelEl.innerHTML = "";
    if (!data.supported || !data.models?.length) {
      convSettingsModelSectionEl.hidden = true;
      return;
    }
    const select = document.createElement("select");
    select.id = "conv-model-select";
    select.setAttribute("aria-label", "Model");
    for (const model of data.models) {
      const option = document.createElement("option");
      option.value = model.value;
      option.textContent = model.displayName || model.value;
      select.appendChild(option);
    }
    const confirmed = data.models.some((m4) => m4.value === data.choice) ? data.choice : "default";
    select.value = data.models.some((m4) => m4.value === confirmed) ? confirmed : data.models[0].value;
    const hint = document.createElement("p");
    hint.className = "model-picker__hint";
    const error2 = document.createElement("p");
    error2.className = "model-picker__error";
    error2.setAttribute("role", "alert");
    error2.hidden = true;
    const showDescription = () => {
      hint.textContent = data.models.find((m4) => m4.value === select.value)?.description || "";
    };
    showDescription();
    select.addEventListener("change", () => {
      showDescription();
      error2.hidden = true;
      select.disabled = true;
      socket.send(JSON.stringify({ type: "set_model", colleagueId, sessionId, model: select.value }));
    });
    convSettingsModelEl.append(select, hint, error2);
    modelPicker = { colleagueId, sessionId, select, hint, error: error2, confirmed: select.value };
  }
  function renderConvSettingsNewSession() {
    if (!activeColleagueId || isSubagentThread(activeColleagueId)) {
      convSettingsNewSessionSectionEl.hidden = true;
      return;
    }
    convSettingsNewSessionSectionEl.hidden = false;
    const colleague = colleaguesById.get(activeColleagueId);
    convSettingsNewSessionEl.innerHTML = "";
    const list2 = document.createElement("ul");
    list2.className = "session-list";
    const entries = colleagueSessions.get(colleague.id) || [];
    for (const session of entries) {
      const key = convKey(colleague.id, session.id);
      const isCurrent = session.id === activeSessionId;
      const li = document.createElement("li");
      const row = document.createElement(isCurrent ? "div" : "button");
      row.className = "session-list__row" + (isCurrent ? " session-list__row--current" : "");
      if (!isCurrent) row.type = "button";
      const title = document.createElement("span");
      title.className = "session-list__title";
      title.textContent = session.title || "Untitled session";
      row.appendChild(title);
      if (isCurrent) {
        const tag = document.createElement("span");
        tag.className = "session-list__tag";
        tag.textContent = "open";
        row.appendChild(tag);
      }
      appendUnreadBadge(row, key);
      appendDraftBadge(row, key);
      if (!isCurrent) {
        row.addEventListener("click", () => {
          closeConvSettingsModal();
          selectColleague(colleague, session.id);
        });
      }
      li.appendChild(row);
      list2.appendChild(li);
    }
    convSettingsNewSessionEl.appendChild(list2);
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "secondary-button";
    toggle.innerHTML = "";
    if (showSessionForm.has(colleague.id)) {
      toggle.append(xIconEl(), document.createTextNode(" Cancel"));
    } else {
      toggle.textContent = `+ New session with ${colleague.name}`;
    }
    toggle.addEventListener("click", () => {
      if (showSessionForm.has(colleague.id)) showSessionForm.delete(colleague.id);
      else showSessionForm.add(colleague.id);
      renderConvSettingsNewSession();
    });
    convSettingsNewSessionEl.appendChild(toggle);
    if (showSessionForm.has(colleague.id)) convSettingsNewSessionEl.appendChild(newSessionFormEl(colleague));
  }
  function renderConvSearchResults(query) {
    convSearchResultsEl.innerHTML = "";
    const q2 = query.trim().toLowerCase();
    if (!q2) return;
    const raw = activeChannelId ? channelMessages.get(activeChannelId) || [] : history.get(activeConvKey()) || [];
    const items = raw.map((item, index) => ({ item, index })).filter(({ item }) => item.text && item.text.toLowerCase().includes(q2));
    if (items.length === 0) {
      const li = document.createElement("li");
      li.className = "empty-note";
      li.textContent = "No matches in this conversation.";
      convSearchResultsEl.appendChild(li);
      return;
    }
    for (const { item, index } of items) {
      const li = document.createElement("li");
      const label = document.createElement("span");
      label.className = "settings-list__label";
      const who = activeChannelId ? item.senderId === "you" ? "You" : item.senderId === "system" ? "System" : colleaguesById.get(item.senderId)?.name || item.senderId : item.role === "you" ? "You" : colleaguesById.get(activeColleagueId)?.name || item.role;
      label.textContent = `${who}: ${truncatePreview(item.text, 80)}`;
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "Jump";
      button.addEventListener("click", () => {
        closeConvSettingsModal();
        jumpToMessage(index);
      });
      li.append(label, button);
      convSearchResultsEl.appendChild(li);
    }
  }
  function jumpToMessage(index) {
    const node = messagesEl.querySelectorAll(".message")[index];
    if (!node) return;
    node.scrollIntoView({ behavior: "smooth", block: "center" });
    node.classList.add("message--highlight");
    setTimeout(() => node.classList.remove("message--highlight"), 1600);
  }
  convSearchInputEl.addEventListener("input", () => renderConvSearchResults(convSearchInputEl.value));
  var convSearchPanelEl = document.getElementById("conv-search-panel");
  var convSearchCloseEl = document.getElementById("conv-search-close");
  var convSearchOpener = null;
  function openConvSearchPanel(opener) {
    convSearchOpener = opener || document.activeElement;
    convSearchPanelEl.hidden = false;
    convSearchInputEl.value = "";
    convSearchResultsEl.innerHTML = "";
    convSearchInputEl.focus();
  }
  function closeConvSearchPanel() {
    if (convSearchPanelEl.hidden) return;
    convSearchPanelEl.hidden = true;
    convSearchInputEl.value = "";
    convSearchResultsEl.innerHTML = "";
    document.querySelector(".pane-header__search-toggle")?.setAttribute("aria-expanded", "false");
    if (convSearchOpener?.isConnected) convSearchOpener.focus?.();
    convSearchOpener = null;
  }
  convSearchCloseEl.addEventListener("click", closeConvSearchPanel);
  convSearchPanelEl.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeConvSearchPanel();
    }
  });
  var clearChatArmed = false;
  function disarmClearChat() {
    clearChatArmed = false;
    convClearChatLabelEl.textContent = "Clear chat";
    convClearChatEl.classList.remove("danger-button--armed");
  }
  convClearChatEl.addEventListener("click", (event) => {
    event.stopPropagation();
    if (!clearChatArmed) {
      clearChatArmed = true;
      convClearChatLabelEl.textContent = activeChannelId && channelsById.get(activeChannelId)?.room ? "Clears #team for everyone. Click again" : "Really clear? Click again";
      convClearChatEl.classList.add("danger-button--armed");
      return;
    }
    disarmClearChat();
    if (activeChannelId) {
      socket.send(JSON.stringify({ type: "clear_chat", channelId: activeChannelId }));
    } else if (activeColleagueId && !isSubagentThread(activeColleagueId)) {
      socket.send(JSON.stringify({ type: "clear_chat", colleagueId: activeColleagueId, sessionId: activeSessionId }));
    }
  });
  convSettingsModalEl.addEventListener("click", () => {
    if (clearChatArmed) disarmClearChat();
  });
  convResetContextEl.addEventListener("click", () => {
    resetContext();
    closeConvSettingsModal();
  });
  var FOCUSABLE = [
    "a[href]",
    "button:not(:disabled)",
    "input:not(:disabled)",
    "select:not(:disabled)",
    "textarea:not(:disabled)",
    '[tabindex]:not([tabindex="-1"])'
  ].join(",");
  var dialogOpener = /* @__PURE__ */ new WeakMap();
  function focusablesIn(root) {
    return [...root.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null || el === document.activeElement);
  }
  function openDialog(backdropEl, modalEl) {
    dialogOpener.set(backdropEl, document.activeElement);
    backdropEl.hidden = false;
    const target = modalEl.querySelector("[data-dialog-close]") || focusablesIn(modalEl)[0] || modalEl;
    target.focus?.();
  }
  function closeDialog(backdropEl) {
    backdropEl.hidden = true;
    const opener = dialogOpener.get(backdropEl);
    dialogOpener.delete(backdropEl);
    if (opener?.isConnected && opener.offsetParent !== null) opener.focus?.();
  }
  function topmostDialog() {
    if (!imageLightboxEl.hidden) return { backdrop: imageLightboxEl, modal: imageLightboxEl, close: closeImageLightbox };
    if (!convSettingsBackdropEl.hidden) return { backdrop: convSettingsBackdropEl, modal: convSettingsModalEl, close: closeConvSettingsModal };
    if (!settingsBackdropEl.hidden) return { backdrop: settingsBackdropEl, modal: settingsModalEl, close: closeSettingsModal };
    if (!diffBackdropEl.hidden) return { backdrop: diffBackdropEl, modal: diffModalEl, close: closeDiffModal };
    return null;
  }
  document.addEventListener("keydown", (event) => {
    const open = topmostDialog();
    if (!open) return;
    if (event.key === "Escape") {
      event.preventDefault();
      open.close();
      return;
    }
    if (event.key !== "Tab") return;
    const items = focusablesIn(open.modal);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (!open.modal.contains(document.activeElement)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    } else if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  var TEAM_NOTIFY_CHOICES = [
    { mode: "all", label: "All messages" },
    { mode: "mentions", label: "Only messages to me (@me or a reply to me)" },
    { mode: "people", label: "Only messages from people" },
    { mode: "mine", label: "Only answers to what I asked a colleague" }
  ];
  function renderTeamNotify() {
    const room = activeChannelId && channelsById.get(activeChannelId)?.room;
    teamNotifySectionEl.hidden = !room;
    if (!room) return;
    teamNotifyFieldsetEl.querySelectorAll("label").forEach((l3) => l3.remove());
    for (const choice of TEAM_NOTIFY_CHOICES) {
      const label = document.createElement("label");
      label.className = "team-notify-choice";
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "team-notify";
      radio.value = choice.mode;
      radio.checked = (room.notify || "all") === choice.mode;
      radio.addEventListener("change", () => socket.send(JSON.stringify({ type: "set_team_notify", mode: choice.mode })));
      label.append(radio, document.createTextNode(` ${choice.label}`));
      teamNotifyFieldsetEl.appendChild(label);
    }
  }
  function openConvSettingsModal() {
    takeOverDone.clear();
    renderTeamNotify();
    if (activeChannelId) {
      convSettingsTitleEl.textContent = `#${channelsById.get(activeChannelId)?.name || activeChannelId} settings`;
    } else {
      convSettingsTitleEl.textContent = `${colleaguesById.get(activeColleagueId)?.name || activeColleagueId} settings`;
    }
    renderConvSettingsPermissions();
    renderConvSettingsNewSession();
    renderConvSettingsWorktree();
    renderConvSettingsTerminal();
    disarmClearChat();
    openDialog(convSettingsBackdropEl, convSettingsModalEl);
    renderConvSettingsModel();
  }
  function closeConvSettingsModal() {
    disarmClearChat();
    closeDialog(convSettingsBackdropEl);
  }
  convSettingsCloseEl.addEventListener("click", closeConvSettingsModal);
  document.getElementById("conv-settings-media").addEventListener("click", () => {
    closeConvSettingsModal();
    openMediaView(activeChannelId ? { channelId: activeChannelId } : { colleagueId: activeColleagueId, sessionId: activeSessionId });
  });
  convSettingsBackdropEl.addEventListener("click", (event) => {
    if (event.target === convSettingsBackdropEl) closeConvSettingsModal();
  });
  var worktreeInfo = /* @__PURE__ */ new Map();
  var worktreeInfoLoading = /* @__PURE__ */ new Set();
  async function loadWorktreeInfo(colleagueId, sessionId, { force = false } = {}) {
    if (sessionId === NEW_SESSION) return;
    const key = convKey(colleagueId, sessionId);
    if (worktreeInfoLoading.has(key) || worktreeInfo.has(key) && !force) return;
    worktreeInfoLoading.add(key);
    try {
      const res = await fetch(
        `api/worktree?colleagueId=${encodeURIComponent(colleagueId)}&sessionId=${encodeURIComponent(sessionId)}`
      );
      worktreeInfo.set(key, await res.json());
    } catch {
      worktreeInfo.set(key, { available: false, worktree: null });
    } finally {
      worktreeInfoLoading.delete(key);
    }
    if (key === activeConvKey()) {
      renderPaneHeader();
      if (!convSettingsBackdropEl.hidden) renderConvSettingsWorktree();
    }
  }
  var worktreeForm = null;
  async function renderConvSettingsWorktree() {
    convSettingsWorktreeEl.innerHTML = "";
    worktreeForm = null;
    if (!activeColleagueId || isSubagentThread(activeColleagueId)) {
      convSettingsWorktreeSectionEl.hidden = true;
      return;
    }
    const colleagueId = activeColleagueId;
    const sessionId = activeSessionId;
    const key = convKey(colleagueId, sessionId);
    if (!worktreeInfo.has(key)) {
      await loadWorktreeInfo(colleagueId, sessionId);
      return;
    }
    const info = worktreeInfo.get(key);
    if (!info.available) {
      convSettingsWorktreeSectionEl.hidden = true;
      return;
    }
    convSettingsWorktreeSectionEl.hidden = false;
    const hint = document.createElement("p");
    hint.className = "model-picker__hint";
    const current = info.worktrees || (info.worktree ? [info.worktree] : []);
    if (current.length) {
      const list2 = document.createElement("ul");
      list2.className = "worktree-list";
      for (const w3 of current) {
        const li = document.createElement("li");
        const name = document.createElement("strong");
        name.textContent = w3.repoName || "repository";
        const meta = document.createElement("span");
        meta.textContent = ` \xB7 branch ${w3.branch} \xB7 ${w3.path}`;
        li.append(name, meta);
        list2.appendChild(li);
      }
      convSettingsWorktreeEl.append(list2);
    }
    const mode = info.mode === "remote" ? "remote" : "local";
    const modes = document.createElement("fieldset");
    modes.className = "conversation-mode";
    const legend = document.createElement("legend");
    legend.textContent = "Where she works";
    modes.appendChild(legend);
    for (const [value, label] of [
      ["local", "Locally: in the folder this chat runs in, with what her profile allows"],
      ["remote", "On GitHub repositories: picked below; until then she cannot write or run anything"]
    ]) {
      const row = document.createElement("label");
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "conversation-mode";
      radio.value = value;
      radio.checked = mode === value;
      radio.disabled = current.length > 0 && mode !== value;
      radio.addEventListener("change", () => socket.send(JSON.stringify({ type: "set_conversation_mode", colleagueId, sessionId, mode: value })));
      const text2 = document.createElement("span");
      text2.textContent = label;
      row.append(radio, text2);
      modes.appendChild(row);
    }
    convSettingsWorktreeEl.prepend(modes);
    hint.textContent = mode === "remote" ? "Each repository picked gets a git worktree on its own branch for this conversation, and she works in them freely from her next message on (files there need no approval). They are removed again when a branch's pull request is merged or closed, or when the conversation is closed (you are asked first if work would be lost)." : "Her profile sets what she may access. Optionally she works in her own git worktree of a repository on this machine, on a branch for this conversation; it is removed again like the GitHub ones.";
    const chosen = new Set(current.map((w3) => w3.repoName));
    const repoFilter = document.createElement("input");
    repoFilter.type = "search";
    repoFilter.className = "worktree-repo-filter";
    repoFilter.placeholder = "Filter GitHub repositories";
    repoFilter.setAttribute("aria-label", "Filter GitHub repositories");
    const repoList = document.createElement("div");
    repoList.className = "worktree-repo-list";
    repoList.setAttribute("role", "group");
    repoList.setAttribute("aria-label", "GitHub repositories");
    repoList.textContent = "Loading GitHub repositories\u2026";
    const repoButton = document.createElement("button");
    repoButton.type = "button";
    repoButton.textContent = "Work in the selected repositories";
    repoButton.disabled = true;
    const picked = () => [...repoList.querySelectorAll("input:checked:not(:disabled)")].map((box) => box.value);
    const updateButton = () => {
      const n3 = picked().length;
      repoButton.disabled = !n3;
      repoButton.textContent = n3 > 1 ? `Work in these ${n3} repositories` : "Work in the selected repository";
    };
    fetch("api/github-repos").then((r3) => r3.json()).then((data) => {
      repoList.textContent = "";
      if (!data.repos?.length) {
        repoList.textContent = data.error === "unavailable" ? "GitHub needs the GitHub CLI (gh) here." : "No GitHub repositories found.";
        return;
      }
      for (const repo of data.repos) {
        const label = document.createElement("label");
        label.className = "worktree-repo";
        label.dataset.slug = repo.slug.toLowerCase();
        const box = document.createElement("input");
        box.type = "checkbox";
        box.value = repo.slug;
        const already = chosen.has(repo.slug.split("/")[1]);
        box.checked = already;
        box.disabled = already;
        box.addEventListener("change", updateButton);
        const text2 = document.createElement("span");
        text2.textContent = `${repo.slug}${repo.private ? " (private)" : ""}`;
        if (repo.description) label.title = repo.description;
        label.append(box, text2);
        repoList.appendChild(label);
      }
    }).catch(() => {
      repoList.textContent = "Could not load GitHub repositories.";
    });
    repoFilter.addEventListener("input", () => {
      const q2 = repoFilter.value.trim().toLowerCase();
      for (const label of repoList.querySelectorAll(".worktree-repo")) label.hidden = Boolean(q2) && !label.dataset.slug.includes(q2);
    });
    repoButton.addEventListener("click", () => {
      const repos = picked();
      if (!repos.length) return;
      error2.hidden = true;
      error2.classList.remove("model-picker__progress");
      repoButton.disabled = true;
      button.disabled = true;
      socket.send(JSON.stringify({ type: "use_worktree", colleagueId, sessionId, githubRepos: repos }));
    });
    const pathInput = document.createElement("input");
    pathInput.type = "text";
    pathInput.placeholder = "Repo path (empty: the folder this chat was started in)";
    pathInput.setAttribute("aria-label", "Repo path");
    pathInput.spellcheck = false;
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Work in its own worktree";
    const error2 = document.createElement("p");
    error2.className = "model-picker__error";
    error2.setAttribute("role", "alert");
    error2.hidden = true;
    button.addEventListener("click", () => {
      error2.hidden = true;
      error2.classList.remove("model-picker__progress");
      button.disabled = true;
      repoButton.disabled = true;
      const repoPath = pathInput.value.trim();
      socket.send(JSON.stringify({ type: "use_worktree", colleagueId, sessionId, ...repoPath ? { repoPath } : {} }));
    });
    if (mode === "remote") convSettingsWorktreeEl.append(hint, repoFilter, repoList, repoButton, error2);
    else convSettingsWorktreeEl.append(hint, pathInput, button, error2);
    worktreeForm = { colleagueId, sessionId, button, repoButton, error: error2 };
  }
  var cliInfo = /* @__PURE__ */ new Map();
  async function loadCliInfo(colleagueId, sessionId) {
    const key = convKey(colleagueId, sessionId);
    try {
      const res = await fetch(
        `api/cli-session?colleagueId=${encodeURIComponent(colleagueId)}&sessionId=${encodeURIComponent(sessionId)}`
      );
      cliInfo.set(key, await res.json());
    } catch {
      cliInfo.set(key, { available: false, handedOver: false });
    }
    if (key === activeConvKey()) {
      renderHandoverNotice();
      if (!convSettingsBackdropEl.hidden) renderConvSettingsTerminal({ reload: false });
    }
  }
  var remoteNoticeEl = document.getElementById("remote-notice");
  function renderRemoteNotice() {
    remoteNoticeEl.innerHTML = "";
    const colleagueId = activeColleagueId;
    const info = colleagueId && !activeChannelId && !isSubagentThread(colleagueId) && activeSessionId !== NEW_SESSION ? worktreeInfo.get(convKey(colleagueId, activeSessionId)) : null;
    const locked = info?.mode === "remote" && !(info.worktrees || []).length;
    remoteNoticeEl.hidden = !locked;
    if (!locked) return;
    const text2 = document.createElement("span");
    text2.textContent = "Works on GitHub repositories, none picked yet: she can read and talk, but not write or run anything.";
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Pick repositories";
    button.addEventListener("click", () => openConvSettingsModal());
    remoteNoticeEl.append(text2, button);
  }
  function renderHandoverNotice() {
    renderRemoteNotice();
    handoverNoticeEl.innerHTML = "";
    const colleagueId = activeColleagueId;
    const sessionId = activeSessionId;
    const info = colleagueId && !isSubagentThread(colleagueId) ? cliInfo.get(convKey(colleagueId, sessionId)) : null;
    handoverNoticeEl.hidden = !info?.handedOver;
    if (!info?.handedOver) return;
    const text2 = document.createElement("span");
    text2.textContent = "Handed over to the terminal";
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Take back";
    button.addEventListener("click", () => {
      socket.send(JSON.stringify({ type: "take_back_terminal", colleagueId, sessionId }));
    });
    handoverNoticeEl.append(text2, button);
  }
  var terminalForm = null;
  async function renderConvSettingsTerminal({ reload = true } = {}) {
    convSettingsTerminalEl.innerHTML = "";
    terminalForm = null;
    if (!activeColleagueId || isSubagentThread(activeColleagueId)) {
      convSettingsTerminalSectionEl.hidden = true;
      return;
    }
    const colleagueId = activeColleagueId;
    const sessionId = activeSessionId;
    const key = convKey(colleagueId, sessionId);
    if (reload) {
      await loadCliInfo(colleagueId, sessionId);
      return;
    }
    const info = cliInfo.get(key);
    if (!info) return;
    convSettingsTerminalSectionEl.hidden = false;
    const status = document.createElement("p");
    status.className = "model-picker__hint";
    status.setAttribute("role", "status");
    const error2 = document.createElement("p");
    error2.className = "model-picker__error";
    error2.setAttribute("role", "alert");
    error2.hidden = true;
    const commandEl = document.createElement("code");
    commandEl.className = "terminal-command";
    commandEl.hidden = true;
    terminalForm = { colleagueId, sessionId, status, error: error2, commandEl };
    const wrap = document.createElement("div");
    wrap.className = "terminal-menu";
    const button = document.createElement("button");
    button.type = "button";
    button.id = "terminal-menu-button";
    button.textContent = "Continue in terminal";
    button.setAttribute("aria-haspopup", "menu");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", "terminal-menu-list");
    const list2 = document.createElement("ul");
    list2.id = "terminal-menu-list";
    list2.className = "terminal-menu__list";
    list2.setAttribute("role", "menu");
    list2.setAttribute("aria-labelledby", "terminal-menu-button");
    list2.hidden = true;
    const closeMenu = ({ refocus = false } = {}) => {
      list2.hidden = true;
      button.setAttribute("aria-expanded", "false");
      if (refocus) button.focus();
    };
    const items = [];
    const addItem = (label, onChoose) => {
      const li = document.createElement("li");
      li.setAttribute("role", "none");
      const item = document.createElement("button");
      item.type = "button";
      item.className = "terminal-menu__item";
      item.setAttribute("role", "menuitem");
      item.tabIndex = -1;
      item.textContent = label;
      item.addEventListener("click", () => {
        closeMenu({ refocus: true });
        onChoose();
      });
      li.appendChild(item);
      list2.appendChild(li);
      items.push(item);
    };
    const show = (command, message) => {
      error2.hidden = true;
      commandEl.textContent = command;
      commandEl.hidden = false;
      status.textContent = message;
    };
    addItem("Transfer to terminal", async () => {
      if (isTyping(key)) {
        error2.textContent = "She is still answering. Hand over once she is done.";
        error2.hidden = false;
        return;
      }
      const ok = await copyToClipboard(info.resumeCommand);
      show(info.resumeCommand, `${ok ? "Copied." : "Copy failed, select it by hand."} Run it in a terminal. The chat lets go of the session meanwhile.`);
      socket.send(JSON.stringify({ type: "handover_terminal", colleagueId, sessionId }));
    });
    addItem("Fork into terminal", async () => {
      const ok = await copyToClipboard(info.forkCommand);
      show(info.forkCommand, `${ok ? "Copied." : "Copy failed, select it by hand."} The terminal works on a copy; this chat goes on unchanged.`);
    });
    const focusItem = (index) => items[(index + items.length) % items.length].focus();
    const openMenu = (index) => {
      list2.hidden = false;
      button.setAttribute("aria-expanded", "true");
      focusItem(index);
    };
    button.addEventListener("click", () => list2.hidden ? openMenu(0) : closeMenu());
    button.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        openMenu(0);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        openMenu(-1);
      }
    });
    list2.addEventListener("keydown", (event) => {
      const at = items.indexOf(document.activeElement);
      if (event.key === "ArrowDown") {
        event.preventDefault();
        focusItem(at + 1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        focusItem(at - 1);
      } else if (event.key === "Home") {
        event.preventDefault();
        focusItem(0);
      } else if (event.key === "End") {
        event.preventDefault();
        focusItem(-1);
      } else if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        closeMenu({ refocus: true });
      } else if (event.key === "Tab") closeMenu();
    });
    wrap.addEventListener("focusout", (event) => {
      if (!wrap.contains(event.relatedTarget)) closeMenu();
    });
    wrap.append(button, list2);
    const hint = document.createElement("p");
    hint.className = "model-picker__hint";
    if (!info.available) {
      button.disabled = true;
      hint.textContent = "Available once she has answered at least once.";
    } else {
      hint.textContent = "Copies a command for a terminal on this machine; nothing is opened for you. Transfer: the chat stops using the session until you take it back. Fork: the terminal works on a copy and this chat goes on unchanged.";
    }
    convSettingsTerminalEl.append(wrap);
    if (info.handedOver) {
      const handed = document.createElement("p");
      handed.className = "model-picker__hint";
      handed.textContent = "Handed over to the terminal. Take it back above the message box.";
      convSettingsTerminalEl.append(handed);
    }
    convSettingsTerminalEl.append(hint, commandEl, status, error2);
    convSettingsTerminalEl.append(takeOverEl(colleagueId, sessionId));
  }
  var takeOverForm = null;
  var takeOverDone = /* @__PURE__ */ new Set();
  var TAKEN_OVER = "Taken over. Its last messages are shown in this chat now, and your next message here continues the terminal session.";
  function takeOverEl(colleagueId, sessionId) {
    const box = document.createElement("div");
    box.className = "cli-takeover";
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Take over a terminal session\u2026";
    const list2 = document.createElement("ul");
    list2.className = "cli-takeover__list";
    list2.hidden = true;
    const status = document.createElement("p");
    status.className = "model-picker__hint";
    status.setAttribute("role", "status");
    const error2 = document.createElement("p");
    error2.className = "model-picker__error";
    error2.setAttribute("role", "alert");
    error2.hidden = true;
    takeOverForm = { colleagueId, sessionId, status, error: error2, list: list2 };
    if (takeOverDone.has(convKey(colleagueId, sessionId))) status.textContent = TAKEN_OVER;
    const when = (iso) => {
      const date = new Date(iso);
      return Number.isNaN(date.getTime()) ? "" : date.toLocaleString([], { dateStyle: "short", timeStyle: "short" });
    };
    button.addEventListener("click", async () => {
      takeOverDone.delete(convKey(colleagueId, sessionId));
      error2.hidden = true;
      status.textContent = "Looking for terminal sessions\u2026";
      let sessions = [];
      try {
        const res = await fetch(
          `api/cli-sessions?colleagueId=${encodeURIComponent(colleagueId)}&sessionId=${encodeURIComponent(sessionId)}`
        );
        sessions = (await res.json()).sessions || [];
      } catch {
        sessions = [];
      }
      list2.innerHTML = "";
      if (!sessions.length) {
        list2.hidden = true;
        status.textContent = "No terminal session started in this folder.";
        return;
      }
      status.textContent = "From the next message on, this conversation continues the chosen session. Close it in the terminal first.";
      for (const session of sessions) {
        const li = document.createElement("li");
        const pick = document.createElement("button");
        pick.type = "button";
        pick.className = "cli-takeover__item";
        const title = document.createElement("span");
        title.className = "cli-takeover__title";
        title.textContent = session.lastPrompt || session.firstPrompt;
        const meta = document.createElement("span");
        meta.className = "cli-takeover__meta";
        meta.textContent = [session.agent, when(session.updatedAt), session.firstPrompt && session.firstPrompt !== session.lastPrompt ? `started with: ${session.firstPrompt}` : ""].filter(Boolean).join(" \xB7 ");
        pick.append(title, meta);
        pick.addEventListener("click", () => {
          if (isTyping(convKey(colleagueId, sessionId))) {
            error2.textContent = "She is still answering. Take the session over once she is done.";
            error2.hidden = false;
            return;
          }
          status.textContent = "Taking over\u2026";
          if (sessionId === NEW_SESSION) {
            if (pendingFirstMessage) return;
            const requestId = newMessageId();
            pendingFirstMessage = { requestId, takeOver: session.id };
            const title2 = (session.lastPrompt || session.firstPrompt || "Terminal session").replace(/\s+/g, " ").slice(0, 40);
            socket.send(JSON.stringify({ type: "create_session", colleagueId, title: title2, requestId }));
            return;
          }
          socket.send(JSON.stringify({ type: "adopt_cli_session", colleagueId, sessionId, sdkSessionId: session.id }));
        });
        li.appendChild(pick);
        list2.appendChild(li);
      }
      list2.hidden = false;
    });
    box.append(button, list2, status, error2);
    return box;
  }
  function linkButtonEl(channelId) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "pane-header__call";
    button.title = "Share a meeting link";
    button.setAttribute("aria-label", "Share a meeting link");
    button.innerHTML = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>';
    button.addEventListener("click", () => {
      const link2 = (window.prompt("Link to the meeting (e.g. Google Meet):") || "").trim();
      if (!link2) return;
      if (!/^https:\/\/[^\s]+$/.test(link2)) {
        window.alert("Please paste a full https:// link.");
        return;
      }
      socket.send(JSON.stringify({ type: "channel_message", channelId, text: `Meeting: ${link2}`, attachments: [] }));
    });
    return button;
  }
  var roomHumansOnly = (() => {
    try {
      return localStorage.getItem("teamRoomHumansOnly") === "1";
    } catch {
      return false;
    }
  })();
  function humansOnlyButtonEl() {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `pane-header__call${roomHumansOnly ? " pane-header__call--live" : ""}`;
    const label = roomHumansOnly ? "Show colleagues again" : "Only people (hide colleagues)";
    button.title = label;
    button.setAttribute("aria-label", label);
    button.setAttribute("aria-pressed", String(roomHumansOnly));
    button.innerHTML = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.6c2.6.2 4.6 1.9 5.3 5.4"/></svg>';
    button.addEventListener("click", () => {
      roomHumansOnly = !roomHumansOnly;
      try {
        localStorage.setItem("teamRoomHumansOnly", roomHumansOnly ? "1" : "0");
      } catch {
      }
      renderPaneHeader();
      renderChannelMessages();
    });
    return button;
  }
  function videoButtonEl(channelId) {
    const button = document.createElement("button");
    button.type = "button";
    const { joined, runningWithout } = call.state();
    button.className = `pane-header__call${runningWithout ? " pane-header__call--live" : ""}`;
    const label = runningWithout ? "Join the video call" : joined ? "In the video call" : "Start a video call";
    button.title = label;
    button.setAttribute("aria-label", label);
    button.innerHTML = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3z"/></svg>';
    button.addEventListener("click", () => startOrJoinRoomCall(channelId));
    return button;
  }
  async function startOrJoinRoomCall(channelId) {
    if (call.state().joined) return;
    callSounds.prime();
    const starting = !call.state().runningWithout;
    try {
      await call.join();
    } catch (err) {
      window.alert(`Could not start the camera or microphone: ${err.message}`);
      return;
    }
    if (callBlurPreference.get()) call.setBlur(true);
    if (callNoisePreference.get()) call.setNoiseFilter(true);
    if (starting) {
      socket.send(JSON.stringify({ type: "channel_message", channelId, text: "Started a video call. Tap the camera in #team to join.", attachments: [] }));
    }
  }
  function renderSessionTabs() {
    const colleague = activeColleagueId && !isSubagentThread(activeColleagueId) ? colleaguesById.get(activeColleagueId) : null;
    sessionTabsEl.hidden = !colleague;
    sessionTabsEl.innerHTML = "";
    if (!colleague) return;
    const entries = [...colleagueSessions.get(colleague.id) || []];
    if (activeSessionId === NEW_SESSION) entries.push({ id: NEW_SESSION, title: "New conversation" });
    let activeTab = null;
    for (const session of entries) {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "session-tab";
      tab.setAttribute("role", "tab");
      const selected = session.id === activeSessionId;
      tab.setAttribute("aria-selected", String(selected));
      const label = document.createElement("span");
      label.textContent = session.title || "Untitled session";
      tab.appendChild(label);
      const key = convKey(colleague.id, session.id);
      appendUnreadBadge(tab, key);
      appendDraftBadge(tab, key);
      if (selected) activeTab = tab;
      else tab.addEventListener("click", () => selectColleague(colleague, session.id));
      if (session.id !== NEW_SESSION) {
        const end = document.createElement("span");
        end.className = "session-tab__end";
        end.setAttribute("role", "button");
        end.tabIndex = 0;
        const what = `End session "${session.title || "Untitled session"}"`;
        end.title = what;
        end.setAttribute("aria-label", what);
        end.textContent = "\xD7";
        const endIt = (event) => {
          event.stopPropagation();
          event.preventDefault();
          if (isTyping(key)) {
            window.alert("She is still answering. End the session once she is done.");
            return;
          }
          if (!window.confirm(`${what}? The tab closes and her process stops. The messages stay stored.`)) return;
          socket.send(JSON.stringify({ type: "close_session", colleagueId: colleague.id, sessionId: session.id }));
        };
        end.addEventListener("click", endIt);
        end.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") endIt(event);
        });
        tab.appendChild(end);
      }
      sessionTabsEl.appendChild(tab);
    }
    const add = document.createElement("button");
    add.type = "button";
    add.className = "session-tab session-tab--new";
    add.textContent = "+";
    add.title = `New session with ${colleague.name}`;
    add.setAttribute("aria-label", `New session with ${colleague.name}`);
    add.addEventListener("click", () => selectColleague(colleague, NEW_SESSION));
    sessionTabsEl.appendChild(add);
    activeTab?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  function renderPaneHeader() {
    renderSessionTabs();
    paneHeaderEl.innerHTML = "";
    let hasContent = false;
    const entries = document.createElement("div");
    entries.className = "pane-header__entries";
    if (activeColleagueId && !isSubagentThread(activeColleagueId)) {
      const key = activeConvKey();
      paneHeaderEl.appendChild(avatarEl(colleaguesById.get(activeColleagueId)));
      const info = worktreeInfo.get(key);
      if (!info) loadWorktreeInfo(activeColleagueId, activeSessionId);
      if (info?.worktree) {
        const chip = document.createElement("span");
        chip.className = "pane-header__branch";
        const all = info.worktrees || [info.worktree];
        chip.textContent = all.length > 1 ? `${info.worktree.branch} \xB7 ${all.length} repos` : info.worktree.branch;
        chip.title = all.length > 1 ? `This conversation's own worktrees, on branch ${info.worktree.branch}: ${all.map((w3) => w3.repoName).join(", ")}` : info.worktree.repoName ? `Branch of this conversation's own worktree in ${info.worktree.repoName}` : "Branch of this conversation's own worktree";
        entries.appendChild(chip);
      }
      const line = statsLine(key);
      if (line) {
        const span = document.createElement("span");
        span.className = "pane-header__entry";
        span.appendChild(document.createTextNode(line));
        entries.appendChild(span);
      }
      if (limitWarnings.has(key)) {
        const span = document.createElement("span");
        span.className = "pane-header__entry";
        span.textContent = limitWarnings.get(key).text;
        entries.appendChild(span);
      }
      if (allowAllOn(key)) {
        const span = document.createElement("span");
        span.className = "pane-header__entry";
        span.textContent = "All tools allowed";
        entries.appendChild(span);
      }
      paneHeaderEl.classList.toggle("pane-header--auto-mode", allowAllOn(key));
      hasContent = true;
    } else {
      paneHeaderEl.classList.remove("pane-header--auto-mode");
      if (activeChannelId && channelsById.get(activeChannelId)?.room) {
        const { connected, members = [] } = channelsById.get(activeChannelId).room;
        const span = document.createElement("span");
        span.className = "pane-header__entry";
        span.textContent = connected ? members.map((m4) => m4.name).join(", ") || "Team" : "Team room not reachable";
        entries.appendChild(span);
        hasContent = true;
      } else if (activeChannelId) {
        const channel = channelsById.get(activeChannelId);
        let totalTokens = 0;
        let totalCost = 0;
        let hasStats = false;
        for (const id of channel?.memberIds || []) {
          const stats = colleagueStats.get(convKey(id, DEFAULT_SESSION_ID));
          if (!stats) continue;
          if (typeof stats.totalTokens === "number") {
            totalTokens += stats.totalTokens;
            hasStats = true;
          }
          if (typeof stats.costUsd === "number") {
            totalCost += stats.costUsd;
            hasStats = true;
          }
        }
        if (hasStats) {
          const span = document.createElement("span");
          span.className = "pane-header__entry";
          span.appendChild(document.createTextNode(`${formatTokenCount(totalTokens)} tokens \xB7 ${formatCost(totalCost)}`));
          entries.appendChild(span);
          hasContent = true;
        }
      }
    }
    if (hasContent && planUsage && typeof planUsage.utilization === "number") {
      entries.appendChild(usageLimitRowEl("Session (5h)", planUsage, { compact: true }));
    }
    if (entries.childElementCount) paneHeaderEl.appendChild(entries);
    if (activeChannelId || activeColleagueId && !isSubagentThread(activeColleagueId)) {
      const actions = document.createElement("div");
      actions.className = "pane-header__actions";
      const searchToggle = document.createElement("button");
      searchToggle.type = "button";
      searchToggle.className = "pane-header__search-toggle";
      searchToggle.setAttribute("aria-label", "Search this conversation");
      searchToggle.setAttribute("aria-expanded", "false");
      searchToggle.setAttribute("aria-controls", "conv-search-panel");
      searchToggle.innerHTML = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
      searchToggle.addEventListener("click", () => {
        searchToggle.setAttribute("aria-expanded", "true");
        openConvSearchPanel(searchToggle);
      });
      if (activeChannelId && channelsById.get(activeChannelId)?.room) {
        actions.appendChild(humansOnlyButtonEl());
        actions.appendChild(videoButtonEl(activeChannelId));
        actions.appendChild(linkButtonEl(activeChannelId));
      }
      actions.appendChild(searchToggle);
      const menuButton = document.createElement("button");
      menuButton.type = "button";
      menuButton.className = "pane-header__menu";
      menuButton.title = "Conversation settings";
      menuButton.setAttribute("aria-label", "Conversation settings");
      menuButton.innerHTML = '<svg class="icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><circle cx="12" cy="5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="19" r="1.6"/></svg>';
      menuButton.addEventListener("click", openConvSettingsModal);
      if (activeSessionId !== NEW_SESSION) actions.appendChild(menuButton);
      paneHeaderEl.appendChild(actions);
      hasContent = true;
    }
    paneHeaderEl.hidden = !hasContent;
    closeConvSearchPanel();
  }
  var planUsage = null;
  async function refreshPlanUsage() {
    try {
      const res = await fetch("api/usage-limits");
      const data = await res.json();
      planUsage = data.rateLimits?.five_hour || null;
    } catch {
      planUsage = null;
    }
    renderPaneHeader();
  }
  var pendingAttachment = null;
  var colleaguesList = [];
  var colleaguesById = /* @__PURE__ */ new Map();
  var history = /* @__PURE__ */ new Map();
  var subagentPanels = /* @__PURE__ */ new Map();
  var streaming = /* @__PURE__ */ new Map();
  var thinkingStreaming = /* @__PURE__ */ new Map();
  var pendingTrail = /* @__PURE__ */ new Map();
  function settleWaiting(list2) {
    const waiting = list2.filter((m4) => m4.pending);
    if (!waiting.length) return;
    const rest = list2.filter((m4) => !m4.pending);
    for (const m4 of waiting) delete m4.pending;
    list2.length = 0;
    list2.push(...rest, ...waiting);
  }
  function isChannelBusy(channelId) {
    for (const typingIn of channelTyping.values()) if (typingIn === channelId) return true;
    return false;
  }
  function settleChannelIfIdle(channelId) {
    if (isChannelBusy(channelId)) return;
    const list2 = channelMessages.get(channelId);
    if (list2) settleWaiting(list2);
  }
  function isTyping(key) {
    return streaming.has(key) || thinkingStreaming.has(key) || pendingTrail.has(key);
  }
  function toolInputSummary(input2) {
    if (!input2) return "";
    const value = input2.command ?? input2.file_path ?? input2.path ?? input2.pattern ?? input2.query ?? input2.description;
    const text2 = typeof value === "string" ? value : JSON.stringify(input2);
    return text2.length > 80 ? text2.slice(0, 80) + "\u2026" : text2;
  }
  function toolUseLine(name, input2) {
    const summary = toolInputSummary(input2);
    return summary ? `${name}: ${summary}` : `Using ${name}\u2026`;
  }
  function reconstructTrail(trail) {
    if (!trail?.length) return void 0;
    return trail.map(
      (entry) => entry.kind === "tool_use" ? { kind: "tool_use", text: toolUseLine(entry.name, entry.input), toolName: entry.name, toolInput: entry.input, approval: entry.approval } : entry
    );
  }
  var loadedHistory = /* @__PURE__ */ new Set();
  var pendingPermission = /* @__PURE__ */ new Map();
  var HIRING_MODE_START = /^:::mode hiring-process:start\s*$/m;
  var HIRING_MODE_END = /^:::mode hiring-process:end\s*$/m;
  var hiringModeConversations = /* @__PURE__ */ new Set();
  function applyHiringModeMarkers(key, text2) {
    let result = text2;
    if (HIRING_MODE_START.test(result)) {
      hiringModeConversations.add(key);
      result = result.replace(HIRING_MODE_START, "").trim();
    }
    if (HIRING_MODE_END.test(result)) {
      hiringModeConversations.delete(key);
      result = result.replace(HIRING_MODE_END, "").trim();
    }
    return result;
  }
  function refreshHiringModeStyling(key) {
    paneEl.classList.toggle("pane--hiring-mode", hiringModeConversations.has(key));
    hiringModeBannerEl.hidden = !hiringModeConversations.has(key);
  }
  function isConversationVisible(key) {
    return document.hasFocus() && key === activeConvKey();
  }
  function notify(title, body, onClick) {
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    const n3 = new Notification(title, { body, icon: "logo.png" });
    n3.onclick = () => {
      window.focus();
      onClick?.();
      n3.close();
    };
  }
  function refreshNotifyPermissionButton() {
    if (!("Notification" in window)) {
      notifyPermissionButtonEl.hidden = true;
      return;
    }
    notifyPermissionButtonEl.hidden = Notification.permission !== "default";
  }
  function usageRowEl({ colleague, label, model, effort, tokens, cost, className }) {
    const row = document.createElement("tr");
    if (className) row.className = className;
    const whoCell = document.createElement("td");
    whoCell.className = "usage-table__who";
    if (colleague) whoCell.appendChild(avatarEl(colleague));
    whoCell.appendChild(document.createTextNode(label));
    row.appendChild(whoCell);
    const tokensCell = document.createElement("td");
    tokensCell.className = "usage-table__number";
    tokensCell.textContent = formatTokenCount(tokens);
    row.appendChild(tokensCell);
    const costCell = document.createElement("td");
    costCell.className = "usage-table__number";
    costCell.textContent = formatCost(cost);
    row.appendChild(costCell);
    const modelCell = document.createElement("td");
    modelCell.className = "usage-table__model";
    modelCell.textContent = model || "\u2013";
    row.appendChild(modelCell);
    const effortCell = document.createElement("td");
    effortCell.textContent = effort || "\u2013";
    row.appendChild(effortCell);
    return row;
  }
  function renderUsageTable() {
    usageTableEl.innerHTML = "";
    const thead = document.createElement("thead");
    const head = document.createElement("tr");
    head.innerHTML = '<th scope="col">Who</th><th scope="col" class="usage-table__number">Tokens</th><th scope="col" class="usage-table__number">Cost</th><th scope="col">Model</th><th scope="col">Effort</th>';
    thead.appendChild(head);
    usageTableEl.appendChild(thead);
    const tbody = document.createElement("tbody");
    usageTableEl.appendChild(tbody);
    let totalTokens = 0;
    let totalCost = 0;
    for (const [key, stats] of colleagueStats) {
      const tokens = typeof stats.totalTokens === "number" ? stats.totalTokens : 0;
      const cost = typeof stats.costUsd === "number" ? stats.costUsd : 0;
      totalTokens += tokens;
      totalCost += cost;
      const [colleagueId] = key.split("::");
      tbody.appendChild(usageRowEl({
        colleague: colleaguesById.get(colleagueId),
        label: describeConvKey(key),
        model: stats.model,
        effort: stats.effort,
        tokens,
        cost
      }));
    }
    totalTokens += gatekeeperUsage.totalTokens || 0;
    totalCost += gatekeeperUsage.costUsd || 0;
    tbody.appendChild(usageRowEl({
      // The row is a count, and a count of one is singular in the language
      // this interface is written in.
      label: `Gatekeeper (${gatekeeperUsage.calls || 0} ${gatekeeperUsage.calls === 1 ? "call" : "calls"})`,
      model: "haiku",
      tokens: gatekeeperUsage.totalTokens || 0,
      cost: gatekeeperUsage.costUsd
    }));
    tbody.appendChild(usageRowEl({
      label: "Total",
      tokens: totalTokens,
      cost: totalCost,
      className: "usage-table__total"
    }));
    usageSummaryEl.innerHTML = "";
    const tokensBig = document.createElement("span");
    tokensBig.className = "usage-summary__figure";
    tokensBig.textContent = formatTokenCount(totalTokens) + " tokens";
    const costBig = document.createElement("span");
    costBig.className = "usage-summary__figure";
    costBig.textContent = formatCost(totalCost);
    usageSummaryEl.append(tokensBig, document.createTextNode(" \xB7 "), costBig);
  }
  function renderPermissionsList() {
    permissionsListEl.innerHTML = "";
    const rows = [];
    for (const [key, state] of permissionStates) {
      if (state.allowAll) rows.push({ key, text: "Allow all tools", off: () => setAllowAll(key, false), action: "Turn off" });
      for (const tool of state.tools) {
        rows.push({ key, text: `Always allow ${tool}`, off: () => setAlwaysAllow(key, tool, false), action: "Revoke" });
      }
    }
    if (!rows.length) {
      const li = document.createElement("li");
      li.className = "empty-note";
      li.textContent = "Nothing is allowed ahead of time. Everything that asks will ask.";
      permissionsListEl.appendChild(li);
      return;
    }
    for (const { key, text: text2, off, action } of rows) {
      const [colleagueId] = key.split("::");
      const li = document.createElement("li");
      li.appendChild(avatarEl(colleaguesById.get(colleagueId)));
      const label = document.createElement("span");
      label.className = "settings-list__label";
      label.textContent = `${describeConvKey(key)}: ${text2}`;
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = action;
      button.setAttribute("aria-label", `${action}: ${describeConvKey(key)}, ${text2}`);
      button.addEventListener("click", off);
      li.append(label, button);
      permissionsListEl.appendChild(li);
    }
  }
  var pushKey = null;
  function pushKeyBytes(key) {
    const raw = atob(key.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - key.length % 4) % 4));
    return Uint8Array.from(raw, (c3) => c3.charCodeAt(0));
  }
  async function enablePush() {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") return renderSettingsNotifyRow();
    const registration = await navigator.serviceWorker.register("sw.js");
    await navigator.serviceWorker.ready;
    const subscription = await registration.pushManager.getSubscription() || await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: pushKeyBytes(pushKey) });
    socket.send(JSON.stringify({ type: "push_subscribe", subscription: subscription.toJSON() }));
    renderSettingsNotifyRow();
  }
  async function renderPushRow() {
    const supported = "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
    if (!supported) {
      const iPhone = /iPhone|iPad/.test(navigator.userAgent);
      settingsNotifyRowEl.textContent = iPhone ? "To get notifications on this iPhone, add this page to the Home Screen in Safari (Share, then Add to Home Screen) and open it from there." : "Push notifications are not supported in this browser.";
      return;
    }
    const registration = await navigator.serviceWorker.getRegistration();
    const subscribed = Boolean(registration && await registration.pushManager.getSubscription());
    settingsNotifyRowEl.innerHTML = "";
    if (Notification.permission === "denied") {
      settingsNotifyRowEl.textContent = "Notifications are blocked for this site. You can allow them again in the browser or system settings.";
      return;
    }
    settingsNotifyRowEl.append(document.createTextNode(
      subscribed && Notification.permission === "granted" ? "Push notifications are on for this device." : "Get a notification on this device when someone writes while the chat is closed."
    ));
    if (!(subscribed && Notification.permission === "granted")) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "Enable";
      button.style.marginLeft = "0.5rem";
      button.addEventListener("click", () => {
        enablePush().catch((err) => {
          settingsNotifyRowEl.textContent = `Could not turn on notifications: ${err.message}`;
        });
      });
      settingsNotifyRowEl.appendChild(button);
    }
  }
  function renderSettingsNotifyRow() {
    if (pushKey) {
      renderPushRow();
      return;
    }
    settingsNotifyRowEl.innerHTML = "";
    if (!("Notification" in window)) {
      settingsNotifyRowEl.textContent = "Not supported in this browser.";
      return;
    }
    const STATE_TEXT = {
      granted: "Notifications are on.",
      denied: "Notifications are blocked for this site. Browsers only let you undo that in their own site settings, not from a page \u2014 look for notification permissions there.",
      default: "Notifications are off. Turn them on to hear about replies while this window is in the background."
    };
    settingsNotifyRowEl.append(document.createTextNode(STATE_TEXT[Notification.permission] || `Status: ${Notification.permission}`));
    if (Notification.permission === "default") {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "Enable";
      button.style.marginLeft = "0.5rem";
      button.addEventListener("click", () => {
        Notification.requestPermission().then(() => {
          refreshNotifyPermissionButton();
          renderSettingsNotifyRow();
        });
      });
      settingsNotifyRowEl.appendChild(button);
    }
  }
  function formatResetAt(iso) {
    if (!iso) return "";
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleString([], { weekday: "short", hour: "2-digit", minute: "2-digit" });
  }
  var USAGE_LIMIT_LABELS = {
    five_hour: "Session (5h)",
    seven_day: "Weekly",
    seven_day_oauth_apps: "Weekly \xB7 OAuth apps",
    seven_day_opus: "Weekly \xB7 Opus",
    seven_day_sonnet: "Weekly \xB7 Sonnet",
    seven_day_overage_included: "Weekly \xB7 overage-included"
  };
  function usageLimitRowEl(label, window2, { compact = false } = {}) {
    const row = document.createElement("div");
    row.className = "usage-limit-row" + (compact ? " usage-limit-row--compact" : "");
    const labelEl = document.createElement("span");
    labelEl.className = "usage-limit-row__label";
    labelEl.textContent = label;
    const pct = typeof window2.utilization === "number" ? Math.max(0, Math.min(100, window2.utilization)) : null;
    const barOuter = document.createElement("div");
    barOuter.className = "usage-limit-row__bar";
    const barInner = document.createElement("div");
    barInner.className = "usage-limit-row__bar-fill";
    if (pct !== null && pct >= 90) barInner.classList.add("usage-limit-row__bar-fill--critical");
    barInner.style.width = (pct ?? 0) + "%";
    barOuter.appendChild(barInner);
    const detail = document.createElement("span");
    detail.className = "usage-limit-row__detail";
    const resets = formatResetAt(window2.resets_at);
    detail.textContent = pct === null ? "\u2014" : compact ? `${Math.round(pct)}%` : `${Math.round(pct)}%${resets ? ` \xB7 resets ${resets}` : ""}`;
    row.append(labelEl, barOuter, detail);
    return row;
  }
  async function renderUsageLimits() {
    usageLimitsEl.innerHTML = "";
    const loading = document.createElement("div");
    loading.className = "empty-note";
    loading.textContent = "Loading\u2026";
    usageLimitsEl.appendChild(loading);
    let data;
    try {
      const res = await fetch("api/usage-limits");
      data = await res.json();
    } catch {
      usageLimitsEl.innerHTML = "";
      const note = document.createElement("div");
      note.className = "empty-note";
      note.textContent = "Could not load.";
      usageLimitsEl.appendChild(note);
      return;
    }
    if (settingsBackdropEl.hidden) return;
    usageLimitsEl.innerHTML = "";
    const rateLimits = data.rateLimits;
    if (!rateLimits) {
      const note = document.createElement("div");
      note.className = "empty-note";
      note.textContent = "Not available yet \u2014 message a colleague first this run, or this account has no claude.ai plan limits to report (API key/Bedrock/Vertex sessions don't).";
      usageLimitsEl.appendChild(note);
      return;
    }
    let any = false;
    for (const key of ["five_hour", "seven_day", "seven_day_opus", "seven_day_sonnet", "seven_day_oauth_apps"]) {
      const window2 = rateLimits[key];
      if (!window2) continue;
      any = true;
      usageLimitsEl.appendChild(usageLimitRowEl(USAGE_LIMIT_LABELS[key] || key, window2));
    }
    for (const bucket of rateLimits.model_scoped || []) {
      any = true;
      usageLimitsEl.appendChild(usageLimitRowEl(`Weekly \xB7 ${bucket.display_name}`, bucket));
    }
    if (!any) {
      const note = document.createElement("div");
      note.className = "empty-note";
      note.textContent = "No windows reported.";
      usageLimitsEl.appendChild(note);
    }
    const footnote = document.createElement("div");
    footnote.className = "usage-limits__footnote";
    footnote.textContent = "Best-effort \u2014 reads an experimental Claude Agent SDK API that may change or disappear.";
    usageLimitsEl.appendChild(footnote);
  }
  function refreshSettingsModalIfOpen() {
    if (settingsBackdropEl.hidden) return;
    renderUsageTable();
    renderPermissionsList();
  }
  var otherWorkforcesWaiting = /* @__PURE__ */ new Map();
  var workforceWaitingBadgeEl = document.getElementById("workforce-waiting-badge");
  async function refreshWorkforceStatus() {
    try {
      const [statusRes, listRes] = await Promise.all([fetch("api/workforces-status"), fetch("api/workforces")]);
      if (!statusRes.ok || !listRes.ok) return;
      const [status, list2] = await Promise.all([statusRes.json(), listRes.json()]);
      const current = list2.find((w3) => w3.current)?.path;
      otherWorkforcesWaiting = new Map(
        status.filter((w3) => w3.path !== current && w3.waiting > 0).map((w3) => [w3.path, w3.waiting])
      );
    } catch {
      return;
    }
    let total = 0;
    for (const n3 of otherWorkforcesWaiting.values()) total += n3;
    workforceWaitingBadgeEl.hidden = total === 0;
    if (total > 0) {
      const text2 = `${total} ${total === 1 ? "message" : "messages"} waiting in other workforces`;
      workforceWaitingBadgeEl.title = text2;
      workforceSwitcherEl.setAttribute("aria-label", `${brandNameEl.textContent}: switch workforce, ${text2}`);
    } else {
      workforceSwitcherEl.removeAttribute("aria-label");
    }
  }
  setInterval(() => {
    if (!document.hidden) refreshWorkforceStatus();
  }, 5e3);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refreshWorkforceStatus();
  });
  async function renderWorkforceList() {
    workforceListEl.innerHTML = "";
    const [res] = await Promise.all([fetch("api/workforces"), refreshWorkforceStatus()]);
    const workforces = await res.json();
    for (const workforce of workforces) {
      const li = document.createElement("li");
      li.className = "workforce-row";
      const pick = document.createElement(workforce.current ? "div" : "button");
      pick.className = "workforce-row__pick";
      if (!workforce.current) {
        pick.type = "button";
        pick.disabled = !workforce.hasTeam;
      }
      const nameRow = document.createElement("span");
      nameRow.className = "workforce-row__name";
      nameRow.textContent = workforce.name;
      if (workforce.current) {
        const tag = document.createElement("span");
        tag.className = "workforce-row__tag";
        tag.textContent = "current";
        nameRow.appendChild(tag);
      }
      const waitingCount = otherWorkforcesWaiting.get(workforce.path);
      if (waitingCount && !workforce.current) {
        const waiting = document.createElement("span");
        waiting.className = "workforce-row__waiting";
        waiting.textContent = String(waitingCount);
        waiting.title = `${waitingCount} ${waitingCount === 1 ? "message" : "messages"} waiting`;
        nameRow.appendChild(waiting);
      }
      pick.appendChild(nameRow);
      const path = document.createElement("span");
      path.className = "workforce-row__path";
      path.textContent = workforce.hasTeam ? workforce.displayPath : `No team/ folder \u2014 ${workforce.displayPath}`;
      path.title = workforce.path;
      pick.appendChild(path);
      if (!workforce.current) {
        pick.addEventListener("click", () => {
          pick.disabled = true;
          nameRow.textContent = `Switching to ${workforce.name}\u2026`;
          switchWorkforce(workforce.path);
        });
      }
      li.appendChild(pick);
      if (!workforce.current) {
        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "workforce-row__remove";
        removeButton.appendChild(xIconEl());
        removeButton.title = "Remove from this list";
        removeButton.setAttribute("aria-label", `Remove ${workforce.path} from this list`);
        removeButton.addEventListener("click", () => {
          socket.send(JSON.stringify({ type: "remove_workforce", path: workforce.path }));
        });
        li.appendChild(removeButton);
      }
      workforceListEl.appendChild(li);
    }
  }
  function switchWorkforce(path) {
    workforceErrorEl.hidden = true;
    socket.send(JSON.stringify({ type: "switch_workforce", path }));
  }
  workforceAddFormEl.addEventListener("submit", (event) => {
    event.preventDefault();
    const path = workforceAddInputEl.value.trim();
    if (!path) return;
    workforceErrorEl.hidden = true;
    socket.send(JSON.stringify({ type: "add_workforce", path }));
  });
  function openWorkforceMenu() {
    workforceErrorEl.hidden = true;
    workforceAddInputEl.value = "";
    renderWorkforceList();
    workforceMenuEl.hidden = false;
    workforceSwitcherEl.setAttribute("aria-expanded", "true");
  }
  function closeWorkforceMenu() {
    workforceMenuEl.hidden = true;
    workforceSwitcherEl.setAttribute("aria-expanded", "false");
  }
  workforceSwitcherEl.addEventListener("click", (event) => {
    event.stopPropagation();
    if (workforceMenuEl.hidden) openWorkforceMenu();
    else closeWorkforceMenu();
  });
  document.addEventListener("click", (event) => {
    if (workforceMenuEl.hidden) return;
    if (workforceMenuEl.contains(event.target) || workforceSwitcherEl.contains(event.target)) return;
    closeWorkforceMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || workforceMenuEl.hidden) return;
    event.stopPropagation();
    closeWorkforceMenu();
    workforceSwitcherEl.focus();
  }, true);
  function openSettingsModal() {
    renderUsageTable();
    renderPermissionsList();
    renderSettingsNotifyRow();
    renderUsageLimits();
    brandingLogoPreviewEl.src = "logo.png";
    brandingErrorEl.hidden = true;
    openDialog(settingsBackdropEl, settingsModalEl);
  }
  function renderClaudeToken(state) {
    claudeTokenSectionEl.hidden = !state;
    if (!state) return;
    claudeTokenStatusEl.textContent = state === "set" ? "A token is set. Paste a new one to replace it." : "No token yet: your colleagues cannot answer until one is set.";
    claudeTokenRemoveEl.hidden = state !== "set";
    claudeTokenErrorEl.hidden = true;
  }
  claudeTokenFormEl.addEventListener("submit", (event) => {
    event.preventDefault();
    const token = claudeTokenInputEl.value.trim();
    if (!token) return;
    socket.send(JSON.stringify({ type: "set_claude_token", token }));
    claudeTokenInputEl.value = "";
  });
  claudeTokenRemoveEl.addEventListener("click", () => {
    socket.send(JSON.stringify({ type: "remove_claude_token" }));
  });
  function closeSettingsModal() {
    closeDialog(settingsBackdropEl);
  }
  settingsButtonEl.addEventListener("click", openSettingsModal);
  settingsCloseEl.addEventListener("click", closeSettingsModal);
  settingsBackdropEl.addEventListener("click", (event) => {
    if (event.target === settingsBackdropEl) closeSettingsModal();
  });
  brandingUploadButtonEl.addEventListener("click", () => brandingLogoFileEl.click());
  attachButtonEl.addEventListener("click", () => fileInput.click());
  brandingLogoFileEl.addEventListener("change", () => {
    const file = brandingLogoFileEl.files?.[0];
    brandingLogoFileEl.value = "";
    if (!file) return;
    brandingErrorEl.hidden = true;
    resizeImageToPngDataUrl(file, 512).then((dataUrl) => {
      const commaIndex = dataUrl.indexOf(",");
      const data = commaIndex === -1 ? "" : dataUrl.slice(commaIndex + 1);
      if (!data) return;
      socket.send(JSON.stringify({ type: "upload_logo", data }));
    }).catch(() => {
      brandingErrorEl.textContent = "Could not read that image.";
      brandingErrorEl.hidden = false;
    });
  });
  function resizeImageToPngDataUrl(file, maxDimension) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const objectUrl = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(objectUrl);
        const scale = Math.min(1, maxDimension / Math.max(img.naturalWidth, img.naturalHeight));
        const width = Math.max(1, Math.round(img.naturalWidth * scale));
        const height = Math.max(1, Math.round(img.naturalHeight * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/png"));
      };
      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error("Could not decode the picked file as an image"));
      };
      img.src = objectUrl;
    });
  }
  var diffFiles = null;
  var activeDiffPath = null;
  function diffStatusLabel(status) {
    const s3 = status.trim();
    if (s3 === "??") return "new";
    if (s3.includes("R")) return "renamed";
    if (s3.includes("D")) return "deleted";
    if (s3.includes("A")) return "added";
    return "modified";
  }
  function buildDiffFileTree(files) {
    const root = { dirs: /* @__PURE__ */ new Map(), files: [] };
    for (const file of files) {
      const parts = file.path.split("/");
      let node = root;
      for (let i3 = 0; i3 < parts.length - 1; i3++) {
        const segment = parts[i3];
        if (!node.dirs.has(segment)) node.dirs.set(segment, { dirs: /* @__PURE__ */ new Map(), files: [] });
        node = node.dirs.get(segment);
      }
      node.files.push(file);
    }
    return root;
  }
  function collapseDiffFolderChain(name, node) {
    while (node.files.length === 0 && node.dirs.size === 1) {
      const [childName, childNode] = node.dirs.entries().next().value;
      name = `${name}/${childName}`;
      node = childNode;
    }
    return { name, node };
  }
  function diffFileLeafLabel(file) {
    const base2 = file.path.slice(file.path.lastIndexOf("/") + 1);
    return { base: base2, title: file.label !== file.path ? file.label : file.path };
  }
  function diffFileButton(file) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "diff-file" + (file.path === activeDiffPath ? " diff-file--active" : "");
    const statusLabel = diffStatusLabel(file.status);
    const statusTag = document.createElement("span");
    statusTag.className = `diff-file__status diff-file__status--${statusLabel}`;
    statusTag.textContent = file.status.trim() || "?";
    statusTag.title = statusLabel;
    const { base: base2, title } = diffFileLeafLabel(file);
    const label = document.createElement("span");
    label.className = "diff-file__path";
    label.textContent = base2;
    label.title = title;
    button.append(statusTag, label);
    button.addEventListener("click", () => selectDiffFile(file.path));
    return button;
  }
  function renderDiffTreeInto(node, container, depth) {
    const dirNames = [...node.dirs.keys()].sort((a3, b2) => a3.localeCompare(b2));
    for (const rawName of dirNames) {
      const { name, node: target } = collapseDiffFolderChain(rawName, node.dirs.get(rawName));
      const li = document.createElement("li");
      const folderRow = document.createElement("div");
      folderRow.className = "diff-tree__folder";
      folderRow.style.paddingLeft = `${depth * 0.9}rem`;
      folderRow.textContent = name;
      folderRow.title = name;
      li.appendChild(folderRow);
      const group = document.createElement("ul");
      group.className = "diff-tree__group";
      renderDiffTreeInto(target, group, depth + 1);
      li.appendChild(group);
      container.appendChild(li);
    }
    const files = [...node.files].sort((a3, b2) => a3.path.localeCompare(b2.path));
    for (const file of files) {
      const li = document.createElement("li");
      const button = diffFileButton(file);
      button.style.paddingLeft = `${0.5 + depth * 0.9}rem`;
      li.appendChild(button);
      container.appendChild(li);
    }
  }
  function renderDiffFileList() {
    diffFileListEl.innerHTML = "";
    if (diffFiles === null) {
      diffFileListEl.innerHTML = '<li class="empty-note">Not a git repository here, or git isn\u2019t available.</li>';
      return;
    }
    if (diffFiles.length === 0) {
      diffFileListEl.innerHTML = '<li class="empty-note">No changes.</li>';
      return;
    }
    renderDiffTreeInto(buildDiffFileTree(diffFiles), diffFileListEl, 0);
  }
  function renderDiffContent(diffText) {
    diffContentEl.innerHTML = "";
    if (!diffText) {
      diffContentEl.textContent = "No diff available.";
      return;
    }
    for (const line of diffText.split("\n")) {
      const lineEl = document.createElement("div");
      if (line.startsWith("+") && !line.startsWith("+++")) lineEl.className = "diff-line diff-line--add";
      else if (line.startsWith("-") && !line.startsWith("---")) lineEl.className = "diff-line diff-line--del";
      else if (line.startsWith("@@")) lineEl.className = "diff-line diff-line--hunk";
      else if (line.startsWith("diff --git") || line.startsWith("index ") || line.startsWith("+++") || line.startsWith("---")) {
        lineEl.className = "diff-line diff-line--meta";
      } else {
        lineEl.className = "diff-line";
      }
      lineEl.textContent = line || "\xA0";
      diffContentEl.appendChild(lineEl);
    }
  }
  function diffScopeParams() {
    if (!activeColleagueId || isSubagentThread(activeColleagueId) || !activeSessionId) return "";
    return `colleagueId=${encodeURIComponent(activeColleagueId)}&sessionId=${encodeURIComponent(activeSessionId)}`;
  }
  var diffLoadSeq = 0;
  async function loadDiffContent(path) {
    diffContentEl.textContent = "Loading\u2026";
    const seq = diffLoadSeq;
    try {
      const res = await fetch(`api/git-diff?path=${encodeURIComponent(path)}&${diffScopeParams()}`);
      const data = await res.json();
      if (activeDiffPath !== path || seq !== diffLoadSeq) return;
      renderDiffContent(data.diff);
    } catch {
      if (activeDiffPath === path) diffContentEl.textContent = "Could not load diff.";
    }
  }
  function selectDiffFile(path) {
    activeDiffPath = path;
    renderDiffFileList();
    loadDiffContent(path);
  }
  async function loadDiffFiles() {
    const seq = ++diffLoadSeq;
    diffFileListEl.innerHTML = '<li class="empty-note">Loading\u2026</li>';
    diffContentEl.textContent = "";
    let data;
    try {
      const res = await fetch(`api/git-status?${diffScopeParams()}`);
      data = await res.json();
    } catch {
      if (seq !== diffLoadSeq) return;
      diffFiles = null;
      renderDiffFileList();
      return;
    }
    if (diffBackdropEl.hidden || seq !== diffLoadSeq) return;
    diffFiles = data.files;
    const where = `${data.worktree ? "Worktree" : "Workforce folder"}: ${data.cwd || ""}${data.branch ? ` (${data.branch})` : ""}`;
    diffModalCwdEl.textContent = where;
    diffModalCwdEl.title = where;
    if (diffFiles && diffFiles.length > 0) {
      if (!activeDiffPath || !diffFiles.some((f3) => f3.path === activeDiffPath)) activeDiffPath = diffFiles[0].path;
    } else {
      activeDiffPath = null;
    }
    renderDiffFileList();
    if (activeDiffPath) loadDiffContent(activeDiffPath);
  }
  function refreshDiffIfOpen() {
    if (diffBackdropEl.hidden) return;
    activeDiffPath = null;
    loadDiffFiles();
  }
  function openDiffModal() {
    openDialog(diffBackdropEl, diffModalEl);
    loadDiffFiles();
  }
  function closeDiffModal() {
    closeDialog(diffBackdropEl);
  }
  diffButtonEl.addEventListener("click", openDiffModal);
  diffCloseEl.addEventListener("click", closeDiffModal);
  diffRefreshEl.addEventListener("click", loadDiffFiles);
  diffBackdropEl.addEventListener("click", (event) => {
    if (event.target === diffBackdropEl) closeDiffModal();
  });
  var SCROLL_TO_BOTTOM_THRESHOLD = 48;
  function isNearBottom() {
    return messagesEl.scrollHeight - messagesEl.scrollTop - messagesEl.clientHeight <= SCROLL_TO_BOTTOM_THRESHOLD;
  }
  var pinnedToBottom = true;
  messagesEl.addEventListener("scroll", () => {
    pinnedToBottom = isNearBottom();
  }, { passive: true });
  {
    let queued = false;
    const keepPinned = () => {
      if (!pinnedToBottom || queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        if (pinnedToBottom) messagesEl.scrollTop = messagesEl.scrollHeight;
      });
    };
    new MutationObserver(keepPinned).observe(messagesEl, { childList: true, subtree: true });
    messagesEl.addEventListener("load", keepPinned, true);
  }
  function followThinkingTail() {
    for (const box of messagesEl.querySelectorAll(".message--thinking > span")) box.scrollTop = box.scrollHeight;
  }
  function scrollMessagesToBottom() {
    messagesEl.scrollTop = messagesEl.scrollHeight;
    pinnedToBottom = true;
    scrollToBottomButtonEl.hidden = true;
  }
  function updateScrollToBottomButton() {
    scrollToBottomButtonEl.hidden = isNearBottom();
  }
  messagesEl.addEventListener("scroll", updateScrollToBottomButton, { passive: true });
  scrollToBottomButtonEl.addEventListener("click", () => scrollMessagesToBottom());
  function openImageLightbox(thumb) {
    imageLightboxImgEl.src = thumb.src;
    imageLightboxImgEl.alt = thumb.alt;
    dialogOpener.set(imageLightboxEl, thumb);
    imageLightboxEl.hidden = false;
    imageLightboxEl.focus();
  }
  function closeImageLightbox() {
    imageLightboxEl.hidden = true;
    imageLightboxImgEl.src = "";
    const opener = dialogOpener.get(imageLightboxEl);
    dialogOpener.delete(imageLightboxEl);
    if (opener?.isConnected) opener.focus?.();
  }
  messagesEl.addEventListener("click", (event) => {
    const button = event.target.closest?.(".code-copy");
    if (!button) return;
    const code2 = button.parentElement?.querySelector("code");
    if (code2) copyWithFeedback(code2.textContent, button);
  });
  messagesEl.addEventListener("click", (event) => {
    if (!event.target.classList.contains("attachment-thumb")) return;
    openImageLightbox(event.target);
  });
  messagesEl.addEventListener("keydown", (event) => {
    if (!event.target.classList.contains("attachment-thumb")) return;
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    openImageLightbox(event.target);
  });
  imageLightboxEl.addEventListener("click", closeImageLightbox);
  function wsUrl() {
    const scheme = location.protocol === "https:" ? "wss://" : "ws://";
    return `${scheme}${location.host}${location.pathname}ws`;
  }
  function registerSubagentColleague(panel) {
    const known = panel.knownColleagueId ? colleaguesById.get(panel.knownColleagueId) : null;
    colleaguesById.set(panel.syntheticId, {
      id: panel.syntheticId,
      name: known ? known.name : panel.subagentType,
      role: panel.taskDescription || (known ? known.role : panel.subagentType),
      hasAvatar: known ? known.hasAvatar : false,
      // avatarEl fetches by this when set, so a known colleague's real
      // photo shows up here too — the synthetic id itself isn't a real
      // colleague the /api/avatar route would recognize.
      avatarId: known ? known.id : null
    });
  }
  function removeSubagentPanel(ownerColleagueId, subagentId, { notify: notify2 = true } = {}) {
    const panels = subagentPanels.get(ownerColleagueId);
    const panel = panels?.get(subagentId);
    if (!panel) return;
    panels.delete(subagentId);
    colleaguesById.delete(panel.syntheticId);
    history.delete(panel.syntheticId);
    loadedHistory.delete(panel.syntheticId);
    if (notify2) socket.send(JSON.stringify({ type: "close_subagent", id: subagentId }));
    if (activeColleagueId === panel.syntheticId) {
      const owner = colleaguesById.get(ownerColleagueId);
      if (owner) selectColleague(owner, panel.sessionId);
    }
    renderSidebar();
  }
  function restoreSubagentPanels(threads) {
    for (const thread of threads) {
      if (!subagentPanels.has(thread.ownerId)) subagentPanels.set(thread.ownerId, /* @__PURE__ */ new Map());
      const panels = subagentPanels.get(thread.ownerId);
      const existing = panels.get(thread.id);
      if (existing) {
        existing.closed = thread.status === "done";
        continue;
      }
      const panel = {
        id: thread.id,
        ownerColleagueId: thread.ownerId,
        syntheticId: `sub:${thread.id}`,
        knownColleagueId: colleaguesById.has(thread.subagentType) ? thread.subagentType : null,
        subagentType: thread.subagentType,
        taskDescription: thread.description || void 0,
        sessionId: thread.sessionId || DEFAULT_SESSION_ID,
        closed: thread.status === "done"
      };
      panels.set(thread.id, panel);
      registerSubagentColleague(panel);
    }
  }
  var handleSocketMessage = (event) => {
    const update = JSON.parse(event.data);
    if (update.type === "subagent_removed") {
      for (const id of update.ids || []) {
        for (const [ownerId, panels] of subagentPanels) {
          if (panels.has(id)) removeSubagentPanel(ownerId, id, { notify: false });
        }
      }
      return;
    }
    if (update.type === "channel_created") {
      channelsById.set(update.channel.id, update.channel);
      channelMessages.set(update.channel.id, []);
      renderSidebar();
      selectChannel(update.channel);
      return;
    }
    if (update.type === "live_state") {
      const running = new Set((update.turns || []).map((t4) => convKey(t4.colleagueId, t4.sessionId)));
      for (const map2 of [thinkingStreaming, streaming, pendingTrail]) {
        for (const key2 of [...map2.keys()]) if (!running.has(key2)) map2.delete(key2);
      }
      channelTyping.clear();
      channelStreaming.clear();
      channelThinkingStreaming.clear();
      channelPendingTrail.clear();
      for (const turn of update.turns || []) {
        const key2 = convKey(turn.colleagueId, turn.sessionId);
        if (turn.thinking) thinkingStreaming.set(key2, turn.thinking);
        else thinkingStreaming.delete(key2);
        if (turn.text) streaming.set(key2, turn.text);
        else streaming.delete(key2);
        const trail = reconstructTrail(turn.trail);
        if (trail) pendingTrail.set(key2, trail);
        else pendingTrail.delete(key2);
        for (const w3 of turn.waiting || []) markWaiting(key2, w3);
      }
      renderSidebar();
      if (activeConvKey()) renderMessages();
      return;
    }
    if (update.type === "message_waiting") {
      markWaiting(convKey(update.colleagueId, update.sessionId), update);
      if (activeConvKey()) renderMessages();
      return;
    }
    if (update.type === "message_read") {
      const items = history.get(convKey(update.colleagueId, update.sessionId)) || [];
      const item = items.find((m4) => m4.clientId === update.id);
      if (item) {
        delete item.pending;
        delete item.withdrawing;
        if (activeConvKey()) renderMessages();
      }
      return;
    }
    if (update.type === "message_cancelled") {
      const key2 = convKey(update.colleagueId, update.sessionId);
      const items = history.get(key2) || [];
      const i3 = items.findIndex((m4) => m4.clientId === update.id);
      if (i3 >= 0) {
        const item = items[i3];
        if (update.cancelled) {
          items.splice(i3, 1);
          if (key2 === activeConvKey() && !input.value && !pendingAttachment) {
            input.value = item.text || "";
            autoResizeComposer();
          }
        } else if (update.error) {
          delete item.withdrawing;
        } else {
          delete item.pending;
          delete item.withdrawing;
        }
        if (activeConvKey()) renderMessages();
      }
      return;
    }
    if (update.type === "session_created") {
      if (!colleagueSessions.has(update.colleagueId)) colleagueSessions.set(update.colleagueId, []);
      colleagueSessions.get(update.colleagueId).push(update.session);
      showSessionForm.delete(update.colleagueId);
      const first = pendingFirstMessage && pendingFirstMessage.requestId === update.requestId ? pendingFirstMessage : null;
      if (update.requestId && !first) {
        if (activeColleagueId === update.colleagueId) renderSessionTabs();
        renderSidebar();
        return;
      }
      pendingFirstMessage = null;
      renderSidebar();
      closeConvSettingsModal();
      const colleague = colleaguesById.get(update.colleagueId);
      if (!colleague) return;
      if (first?.takeOver) {
        socket.send(JSON.stringify({ type: "adopt_cli_session", colleagueId: colleague.id, sessionId: update.session.id, sdkSessionId: first.takeOver }));
        selectColleague(colleague, update.session.id);
        return;
      }
      selectColleague(colleague, update.session.id).then(() => {
        if (!first) return;
        input.value = first.text;
        pendingAttachment = first.attachment;
        renderAttachmentPreview();
        form.requestSubmit();
      });
      return;
    }
    if (update.type === "session_closed") {
      const list2 = colleagueSessions.get(update.colleagueId) || [];
      colleagueSessions.set(update.colleagueId, list2.filter((session) => session.id !== update.sessionId));
      const colleague = colleaguesById.get(update.colleagueId);
      if (colleague && activeColleagueId === update.colleagueId && activeSessionId === update.sessionId) {
        selectColleague(colleague);
      } else {
        renderSidebar();
        if (activeColleagueId === update.colleagueId) renderSessionTabs();
      }
      return;
    }
    if (update.type === "session_close_failed") {
      window.alert(`Session not ended: ${update.message || "failed"}`);
      return;
    }
    if (update.type === "permissions_changed") {
      applyPermissionState(update);
      renderPaneHeader();
      renderConvSettingsPermissions();
      refreshSettingsModalIfOpen();
      return;
    }
    if (update.type === "conversation_mode") {
      const key2 = convKey(update.colleagueId, update.sessionId);
      worktreeInfo.set(key2, { ...worktreeInfo.get(key2) || { available: true }, mode: update.mode });
      if (key2 === activeConvKey()) {
        renderRemoteNotice();
        if (!convSettingsBackdropEl.hidden) renderConvSettingsWorktree();
      }
      return;
    }
    if (update.type === "worktree_progress") {
      const form2 = worktreeForm;
      if (form2 && form2.colleagueId === update.colleagueId && form2.sessionId === update.sessionId) {
        form2.error.hidden = false;
        form2.error.classList.add("model-picker__progress");
        form2.error.textContent = update.message;
      }
      return;
    }
    if (update.type === "session_close_confirm") {
      const what = [update.dirty ? "changes that are not committed" : "", update.unpushed ? `${update.unpushed} commit${update.unpushed === 1 ? "" : "s"} not pushed` : ""].filter(Boolean).join(" and ");
      const where = update.repos?.length ? ` (${update.repos.join(", ")})` : "";
      if (window.confirm(`Its worktrees have ${what}${where}. Close anyway and delete all its worktrees and their branches? That work is lost.`)) {
        socket.send(JSON.stringify({ type: "close_session", colleagueId: update.colleagueId, sessionId: update.sessionId, discard: true }));
      }
      return;
    }
    if (update.type === "worktree_changed") {
      const key2 = convKey(update.colleagueId, update.sessionId);
      const info = worktreeInfo.get(key2) || { available: true };
      const list2 = Array.isArray(update.worktrees) ? update.worktrees : update.branch ? [{ branch: update.branch, path: update.path, repoName: update.repoName }] : [];
      worktreeInfo.set(key2, { ...info, available: true, worktree: list2[0] || null, worktrees: list2 });
      if (key2 === activeConvKey()) renderRemoteNotice();
      if (key2 === activeConvKey()) {
        renderPaneHeader();
        refreshDiffIfOpen();
        if (!convSettingsBackdropEl.hidden) renderConvSettingsWorktree();
      }
      return;
    }
    if (update.type === "terminal_handover") {
      const key2 = convKey(update.colleagueId, update.sessionId);
      cliInfo.set(key2, { ...cliInfo.get(key2) || { available: true }, handedOver: Boolean(update.handedOver) });
      const form2 = terminalForm;
      if (update.failed && form2 && form2.colleagueId === update.colleagueId && form2.sessionId === update.sessionId) {
        form2.commandEl.hidden = true;
        form2.status.textContent = "";
        form2.error.textContent = `Not handed over: ${update.message || "failed"} Do not use the copied command.`;
        form2.error.hidden = false;
      }
      if (key2 === activeConvKey()) {
        renderHandoverNotice();
        if (!update.failed && !convSettingsBackdropEl.hidden && !update.handedOver) renderConvSettingsTerminal({ reload: false });
      }
      return;
    }
    if (update.type === "cli_session_adopted") {
      const form2 = takeOverForm;
      if (form2 && form2.colleagueId === update.colleagueId && form2.sessionId === update.sessionId) {
        if (update.ok) {
          form2.list.hidden = true;
          form2.error.hidden = true;
          form2.status.textContent = TAKEN_OVER;
        } else {
          form2.status.textContent = "";
          form2.error.textContent = `Not taken over: ${update.message || "failed"}`;
          form2.error.hidden = false;
        }
      }
      if (update.ok) {
        const key2 = convKey(update.colleagueId, update.sessionId);
        takeOverDone.add(key2);
        loadCliInfo(update.colleagueId, update.sessionId);
        loadColleagueHistory(update.colleagueId, update.sessionId, key2, { force: true }).then(() => {
          if (activeConvKey() === key2) renderMessages({ forceScrollToBottom: true });
        });
      }
      return;
    }
    if (update.type === "worktree_failed") {
      const form2 = worktreeForm;
      if (form2 && form2.colleagueId === update.colleagueId && form2.sessionId === update.sessionId) {
        form2.button.disabled = false;
        if (form2.repoButton) form2.repoButton.disabled = false;
        form2.error.classList.remove("model-picker__progress");
        form2.error.textContent = update.message || "Could not create the worktree.";
        form2.error.hidden = false;
      }
      return;
    }
    if (update.type === "model_changed" || update.type === "model_change_failed") {
      const picker = modelPicker;
      const isThisPicker = picker && picker.colleagueId === update.colleagueId && picker.sessionId === update.sessionId;
      if (update.type === "model_changed") {
        const key2 = convKey(update.colleagueId, update.sessionId);
        const stats = colleagueStats.get(key2) || {};
        stats.model = update.resolvedModel || update.model || stats.model;
        colleagueStats.set(key2, stats);
        if (key2 === activeConvKey()) renderPaneHeader();
        if (isThisPicker) {
          picker.confirmed = picker.select.value;
          picker.select.disabled = false;
        }
      } else if (isThisPicker) {
        picker.select.value = picker.confirmed;
        picker.select.disabled = false;
        picker.hint.textContent = "";
        picker.error.textContent = update.message || "Could not switch the model.";
        picker.error.hidden = false;
      }
      return;
    }
    if (update.type === "chat_cleared") {
      const key2 = update.channelId ? channelConvKey(update.channelId) : convKey(update.colleagueId, update.sessionId);
      history.set(key2, []);
      if (update.channelId) channelMessages.set(update.channelId, []);
      loadedHistory.add(key2);
      if (!update.channelId) {
        const rosterColleague = colleaguesById.get(update.colleagueId);
        if (rosterColleague) rosterColleague.lastMessage = null;
      }
      renderSidebar();
      if (update.channelId ? update.channelId === activeChannelId : key2 === activeConvKey()) {
        if (update.channelId) renderChannelMessages();
        else renderMessages();
      }
      return;
    }
    if (update.type === "gatekeeper_usage") {
      const { calls, inputTokens, outputTokens, totalTokens, costUsd } = update;
      gatekeeperUsage = { calls, inputTokens, outputTokens, totalTokens, costUsd };
      refreshSettingsModalIfOpen();
      return;
    }
    if (update.type === "pong") {
      lastPongAt = Date.now();
      return;
    }
    if (update.type === "call_signal") {
      if (update.data?.kind === "typing") {
        noteTypingPerson(update.from);
        return;
      }
      if (update.data?.kind === "agent_typing" && update.data.agent?.id) {
        noteTypingAgent(update.data.agent, Boolean(update.data.active));
        return;
      }
      call.onSignal(update.from, update.data);
      return;
    }
    if (update.type === "team_notify") {
      for (const channel of channelsById.values()) if (channel.room) channel.room.notify = update.mode;
      renderTeamNotify();
      return;
    }
    if (update.type === "open_questions") {
      openQuestions = update.questions || [];
      renderSidebar();
      if (!artifactViewerEl.hidden && artifactViewerEl.dataset.view === "questions") openQuestionsView();
      return;
    }
    if (update.type === "room_reactions") {
      const item = (channelMessages.get(update.channelId) || []).find((m4) => m4.roomId === update.roomId);
      if (item) {
        item.reactions = update.reactions || [];
        if (activeChannelId === update.channelId) renderChannelMessages();
      }
      return;
    }
    if (update.type === "room_message_deleted") {
      for (const [channelId, list2] of channelMessages) {
        const kept = list2.filter((m4) => m4.roomId !== update.id);
        for (const m4 of kept) if (m4.replyTo?.id === update.id) m4.replyTo = { ...m4.replyTo, excerpt: "" };
        if (kept.length !== list2.length || kept.some((m4) => m4.replyTo?.id === update.id)) channelMessages.set(channelId, kept);
      }
      if (reactionPickerFor === `r${update.id}`) reactionPickerFor = null;
      if (activeChannelId && channelsById.get(activeChannelId)?.room) renderChannelMessages();
      refreshCallChat();
      return;
    }
    if (update.type === "room_artifact_deleted") {
      for (const [channelId, list2] of channelMessages) {
        const kept = list2.filter((m4) => !(m4.roomId != null && (update.messageIds || []).includes(m4.roomId)));
        if (kept.length !== list2.length) channelMessages.set(channelId, kept);
      }
      if (!artifactViewerEl.hidden && artifactViewerEl.dataset.artifactId === String(update.id)) closeArtifact();
      if (activeChannelId && channelsById.get(activeChannelId)?.room) renderChannelMessages();
      refreshCallChat();
      return;
    }
    if (update.type === "room_receipt") {
      const room = roomChannelOf()?.room;
      if (room) {
        const known = (room.receipts ||= []).find((r3) => r3.reader.id === update.reader.id);
        if (known) Object.assign(known, { upTo: Math.max(known.upTo, update.upTo), at: update.at });
        else room.receipts.push({ reader: update.reader, upTo: update.upTo, at: update.at });
        if (activeChannelId === roomChannelOf().id) renderChannelMessages();
        refreshCallChat();
      }
      return;
    }
    if (update.type === "room_cursor") {
      roomReadSent = Math.max(roomReadSent, update.upTo);
      return;
    }
    if (update.type === "room_unread") {
      const room = roomChannelOf()?.room;
      if (room) {
        room.unreadMentions = update.unreadMentions;
        room.firstUnreadMention = update.firstUnreadMention;
        renderSidebar();
        refreshUnreadTitle();
        updateUnreadMentionBar();
        if (call.state().joined) renderCall(call.state());
      }
      return;
    }
    if (update.type === "room_state") {
      for (const channel of channelsById.values()) {
        if (!channel.room) continue;
        channel.room = {
          ...channel.room,
          connected: update.connected,
          members: update.members || channel.room.members,
          you: update.you || channel.room.you,
          ...update.synced ? { receipts: update.receipts || [], unreadMentions: update.unreadMentions || 0, firstUnreadMention: update.firstUnreadMention ?? null } : {}
        };
      }
      if (update.synced) {
        roomReadSent = update.readUpTo || 0;
        renderSidebar();
        refreshUnreadTitle();
      }
      if (activeChannelId && channelsById.get(activeChannelId)?.room) {
        renderPaneHeader();
        if (update.synced) refreshActiveConversation().catch(() => {
        });
      }
      return;
    }
    if (update.type === "github_action_result") {
      githubActionWaiting.get(update.requestId)?.(update);
      githubActionWaiting.delete(update.requestId);
      return;
    }
    if (update.type === "github_account") {
      githubProfile.account = update;
      githubProfile.lists = null;
      loadGithubProfile();
      return;
    }
    if (update.type === "github_account_failed") {
      githubAccountError?.(update.message);
      return;
    }
    if (update.type === "claude_token_status") {
      renderClaudeToken(update.claudeToken);
      return;
    }
    if (update.type === "claude_token_failed") {
      claudeTokenErrorEl.textContent = update.message;
      claudeTokenErrorEl.hidden = false;
      return;
    }
    if (update.type === "logo_updated") {
      const bust = `logo.png?t=${Date.now()}`;
      brandLogoEl.src = bust;
      brandingLogoPreviewEl.src = bust;
      return;
    }
    if (update.type === "logo_upload_failed") {
      brandingErrorEl.textContent = `Could not save the new logo: ${update.message}`;
      brandingErrorEl.hidden = false;
      return;
    }
    if (update.type === "workforce_added") {
      workforceAddInputEl.value = "";
      renderWorkforceList();
      return;
    }
    if (update.type === "workforce_add_failed") {
      workforceErrorEl.textContent = update.message;
      workforceErrorEl.hidden = false;
      return;
    }
    if (update.type === "workforce_removed") {
      renderWorkforceList();
      return;
    }
    if (update.type === "workforce_switch_ready") {
      const target = new URL(update.url);
      target.hostname = window.location.hostname;
      window.location.href = target.toString();
      return;
    }
    if (update.type === "workforce_switch_failed") {
      workforceErrorEl.textContent = update.message;
      workforceErrorEl.hidden = false;
      renderWorkforceList();
      return;
    }
    if (update.type === "permission_resolved") {
      for (const [key2, permission] of pendingPermission) {
        if (permission.requestId !== update.requestId) continue;
        pendingPermission.delete(key2);
        if (key2 === activeConvKey()) renderMessages();
      }
      for (const [key2, permission] of channelPendingPermission) {
        if (permission.requestId !== update.requestId) continue;
        channelPendingPermission.delete(key2);
        if (activeChannelId) renderChannelMessages();
        if (call.state().joined) renderCall(call.state());
      }
      return;
    }
    if (update.type === "channel_message") {
      const text2 = applyHiringModeMarkers(update.channelId, update.text);
      if (!channelMessages.has(update.channelId)) channelMessages.set(update.channelId, []);
      const attachments = (update.attachments || []).map((a3) => ({
        ...a3,
        dataUrl: a3.url || `data:${a3.mimeType};base64,${a3.data}`
      }));
      if (awaitingTranscriptEcho && update.artifact && update.senderId === "you" && update.text === awaitingTranscriptEcho) {
        awaitingTranscriptEcho = null;
        clearTranscriptBackup();
      }
      const trail = channelPendingTrail.get(update.senderId) || [];
      if (channelThinkingStreaming.has(update.senderId)) {
        trail.push({ kind: "thinking", text: channelThinkingStreaming.get(update.senderId).text });
      }
      channelPendingTrail.delete(update.senderId);
      channelMessages.get(update.channelId).push({
        senderId: update.senderId,
        senderName: update.senderName || null,
        artifact: update.artifact || null,
        // Team room only: its id there, what it answers, its reactions.
        roomId: update.roomId ?? null,
        replyTo: update.replyTo || null,
        reactions: update.reactions || [],
        text: text2,
        attachments,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        trail: trail.length ? trail : void 0,
        // Written while somebody in the channel is still mid-turn: stays
        // below the live rows, marked as waiting, until the channel is idle.
        pending: update.senderId === "you" && isChannelBusy(update.channelId)
      });
      channelStreaming.delete(update.senderId);
      channelThinkingStreaming.delete(update.senderId);
      channelTyping.delete(update.senderId);
      settleChannelIfIdle(update.channelId);
      const isColleagueMessage = update.senderId !== "you" && update.senderId !== "system";
      if (isColleagueMessage && update.notify !== false && !(document.hasFocus() && update.channelId === activeChannelId)) {
        const channel = channelsById.get(update.channelId);
        const sender = colleaguesById.get(update.senderId);
        notify(`#${channel?.name || "channel"} \u2014 ${update.senderName || sender?.name || update.senderId}`, text2, () => {
          if (channel) selectChannel(channel);
        });
      }
      if (isColleagueMessage && update.channelId !== activeChannelId) {
        unreadConversations.add(UNREAD_CHANNEL_PREFIX + update.channelId);
        refreshUnreadTitle();
        renderSidebar();
      }
      if (update.channelId === activeChannelId) renderChannelMessages({ forceScrollToBottom: update.senderId === "you" });
      if ((update.senderId?.startsWith("human:") && peopleTyping.delete(update.senderId.slice(6))) | remoteAgentTyping.delete(update.senderId)) typingChanged();
      if (call.state().joined && update.channelId === callChatId()) {
        if (!callChatOpen && update.senderId !== "you" && update.senderId !== "system") callChatUnread += 1;
        renderCall(call.state());
      }
      return;
    }
    if (update.type === "session_info" || update.type === "usage") {
      const key2 = convKey(update.colleagueId, update.sessionId);
      const stats = colleagueStats.get(key2) || {};
      if (update.type === "session_info") {
        stats.model = update.model;
        stats.effort = update.effort;
      } else {
        stats.inputTokens = update.inputTokens;
        stats.outputTokens = update.outputTokens;
        stats.totalTokens = update.totalTokens;
        stats.costUsd = update.costUsd;
      }
      colleagueStats.set(key2, stats);
      renderPaneHeader();
      refreshSettingsModalIfOpen();
      if (update.type === "usage") refreshPlanUsage();
      return;
    }
    if (update.channelId) {
      const { channelId, colleagueId: colleagueId2 } = update;
      switch (update.type) {
        case "channel_typing":
          if (update.active) channelTyping.set(colleagueId2, channelId);
          else channelTyping.delete(colleagueId2);
          if (!update.active) settleChannelIfIdle(channelId);
          renderSidebar();
          refreshCallChat();
          break;
        case "delta":
          channelStreaming.set(colleagueId2, {
            channelId,
            text: (channelStreaming.get(colleagueId2)?.text || "") + update.text
          });
          break;
        case "thinking_delta":
          channelThinkingStreaming.set(colleagueId2, {
            channelId,
            text: (channelThinkingStreaming.get(colleagueId2)?.text || "") + update.text
          });
          break;
        case "tool_use": {
          if (!channelPendingTrail.has(colleagueId2)) channelPendingTrail.set(colleagueId2, []);
          channelPendingTrail.get(colleagueId2).push({
            kind: "tool_use",
            id: update.id,
            text: toolUseLine(update.name, update.input),
            toolName: update.name,
            toolInput: update.input
          });
          break;
        }
        case "tool_done": {
          const entry = (channelPendingTrail.get(colleagueId2) || []).find((e3) => e3.id && e3.id === update.id);
          if (entry) entry.approval = update.approval;
          break;
        }
        case "permission_request":
          channelPendingPermission.set(channelKey(colleagueId2, channelId), { channelId, ...update });
          if (call.state().joined && !callChatOpen) renderCall(call.state());
          break;
        default:
          return;
      }
      if (channelId === activeChannelId) renderChannelMessages();
      refreshCallChat();
      return;
    }
    const { colleagueId, sessionId } = update;
    let key = convKey(colleagueId, sessionId);
    if (update.type.startsWith("subagent_")) {
      const ownerColleagueId = colleagueId;
      if (update.type === "subagent_start") {
        if (!subagentPanels.has(ownerColleagueId)) subagentPanels.set(ownerColleagueId, /* @__PURE__ */ new Map());
        const panel2 = {
          id: update.id,
          ownerColleagueId,
          syntheticId: `sub:${update.id}`,
          // When the subagent_type the model picked happens to name a
          // real colleague (Una addressing "remy" as a subagent, say),
          // her own identity carries over — same avatar, same name,
          // whether she's answering directly or running as someone
          // else's subagent.
          knownColleagueId: colleaguesById.has(update.subagentType) ? update.subagentType : null,
          subagentType: update.subagentType || "subagent",
          taskDescription: update.taskDescription,
          // The conversation of the owner it was started in: closing the window
          // goes back there, not to her main conversation.
          sessionId: update.sessionId || DEFAULT_SESSION_ID,
          closed: false
        };
        subagentPanels.get(ownerColleagueId).set(update.id, panel2);
        registerSubagentColleague(panel2);
        history.set(
          panel2.syntheticId,
          update.prompt ? [{ role: "you", text: update.prompt, createdAt: (/* @__PURE__ */ new Date()).toISOString() }] : []
        );
        loadedHistory.add(panel2.syntheticId);
        renderSidebar();
        return;
      }
      const panel = subagentPanels.get(ownerColleagueId)?.get(update.id);
      if (!panel) return;
      key = panel.syntheticId;
      if (update.type === "subagent_tool_use") {
        update.type = "tool_use";
      } else if (update.type === "subagent_delta") {
        update.type = "delta";
      } else if (update.type === "subagent_sent") {
        history.get(key) || history.set(key, []);
        history.get(key).push({ role: "you", text: update.text, createdAt: (/* @__PURE__ */ new Date()).toISOString() });
        if (key === activeConvKey()) renderMessages();
        return;
      } else if (update.type === "subagent_message") {
        history.get(key) || history.set(key, []);
        history.get(key).push({
          role: "colleague",
          text: update.text,
          createdAt: (/* @__PURE__ */ new Date()).toISOString(),
          trail: reconstructTrail(update.trail)
        });
        streaming.delete(key);
        pendingTrail.delete(key);
        if (key === activeConvKey()) renderMessages();
        return;
      } else if (update.type === "subagent_end") {
        panel.closed = true;
        update.type = "message";
        update.role = "colleague";
        update.text = update.report || "";
        renderSidebar();
        const shown = history.get(key) || [];
        const last = shown[shown.length - 1];
        if (last?.role === "colleague" && last.text === update.text && !update.trail?.length) {
          streaming.delete(key);
          pendingTrail.delete(key);
          thinkingStreaming.delete(key);
          renderSidebar();
          if (key === activeConvKey()) renderMessages();
          return;
        }
      }
    }
    if (!history.has(key)) history.set(key, []);
    switch (update.type) {
      case "delta": {
        const wasTyping = isTyping(key);
        streaming.set(key, (streaming.get(key) || "") + update.text);
        if (!wasTyping) renderSidebar();
        break;
      }
      case "thinking_delta": {
        const wasTyping = isTyping(key);
        thinkingStreaming.set(key, (thinkingStreaming.get(key) || "") + update.text);
        if (!wasTyping) renderSidebar();
        break;
      }
      case "tool_use": {
        const wasTyping = isTyping(key);
        if (!pendingTrail.has(key)) pendingTrail.set(key, []);
        pendingTrail.get(key).push({
          kind: "tool_use",
          id: update.id,
          text: toolUseLine(update.name, update.input),
          toolName: update.name,
          toolInput: update.input
        });
        if (!wasTyping) renderSidebar();
        break;
      }
      case "tool_done": {
        const entry = (pendingTrail.get(key) || []).find((e3) => e3.id && e3.id === update.id);
        if (entry) entry.approval = update.approval;
        for (const waiting of history.get(key)) if (waiting.kind !== "queue") delete waiting.pending;
        break;
      }
      case "limit_notice": {
        const { line, warning } = limitNoticeText(update);
        if (warning) {
          limitWarnings.set(key, { text: warning, fresh: true });
          if (key === activeConvKey()) renderPaneHeader();
        } else {
          history.set(key, (history.get(key) || []).filter((m4) => !m4.limitNotice));
          history.get(key).push({ role: "system", text: line, createdAt: (/* @__PURE__ */ new Date()).toISOString(), limitNotice: true });
        }
        break;
      }
      case "message": {
        streaming.delete(key);
        if (update.role === "colleague") {
          const warned = limitWarnings.get(key);
          if (warned?.fresh) warned.fresh = false;
          else limitWarnings.delete(key);
          history.set(key, (history.get(key) || []).filter((m4) => !m4.limitNotice));
        }
        pendingTrail.delete(key);
        thinkingStreaming.delete(key);
        renderSidebar();
        const text2 = applyHiringModeMarkers(key, update.text);
        const stillWaiting = history.get(key).filter((m4) => m4.pending);
        if (stillWaiting.length) {
          delete stillWaiting[0].pending;
          delete stillWaiting[0].withdrawing;
        }
        history.set(key, history.get(key).filter((m4) => !stillWaiting.includes(m4)));
        history.get(key).push({
          role: update.role,
          text: text2,
          createdAt: (/* @__PURE__ */ new Date()).toISOString(),
          // update.trail arrives in the raw, persisted shape (see
          // store.js: {kind:'tool_use', name, input}) — the same shape
          // api/history already returns, and reconstructTrail is the
          // exact function that already turns that into what TrailBox
          // renders ({kind:'tool_use', text, toolName, toolInput}).
          // Passing it through unconverted would leave every tool_use
          // line blank: TrailBox reads entry.text, which the raw shape
          // doesn't have.
          trail: reconstructTrail(update.trail)
        });
        history.get(key).push(...stillWaiting);
        if (key === convKey(colleagueId, sessionId)) {
          const rosterColleague = colleaguesById.get(colleagueId);
          if (rosterColleague) rosterColleague.lastMessage = { role: update.role, text: text2 };
        }
        if (update.role === "colleague" && !isConversationVisible(key)) {
          const target = colleaguesById.get(key) || colleaguesById.get(colleagueId);
          notify(target?.name || colleagueId, text2, () => target && selectColleague(target, sessionId));
        }
        if (update.role === "colleague" && key !== activeConvKey()) {
          unreadConversations.add(key);
          refreshUnreadTitle();
          renderSidebar();
        }
        break;
      }
      case "permission_request":
        pendingPermission.set(key, update);
        break;
      default:
        return;
    }
    if (key === activeConvKey()) renderMessages();
  };
  var reconnectDelayMs = 500;
  var reconnectTimer = null;
  function connectSocket() {
    const s3 = new WebSocket(wsUrl());
    const connectTimeout = setTimeout(() => {
      if (s3.readyState === WebSocket.CONNECTING) s3.close();
    }, 8e3);
    s3.addEventListener("message", handleSocketMessage);
    s3.addEventListener("open", () => {
      clearTimeout(connectTimeout);
      reconnectDelayMs = 500;
      if (socketOpenedBefore) {
        refreshActiveConversation().catch(() => {
        });
        loadRoster({ preserveSelection: true }).catch(() => {
        });
      }
      socketOpenedBefore = true;
      s3.send(JSON.stringify({ type: "visibility", visible: document.visibilityState === "visible" }));
    });
    s3.addEventListener("close", () => {
      if (s3.retired) return;
      if (reconnectTimer) return;
      reconnectTimer = setTimeout(() => {
        reconnectTimer = null;
        socket = connectSocket();
      }, reconnectDelayMs);
      reconnectDelayMs = Math.min(reconnectDelayMs * 2, 15e3);
    });
    return s3;
  }
  var socketOpenedBefore = false;
  function retireSocket(old) {
    old.retired = true;
    old.removeEventListener("message", handleSocketMessage);
    try {
      old.close();
    } catch {
    }
  }
  var socket = connectSocket();
  var lastPongAt = 0;
  function probeSocket() {
    if (socket.readyState !== WebSocket.OPEN) return;
    const sentAt = Date.now();
    socket.send(JSON.stringify({ type: "ping" }));
    setTimeout(() => {
      if (lastPongAt >= sentAt || socket.readyState === WebSocket.CONNECTING) return;
      retireSocket(socket);
      if (reconnectTimer) {
        clearTimeout(reconnectTimer);
        reconnectTimer = null;
      }
      reconnectDelayMs = 500;
      socket = connectSocket();
    }, 4e3);
  }
  setInterval(() => {
    if (document.visibilityState === "visible" && socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify({ type: "visibility", visible: true }));
      probeSocket();
    }
  }, 1e4);
  var tallestVisible = 0;
  var touchScreen = window.matchMedia("(pointer: coarse)").matches;
  function updateKeyboardOpen() {
    const editing = touchScreen && document.activeElement?.matches?.('#composer-input, input[type="text"], textarea');
    const shrunk = window.visualViewport ? tallestVisible - window.visualViewport.height > 150 : false;
    document.documentElement.classList.toggle("keyboard-open", Boolean(editing || shrunk));
  }
  document.addEventListener("focusin", updateKeyboardOpen);
  document.addEventListener("focusout", () => setTimeout(updateKeyboardOpen, 50));
  if (window.visualViewport) {
    const fitToVisible = () => {
      document.documentElement.style.setProperty("--app-height", `${Math.round(window.visualViewport.height)}px`);
      tallestVisible = Math.max(tallestVisible, window.visualViewport.height);
      updateKeyboardOpen();
      if (window.scrollY) window.scrollTo(0, 0);
    };
    window.visualViewport.addEventListener("resize", fitToVisible);
    window.visualViewport.addEventListener("scroll", fitToVisible);
    fitToVisible();
  }
  var callOverlayEl = document.createElement("div");
  callOverlayEl.id = "call-overlay";
  callOverlayEl.hidden = true;
  document.body.appendChild(callOverlayEl);
  var callVideos = /* @__PURE__ */ new Map();
  var callSpotlight = null;
  var callMinimized = false;
  var callPipWindow = null;
  var callPopWindow = null;
  var callPopRoot = null;
  function roomMemberName(memberId) {
    for (const channel of channelsById.values()) {
      const member = channel.room?.members?.find((m4) => m4.id === memberId);
      if (member) return member.name;
    }
    return memberId;
  }
  function callTile(keyName, stream, label, { mirrored = false, muted = false, screen = false } = {}) {
    let tile = callVideos.get(keyName);
    if (!tile) {
      tile = document.createElement("figure");
      tile.className = "call-tile";
      const video2 = document.createElement("video");
      video2.autoplay = true;
      video2.playsInline = true;
      video2.setAttribute("playsinline", "");
      const caption = document.createElement("figcaption");
      tile.append(video2, caption);
      const showSize = () => {
        const size = video2.videoWidth ? ` \xB7 ${video2.videoWidth}\xD7${video2.videoHeight}` : "";
        caption.textContent = `${tile.dataset.label || ""}${size}`;
      };
      video2.addEventListener("loadedmetadata", showSize);
      video2.addEventListener("resize", showSize);
      tile.showSize = showSize;
      callVideos.set(keyName, tile);
    }
    const video = tile.querySelector("video");
    video.muted = muted;
    if (!muted) {
      video.autoPictureInPicture = true;
      video.setAttribute("autopictureinpicture", "");
    }
    video.classList.toggle("call-tile__video--mirrored", mirrored);
    video.classList.toggle("call-tile__video--screen", screen);
    if (stream && video.srcObject !== stream) video.srcObject = stream;
    tile.dataset.label = label;
    tile.showSize();
    return tile;
  }
  var screenTileKey = (peer) => peer.screenStream ? `${peer.key}:screen` : peer.key;
  function pictureInPictureVideo() {
    const { peers } = call.state();
    const sharing = peers.find((p3) => p3.sharing);
    const k3 = sharing ? screenTileKey(sharing) : peers[0]?.key;
    return k3 ? callVideos.get(k3)?.querySelector("video") : null;
  }
  async function togglePictureInPicture() {
    const video = pictureInPictureVideo();
    if (!video) return;
    try {
      if (document.pictureInPictureElement) await document.exitPictureInPicture();
      else if (video.requestPictureInPicture) await video.requestPictureInPicture();
      else if (video.webkitSetPresentationMode) {
        video.webkitSetPresentationMode(video.webkitPresentationMode === "picture-in-picture" ? "inline" : "picture-in-picture");
      }
    } catch {
    }
  }
  function openCallPopout() {
    if (callPopWindow && !callPopWindow.closed) {
      callPopWindow.focus();
      return;
    }
    const win = window.open("", "hire-juno-call", "popup=yes,width=1000,height=680");
    if (!win) {
      callPopupBlocked = true;
      renderCall(call.state());
      return;
    }
    callPopupBlocked = false;
    callPipWindow?.close();
    win.document.title = "Call";
    win.document.body.style.margin = "0";
    for (const node of document.querySelectorAll('link[rel="stylesheet"], style')) {
      const copy = node.cloneNode(true);
      if (copy.tagName === "LINK") copy.href = node.href;
      win.document.head.appendChild(copy);
    }
    const theme = document.documentElement.getAttribute("data-theme");
    if (theme) win.document.documentElement.setAttribute("data-theme", theme);
    const root = win.document.createElement("div");
    root.id = "call-overlay";
    win.document.body.appendChild(root);
    callPopWindow = win;
    callPopRoot = root;
    win.addEventListener("pagehide", () => {
      if (callPopWindow !== win) return;
      callPopWindow = null;
      callPopRoot = null;
      renderCall(call.state());
    });
    renderCall(call.state());
  }
  window.addEventListener("pagehide", () => callPopWindow?.close());
  var callPopupBlocked = false;
  async function openCallWindow() {
    if (callPipWindow) return;
    if (!window.documentPictureInPicture) {
      togglePictureInPicture();
      return;
    }
    try {
      const win = await window.documentPictureInPicture.requestWindow({ width: 420, height: 320 });
      for (const node of document.querySelectorAll('link[rel="stylesheet"], style')) {
        const copy = node.cloneNode(true);
        if (copy.tagName === "LINK") copy.href = node.href;
        win.document.head.appendChild(copy);
      }
      const theme = document.documentElement.getAttribute("data-theme");
      if (theme) win.document.documentElement.setAttribute("data-theme", theme);
      win.document.title = "Call";
      win.document.body.className = "call-pip";
      callPipWindow = win;
      win.addEventListener("pagehide", () => {
        callPipWindow = null;
        renderCall(call.state());
      });
      renderCall(call.state());
    } catch {
      togglePictureInPicture();
    }
  }
  function resumeCallVideos(tiles) {
    for (const tile of tiles.values()) {
      const video = tile.querySelector("video");
      if (video?.srcObject && video.paused) video.play().catch(() => {
      });
    }
  }
  function compactCallStage(tiles, mainKey, onMainClick) {
    const stage = document.createElement("div");
    stage.className = "call-mini__stage";
    const main = document.createElement("div");
    main.className = "call-mini__main";
    const mainTile = tiles.get(mainKey);
    main.appendChild(mainTile);
    mainTile.onclick = onMainClick;
    stage.appendChild(main);
    const strip = document.createElement("div");
    strip.className = "call-mini__strip";
    for (const [key, tile] of tiles) {
      if (key === mainKey) continue;
      tile.onclick = (event) => {
        event.stopPropagation();
        callSpotlight = key;
        renderCall(call.state());
      };
      strip.appendChild(tile);
    }
    if (strip.childElementCount) stage.appendChild(strip);
    return stage;
  }
  try {
    navigator.mediaSession?.setActionHandler?.("enterpictureinpicture", () => {
      if (call.state().joined) openCallWindow();
    });
  } catch {
  }
  function announceTyping() {
    const now = Date.now();
    if (now - lastTypingSentAt < 3e3 || socket.readyState !== WebSocket.OPEN) return;
    lastTypingSentAt = now;
    socket.send(JSON.stringify({ type: "call_signal", to: "*", data: { kind: "typing", tab: "typing" } }));
  }
  function noteTypingPerson(memberId) {
    const you = [...channelsById.values()].find((c3) => c3.room)?.room?.you?.id;
    if (!memberId || memberId === you) return;
    peopleTyping.set(memberId, Date.now() + PERSON_TYPING_MS);
    typingChanged();
    setTimeout(() => {
      if ((peopleTyping.get(memberId) || 0) <= Date.now()) {
        peopleTyping.delete(memberId);
        typingChanged();
      }
    }, PERSON_TYPING_MS + 100);
  }
  function noteTypingAgent(agent, active) {
    if (active) {
      remoteAgentTyping.set(agent.id, { name: String(agent.name || agent.id), until: Date.now() + AGENT_TYPING_MS });
      setTimeout(() => {
        if ((remoteAgentTyping.get(agent.id)?.until || 0) <= Date.now()) {
          remoteAgentTyping.delete(agent.id);
          typingChanged();
        }
      }, AGENT_TYPING_MS + 100);
    } else {
      remoteAgentTyping.delete(agent.id);
    }
    typingChanged();
  }
  function typingChanged() {
    refreshCallChat();
    if (channelsById.get(activeChannelId)?.room) renderChannelMessages();
  }
  function othersTypingNames() {
    const now = Date.now();
    const people = [...peopleTyping].filter(([, until]) => until > now).map(([id]) => roomMemberName(id));
    const agents = [...remoteAgentTyping].filter(([id, a3]) => a3.until > now && !channelTyping.has(id)).map(([, a3]) => a3.name);
    return [...people, ...agents];
  }
  function roomTypingNames(channelId) {
    const colleagues = [...channelTyping].filter(([, ch]) => ch === channelId).map(([id]) => colleaguesById.get(id)?.name || id);
    return [...othersTypingNames(), ...colleagues];
  }
  var typingLine = (names) => names.length ? `${names.join(", ")} ${names.length > 1 ? "are" : "is"} typing\u2026` : "";
  var roomChannelOf = () => [...channelsById.values()].find((c3) => c3.room) || null;
  var roomReadSent = 0;
  var roomReadTimer = null;
  function newestSeenIn(container) {
    if (!container?.isConnected) return 0;
    const box = container.getBoundingClientRect();
    if (!box.height) return 0;
    let newest = 0;
    for (const el of container.querySelectorAll("[data-read-id]")) {
      const r3 = el.getBoundingClientRect();
      if (r3.top < box.bottom - 8 && r3.bottom > box.top + 8) newest = Math.max(newest, Number(el.dataset.readId) || 0);
    }
    return newest;
  }
  function roomSeenUpTo() {
    const channel = roomChannelOf();
    if (!channel) return 0;
    const shown = (container) => container?.isConnected && container.ownerDocument.visibilityState === "visible" && container.ownerDocument.hasFocus();
    const { joined } = call.state();
    let seen = 0;
    const paneVisible = activeChannelId === channel.id && (!joined || callMinimized || callPopWindow);
    if (paneVisible && shown(messagesEl)) seen = newestSeenIn(messagesEl);
    if (joined && callChatOpen && shown(callChatEl?.list)) seen = Math.max(seen, newestSeenIn(callChatEl.list));
    return seen;
  }
  function scheduleRoomRead() {
    if (roomReadTimer) return;
    roomReadTimer = setTimeout(() => {
      roomReadTimer = null;
      const upTo = roomSeenUpTo();
      if (upTo > roomReadSent && socket.readyState === WebSocket.OPEN) {
        roomReadSent = upTo;
        socket.send(JSON.stringify({ type: "room_read", upTo }));
      }
    }, 400);
  }
  window.addEventListener("focus", scheduleRoomRead);
  document.addEventListener("visibilitychange", scheduleRoomRead);
  function receiptLine(item) {
    const room = roomChannelOf()?.room;
    if (!room?.you || item.senderId !== "you" || item.roomId == null) return null;
    const others = (room.members || []).filter((m4) => m4.id !== room.you.id);
    const readers = (room.receipts || []).filter((r3) => r3.upTo >= item.roomId).map((r3) => r3.reader.name);
    const parts = [];
    if (others.length && readers.length === others.length) parts.push("Read by everyone");
    else if (readers.length) parts.push(`Read by ${readers.join(", ")}`);
    const handles = new Set([...String(item.text || "").matchAll(/@([a-z][a-z0-9_-]*)/gi)].map((m4) => m4[1].toLowerCase()));
    const waiting = others.filter((m4) => handles.has(personHandle(m4.name)) && !readers.includes(m4.name)).map((m4) => m4.name);
    if (waiting.length) parts.push(`Not read yet: ${waiting.join(", ")}`);
    return parts.length ? parts.join(" \xB7 ") : null;
  }
  var unreadMentionCount = () => roomChannelOf()?.room?.unreadMentions || 0;
  var unreadMentionBarEl = document.getElementById("unread-mention");
  function updateUnreadMentionBar() {
    const room = roomChannelOf();
    const count = unreadMentionCount();
    const here = Boolean(room) && activeChannelId === room.id;
    const first = here && count ? messagesEl.querySelector(`.message[data-room-id="${Number(room.room.firstUnreadMention)}"]`) : null;
    const box = messagesEl.getBoundingClientRect();
    const inView = first ? first.getBoundingClientRect().top < box.bottom - 8 : false;
    unreadMentionBarEl.hidden = !(here && count && !inView);
    unreadMentionBarEl.textContent = count === 1 ? "Addressed to you, not read yet" : `${count} addressed to you, not read yet`;
  }
  unreadMentionBarEl.addEventListener("click", () => {
    const id = roomChannelOf()?.room?.firstUnreadMention;
    if (id != null) jumpToRoomMessage(id);
  });
  messagesEl.addEventListener("scroll", () => {
    scheduleRoomRead();
    updateUnreadMentionBar();
  }, { passive: true });
  var CALL_ICON_PATHS = {
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><line x1="12" y1="18" x2="12" y2="21"/>',
    micOff: '<path d="M15 9.3V6a3 3 0 0 0-5.7-1.3"/><path d="M9 9v2a3 3 0 0 0 4.6 2.5"/><path d="M19 11a7 7 0 0 1-1.1 3.8"/><path d="M5 11a7 7 0 0 0 10.8 5.9"/><line x1="12" y1="18" x2="12" y2="21"/><line x1="3" y1="3" x2="21" y2="21"/>',
    cam: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3z"/>',
    camOff: '<path d="M10.5 6H14a2 2 0 0 1 2 2v3.5l6-4.5v10"/><path d="M16 16v0a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h1"/><line x1="2" y1="2" x2="22" y2="22"/>',
    share: '<rect x="2" y="4" width="20" height="13" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="12" y1="13.5" x2="12" y2="7.5"/><polyline points="9.5 10 12 7.5 14.5 10"/>',
    pause: '<line x1="9" y1="5" x2="9" y2="19"/><line x1="15" y1="5" x2="15" y2="19"/>',
    resume: '<polygon points="7 4 20 12 7 20 7 4"/>',
    transcript: '<rect x="3" y="5" width="18" height="14" rx="2"/><line x1="7" y1="10" x2="13" y2="10"/><line x1="15.5" y1="10" x2="17" y2="10"/><line x1="7" y1="14" x2="9" y2="14"/><line x1="11.5" y1="14" x2="17" y2="14"/>',
    chat: '<path d="M4 4h16v12H8l-4 4V4z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="13" y2="13"/>',
    settings: '<line x1="5" y1="4" x2="5" y2="20"/><circle cx="5" cy="9" r="2"/><line x1="12" y1="4" x2="12" y2="20"/><circle cx="12" cy="15" r="2"/><line x1="19" y1="4" x2="19" y2="20"/><circle cx="19" cy="7" r="2"/>',
    leave: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><polyline points="10 17 5 12 10 7"/><line x1="5" y1="12" x2="15" y2="12"/>',
    minimize: '<polyline points="6 9 12 15 18 9"/>',
    popout: '<path d="M14 4h6v6"/><line x1="20" y1="4" x2="11" y2="13"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    pip: '<rect x="2" y="4" width="20" height="16" rx="2"/><rect x="12" y="12" width="7" height="5" rx="1"/>',
    back: '<polyline points="9 14 4 9 9 4"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
    expand: '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>',
    close: '<line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/>'
  };
  var callIcon = (name) => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CALL_ICON_PATHS[name]}</svg>`;
  function callControl({ key, icon, label, caption = label, onClick, tone = "", iconOnly = false, disabled = false }) {
    const b2 = document.createElement("button");
    b2.type = "button";
    if (disabled) {
      b2.disabled = true;
      b2.setAttribute("aria-busy", "true");
    }
    b2.className = ["call-control", ...tone.split(" ").filter(Boolean).map((t4) => `call-control--${t4}`)].join(" ");
    b2.dataset.callControl = key;
    b2.setAttribute("aria-label", label);
    if (iconOnly) b2.title = label;
    const iconBox = document.createElement("span");
    iconBox.className = "call-control__icon";
    iconBox.innerHTML = callIcon(icon);
    b2.appendChild(iconBox);
    if (!iconOnly) {
      const text2 = document.createElement("span");
      text2.className = "call-control__label";
      text2.textContent = caption;
      b2.appendChild(text2);
    }
    b2.addEventListener("click", onClick);
    return b2;
  }
  var callFocusWanted = null;
  function focusedCallControl() {
    for (const doc of [document, callPopWindow?.document, callPipWindow?.document]) {
      const key = doc?.activeElement?.dataset?.callControl;
      if (key) return key;
    }
    return null;
  }
  function restoreCallControlFocus(root, key) {
    if (!root || !key) return;
    root.querySelector(`[data-call-control="${key}"]`)?.focus();
  }
  var callSettingsOpen = false;
  var callSettingsEl = null;
  function callSettingsPanel(state) {
    if (!callSettingsEl) {
      const panel = document.createElement("section");
      panel.className = "call-settings";
      panel.id = "call-settings";
      panel.setAttribute("aria-labelledby", "call-settings-title");
      const title = document.createElement("h2");
      title.className = "call-settings__title";
      title.id = "call-settings-title";
      title.textContent = "Audio and video";
      const field = (labelText, presets, key) => {
        const label = document.createElement("label");
        label.className = "call-settings__field";
        const name = document.createElement("span");
        name.textContent = labelText;
        const select = document.createElement("select");
        for (const [value, preset] of Object.entries(presets)) {
          const option = document.createElement("option");
          option.value = value;
          option.textContent = preset.label;
          select.appendChild(option);
        }
        select.addEventListener("change", () => {
          const next = { ...call.state().quality, [key]: select.value };
          callQualityPreference.set(next);
          call.setQuality(next);
        });
        label.append(name, select);
        return { label, select };
      };
      const toggle = (labelText, onChange) => {
        const label = document.createElement("label");
        label.className = "call-settings__toggle";
        const box = document.createElement("input");
        box.type = "checkbox";
        const name = document.createElement("span");
        name.textContent = labelText;
        const note = document.createElement("small");
        note.className = "call-settings__note";
        box.addEventListener("change", () => onChange(box.checked));
        label.append(box, name, note);
        return { label, box, note };
      };
      const video = field("Video quality", VIDEO_PRESETS, "video");
      const sound = field("Sound quality", AUDIO_PRESETS, "audio");
      const noise = toggle("Noise filter", (on) => {
        callNoisePreference.set(on);
        call.setNoiseFilter(on);
      });
      const blur = toggle("Blur background", (on) => {
        callBlurPreference.set(on);
        call.setBlur(on);
      });
      const sounds = toggle("Call sounds", (on) => {
        callSoundsPreference.set(on);
        if (on) {
          callSounds.prime();
          callSounds.play("unmute");
        }
      });
      const hint = document.createElement("small");
      hint.className = "call-settings__hint";
      hint.textContent = "Everyone in the call is sent your picture separately: higher quality uses more of your upload.";
      panel.append(title, video.label, sound.label, noise.label, blur.label, sounds.label, hint);
      panel.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;
        event.stopPropagation();
        callSettingsOpen = false;
        callFocusWanted = "settings";
        renderCall(call.state());
      });
      Object.assign(panel, { videoSelect: video.select, soundSelect: sound.select, noise, blur, sounds });
      callSettingsEl = panel;
    }
    const p3 = callSettingsEl;
    p3.videoSelect.value = state.quality.video;
    p3.soundSelect.value = state.quality.audio;
    const showToggle = (t4, available, on, busy, failed) => {
      t4.label.hidden = !available;
      t4.box.checked = on;
      t4.box.disabled = busy;
      t4.note.textContent = busy ? "Loading\u2026" : failed ? "Could not start. Try again." : "";
      t4.label.classList.toggle("call-settings__toggle--failed", Boolean(failed && !busy));
    };
    showToggle(p3.noise, state.canFilterNoise, state.noiseOn, state.noiseBusy, state.noiseFailed);
    showToggle(p3.blur, state.canBlur, state.blurOn, state.blurBusy, state.blurFailed);
    showToggle(p3.sounds, true, callSoundsPreference.get(), false, false);
    return p3;
  }
  var callChatOpen = false;
  var callChatUnread = 0;
  var callChatEl = null;
  var callChatId = () => [...channelsById.values()].find((c3) => c3.room)?.id || null;
  function sendCallChat() {
    const id = callChatId();
    const ta = callChatEl?.ta;
    const text2 = ta?.value.trim();
    if (!id || !text2 || socket.readyState !== WebSocket.OPEN) return;
    socket.send(JSON.stringify({ type: "channel_message", channelId: id, text: text2, attachments: [] }));
    ta.value = "";
  }
  function callChatPanel() {
    if (!callChatEl) {
      const panel = document.createElement("aside");
      panel.className = "call-chat";
      const head = document.createElement("div");
      head.className = "call-chat__head";
      const title = document.createElement("span");
      title.textContent = "#team";
      const close = document.createElement("button");
      close.type = "button";
      close.className = "call-chat__close";
      close.setAttribute("aria-label", "Close chat");
      close.title = "Close chat";
      close.innerHTML = callIcon("close");
      close.addEventListener("click", () => {
        callChatOpen = false;
        callFocusWanted = "chat";
        renderCall(call.state());
      });
      head.append(title, close);
      const list2 = document.createElement("div");
      list2.className = "call-chat__list";
      panel.stick = true;
      list2.addEventListener("scroll", () => {
        panel.stick = list2.scrollHeight - list2.scrollTop - list2.clientHeight < 80;
        scheduleRoomRead();
      });
      const form2 = document.createElement("form");
      form2.className = "call-chat__form";
      const ta = document.createElement("textarea");
      ta.rows = 2;
      ta.placeholder = "Message #team\u2026 (@name brings a colleague in)";
      ta.addEventListener("input", announceTyping);
      ta.addEventListener("keydown", (event) => {
        if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
          event.preventDefault();
          sendCallChat();
        }
      });
      const send = document.createElement("button");
      send.type = "submit";
      send.textContent = "Send";
      form2.append(ta, send);
      form2.addEventListener("submit", (event) => {
        event.preventDefault();
        sendCallChat();
      });
      panel.append(head, list2, form2);
      panel.list = list2;
      panel.ta = ta;
      callChatEl = panel;
    }
    const id = callChatId();
    const youId = channelsById.get(id)?.room?.you?.id || null;
    const items = (channelMessages.get(id) || []).filter((item) => !item.pending).slice(-60);
    const liveReplies = [...channelStreaming].filter(([, partial]) => partial.channelId === id && partial.text).map(([colleagueId, partial]) => ({ colleagueId, text: partial.text }));
    const permissions = [...channelPendingPermission.values()].filter((p3) => p3.channelId === id);
    R(
      m2`<${S}>
      ${items.map((item, i3) => {
        const isYou = item.senderId === "you";
        const isSystem = item.senderId === "system";
        const sender = isYou || isSystem ? null : colleaguesById.get(item.senderId) || (item.senderName ? { id: item.senderId, name: item.senderName, hasAvatar: false } : null);
        return m2`<${MessageRow}
          key=${item.roomId ?? `i${i3}`}
          role=${isYou ? "you" : isSystem ? "system" : "colleague"}
          avatarColleague=${sender}
          accent=${item.senderId.startsWith("human:") ? personColor(item.senderId) : null}
          nameTag=${item.senderName || sender?.name || null}
          item=${{ ...item, trail: void 0 }}
          toolText=${item.text}
          onToggle=${() => {
        }}
          onToggleTrailEntry=${() => {
        }}
          roomYouId=${youId}
          receipt=${receiptLine(item)}
        />`;
      })}
      ${liveReplies.map(({ colleagueId, text: text2 }) => m2`<${StreamingRow}
        key=${`live-${colleagueId}`}
        role="colleague"
        colleague=${colleaguesById.get(colleagueId)}
        nameTag=${colleaguesById.get(colleagueId)?.name || colleagueId}
        text=${text2}
      />`)}
      ${typingLine(roomTypingNames(id)) ? m2`<div class="typing-indicator" role="status">${typingLine(roomTypingNames(id))}</div>` : null}
      ${permissions.map((permission) => m2`<${PermissionCard}
        key=${channelKey(permission.colleagueId, permission.channelId)}
        permission=${permission}
        colleagueId=${permission.colleagueId}
        isChannel=${true}
      />`)}
    <//>`,
      callChatEl.list
    );
    if (callChatEl.stick) callChatEl.list.scrollTop = callChatEl.list.scrollHeight;
    scheduleRoomRead();
    return callChatEl;
  }
  function callChatWaitsForYou() {
    const id = callChatId();
    return [...channelPendingPermission.values()].some((p3) => p3.channelId === id);
  }
  function refreshCallChat() {
    if (callChatOpen && callChatEl?.isConnected && callChatId()) callChatPanel();
  }
  function renderCall(state) {
    if (activeChannelId && channelsById.get(activeChannelId)?.room) renderPaneHeader();
    callOverlayEl.hidden = !state.joined;
    if (!state.joined) {
      callPipWindow?.close();
      callPipWindow = null;
      callPopWindow?.close();
      callPopWindow = null;
      callPopRoot = null;
      callChatOpen = false;
      callChatUnread = 0;
      callOverlayEl.innerHTML = "";
      callVideos.clear();
      return;
    }
    const wanted = /* @__PURE__ */ new Set([
      "local",
      ...state.screen ? ["local:screen"] : [],
      ...state.peers.flatMap((p3) => p3.screenStream ? [p3.key, `${p3.key}:screen`] : [p3.key])
    ]);
    for (const k3 of [...callVideos.keys()]) if (!wanted.has(k3)) callVideos.delete(k3);
    if (callSpotlight && !wanted.has(callSpotlight)) callSpotlight = null;
    const tiles = /* @__PURE__ */ new Map();
    for (const peer of state.peers) {
      const name = roomMemberName(peer.member);
      const screenInCamera = peer.sharing && !peer.screenStream;
      const tile = callTile(peer.key, peer.stream, screenInCamera ? `${name} (screen)` : name, { screen: screenInCamera });
      tile.classList.toggle("call-tile--paused", peer.paused);
      tile.dataset.initial = name.slice(0, 1).toUpperCase();
      tile.dataset.pausedText = `${name} is away, video paused`;
      tiles.set(peer.key, tile);
      if (peer.screenStream) {
        tiles.set(`${peer.key}:screen`, callTile(`${peer.key}:screen`, peer.screenStream, `${name} (screen)`, { muted: true, screen: true }));
      }
    }
    tiles.set("local", callTile("local", state.local, "You", { mirrored: true, muted: true }));
    if (state.screen) tiles.set("local:screen", callTile("local:screen", state.screen, "Your screen", { muted: true, screen: true }));
    for (const [key, tile] of tiles) {
      tile.onclick = () => {
        callSpotlight = callSpotlight === key ? null : key;
        renderCall(call.state());
      };
    }
    const sharing = state.peers.find((p3) => p3.sharing);
    const big = callSpotlight || (sharing ? screenTileKey(sharing) : null);
    const focusKey = callFocusWanted || focusedCallControl();
    callFocusWanted = null;
    const leave = async () => {
      if (transcriber.state().running) await finishTranscript();
      callMinimized = false;
      callPipWindow?.close();
      callPopWindow?.close();
      call.leave();
    };
    const micControl = (iconOnly = false) => callControl({
      key: "mic",
      icon: state.micOn ? "mic" : "micOff",
      label: state.micOn ? "Mute" : "Unmute",
      tone: state.micOn ? "" : "muted",
      onClick: () => call.toggleMic(),
      iconOnly
    });
    const camControl = (iconOnly = false) => callControl({
      key: "cam",
      icon: state.camOn ? "cam" : "camOff",
      label: state.camOn ? "Camera off" : "Camera on",
      caption: state.camOn ? "Stop video" : "Start video",
      tone: state.camOn ? "" : "muted",
      onClick: () => call.toggleCam(),
      iconOnly
    });
    const leaveControl = (iconOnly = false) => callControl({
      key: "leave",
      icon: "leave",
      label: "Leave",
      tone: "leave",
      onClick: leave,
      iconOnly
    });
    const ts = transcriber.state();
    if (ts.running) {
      transcriber.sync([
        { key: "local", stream: state.local, name: roomMemberName(state.me) },
        ...state.peers.map((p3) => ({ key: p3.key, stream: p3.stream, name: roomMemberName(p3.member) }))
      ]);
    }
    const mainKey = big || state.peers[0]?.key || "local";
    if (callPipWindow) {
      const bar = document.createElement("div");
      bar.className = "call-mini__bar";
      bar.append(
        callControl({ key: "back", icon: "back", label: "Back to the page", onClick: () => callPipWindow?.close(), iconOnly: true }),
        micControl(true),
        camControl(true),
        leaveControl(true)
      );
      callPipWindow.document.body.replaceChildren(compactCallStage(tiles, mainKey, () => {
      }), bar);
      callOverlayEl.hidden = true;
      callOverlayEl.replaceChildren();
      restoreCallControlFocus(callPipWindow.document.body, focusKey);
      resumeCallVideos(tiles);
      return;
    }
    const inPop = Boolean(callPopWindow && !callPopWindow.closed && callPopRoot);
    callOverlayEl.classList.toggle("call-overlay--mini", callMinimized && !inPop);
    if (callMinimized && !inPop) {
      const expand = () => {
        callMinimized = false;
        callFocusWanted = "minimize";
        renderCall(call.state());
      };
      const bar = document.createElement("div");
      bar.className = "call-mini__bar";
      bar.append(
        callControl({ key: "expand", icon: "expand", label: "Expand the call", onClick: expand, iconOnly: true }),
        micControl(true),
        leaveControl(true)
      );
      callOverlayEl.replaceChildren(compactCallStage(tiles, mainKey, expand), bar);
      restoreCallControlFocus(callOverlayEl, focusKey);
      resumeCallVideos(tiles);
      return;
    }
    const stage = document.createElement("div");
    if (big && tiles.has(big)) {
      stage.className = "call-stage call-stage--spotlight";
      const main = document.createElement("div");
      main.className = "call-stage__main";
      main.appendChild(tiles.get(big));
      const strip = document.createElement("div");
      strip.className = "call-stage__strip";
      for (const [key, tile] of tiles) if (key !== big) strip.appendChild(tile);
      stage.append(main, strip);
    } else {
      stage.className = `call-grid call-grid--${Math.min(tiles.size, 4)}`;
      for (const tile of tiles.values()) stage.appendChild(tile);
    }
    const topbar = document.createElement("div");
    topbar.className = "call-topbar";
    const pipVideo = pictureInPictureVideo();
    const pipAvailable = Boolean(window.documentPictureInPicture) || Boolean(pipVideo && (document.pictureInPictureEnabled || pipVideo.webkitSupportsPresentationMode?.("picture-in-picture")));
    const spacer = document.createElement("span");
    spacer.className = "call-topbar__spacer";
    const writing = transcriber.state().running ? "this device" : state.transcribedBy.map(roomMemberName).join(", ");
    const writingPaused = transcriber.state().running ? transcriber.state().paused : state.transcriptPaused;
    let recordingBadge = null;
    if (writing) {
      recordingBadge = document.createElement("span");
      recordingBadge.className = "call-topbar__badge";
      recordingBadge.setAttribute("role", "status");
      recordingBadge.textContent = `Transcript ${transcriber.state().finishing ? "finishing" : writingPaused ? "paused" : "running"} (${writing})`;
    }
    if (inPop) {
      topbar.append(callControl({ key: "back", icon: "back", label: "Back to the page", caption: "Back to page", onClick: () => callPopWindow?.close() }), ...recordingBadge ? [recordingBadge] : []);
    } else {
      topbar.append(
        callControl({ key: "minimize", icon: "minimize", label: "Minimize", onClick: () => {
          callMinimized = true;
          callFocusWanted = "expand";
          renderCall(call.state());
        } }),
        ...recordingBadge ? [recordingBadge] : [],
        spacer,
        callControl({ key: "popout", icon: "popout", label: "Pop out", onClick: () => openCallPopout() }),
        ...pipAvailable ? [callControl({ key: "pip", icon: "pip", label: "Small window", onClick: () => openCallWindow() })] : []
      );
    }
    const group = (...items) => {
      const g2 = document.createElement("div");
      g2.className = "call-controls__group";
      g2.append(...items.filter(Boolean));
      return g2;
    };
    const canTranscribe = !/iPhone|iPad|Android/.test(navigator.userAgent);
    const transcriptControl = canTranscribe && (ts.running || !state.transcribedBy.length) ? callControl({
      key: "transcript",
      icon: "transcript",
      label: ts.finishing ? "Finishing the transcript" : ts.running ? "Stop transcript" : ts.progress != null ? `Loading model ${ts.progress}%` : "Transcribe",
      caption: ts.finishing ? "Finishing\u2026" : ts.running ? "Stop transcript" : ts.progress != null ? `Loading ${ts.progress}%` : "Transcribe",
      tone: ts.finishing ? "on busy" : ts.running ? "on" : "",
      disabled: ts.finishing,
      onClick: () => toggleTranscript()
    }) : null;
    const pauseControl = canTranscribe && ts.running && !ts.finishing ? callControl({
      key: "transcript-pause",
      icon: ts.paused ? "resume" : "pause",
      label: ts.paused ? "Resume transcript" : "Pause transcript",
      caption: ts.paused ? "Resume" : "Pause",
      tone: ts.paused ? "on" : "",
      onClick: () => togglePauseTranscript()
    }) : null;
    const shareControl = state.canShareScreen ? callControl({
      key: "share",
      icon: "share",
      label: state.screen ? "Stop sharing" : "Share screen",
      caption: state.screen ? "Stop sharing" : "Share",
      tone: state.screen ? "on" : "",
      onClick: () => (state.screen ? call.stopScreen() : call.shareScreen()).catch(() => {
      })
    }) : null;
    let chatControl = null;
    if (callChatId()) {
      const waits = callChatWaitsForYou();
      const addressed = unreadMentionCount() > 0;
      chatControl = callControl({
        key: "chat",
        icon: "chat",
        label: callChatOpen ? "Hide chat" : `Chat${callChatUnread ? ` (${callChatUnread} new)` : ""}${addressed ? ", a message is addressed to you" : ""}${waits ? ", needs you" : ""}`,
        caption: "Chat",
        tone: [callChatOpen ? "on" : "", waits ? "attention" : ""].join(" "),
        onClick: () => {
          callChatOpen = !callChatOpen;
          if (callChatOpen) callChatUnread = 0;
          renderCall(call.state());
        }
      });
      const iconBox = chatControl.querySelector(".call-control__icon");
      if (callChatUnread && !callChatOpen) {
        const count = document.createElement("span");
        count.className = "call-control__badge";
        count.textContent = callChatUnread > 99 ? "99+" : String(callChatUnread);
        iconBox.appendChild(count);
      }
      if ((waits || addressed) && !callChatOpen) {
        const caption = chatControl.querySelector(".call-control__label");
        caption.textContent = waits ? "needs you" : "@ you";
        caption.classList.add("call-control__label--flag");
      }
    }
    const settingsFailed = state.canFilterNoise && state.noiseFailed && !state.noiseBusy || state.canBlur && state.blurFailed && !state.blurBusy;
    const settingsControl = callControl({
      key: "settings",
      icon: "settings",
      label: settingsFailed ? "Settings, a filter could not start" : "Settings",
      caption: "Settings",
      tone: [callSettingsOpen ? "on" : "", settingsFailed ? "warn" : ""].join(" "),
      onClick: () => {
        callSettingsOpen = !callSettingsOpen;
        renderCall(call.state());
      }
    });
    settingsControl.setAttribute("aria-expanded", String(callSettingsOpen));
    settingsControl.setAttribute("aria-controls", "call-settings");
    const controls = document.createElement("div");
    controls.className = "call-controls";
    controls.append(
      group(micControl(), camControl(), shareControl, transcriptControl, pauseControl),
      group(chatControl, settingsControl),
      group(leaveControl())
    );
    const status = document.createElement("p");
    status.className = "call-status";
    const others = state.transcribedBy.map(roomMemberName);
    status.textContent = [
      state.peers.length ? "" : "Waiting for the others to join\u2026",
      big ? "Tap the big picture to go back to all." : state.peers.length ? "Tap a picture to make it big." : "",
      ts.finishing ? `Finishing the transcript: writing down what was said last${ts.queued ? ` (${ts.queued} ${ts.queued === 1 ? "piece" : "pieces"} left${ts.backlogSeconds >= 60 ? `, about ${Math.round(ts.backlogSeconds / 60)} min of speech` : ""}; keep this page open)` : ""}. It is posted to #team when done.` : "",
      ts.running && !ts.finishing && ts.paused ? `Transcription paused on this device (${ts.lines} lines so far). Nothing is written down until you resume it.` : "",
      ts.running && !ts.finishing && !ts.paused ? `Transcription running on this device (${ts.model}, ${ts.device}, ${ts.lines} lines${ts.queued ? `, ${ts.queued} waiting` : ""}). Say "Hey <name>" and a request to ask a colleague in #team.` : "",
      ts.running && !ts.finishing && !ts.paused && ts.backlogSeconds >= 60 ? `The transcription is falling behind: about ${Math.round(ts.backlogSeconds / 60)} min of speech is still waiting. Ending the call will wait until it has caught up.` : "",
      ts.running && !ts.finishing && !ts.paused && lastHeard ? `Heard: ${lastHeard.speaker}: ${lastHeard.text.length > 90 ? `${lastHeard.text.slice(0, 90)}\u2026` : lastHeard.text}` : "",
      wakeListener.active() ? `${wakeListener.active().colleague.name} is listening to ${wakeListener.active().speaker}. Say "${wakeListener.active().colleague.name} Ende" to send, "${wakeListener.active().colleague.name} abbrechen" to drop it.` : "",
      others.length ? `Transcription ${state.transcriptPaused ? "paused" : "running"} (${others.join(", ")}).` : "",
      callPopupBlocked ? "The browser blocked the new window. Allow pop-ups for this page and try again." : ""
    ].filter(Boolean).join(" ");
    const layout = document.createElement("div");
    layout.className = "call-layout";
    const column = document.createElement("div");
    column.className = "call-main";
    column.append(topbar, stage, status, ...callSettingsOpen ? [callSettingsPanel(state)] : [], controls);
    layout.append(column);
    let panel = null;
    let hadFocus = false;
    let selection = [0, 0];
    if (callChatOpen && callChatId()) {
      panel = callChatPanel();
      hadFocus = panel.ta.isConnected && panel.ta.getRootNode().activeElement === panel.ta;
      selection = [panel.ta.selectionStart, panel.ta.selectionEnd];
      layout.append(panel);
    }
    const settingsField = callSettingsOpen && callSettingsEl?.contains(callSettingsEl.getRootNode().activeElement) ? callSettingsEl.getRootNode().activeElement : null;
    const root = inPop ? callPopRoot : callOverlayEl;
    if (inPop) {
      callPopRoot.replaceChildren(layout);
      callOverlayEl.hidden = true;
      callOverlayEl.replaceChildren();
    } else {
      callOverlayEl.replaceChildren(layout);
    }
    if (panel) {
      if (panel.stick) panel.list.scrollTop = panel.list.scrollHeight;
      if (hadFocus) {
        panel.ta.focus();
        panel.ta.setSelectionRange(selection[0], selection[1]);
      }
    }
    if (settingsField?.isConnected) settingsField.focus();
    else if (!hadFocus) restoreCallControlFocus(root, focusKey);
    resumeCallVideos(tiles);
  }
  var artifactViewerEl = document.createElement("div");
  artifactViewerEl.id = "artifact-viewer";
  artifactViewerEl.hidden = true;
  document.body.appendChild(artifactViewerEl);
  var mermaidLoading = null;
  function loadMermaid() {
    if (globalThis.hireJunoMermaid) return Promise.resolve(globalThis.hireJunoMermaid);
    if (!mermaidLoading) {
      mermaidLoading = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "mermaid.js";
        script.onload = () => globalThis.hireJunoMermaid ? resolve(globalThis.hireJunoMermaid) : reject(new Error("mermaid missing"));
        script.onerror = () => {
          mermaidLoading = null;
          script.remove();
          reject(new Error("mermaid not loaded"));
        };
        document.head.appendChild(script);
      });
    }
    return mermaidLoading;
  }
  var diagramSvgs = /* @__PURE__ */ new Map();
  var diagramCount = 0;
  var drawingDiagrams = false;
  function diagramTheme() {
    const set = document.documentElement.dataset.theme;
    const dark = set ? set === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    return dark ? "dark" : "default";
  }
  async function drawDiagrams() {
    if (drawingDiagrams) return;
    const pending = () => [...document.querySelectorAll('.diagram[data-diagram="mermaid"]:not([data-drawn])')].filter((b2) => !b2.closest(".message--streaming"));
    if (!pending().length) return;
    drawingDiagrams = true;
    try {
      let mermaid;
      try {
        mermaid = await loadMermaid();
      } catch {
        return;
      }
      let blocks;
      while ((blocks = pending()).length) {
        for (const block2 of blocks) {
          block2.dataset.drawn = "pending";
          const source = block2.querySelector(".diagram__source code")?.textContent || "";
          const theme = diagramTheme();
          const key = `${theme}
${source}`;
          if (!diagramSvgs.has(key)) {
            const id = `hj-diagram-${++diagramCount}`;
            try {
              mermaid.initialize({ startOnLoad: false, securityLevel: "strict", theme });
              diagramSvgs.set(key, (await mermaid.render(id, source)).svg);
            } catch {
              diagramSvgs.set(key, null);
            }
            document.getElementById(id)?.remove();
            document.getElementById(`d${id}`)?.remove();
          }
          const svg = diagramSvgs.get(key);
          if (!block2.isConnected) continue;
          if (svg) {
            block2.querySelector(".diagram__canvas").innerHTML = svg;
            block2.dataset.drawn = "done";
          } else {
            block2.dataset.drawn = "failed";
          }
        }
      }
    } finally {
      drawingDiagrams = false;
    }
  }
  function redrawDiagrams() {
    for (const block2 of document.querySelectorAll(".diagram[data-drawn]")) {
      delete block2.dataset.drawn;
      block2.querySelector(".diagram__canvas").innerHTML = "";
    }
    drawDiagrams();
  }
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", redrawDiagrams);
  {
    let queued = false;
    const queueDraw = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        drawDiagrams();
      });
    };
    const watch = new MutationObserver(queueDraw);
    watch.observe(messagesEl, { childList: true, subtree: true });
    watch.observe(artifactViewerEl, { childList: true, subtree: true });
  }
  document.addEventListener("click", (event) => {
    const toggle = event.target.closest?.(".diagram__toggle");
    if (!toggle) return;
    const block2 = toggle.closest(".diagram");
    const open = block2.classList.toggle("diagram--show-code");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "Hide code" : "Code";
  });
  async function openArtifact(id) {
    artifactViewerEl.hidden = false;
    artifactViewerEl.dataset.artifactId = String(id);
    artifactViewerEl.innerHTML = '<div class="artifact-viewer__panel"><p>Loading\u2026</p></div>';
    let artifact = null;
    try {
      const res = await fetch(`api/room-artifact?id=${encodeURIComponent(id)}`);
      artifact = res.ok ? await res.json() : null;
    } catch {
      artifact = null;
    }
    const panel = document.createElement("div");
    panel.className = "artifact-viewer__panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    const header = document.createElement("div");
    header.className = "artifact-viewer__header";
    const title = document.createElement("h2");
    title.textContent = artifact?.title || "Not available";
    const copy = document.createElement("button");
    copy.type = "button";
    copy.textContent = "Copy";
    copy.addEventListener("click", (event) => copyWithFeedback(artifact?.content || "", event.currentTarget));
    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "Close";
    close.addEventListener("click", closeArtifact);
    header.append(title, ...artifact ? [copy] : [], close);
    const body = document.createElement("div");
    body.className = "artifact-viewer__body";
    body.innerHTML = artifact ? renderMarkdown(artifact.content) : "<p>This document could not be loaded.</p>";
    panel.append(header, body);
    artifactViewerEl.replaceChildren(panel);
    close.focus();
  }
  var personName = "";
  var githubProfile = { account: null, lists: null, loading: false, error: null };
  function profileDisplayName() {
    const room = [...channelsById.values()].find((c3) => c3.room)?.room;
    return (personName || room?.you?.name || roomSelfName || "You").replace(/\s*\(.*\)\s*$/, "") || "You";
  }
  async function loadGithubProfile() {
    githubProfile.loading = true;
    try {
      githubProfile.account = await fetch("api/github-account").then((r3) => r3.json());
      githubProfile.lists = githubProfile.account.login ? await fetch("api/github-assigned").then((r3) => r3.json()) : null;
      githubProfile.error = githubProfile.lists?.error || null;
    } catch {
      githubProfile.error = "failed";
    } finally {
      githubProfile.loading = false;
      renderSidebar();
      if (artifactViewerEl.dataset.view === "profile") renderProfileView();
    }
  }
  setInterval(() => {
    if (document.visibilityState === "visible") loadGithubProfile();
  }, 5 * 60 * 1e3);
  function openProfileView() {
    artifactViewerEl.hidden = false;
    artifactViewerEl.dataset.view = "profile";
    renderProfileView();
    artifactViewerEl.querySelector(".artifact-viewer__header button")?.focus();
    loadGithubProfile();
  }
  function GithubItemRow({ item }) {
    return m2`<li><a class=${`profile-item gh-tone--${item.state === "open" ? "open" : item.state === "draft" ? "muted" : item.state}`} href=${item.url} target="_blank" rel="noopener noreferrer">
    <${GithubKindIcon} kind=${item.kind} />
    <span class="profile-item__main">
      <span class="profile-item__title">${item.title}</span>
      <span class="profile-item__meta">${item.owner}/${item.repo} #${item.number}${item.state === "draft" ? " \xB7 Draft" : ""}${item.updatedAt ? ` \xB7 updated ${relativeTime(item.updatedAt)}` : ""}</span>
    </span>
  </a></li>`;
  }
  function GithubList({ title, items, empty }) {
    return m2`<section class="profile-list">
    <h3>${title} <span class="profile-list__count">${items ? items.length : ""}</span></h3>
    ${!items ? m2`<p class="profile-note">Loading…</p>` : items.length ? m2`<ul>${items.map((item) => m2`<${GithubItemRow} key=${item.url} item=${item} />`)}</ul>` : m2`<p class="profile-note">${empty}</p>`}
  </section>`;
  }
  function ProfileGithubAccount({ account }) {
    const [error2, setError] = d2(null);
    if (!account) return m2`<p class="profile-note">Loading…</p>`;
    const submit = (event, type, field) => {
      event.preventDefault();
      const value = event.currentTarget.elements[field].value.trim();
      if (!value) return;
      setError(null);
      socket.send(JSON.stringify({ type, [field]: value }));
      event.currentTarget.reset();
    };
    githubAccountError = setError;
    const status = account.token ? m2`Your own token, signed in as <strong>@${account.login}</strong>. What you do on GitHub from here shows as you.` : account.login ? m2`GitHub name <strong>@${account.login}</strong>${account.source === "sign-in" ? " (from your sign-in)" : account.source === "gh" ? " (as GitHub is signed in on this server)" : ""}. Without your own token the chat acts on GitHub with this server's GitHub account.` : m2`No GitHub account yet. Enter your GitHub name to see what is assigned to you${account.canSetToken ? ", or add your own token" : ""}.`;
    return m2`<section class="profile-github">
    <h3>GitHub</h3>
    <p class="profile-note">${status}</p>
    ${!account.token && account.source !== "gh" && account.source !== "sign-in" ? m2`<form class="profile-form" onSubmit=${(e3) => submit(e3, "set_github_login", "login")}>
          <input name="login" type="text" autocomplete="username" spellcheck="false" placeholder="GitHub name" aria-label="GitHub name" />
          <button type="submit">Save</button>
        </form>` : null}
    ${account.canSetToken ? m2`<form class="profile-form" autocomplete="off" onSubmit=${(e3) => submit(e3, "set_github_token", "token")}>
          <input name="token" type="password" autocomplete="off" spellcheck="false" placeholder=${account.token ? "Replace your token" : "Paste your GitHub token"} aria-label="GitHub token" />
          <button type="submit">${account.token ? "Replace" : "Save"}</button>
        </form>
        ${account.token ? m2`<button type="button" class="profile-remove" onClick=${() => socket.send(JSON.stringify({ type: "remove_github_token" }))}>Remove token</button>` : null}
        <p class="profile-note profile-note--small">A fine-grained token from GitHub (Settings → Developer settings → Fine-grained tokens), limited to the repositories you work in, with read and write access to Issues and Pull requests (and Projects, to move cards on a board). It is kept in your account on this server only and used only for what you do in this chat.</p>` : null}
    ${error2 ? m2`<p class="profile-error" role="alert">${error2}</p>` : null}
  </section>`;
  }
  var githubAccountError = null;
  function renderProfileView() {
    let panel = artifactViewerEl.querySelector(".artifact-viewer__panel--profile");
    if (!panel) {
      panel = document.createElement("div");
      panel.className = "artifact-viewer__panel artifact-viewer__panel--profile";
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-modal", "true");
      panel.setAttribute("aria-label", "Profile");
      artifactViewerEl.replaceChildren(panel);
    }
    const { account, lists, error: error2 } = githubProfile;
    R(m2`
    <div class="artifact-viewer__header">
      <h2>${profileDisplayName()}</h2>
      <button type="button" onClick=${closeArtifact}>Close</button>
    </div>
    <div class="artifact-viewer__body profile-body">
      <${ProfileGithubAccount} account=${account} />
      ${account?.login ? m2`
            ${error2 ? m2`<p class="profile-error" role="alert">${error2 === "unavailable" ? "GitHub needs the GitHub CLI (gh) on this server." : "Could not load from GitHub just now."}</p>` : null}
            <${GithubList} title="Issues assigned to you" items=${lists?.issues} empty="No open issues assigned to you." />
            <${GithubList} title="Pull requests assigned to you" items=${lists?.pulls} empty="No open pull requests assigned to you." />
            <${GithubList} title="Waiting for your review" items=${lists?.reviews} empty="No pull requests waiting for your review." />
            <button type="button" class="profile-refresh" onClick=${() => {
      githubProfile.lists = null;
      renderProfileView();
      loadGithubProfile();
    }}>Refresh</button>
          ` : null}
    </div>
  `, panel);
  }
  var mediaScope = null;
  var mediaData = null;
  var mediaTab = "pictures";
  async function openMediaView(scope) {
    mediaScope = scope;
    mediaData = null;
    mediaTab = "pictures";
    artifactViewerEl.hidden = false;
    artifactViewerEl.dataset.view = "media";
    renderMediaView();
    artifactViewerEl.querySelector(".artifact-viewer__header button")?.focus();
    const q2 = scope.all ? "all=1" : scope.channelId ? `channelId=${encodeURIComponent(scope.channelId)}` : `colleagueId=${encodeURIComponent(scope.colleagueId)}${scope.sessionId && scope.sessionId !== NEW_SESSION ? `&sessionId=${encodeURIComponent(scope.sessionId)}` : ""}`;
    try {
      const data = await fetch(`api/media?${q2}`).then((r3) => r3.json());
      if (mediaScope !== scope) return;
      mediaData = data;
    } catch {
      if (mediaScope !== scope) return;
      mediaData = { error: true, pictures: [], links: [], docs: [] };
    }
    if (artifactViewerEl.dataset.view === "media") renderMediaView();
  }
  function MediaOrigin({ item }) {
    const parts = [mediaScope?.all ? item.where : "", item.who, item.createdAt ? formatMessageTime(item.createdAt) : ""].filter(Boolean);
    return m2`<span class="media-origin">${parts.join(" \xB7 ")}</span>`;
  }
  function linkLabel(url) {
    const gh = githubRef(url);
    if (gh) return { title: `${gh.owner}/${gh.repo} #${gh.number}`, kind: gh.kind === "pull" ? "Pull request" : "Issue" };
    if (youtubeVideos(url).length) return { title: url.replace(/^https?:\/\//, ""), kind: "YouTube" };
    try {
      const u3 = new URL(url);
      return { title: `${u3.hostname.replace(/^www\./, "")}${u3.pathname === "/" ? "" : u3.pathname}`, kind: "" };
    } catch {
      return { title: url, kind: "" };
    }
  }
  function renderMediaView() {
    let panel = artifactViewerEl.querySelector(".artifact-viewer__panel--media");
    if (!panel) {
      panel = document.createElement("div");
      panel.className = "artifact-viewer__panel artifact-viewer__panel--media";
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-modal", "true");
      artifactViewerEl.replaceChildren(panel);
    }
    const scope = mediaScope || {};
    const title = scope.all ? "Shared media, all chats" : scope.channelId ? `Shared in #${channelsById.get(scope.channelId)?.name || "channel"}` : `Shared with ${colleaguesById.get(scope.colleagueId)?.name || "her"}`;
    panel.setAttribute("aria-label", title);
    const data = mediaData;
    const tabs = [
      ["pictures", "Pictures", data?.pictures?.length],
      ["links", "Links", data?.links?.length],
      ["docs", "Documents", data?.docs?.length]
    ];
    const pick = (name) => {
      mediaTab = name;
      renderMediaView();
    };
    let body;
    if (!data) body = m2`<p class="profile-note">Loading…</p>`;
    else if (data.error) body = m2`<p class="profile-error" role="alert">Could not load what was shared.</p>`;
    else if (mediaTab === "pictures") {
      body = data.pictures.length ? m2`<ul class="media-grid">${data.pictures.map((p3) => m2`<li key=${p3.url}>
          <button type="button" class="media-thumb" aria-label=${`${p3.name}${p3.who ? `, from ${p3.who}` : ""}`} onClick=${(e3) => openImageLightbox(e3.currentTarget.querySelector("img"))}>
            <img src=${p3.url} alt=${p3.name} loading="lazy" />
          </button>
          <${MediaOrigin} item=${p3} />
        </li>`)}</ul>` : m2`<p class="profile-note">No pictures shared yet.</p>`;
    } else if (mediaTab === "links") {
      body = data.links.length ? m2`<ul class="media-list">${data.links.map((l3) => {
        const label = linkLabel(l3.url);
        return m2`<li key=${l3.url}><a class="media-link" href=${l3.url} target="_blank" rel="noopener noreferrer">
            <span class="media-link__title">${label.kind ? m2`<span class="media-link__kind">${label.kind}</span> ` : null}${label.title}</span>
            <${MediaOrigin} item=${l3} />
          </a></li>`;
      })}</ul>` : m2`<p class="profile-note">No links shared yet.</p>`;
    } else {
      body = data.docs.length ? m2`<ul class="media-list">${data.docs.map((d3) => m2`<li key=${d3.id}><button type="button" class="media-link" onClick=${() => openArtifact(d3.id)}>
          <span class="media-link__title"><span class="media-link__kind">${d3.kind === "transcript" ? "Transcript" : "Document"}</span> ${d3.title}</span>
          <${MediaOrigin} item=${d3} />
        </button></li>`)}</ul>` : m2`<p class="profile-note">No documents yet. Call transcripts and documents from the team room show here.</p>`;
    }
    R(m2`
    <div class="artifact-viewer__header">
      <h2>${title}</h2>
      <button type="button" onClick=${closeArtifact}>Close</button>
    </div>
    <div class="media-tabs" role="tablist">
      ${tabs.map(([name, label, count]) => m2`<button type="button" role="tab" class="media-tab" aria-selected=${mediaTab === name ? "true" : "false"} onClick=${() => pick(name)}>${label}${count ? m2` <span class="profile-list__count">${count}</span>` : null}</button>`)}
    </div>
    <div class="artifact-viewer__body media-body">${body}</div>
  `, panel);
  }
  function closeArtifact() {
    artifactViewerEl.hidden = true;
    artifactViewerEl.innerHTML = "";
    delete artifactViewerEl.dataset.view;
    delete artifactViewerEl.dataset.artifactId;
  }
  artifactViewerEl.addEventListener("click", (event) => {
    if (event.target === artifactViewerEl) closeArtifact();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !artifactViewerEl.hidden) closeArtifact();
  });
  var lastHeard = null;
  var wakeListener = createWakeListener({ colleagues: () => colleaguesList });
  function askColleagueFromCall({ speaker, colleague, request }) {
    if (socket.readyState !== WebSocket.OPEN) return;
    socket.send(JSON.stringify({
      type: "channel_message",
      channelId: "team-room",
      text: `${speaker} (in the call): @${colleague.id} ${request}`,
      attachments: [],
      callContext: transcriber.recent(3 * 60 * 1e3)
    }));
  }
  var transcriber = createTranscriber({
    onChange: () => renderCall(call.state()),
    onLine: (line) => {
      lastHeard = line;
      saveTranscriptBackup(transcriber.snapshot());
      const event = wakeListener.feed(line);
      if (event?.kind === "ask") askColleagueFromCall(event);
      if (event) {
        renderCall(call.state());
        if (event.kind === "listening") setTimeout(() => renderCall(call.state()), 5 * 60 * 1e3 + 1e3);
      }
    }
  });
  var transcriptChannelId = null;
  var awaitingTranscriptEcho = null;
  async function toggleTranscript() {
    if (transcriber.state().finishing) return;
    if (transcriber.state().running) {
      await finishTranscript();
      return;
    }
    if (transcriber.state().progress != null) return;
    transcriptChannelId = activeChannelId;
    try {
      await transcriber.start();
    } catch (err) {
      window.alert(`Could not start the transcription: ${err.message}`);
      renderCall(call.state());
      return;
    }
    call.announceTranscribing(true);
    callSounds.play("transcriptOn");
    renderCall(call.state());
  }
  (function offerLostTranscript(tries = 0) {
    const backup = loadTranscriptBackup();
    if (!backup || transcriber.state().running) return;
    if (socket.readyState !== WebSocket.OPEN) {
      if (tries < 20) setTimeout(() => offerLostTranscript(tries + 1), 3e3);
      return;
    }
    const { title, content } = transcriptArtifact(backup);
    if (!backup.lines.length) {
      clearTranscriptBackup();
      return;
    }
    if (window.confirm(`The page closed during a call; its transcript was saved on this device.

${title} (${backup.lines.length} lines)

Post it to #team now? Cancel keeps it for the next time.`)) {
      socket.send(JSON.stringify({ type: "room_artifact", kind: "transcript", title: `${title} (recovered)`, content }));
      awaitingTranscriptEcho = `${title} (recovered)`;
    }
  })();
  function togglePauseTranscript() {
    const ts = transcriber.state();
    if (!ts.running || ts.finishing) return;
    if (ts.paused) transcriber.resume();
    else transcriber.pause();
    const paused = transcriber.state().paused;
    call.announceTranscribing(true, paused);
    callSounds.play(paused ? "transcriptOff" : "transcriptOn");
    renderCall(call.state());
  }
  async function finishTranscript() {
    call.announceTranscribing(false);
    callSounds.play("transcriptOff");
    const result = await transcriber.stop();
    if (!result) return;
    const { title, content } = transcriptArtifact(result);
    socket.send(JSON.stringify({ type: "room_artifact", kind: "transcript", title, content }));
    awaitingTranscriptEcho = title;
  }
  var canBlurBackground = typeof WebAssembly === "object" && typeof Worker === "function" && typeof HTMLCanvasElement.prototype.captureStream === "function";
  var backgroundBlurModule = null;
  async function loadBackgroundBlur(track) {
    backgroundBlurModule ||= import(new URL("./background-blur.js", document.baseURI).href);
    try {
      return (await backgroundBlurModule).startBlur(track, document.baseURI);
    } catch (err) {
      backgroundBlurModule = null;
      throw err;
    }
  }
  var callBlurPreference = {
    get() {
      try {
        return localStorage.getItem("callBlur") === "1";
      } catch {
        return false;
      }
    },
    set(on) {
      try {
        localStorage.setItem("callBlur", on ? "1" : "0");
      } catch {
      }
    }
  };
  var canFilterNoise = typeof WebAssembly === "object" && typeof AudioWorkletNode === "function" && typeof AudioContext === "function";
  var noiseFilterModule = null;
  async function loadNoiseFilter(track) {
    noiseFilterModule ||= import(new URL("./noise-suppression.js", document.baseURI).href);
    try {
      return (await noiseFilterModule).startNoiseSuppression(track, document.baseURI);
    } catch (err) {
      noiseFilterModule = null;
      throw err;
    }
  }
  var onPhone = /iPhone|iPad|Android/.test(navigator.userAgent);
  var callNoisePreference = {
    get() {
      try {
        const stored = localStorage.getItem("callNoise");
        return stored === null ? !onPhone : stored !== "0";
      } catch {
        return !onPhone;
      }
    },
    set(on) {
      try {
        localStorage.setItem("callNoise", on ? "1" : "0");
      } catch {
      }
    }
  };
  var callSoundsPreference = {
    get() {
      try {
        return localStorage.getItem("callSounds") !== "0";
      } catch {
        return true;
      }
    },
    set(on) {
      try {
        localStorage.setItem("callSounds", on ? "1" : "0");
      } catch {
      }
    }
  };
  var callSounds = createCallSounds({ enabled: () => callSoundsPreference.get() });
  var CALL_SOUND_FOR = { joined: "start", left: "end", "peer-joined": "peerJoin", "peer-left": "peerLeave" };
  var callQualityPreference = {
    get() {
      try {
        return cleanQuality(JSON.parse(localStorage.getItem("callQuality")), onPhone);
      } catch {
        return cleanQuality(null, onPhone);
      }
    },
    set(quality) {
      try {
        localStorage.setItem("callQuality", JSON.stringify(quality));
      } catch {
      }
    }
  };
  var call = createCallController({
    quality: callQualityPreference.get(),
    sendSignal: (to, data) => {
      if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify({ type: "call_signal", to, data }));
    },
    fetchIce: () => fetch("api/ice").then((r3) => r3.json()),
    onChange: renderCall,
    onEvent: (name, detail) => {
      const sound = name === "mic" ? detail.on ? "unmute" : "mute" : name === "transcribing" ? detail.on ? "transcriptOn" : "transcriptOff" : CALL_SOUND_FOR[name];
      if (sound) callSounds.play(sound);
    },
    loadBlur: canBlurBackground ? loadBackgroundBlur : void 0,
    loadNoise: canFilterNoise ? loadNoiseFilter : void 0
  });
  window.addEventListener("pagehide", () => call.leave());
  document.addEventListener("visibilitychange", () => {
    if (/iPhone|iPad|Android/.test(navigator.userAgent)) call.setAway(document.visibilityState !== "visible");
    if (document.visibilityState === "visible") call.refreshMicrophone();
    if (socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify({ type: "visibility", visible: document.visibilityState === "visible" }));
    }
  });
  function reconnectIfDead() {
    if (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING) return;
    if (reconnectTimer) {
      clearTimeout(reconnectTimer);
      reconnectTimer = null;
    }
    reconnectDelayMs = 500;
    socket = connectSocket();
  }
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible") return;
    reconnectIfDead();
    probeSocket();
    if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify({ type: "get_live_state" }));
    refreshActiveConversation().catch(() => {
    });
  });
  function respondToPermission(key, requestId, allow, isChannel) {
    if (isChannel) {
      channelPendingPermission.delete(key);
      renderChannelMessages();
      if (call.state().joined) renderCall(call.state());
    } else {
      pendingPermission.delete(key);
      renderMessages();
    }
    socket.send(JSON.stringify({ type: "permission_response", requestId, allow }));
  }
  var confirmingAllowAll = /* @__PURE__ */ new Set();
  function PermissionCard({ permission, colleagueId, isChannel }) {
    const key = isChannel ? channelKey(colleagueId, permission.channelId) : colleagueId;
    const confirming = confirmingAllowAll.has(permission.requestId);
    const setConfirming = (on) => {
      if (on) confirmingAllowAll.add(permission.requestId);
      else confirmingAllowAll.delete(permission.requestId);
      if (isChannel) {
        renderChannelMessages();
        refreshCallChat();
      } else renderMessages();
    };
    const name = colleaguesById.get(key.split("::")[0])?.name || "She";
    const where = isChannel ? "this channel" : "this chat";
    const allow = () => respondToPermission(key, permission.requestId, true, isChannel);
    const allowAlways = () => {
      setAlwaysAllow(key, permission.toolName, true);
      respondToPermission(key, permission.requestId, true, isChannel);
    };
    const deny = () => respondToPermission(key, permission.requestId, false, isChannel);
    const allowAllTools = () => {
      setAllowAll(key, true);
      respondToPermission(key, permission.requestId, true, isChannel);
    };
    return m2`
    <div class="permission-card">
      <p>${permission.title || `Wants to use ${permission.displayName || permission.toolName}`}</p>
      ${permission.description ? m2`<p class="permission-card__description">${permission.description}</p>` : null}
      <div class="permission-card__actions">
        <button type="button" onClick=${allow}>Allow</button>
        <button type="button" class="permission-card__allow-always" onClick=${allowAlways}
          title=${`Stops asking for ${permission.toolName} in ${where}. Applies to every ${permission.toolName} call, not just this one.`}>Always allow ${permission.toolName}</button>
        <button type="button" class="permission-card__deny" onClick=${deny}>Deny</button>
      </div>
      ${confirming ? m2`<div class="permission-card__confirm" role="group" aria-label="Allow all tools">
            <p>Allow all tools in ${where}?</p>
            <p class="permission-card__description">${name} will edit files, run commands and use the web without asking, until you turn this off in Conversation settings.</p>
            <div class="permission-card__actions">
              <button type="button" onClick=${allowAllTools}>Allow all tools</button>
              <button type="button" class="permission-card__deny" onClick=${() => setConfirming(false)}>Cancel</button>
            </div>
          </div>` : m2`<button type="button" class="permission-card__link" onClick=${() => setConfirming(true)}>Allow all tools in ${where}…</button>`}
    </div>
  `;
  }
  function Avatar({ colleague }) {
    if (colleague?.hasAvatar) {
      const src = `api/avatar?colleagueId=${encodeURIComponent(colleague.avatarId || colleague.id)}`;
      return m2`<img class="avatar" src=${src} alt=${colleague.name} />`;
    }
    return m2`<div class="avatar avatar--initial">${(colleague?.name || "?").charAt(0).toUpperCase()}</div>`;
  }
  function ToolDetailBox({ input: input2 }) {
    if (!input2) return m2`<div class="tool-detail">(no input)</div>`;
    if (Array.isArray(input2.edits)) {
      return m2`<div class="tool-detail">${input2.edits.map((edit, i3) => m2`<${ToolDetailBox} key=${i3} input=${edit} />`)}</div>`;
    }
    if (typeof input2.old_string === "string" && typeof input2.new_string === "string") {
      return m2`
      <div class="tool-detail">
        <div class="tool-detail__label">− removed</div>
        <pre class="tool-detail__removed">${input2.old_string}</pre>
        <div class="tool-detail__label">+ added</div>
        <pre class="tool-detail__added">${input2.new_string}</pre>
      </div>
    `;
    }
    return m2`<div class="tool-detail"><pre>${typeof input2.content === "string" ? input2.content : JSON.stringify(input2, null, 2)}</pre></div>`;
  }
  var NO_APPROVAL_TOOLS = /* @__PURE__ */ new Set(["Read", "Grep", "Glob"]);
  function approvalLabel(entry) {
    if (!entry.approval || entry.approval === "asked") return null;
    if (entry.approval === "not asked" && NO_APPROVAL_TOOLS.has(entry.toolName)) return null;
    return entry.approval === "not asked" ? "ran without asking" : entry.approval;
  }
  function TrailBox({ trail, onToggleEntry }) {
    return m2`
    <div class="trail-box">
      ${trail.map(
      (entry, i3) => m2`<div key=${i3} class="trail-box__entry">
            ${entry.kind === "tool_use" ? m2`
                  <span class="tool-use-line" onClick=${() => onToggleEntry(i3)}>${entry.text}</span>
                  ${approvalLabel(entry) ? m2` <span class="trail-box__approval">${approvalLabel(entry)}</span>` : null}
                  ${entry.expanded ? m2`<${ToolDetailBox} input=${entry.toolInput} />` : null}
                ` : m2`<span class="trail-box__thinking">${entry.text}</span>`}
          </div>`
    )}
    </div>
  `;
  }
  async function copyToClipboard(text2) {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text2);
        return true;
      } catch {
      }
    }
    const previous = document.activeElement;
    const area = document.createElement("textarea");
    area.value = text2;
    area.setAttribute("readonly", "");
    area.style.cssText = "position:fixed;top:0;left:0;opacity:0;";
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, text2.length);
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    previous?.focus?.();
    return ok;
  }
  async function copyWithFeedback(text2, button) {
    const label = button.dataset.label || button.textContent;
    button.dataset.label = label;
    const ok = await copyToClipboard(text2);
    button.textContent = ok ? "Copied" : "Copy failed";
    clearTimeout(Number(button.dataset.timer));
    button.dataset.timer = String(setTimeout(() => {
      button.textContent = label;
    }, 1500));
  }
  function YouTubeCard({ video }) {
    const [playing, setPlaying] = d2(false);
    if (playing) {
      return m2`<div class="youtube-card youtube-card--playing">
      <iframe
        src=${youtubeEmbedUrl(video)}
        title="YouTube video"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowfullscreen
        referrerpolicy="strict-origin-when-cross-origin"
      ></iframe>
    </div>`;
    }
    return m2`<button type="button" class="youtube-card" aria-label="Play the YouTube video here" onClick=${(e3) => {
      e3.stopPropagation();
      setPlaying(true);
    }}>
    <img src=${youtubeThumbnail(video.id)} alt="" loading="lazy" referrerpolicy="no-referrer" />
    <span class="youtube-card__play" aria-hidden="true"></span>
  </button>`;
  }
  var githubPreviewCache = /* @__PURE__ */ new Map();
  function loadGithubPreview(ref) {
    const key = `${ref.owner}/${ref.repo}#${ref.number}`.toLowerCase();
    if (!githubPreviewCache.has(key)) {
      const q2 = new URLSearchParams({ owner: ref.owner, repo: ref.repo, kind: ref.kind, number: String(ref.number) });
      const request = fetch(`api/github-preview?${q2}`).then((r3) => r3.ok ? r3.json() : { error: "not_found" }).catch(() => ({ error: "offline" }));
      githubPreviewCache.set(key, request);
      request.then((p3) => {
        if (p3.error) setTimeout(() => githubPreviewCache.delete(key), 3e4);
      });
    }
    return githubPreviewCache.get(key);
  }
  var GH_STATE_LABEL = { open: "Open", closed: "Closed", merged: "Merged", draft: "Draft" };
  function GithubKindIcon({ kind }) {
    return kind === "pull" ? m2`<svg class="gh-card__icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="5" r="2.2" /><circle cx="6" cy="19" r="2.2" /><circle cx="18" cy="19" r="2.2" /><path d="M6 7.2v9.6" /><path d="M18 16.8V10a3 3 0 0 0-3-3h-4" /><path d="M13 4.5 10.5 7 13 9.5" /></svg>` : m2`<svg class="gh-card__icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" /></svg>`;
  }
  var githubActionWaiting = /* @__PURE__ */ new Map();
  function githubAction(ref, body) {
    const requestId = newMessageId();
    socket.send(JSON.stringify({ type: "github_action", requestId, owner: ref.owner, repo: ref.repo, kind: ref.kind, number: ref.number, ...body }));
    return new Promise((resolve) => {
      githubActionWaiting.set(requestId, resolve);
      setTimeout(() => {
        if (githubActionWaiting.delete(requestId)) resolve({ error: "No answer from the server." });
      }, 3e4);
    });
  }
  function githubPreviewChanged(ref, preview) {
    const key = `${ref.owner}/${ref.repo}#${ref.number}`.toLowerCase();
    githubPreviewCache.set(key, Promise.resolve(preview));
    window.dispatchEvent(new CustomEvent("github-preview", { detail: { key, preview } }));
  }
  function GithubCardMenu({ gref, preview, menu, onDone }) {
    const [options, setOptions] = d2(null);
    const [error2, setError] = d2(null);
    const [busy, setBusy] = d2(false);
    h2(() => {
      let live = true;
      setOptions(null);
      setError(null);
      const q2 = new URLSearchParams({ owner: gref.owner, repo: gref.repo, kind: gref.kind, number: String(gref.number), what: menu });
      fetch(`api/github-options?${q2}`).then((r3) => r3.json()).then((data) => {
        if (!live) return;
        if (data.error) setError(data.error);
        else setOptions(data.options);
      }).catch(() => live && setError("Could not reach the server."));
      return () => {
        live = false;
      };
    }, [menu, gref.url]);
    const run = async (body2) => {
      setBusy(true);
      setError(null);
      const result = await githubAction(gref, body2);
      setBusy(false);
      if (result.error) setError(result.error);
      else githubPreviewChanged(gref, result.preview);
      if (menu === "boards" && !result.error) onDone();
    };
    const title = menu === "labels" ? "Labels" : menu === "assignees" ? "Assignees" : "Board column";
    let body;
    if (error2 && !options) body = m2`<p class="gh-menu__note gh-menu__error" role="alert">${error2}</p>`;
    else if (!options) body = m2`<p class="gh-menu__note">Loading…</p>`;
    else if (menu === "labels") {
      const set = new Set((preview.labels || []).map((l3) => l3.name));
      body = options.length ? m2`<div class="gh-menu__choices">${options.map((l3) => {
        const on = set.has(l3.name);
        return m2`<button type="button" class="gh-menu__choice" aria-pressed=${on ? "true" : "false"} disabled=${busy} title=${l3.description || l3.name}
            onClick=${() => run({ action: "labels", labels: on ? [...set].filter((n3) => n3 !== l3.name) : [...set, l3.name] })}>
            <span class="gh-card__dot" style=${l3.color ? `background: #${l3.color}` : null}></span>${l3.name}</button>`;
      })}</div>` : m2`<p class="gh-menu__note">This repository has no labels.</p>`;
    } else if (menu === "assignees") {
      const set = new Set(preview.assignees || []);
      body = options.length ? m2`<div class="gh-menu__choices">${options.map((login) => {
        const on = set.has(login);
        return m2`<button type="button" class="gh-menu__choice" aria-pressed=${on ? "true" : "false"} disabled=${busy}
            onClick=${() => run({ action: "assignees", assignees: on ? [...set].filter((n3) => n3 !== login) : [...set, login] })}>@${login}</button>`;
      })}</div>` : m2`<p class="gh-menu__note">Nobody can be assigned here.</p>`;
    } else {
      body = options.length ? options.map((board) => m2`<div class="gh-menu__board">
          <span class="gh-menu__board-title">${board.title}</span>
          <div class="gh-menu__choices">${board.options.map((o3) => m2`<button type="button" class="gh-menu__choice" aria-pressed=${board.current === o3.id ? "true" : "false"} disabled=${busy || board.current === o3.id}
            onClick=${() => run({ action: "move", projectId: board.projectId, itemId: board.itemId, fieldId: board.fieldId, optionId: o3.id })}>${o3.name}</button>`)}</div>
        </div>`) : m2`<p class="gh-menu__note">Not on a project board with a Status column.</p>`;
    }
    return m2`<div class="gh-menu" role="group" aria-label=${title}>
    ${body}
    ${error2 && options ? m2`<p class="gh-menu__note gh-menu__error" role="alert">${error2}</p>` : null}
  </div>`;
  }
  function GithubCard({ gref }) {
    const [preview, setPreview] = d2(null);
    const [menu, setMenu] = d2(null);
    const [busy, setBusy] = d2(false);
    const [error2, setError] = d2(null);
    h2(() => {
      let live = true;
      loadGithubPreview(gref).then((p3) => {
        if (live) setPreview(p3);
      });
      const key = `${gref.owner}/${gref.repo}#${gref.number}`.toLowerCase();
      const changed = (event) => {
        if (event.detail.key === key) setPreview(event.detail.preview);
      };
      window.addEventListener("github-preview", changed);
      return () => {
        live = false;
        window.removeEventListener("github-preview", changed);
      };
    }, [gref.url]);
    const where = `${gref.owner}/${gref.repo}`;
    if (!preview) {
      return m2`<span class="gh-card gh-card--loading" aria-live="polite">
      <span class="gh-card__head"><${GithubKindIcon} kind=${gref.kind} /><span class="gh-card__repo">${where}</span><span>#${gref.number}</span></span>
      <span class="gh-card__meta">Loading preview…</span>
    </span>`;
    }
    if (preview.error === "unavailable") return null;
    if (preview.error) {
      return m2`<a class="gh-card gh-card--empty" href=${gref.url} target="_blank" rel="noopener noreferrer">
      <span class="gh-card__head"><${GithubKindIcon} kind=${gref.kind} /><span class="gh-card__repo">${where}</span><span>#${gref.number}</span></span>
      <span class="gh-card__meta">No preview: not found, or no access with this server's GitHub account.</span>
    </a>`;
    }
    const facts = [
      preview.author ? `by ${preview.author}` : "",
      preview.assignees?.length ? `assigned to ${preview.assignees.map((a3) => `@${a3}`).join(", ")}` : "",
      preview.updatedAt ? `updated ${relativeTime(preview.updatedAt)}` : "",
      preview.comments ? `${preview.comments} ${preview.comments === 1 ? "comment" : "comments"}` : "",
      preview.kind === "pull" && preview.changedFiles ? `${preview.changedFiles} ${preview.changedFiles === 1 ? "file" : "files"}` : ""
    ].filter(Boolean);
    const stateName = preview.state === "closed" && preview.kind === "issue" && preview.reason === "not_planned" ? "Not planned" : GH_STATE_LABEL[preview.state] || preview.state;
    const tone = preview.state === "open" ? "open" : preview.state === "merged" ? "merged" : preview.state === "draft" || preview.reason === "not_planned" ? "muted" : preview.kind === "issue" ? "merged" : "closed";
    const isOpen2 = preview.state === "open" || preview.state === "draft";
    const toggleState = async () => {
      setBusy(true);
      setError(null);
      const result = await githubAction(gref, { action: "state", state: isOpen2 ? "closed" : "open", reason: isOpen2 ? "completed" : null });
      setBusy(false);
      if (result.error) setError(result.error);
      else githubPreviewChanged(gref, result.preview);
    };
    const menuButton = (name, label) => m2`<button type="button" class="gh-card__action" aria-expanded=${menu === name ? "true" : "false"} onClick=${() => setMenu(menu === name ? null : name)}>${label}</button>`;
    return m2`<div class=${`gh-card gh-card--${tone}`}>
    <a class="gh-card__link" href=${gref.url} target="_blank" rel="noopener noreferrer" aria-label=${`${preview.kind === "pull" ? "Pull request" : "Issue"} ${where} #${preview.number}: ${preview.title}, ${stateName}. Opens on GitHub.`}>
      <span class="gh-card__head">
        <${GithubKindIcon} kind=${preview.kind} />
        <span class="gh-card__repo">${where}</span><span>#${preview.number}</span>
        <span class="gh-card__state">${stateName}</span>
      </span>
      <span class="gh-card__title">${preview.title}</span>
      ${preview.body ? m2`<span class="gh-card__body">${preview.body}</span>` : null}
      ${preview.labels?.length ? m2`<span class="gh-card__labels">${preview.labels.map((l3) => m2`<span class="gh-card__label"><span class="gh-card__dot" style=${l3.color ? `background: #${l3.color}` : null}></span>${l3.name}</span>`)}</span>` : null}
      <span class="gh-card__meta">
        ${facts.join(" \xB7 ")}
        ${preview.kind === "pull" ? m2`${facts.length ? " \xB7 " : ""}<span class="gh-card__add">+${preview.additions}</span> <span class="gh-card__del">−${preview.deletions}</span>` : null}
        ${preview.kind === "pull" && preview.head && preview.base ? m2`<span class="gh-card__branches">${preview.head} → ${preview.base}</span>` : null}
      </span>
    </a>
    <div class="gh-card__actions">
      ${preview.state !== "merged" ? m2`<button type="button" class="gh-card__action" disabled=${busy} onClick=${toggleState}>${busy ? "\u2026" : isOpen2 ? "Close" : "Reopen"}</button>` : null}
      ${menuButton("labels", "Labels")}
      ${menuButton("assignees", "Assign")}
      ${menuButton("boards", "Board")}
    </div>
    ${error2 ? m2`<p class="gh-menu__note gh-menu__error" role="alert">${error2}</p>` : null}
    ${menu ? m2`<${GithubCardMenu} key=${menu} gref=${gref} preview=${preview} menu=${menu} onDone=${() => setMenu(null)} />` : null}
  </div>`;
  }
  function MessageRow({ role, avatarColleague, nameTag, item, toolText, onToggle, onToggleTrailEntry, onWithdraw, variant = null, onReply = null, onReact = null, accent = null, onEmoji = null, roomYouId = null, receipt = null, onDelete = null }) {
    const isToolUse = item.toolInput !== void 0;
    const time = formatMessageTime(item.createdAt);
    const reactions = item.reactions || [];
    const quick = onReact && item.text && !item.pending ? reactionsFor(item) : [];
    const canPick = onEmoji && item.roomId != null && !item.pending || quick.length > 0;
    const pickerKey = canPick ? pickerKeyOf(item) : null;
    const picking = pickerKey !== null && reactionPickerFor === pickerKey;
    return m2`
    <${S}>
      ${item.trail?.length ? m2`<${TrailBox} trail=${item.trail} onToggleEntry=${onToggleTrailEntry} />` : null}
      <div class="message message--${role}${variant ? ` message--${variant}` : ""}${item.pending ? " message--pending" : ""}${onEmoji ? " message--room" : ""}${pickerKey ? " message--pickable" : ""}" style=${accent ? `--person: ${accent}` : null} data-room-id=${onEmoji ? item.roomId : null} data-read-id=${item.roomId ?? null} data-picker-key=${pickerKey}>
        ${avatarColleague ? m2`<${Avatar} colleague=${avatarColleague} />` : null}
        ${isToolUse ? m2`
              <span class="tool-use-line" onClick=${onToggle}>${toolText}</span>
              ${item.expanded ? m2`<${ToolDetailBox} input=${item.toolInput} />` : null}
            ` : m2`
              <span>
                ${nameTag ? m2`<strong class="message__sender">${nameTag}</strong><br />` : null}
                ${item.replyTo ? m2`<button type="button" class="reply-quote" aria-label=${`Show the message from ${item.replyTo.name} this answers`} onClick=${() => jumpToRoomMessage(item.replyTo.id)}>
                      <span class="reply-quote__name">${item.replyTo.name}</span>
                      <span class="reply-quote__text">${item.replyTo.excerpt || "\u2026"}</span>
                    </button>` : null}
                ${item.artifact ? m2`<button type="button" class="artifact-card" onClick=${() => openArtifact(item.artifact.id)}>
                      <span class="artifact-card__kind">${item.artifact.kind === "transcript" ? "Transcript" : "Document"}</span>
                      <span class="artifact-card__title">${item.artifact.title}</span>
                      <span class="artifact-card__open">Open</span>
                    </button>` : item.text ? m2`<span dangerouslySetInnerHTML=${{ __html: renderMarkdown(item.text) }} />` : null}
                ${item.text && !item.artifact ? youtubeVideos(item.text).map((video) => m2`<${YouTubeCard} key=${video.id} video=${video} />`) : null}
                ${item.text && !item.artifact ? githubRefs(item.text).map((gref) => m2`<${GithubCard} key=${gref.url} gref=${gref} />`) : null}
                ${(item.attachments || []).map(
      (attachment, i3) => m2`<img key=${i3} class="attachment-thumb" src=${attachment.dataUrl} alt=${attachment.name} role="button" tabindex="0" />`
    )}
                ${reactions.length ? m2`<span class="reaction-chips">
                      ${reactions.map((r3) => {
      const mine = r3.members.some((m4) => m4.id === roomYouId);
      const names = r3.members.map((m4) => m4.id === roomYouId ? "You" : m4.name).join(", ");
      return m2`<button
                          type="button"
                          class="reaction-chip${mine ? " is-mine" : ""}"
                          title=${names}
                          aria-label=${`${r3.emoji} from ${names}${mine ? ", tap to take yours back" : ""}`}
                          aria-pressed=${mine ? "true" : "false"}
                          onClick=${() => onEmoji?.(r3.emoji)}
                        >${r3.emoji}${r3.members.length > 1 ? m2`<span class="reaction-chip__count">${r3.members.length}</span>` : null}</button>`;
    })}
                    </span>` : null}
                ${picking ? m2`<span class=${`reaction-picker${reactionPickerBelow ? " reaction-picker--below" : ""}`} role="group" aria-label="React">
                      ${onEmoji && item.roomId != null ? m2`<span class="reaction-picker__row">${ROOM_EMOJI.map(
      (emoji) => m2`<button type="button" class="reaction-picker__emoji" aria-label=${`React with ${emoji}`} onClick=${(e3) => {
        e3.stopPropagation();
        closeReactionPicker();
        onEmoji(emoji);
      }}>${emoji}</button>`
    )}</span>` : null}
                      ${quick.length ? m2`<span class="reaction-picker__row reaction-picker__row--quick" role="group" aria-label="Answer her with">${quick.map(
      (r3) => m2`<button type="button" class="reaction-picker__emoji" title=${r3.label} aria-label=${r3.label} onClick=${(e3) => {
        e3.stopPropagation();
        closeReactionPicker();
        onReact(r3.key);
      }}>${r3.emoji}</button>`
    )}</span>` : null}
                    </span>` : null}
                <span class="message__footer">
                  ${onReply && (item.text || item.attachments?.length) && !item.pending ? m2`<button type="button" class="copy-button" aria-label="Reply to this message" onClick=${onReply}>Reply</button>` : null}
                  ${canPick ? m2`<button type="button" class="copy-button" aria-label="React to this message" aria-expanded=${picking ? "true" : "false"} onClick=${(e3) => {
      e3.stopPropagation();
      toggleReactionPicker(pickerKey);
    }}>React</button>` : null}
                  ${onDelete ? m2`<button type="button" class="copy-button" aria-label=${item.artifact ? "Delete this document for everybody" : "Delete this message for everybody"} onClick=${onDelete}>Delete</button>` : null}
                  ${item.text && !item.artifact ? m2`<button type="button" class="copy-button" aria-label="Copy message as Markdown" onClick=${(event) => copyWithFeedback(item.text, event.currentTarget)}>Copy</button>` : null}
                  ${item.pending ? m2`<time class="message__time">${item.kind === "queue" ? "Queued, answered after this turn" : "Waiting, not read yet"}</time>
                        ${item.canCancel && item.clientId ? m2`<button type="button" class="withdraw-button" disabled=${Boolean(item.withdrawing)} aria-label="Withdraw this message, it has not been read yet" onClick=${onWithdraw}>Withdraw</button>` : null}` : time ? m2`<time class="message__time">${time}</time>` : null}
                  ${receipt ? m2`<span class="message__receipt">${receipt}</span>` : null}
                </span>
              </span>
            `}
      </div>
    <//>
  `;
  }
  function StreamingRow({ role, colleague, nameTag, text: text2 }) {
    return m2`
    <div class="message message--${role} message--streaming">
      ${colleague ? m2`<${Avatar} colleague=${colleague} />` : null}
      <span>
        ${nameTag ? m2`<strong class="message__sender">${nameTag}</strong><br />` : null}
        <span dangerouslySetInnerHTML=${{ __html: renderMarkdown(text2) }} />
      </span>
    </div>
  `;
  }
  function xIconEl() {
    const span = document.createElement("span");
    span.innerHTML = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></svg>';
    return span.firstElementChild;
  }
  function avatarEl(colleague) {
    if (colleague?.hasAvatar) {
      const img = document.createElement("img");
      img.className = "avatar";
      img.src = `api/avatar?colleagueId=${encodeURIComponent(colleague.avatarId || colleague.id)}`;
      img.alt = colleague.name;
      return img;
    }
    const fallback = document.createElement("div");
    fallback.className = "avatar avatar--initial";
    fallback.textContent = (colleague?.name || "?").charAt(0).toUpperCase();
    return fallback;
  }
  var profileCards = /* @__PURE__ */ new Map();
  async function loadProfileCard(colleagueId) {
    if (profileCards.has(colleagueId)) return;
    try {
      const res = await fetch(`api/profile?colleagueId=${encodeURIComponent(colleagueId)}`);
      profileCards.set(colleagueId, (await res.json()).card || null);
    } catch {
      profileCards.set(colleagueId, null);
    }
    if (activeColleagueId === colleagueId && activeSessionId === NEW_SESSION) renderMessages();
  }
  function ProfileCard({ colleague, card }) {
    const avatar = colleague.hasAvatar ? m2`<img class="profile-card__avatar" src=${`api/avatar?colleagueId=${encodeURIComponent(colleague.avatarId || colleague.id)}`} alt="" />` : m2`<div class="profile-card__avatar profile-card__avatar--initial">${(colleague.name || "?").charAt(0).toUpperCase()}</div>`;
    return m2`<section class="profile-card" aria-label=${`About ${colleague.name}`}>
    ${avatar}
    <h2 class="profile-card__name">${card?.heading || colleague.name}</h2>
    ${!card && colleague.role ? m2`<p class="profile-card__role">${colleague.role}</p>` : null}
    ${card?.fields?.length ? m2`<dl class="profile-card__fields">
          ${card.fields.map((f3) => m2`<${S}><dt>${f3.label}</dt><dd>${f3.value}</dd><//>`)}
        </dl>` : null}
    ${card?.text ? card.text.split("\n\n").map((para) => m2`<p class="profile-card__text">${para}</p>`) : null}
    <p class="profile-card__hint">Write below to start a conversation with ${colleague.name}, or continue one from a terminal.</p>
    <${CardTakeOver} colleagueId=${colleague.id} />
  </section>`;
  }
  function CardTakeOver({ colleagueId }) {
    const ref = A2(null);
    h2(() => {
      if (!ref.current) return;
      ref.current.replaceChildren(takeOverEl(colleagueId, NEW_SESSION));
    }, [colleagueId]);
    return m2`<div class="profile-card__takeover" ref=${ref}></div>`;
  }
  function EmptyConversation({ text: text2 }) {
    return m2`<p class="conversation-empty">${text2}</p>`;
  }
  function renderMessages({ forceScrollToBottom = false } = {}) {
    const stickToBottom = forceScrollToBottom || isNearBottom();
    if (activeColleagueId && activeSessionId === NEW_SESSION) {
      const colleague = colleaguesById.get(activeColleagueId);
      R(colleague ? m2`<${ProfileCard} colleague=${colleague} card=${profileCards.get(colleague.id)} />` : null, messagesEl);
      updateScrollToBottomButton();
      return;
    }
    const key = activeConvKey();
    const items = history.get(key) || [];
    const thinkingText = thinkingStreaming.get(key);
    const partialText = streaming.get(key);
    const permission = pendingPermission.get(key);
    const liveTrail = pendingTrail.get(key) || [];
    const row = (item, i3) => m2`<${MessageRow}
    key=${i3}
    role=${item.role}
    avatarColleague=${null}
    nameTag=${null}
    item=${item}
    toolText=${item.text}
    onToggle=${() => {
      item.expanded = !item.expanded;
      renderMessages();
    }}
    onToggleTrailEntry=${(entryIndex) => {
      item.trail[entryIndex].expanded = !item.trail[entryIndex].expanded;
      renderMessages();
    }}
    onWithdraw=${() => {
      item.withdrawing = true;
      renderMessages();
      socket.send(JSON.stringify({ type: "cancel_message", id: item.clientId, colleagueId: activeColleagueId, sessionId: activeSessionId }));
    }}
    onReply=${item.role === "colleague" ? () => startReply(activeColleagueId, colleaguesById.get(activeColleagueId)?.name || "", item.text) : null}
    onReact=${item.role === "colleague" ? (key2) => sendReaction(key2, activeColleagueId, colleaguesById.get(activeColleagueId)?.name || "", item.text) : null}
  />`;
    R(
      m2`<${S}>
      ${items.map((item, i3) => item.pending ? null : row(item, i3))}
      ${thinkingText ? m2`<${StreamingRow} role="thinking" colleague=${null} text=${thinkingText} />` : null}
      ${partialText ? m2`<${StreamingRow} role="colleague" colleague=${null} text=${partialText} />` : null}
      ${liveTrail.length ? m2`<${TrailBox}
            trail=${liveTrail}
            onToggleEntry=${(entryIndex) => {
        liveTrail[entryIndex].expanded = !liveTrail[entryIndex].expanded;
        renderMessages();
      }}
          />` : null}
      ${permission ? m2`<${PermissionCard} permission=${permission} colleagueId=${key} isChannel=${false} />` : null}
      ${items.map((item, i3) => item.pending ? row(item, i3) : null)}
      ${isTyping(key) && !permission ? m2`<div class="typing-indicator" role="status">typing…</div>` : null}
      ${!items.length && !thinkingText && !partialText && !permission && !liveTrail.length ? m2`<${EmptyConversation}
            text=${`No messages with ${colleaguesById.get(activeColleagueId)?.name || "this colleague"} yet. Write the first one below.`}
          />` : null}
    <//>`,
      messagesEl
    );
    refreshHiringModeStyling(key);
    followThinkingTail();
    updateSendMenu();
    if (stickToBottom) scrollMessagesToBottom();
    else updateScrollToBottomButton();
  }
  function updateSendMenu() {
    const available = Boolean(activeColleagueId && !activeChannelId && !input.disabled && isTyping(activeConvKey()));
    sendMenuButtonEl.hidden = !available;
    if (!available) closeSendMenu();
  }
  function sendMenuItems() {
    return [...sendMenuEl.querySelectorAll('[role="menuitem"]')];
  }
  function openSendMenu() {
    sendMenuEl.hidden = false;
    sendMenuButtonEl.setAttribute("aria-expanded", "true");
    sendMenuItems()[0].focus();
  }
  function closeSendMenu({ restoreFocus = false } = {}) {
    const wasOpen = !sendMenuEl.hidden;
    sendMenuEl.hidden = true;
    sendMenuButtonEl.setAttribute("aria-expanded", "false");
    if (wasOpen && restoreFocus && !sendMenuButtonEl.hidden) sendMenuButtonEl.focus();
  }
  sendMenuButtonEl.addEventListener("click", () => {
    if (sendMenuEl.hidden) openSendMenu();
    else closeSendMenu({ restoreFocus: true });
  });
  sendMenuButtonEl.addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      if (sendMenuEl.hidden) openSendMenu();
    }
  });
  sendMenuEl.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeSendMenu({ restoreFocus: true });
      return;
    }
    if (event.key === "Tab") {
      closeSendMenu();
      return;
    }
    const items = sendMenuItems();
    const next = nextMenuIndex(items.indexOf(document.activeElement), event.key, items.length);
    if (next !== null) {
      event.preventDefault();
      items[next].focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!sendMenuEl.hidden && !sendMenuEl.contains(event.target) && !sendMenuButtonEl.contains(event.target)) closeSendMenu();
  });
  function renderChannelMessages({ forceScrollToBottom = false } = {}) {
    sendMenuButtonEl.hidden = true;
    closeSendMenu();
    const stickToBottom = forceScrollToBottom || isNearBottom();
    const isRoom = Boolean(channelsById.get(activeChannelId)?.room);
    const isAgentItem = (item) => item.senderId !== "you" && item.senderId !== "system" && !item.senderId.startsWith("human:");
    const colleagueNames = new Set(colleaguesList.map((c3) => c3.name.toLowerCase()));
    const toAgent = (item) => {
      if (isAgentItem(item)) return false;
      const text2 = String(item.text || "");
      if ([...text2.matchAll(/@([a-z][a-z0-9_-]*)/gi)].some((m4) => colleaguesById.has(m4[1].toLowerCase()))) return true;
      if (item.replyTo?.agent) return true;
      const quoted = text2.match(/^> \*\*(.+?):\*\*/);
      return Boolean(quoted && colleagueNames.has(quoted[1].toLowerCase()));
    };
    const items = (channelMessages.get(activeChannelId) || []).filter(
      (item) => !(isRoom && roomHumansOnly && (isAgentItem(item) || toAgent(item)))
    );
    const typingEntries = [];
    for (const [colleagueId, channelId] of channelTyping) {
      if (channelId !== activeChannelId) continue;
      if (isRoom && roomHumansOnly) continue;
      const colleague = colleaguesById.get(colleagueId);
      const thinkingPartial = channelThinkingStreaming.get(colleagueId);
      const partial = channelStreaming.get(colleagueId);
      typingEntries.push({
        colleagueId,
        colleague,
        thinkingText: thinkingPartial?.channelId === activeChannelId ? thinkingPartial.text : null,
        liveText: partial?.channelId === activeChannelId ? partial.text : "",
        // Tool calls for her turn still in progress — not attached to a
        // finished item yet (see the 'channel_message' handler), so shown
        // live here, same idea as the 1:1 view's own liveTrail.
        liveTrail: channelPendingTrail.get(colleagueId) || []
      });
    }
    const permissionEntries = [...channelPendingPermission.values()].filter((p3) => p3.channelId === activeChannelId);
    const row = (item, i3) => {
      const isYou = item.senderId === "you";
      const isSystem = item.senderId === "system";
      const sender = isYou || isSystem ? null : colleaguesById.get(item.senderId) || (item.senderName ? { id: item.senderId, name: item.senderName, hasAvatar: false } : null);
      const role = isYou ? "you" : isSystem ? "system" : "colleague";
      return m2`<${MessageRow}
      key=${i3}
      role=${role}
      avatarColleague=${sender}
      variant=${!isRoom || isYou || isSystem ? null : isAgentItem(item) ? "agent" : mentionsMe(item.text) || item.replyTo?.mine ? "mention" : "person"}
      accent=${isRoom && item.senderId.startsWith("human:") ? personColor(item.senderId) : null}
      nameTag=${item.senderName || sender?.name || null}
      item=${item}
      toolText=${item.text}
      onToggle=${() => {
        item.expanded = !item.expanded;
        renderChannelMessages();
      }}
      onToggleTrailEntry=${(entryIndex) => {
        item.trail[entryIndex].expanded = !item.trail[entryIndex].expanded;
        renderChannelMessages();
      }}
      onReply=${!isSystem && !item.artifact ? () => replyToChannelItem(item) : null}
      onReact=${isRoom && isAgentItem(item) && colleaguesById.has(item.senderId) ? (key) => sendReaction(key, item.senderId, sender?.name || "", item.text, item.roomId) : null}
      roomYouId=${isRoom ? channelsById.get(activeChannelId)?.room?.you?.id || null : null}
      receipt=${isRoom ? receiptLine(item) : null}
      onEmoji=${isRoom && item.roomId != null && !item.pending ? (emoji) => toggleRoomReaction(item.roomId, emoji) : null}
      onDelete=${isRoom && item.roomId != null && !item.pending ? item.artifact ? () => deleteRoomArtifact(item) : isYou ? () => deleteRoomMessage(item) : null : null}
    />`;
    };
    R(
      m2`<${S}>
      ${items.map((item, i3) => item.pending ? null : row(item, i3))}
      ${typingEntries.map(
        ({ colleagueId, colleague, thinkingText, liveText, liveTrail }) => m2`
          <${S} key=${colleagueId}>
            ${liveTrail.length ? m2`<${TrailBox}
                  trail=${liveTrail}
                  onToggleEntry=${(entryIndex) => {
          liveTrail[entryIndex].expanded = !liveTrail[entryIndex].expanded;
          renderChannelMessages();
        }}
                />` : null}
            ${thinkingText ? m2`<${StreamingRow} role="thinking" colleague=${colleague} text=${thinkingText} />` : null}
            <${StreamingRow}
              role="colleague"
              colleague=${colleague}
              nameTag=${colleague?.name || colleagueId}
              text=${liveText || "is typing\u2026"}
            />
          <//>
        `
      )}
      ${isRoom && othersTypingNames().length ? m2`<div class="typing-indicator" role="status">${typingLine(othersTypingNames())}</div>` : null}
      ${permissionEntries.map(
        (permission) => m2`<${PermissionCard}
          key=${channelKey(permission.colleagueId, permission.channelId)}
          permission=${permission}
          colleagueId=${permission.colleagueId}
          isChannel=${true}
        />`
      )}
      ${items.map((item, i3) => item.pending ? row(item, i3) : null)}
      ${!items.length && !typingEntries.length ? m2`<${EmptyConversation}
            text=${`Nothing in #${channelsById.get(activeChannelId)?.name || "this channel"} yet. Write the first message, or @name someone to bring them in.`}
          />` : null}
    <//>`,
      messagesEl
    );
    refreshHiringModeStyling(activeChannelId);
    followThinkingTail();
    if (stickToBottom) scrollMessagesToBottom();
    else updateScrollToBottomButton();
    if (isRoom) {
      scheduleRoomRead();
      updateUnreadMentionBar();
    } else unreadMentionBarEl.hidden = true;
  }
  async function selectChannel(channel) {
    saveDraft();
    appEl.classList.add("pane-active");
    activeChannelId = channel.id;
    activeColleagueId = null;
    activeSessionId = null;
    rememberOpenConversation({ channelId: channel.id });
    closeMentionAutocomplete();
    closeSendMenu();
    if (unreadConversations.delete(UNREAD_CHANNEL_PREFIX + channel.id)) refreshUnreadTitle();
    renderSidebar();
    input.disabled = false;
    sendButton.disabled = false;
    attachButtonEl.style.display = "";
    if (channel.room) call.probe();
    input.placeholder = channel.room ? `Message #${channel.name}\u2026 (@name brings a colleague in)` : `Message #${channel.name}\u2026 (@name/@all to address someone directly, or just ask)`;
    input.value = drafts.get(channelConvKey(channel.id)) || "";
    autoResizeComposer();
    renderPaneHeader();
    refreshDiffIfOpen();
    await loadChannelHistory(channel.id);
    if (activeChannelId === channel.id) renderChannelMessages({ forceScrollToBottom: true });
  }
  async function loadChannelHistory(channelId, { force = false } = {}) {
    if (channelMessages.has(channelId) && !force) return;
    const res = await fetch(`api/channel-history?channelId=${encodeURIComponent(channelId)}`);
    const rows = await res.json();
    channelMessages.set(
      channelId,
      rows.map((row) => ({
        senderId: row.sender_id,
        // Set for people and for colleagues answering for someone else in the
        // team room (see server/room.js); a plain channel has none.
        senderName: row.sender_name || null,
        artifact: row.artifact || null,
        roomId: row.room_id ?? null,
        replyTo: row.reply_to || null,
        reactions: row.reactions || [],
        text: row.text,
        createdAt: row.created_at,
        attachments: storedAttachments(row.attachments)
      }))
    );
  }
  function isSubagentThread(colleagueId) {
    return colleagueId.startsWith("sub:");
  }
  function sessionToOpen(colleagueId, wanted) {
    const open = (colleagueSessions.get(colleagueId) || []).map((s3) => s3.id);
    if (wanted === NEW_SESSION) return NEW_SESSION;
    if (wanted && open.includes(wanted)) return wanted;
    const last = lastSessionByColleague.get(colleagueId);
    if (last && open.includes(last)) return last;
    return open.length ? open[open.length - 1] : NEW_SESSION;
  }
  async function selectColleague(colleague, sessionId) {
    saveDraft();
    appEl.classList.add("pane-active");
    activeColleagueId = colleague.id;
    activeSessionId = isSubagentThread(colleague.id) ? null : sessionToOpen(colleague.id, sessionId);
    const fresh = activeSessionId === NEW_SESSION;
    if (activeSessionId !== null && !fresh) lastSessionByColleague.set(colleague.id, activeSessionId);
    if (activeSessionId !== null && !fresh) rememberOpenConversation({ colleagueId: colleague.id, sessionId: activeSessionId });
    activeChannelId = null;
    closeMentionAutocomplete();
    closeSendMenu();
    if (unreadConversations.delete(activeConvKey())) refreshUnreadTitle();
    renderSidebar();
    const canReply = !isSubagentThread(colleague.id);
    input.disabled = !canReply;
    sendButton.disabled = !canReply;
    attachButtonEl.style.display = "";
    input.placeholder = canReply ? `Message ${colleague.name}\u2026` : "One-off exchange \u2014 nothing to reply to here.";
    input.value = canReply ? drafts.get(convKey(colleague.id, activeSessionId)) || "" : "";
    autoResizeComposer();
    renderPaneHeader();
    refreshDiffIfOpen();
    renderHandoverNotice();
    if (fresh) {
      renderMessages({ forceScrollToBottom: true });
      loadProfileCard(colleague.id);
      return;
    }
    if (canReply) loadCliInfo(colleague.id, activeSessionId);
    const key = activeConvKey();
    await loadColleagueHistory(colleague.id, activeSessionId, key);
    if (activeConvKey() === key) renderMessages({ forceScrollToBottom: true });
  }
  function storedAttachments(list2) {
    return (list2 || []).map((a3) => ({ ...a3, dataUrl: a3.url || `api/attachment?id=${a3.id}` }));
  }
  function markWaiting(key, w3) {
    const item = (history.get(key) || []).find((m4) => m4.clientId === w3.id);
    if (!item) return;
    item.pending = true;
    item.kind = w3.kind;
    item.canCancel = Boolean(w3.canCancel);
  }
  async function loadColleagueHistory(colleagueId, sessionId, key, { force = false } = {}) {
    sessionId = sessionId || DEFAULT_SESSION_ID;
    if (loadedHistory.has(key) && !force) return;
    const res = await fetch(
      `api/history?colleagueId=${encodeURIComponent(colleagueId)}&sessionId=${encodeURIComponent(sessionId)}`
    );
    const rows = await res.json();
    loadedHistory.add(key);
    history.set(
      key,
      rows.map((row) => ({
        role: row.role,
        text: row.text,
        createdAt: row.created_at,
        trail: reconstructTrail(row.trail),
        attachments: storedAttachments(row.attachments),
        ...row.waiting ? { pending: true, clientId: row.waiting.id, kind: row.waiting.kind, canCancel: row.waiting.canCancel } : {}
      }))
    );
  }
  function appendUnreadBadge(button, key) {
    const keys = Array.isArray(key) ? key : [key];
    if (!keys.some((k3) => unreadConversations.has(k3))) return;
    const dot = document.createElement("span");
    dot.className = "unread-badge";
    dot.title = "New since you last looked";
    button.appendChild(dot);
  }
  function appendDraftBadge(button, key) {
    const keys = Array.isArray(key) ? key : [key];
    if (!keys.some((k3) => drafts.has(k3))) return;
    const pencil = document.createElement("span");
    pencil.className = "draft-badge";
    pencil.innerHTML = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>';
    pencil.title = "Unsent draft";
    button.appendChild(pencil);
  }
  function sidebarSubtitle(key, fallback) {
    return isTyping(key) ? { text: "typing\u2026", typing: true } : { text: fallback, typing: false };
  }
  function sidebarSubtitleHtml(key, fallback) {
    const { text: text2, typing } = sidebarSubtitle(key, fallback);
    return `<span class="colleague__role${typing ? " colleague__role--typing" : ""}">${text2}</span>`;
  }
  function truncatePreview(text2, max = 64) {
    const oneLine = (text2 || "").replace(/\s+/g, " ").trim();
    return oneLine.length > max ? `${oneLine.slice(0, max - 1)}\u2026` : oneLine;
  }
  function sidebarNameHtml(colleague) {
    const roleTag = colleague.role ? `<span class="colleague__role-tag">(${colleague.role})</span>` : "";
    return `<span class="colleague__name-line"><span class="colleague__name">${colleague.name}</span>${roleTag}</span>`;
  }
  function sidebarPreviewHtml(key, colleague) {
    if (isTyping(key)) return `<span class="colleague__role colleague__role--typing">typing\u2026</span>`;
    const last = colleague.lastMessage;
    if (!last) return `<span class="colleague__role">No messages yet</span>`;
    const prefix = last.role === "you" ? "You: " : "";
    return `<span class="colleague__role">${prefix}${truncatePreview(last.text)}</span>`;
  }
  var sidebarSearchQuery = "";
  var sidebarSearchHits = [];
  var sidebarSearchDebounce = null;
  async function runSidebarSearch(query) {
    clearTimeout(sidebarSearchDebounce);
    sidebarSearchDebounce = setTimeout(async () => {
      const res = await fetch(`api/search?q=${encodeURIComponent(query)}`);
      const hits = await res.json();
      if (query === sidebarSearchQuery) {
        sidebarSearchHits = hits;
        renderSidebar();
      }
    }, 250);
  }
  sidebarSearchInputEl.addEventListener("input", () => {
    sidebarSearchQuery = sidebarSearchInputEl.value.trim();
    if (!sidebarSearchQuery) {
      sidebarSearchHits = [];
      renderSidebar();
      return;
    }
    runSidebarSearch(sidebarSearchQuery);
    renderSidebar();
  });
  function sidebarSearchResultRowEl({ avatarColleague, name, snippet, onClick }) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "colleague";
    button.appendChild(avatarColleague ? avatarEl(avatarColleague) : (() => {
      const icon = document.createElement("div");
      icon.className = "avatar avatar--initial";
      icon.textContent = "#";
      return icon;
    })());
    const text2 = document.createElement("span");
    text2.className = "colleague__text";
    text2.innerHTML = `<span class="colleague__name">${name}</span><span class="colleague__role">${truncatePreview(snippet)}</span>`;
    button.appendChild(text2);
    button.addEventListener("click", onClick);
    return button;
  }
  function renderSidebarSearchResults() {
    sidebarEl.innerHTML = "";
    const q2 = sidebarSearchQuery.toLowerCase();
    const nameMatches = colleaguesList.filter((c3) => c3.name.toLowerCase().includes(q2));
    if (nameMatches.length === 0 && sidebarSearchHits.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = "No matches.";
      sidebarEl.appendChild(empty);
      return;
    }
    if (nameMatches.length > 0) {
      const header = document.createElement("div");
      header.className = "sidebar-section-header";
      header.textContent = "Colleagues";
      sidebarEl.appendChild(header);
      for (const colleague of nameMatches) {
        sidebarEl.appendChild(sidebarSearchResultRowEl({
          avatarColleague: colleague,
          name: colleague.name,
          snippet: colleague.role || "",
          // Opening a result deliberately keeps the search open and does
          // not clear the query/results; selectColleague's own
          // renderSidebar() call re-renders this same search view since
          // sidebarSearchQuery is still set.
          onClick: () => selectColleague(colleague)
        }));
      }
    }
    if (sidebarSearchHits.length > 0) {
      const header = document.createElement("div");
      header.className = "sidebar-section-header";
      header.textContent = "Messages";
      sidebarEl.appendChild(header);
      for (const hit of sidebarSearchHits) {
        if (hit.kind === "channel") {
          const channel = channelsById.get(hit.channelId);
          sidebarEl.appendChild(sidebarSearchResultRowEl({
            avatarColleague: null,
            name: `#${channel?.name || hit.channelId}`,
            snippet: `${hit.senderId === "you" ? "You" : colleaguesById.get(hit.senderId)?.name || hit.senderId}: ${hit.text}`,
            onClick: () => {
              if (channel) openChannelAtHit(channel, hit);
            }
          }));
        } else {
          const colleague = colleaguesById.get(hit.colleagueId);
          sidebarEl.appendChild(sidebarSearchResultRowEl({
            avatarColleague: colleague,
            name: colleague?.name || hit.colleagueId,
            snippet: `${hit.role === "you" ? "You" : hit.role}: ${hit.text}`,
            onClick: () => {
              if (colleague) openColleagueAtHit(colleague, hit);
            }
          }));
        }
      }
    }
  }
  async function openColleagueAtHit(colleague, hit) {
    await selectColleague(colleague, DEFAULT_SESSION_ID);
    const items = history.get(activeConvKey()) || [];
    const index = items.findIndex((item) => item.createdAt === hit.createdAt && item.text === hit.text);
    if (index !== -1) jumpToMessage(index);
  }
  async function openChannelAtHit(channel, hit) {
    await selectChannel(channel);
    const items = channelMessages.get(channel.id) || [];
    const index = items.findIndex((item) => item.createdAt === hit.createdAt && item.text === hit.text);
    if (index !== -1) jumpToMessage(index);
  }
  function renderSidebar() {
    if (sidebarSearchQuery) {
      renderSidebarSearchResults();
      return;
    }
    sidebarEl.innerHTML = "";
    if (colleaguesList.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = "No colleagues in team/ yet.";
      sidebarEl.appendChild(empty);
      return;
    }
    const phone = isPhoneLayout();
    const grid = phone ? document.createElement("div") : null;
    if (grid) {
      grid.className = "colleague-grid";
      sidebarEl.appendChild(grid);
    }
    const afterGrid = phone ? document.createElement("div") : sidebarEl;
    for (const colleague of colleaguesList) {
      if (phone) {
        const tile = document.createElement("button");
        tile.type = "button";
        tile.className = "colleague-tile";
        tile.dataset.id = colleague.id;
        tile.appendChild(avatarEl(colleague));
        const name = document.createElement("span");
        name.className = "colleague-tile__name";
        name.textContent = colleague.name;
        const role = document.createElement("span");
        role.className = "colleague-tile__role";
        role.textContent = colleague.role || "";
        tile.append(name, role);
        const tileKeys = sessionKeysFor(colleague.id);
        appendUnreadBadge(tile, tileKeys);
        appendDraftBadge(tile, tileKeys);
        tile.addEventListener("click", () => selectColleague(colleague));
        grid.appendChild(tile);
      }
      const button = document.createElement("button");
      button.type = "button";
      const isActiveHere = colleague.id === activeColleagueId && activeSessionId !== null;
      button.className = "colleague" + (isActiveHere ? " colleague--active" : "");
      button.dataset.id = colleague.id;
      button.appendChild(avatarEl(colleague));
      const shownSessionId = isActiveHere && activeSessionId !== NEW_SESSION ? activeSessionId : lastSessionByColleague.get(colleague.id) || DEFAULT_SESSION_ID;
      const shownKey = convKey(colleague.id, shownSessionId);
      const text2 = document.createElement("span");
      text2.className = "colleague__text";
      text2.innerHTML = sidebarNameHtml(colleague) + sidebarPreviewHtml(shownKey, colleague);
      button.appendChild(text2);
      const allKeys = sessionKeysFor(colleague.id);
      appendUnreadBadge(button, allKeys);
      appendDraftBadge(button, allKeys);
      button.addEventListener("click", () => selectColleague(colleague));
      if (!phone) sidebarEl.appendChild(button);
      for (const panel of subagentPanels.get(colleague.id)?.values() ?? []) {
        const synthetic = colleaguesById.get(panel.syntheticId);
        const nested = document.createElement("button");
        nested.type = "button";
        nested.className = "colleague colleague--nested" + (panel.closed ? " colleague--nested-done" : "") + (panel.syntheticId === activeColleagueId ? " colleague--active" : "");
        nested.appendChild(avatarEl(synthetic));
        const nestedText = document.createElement("span");
        nestedText.className = "colleague__text";
        nestedText.innerHTML = `<span class="colleague__name">${synthetic.name}</span>` + sidebarSubtitleHtml(panel.syntheticId, panel.closed ? "done talking" : synthetic.role);
        nested.appendChild(nestedText);
        appendUnreadBadge(nested, panel.syntheticId);
        nested.addEventListener("click", () => selectColleague(synthetic));
        if (panel.closed) {
          const row = document.createElement("div");
          row.className = "colleague-row";
          nested.classList.add("colleague-row__button");
          row.appendChild(nested);
          const removeButton = document.createElement("button");
          removeButton.type = "button";
          removeButton.className = "colleague-row__remove";
          removeButton.appendChild(xIconEl());
          removeButton.title = "Remove this panel";
          removeButton.setAttribute("aria-label", `Remove subagent panel for ${synthetic.name}`);
          removeButton.addEventListener("click", (event) => {
            event.stopPropagation();
            removeSubagentPanel(colleague.id, panel.id);
          });
          row.appendChild(removeButton);
          afterGrid.appendChild(row);
        } else {
          afterGrid.appendChild(nested);
        }
      }
    }
    if (phone) sidebarEl.appendChild(afterGrid);
    renderChannelsSection();
    renderSessionTabs();
  }
  function openConversationTarget(target) {
    if (target?.channelId && channelsById.has(target.channelId)) selectChannel(channelsById.get(target.channelId));
    else if (target?.colleagueId && colleaguesById.has(target.colleagueId)) selectColleague(colleaguesById.get(target.colleagueId), target.sessionId);
  }
  navigator.serviceWorker?.addEventListener("message", (event) => {
    if (event.data?.type === "open_conversation") openConversationTarget(event.data.target);
  });
  function isPhoneLayout() {
    return !window.matchMedia("(min-width: 721px)").matches;
  }
  function newSessionFormEl(colleague) {
    const formEl = document.createElement("form");
    formEl.className = "session-form";
    const titleInput = document.createElement("input");
    titleInput.type = "text";
    titleInput.placeholder = "What's this session about? (optional)";
    formEl.appendChild(titleInput);
    const submit = document.createElement("button");
    submit.type = "submit";
    submit.textContent = "Start";
    formEl.appendChild(submit);
    formEl.addEventListener("submit", (event) => {
      event.preventDefault();
      socket.send(JSON.stringify({ type: "create_session", colleagueId: colleague.id, title: titleInput.value.trim() }));
    });
    return formEl;
  }
  function renderChannelsSection() {
    const header = document.createElement("div");
    header.className = "sidebar-section-header";
    header.textContent = "Channels";
    sidebarEl.appendChild(header);
    for (const channel of channelsById.values()) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "colleague" + (channel.id === activeChannelId ? " colleague--active" : "");
      const icon = document.createElement("div");
      icon.className = "avatar avatar--initial";
      icon.textContent = "#";
      button.appendChild(icon);
      const text2 = document.createElement("span");
      text2.className = "colleague__text";
      const memberNames = channel.memberIds.map((id) => colleaguesById.get(id)?.name || id).join(", ");
      const typingNames = [...channelTyping.entries()].filter(([, chId]) => chId === channel.id).map(([cId]) => colleaguesById.get(cId)?.name || cId);
      text2.innerHTML = `<span class="colleague__name">#${channel.name}</span>` + (typingNames.length ? `<span class="colleague__role colleague__role--typing">${typingNames.join(", ")} typing\u2026</span>` : `<span class="colleague__role">${memberNames}</span>`);
      button.appendChild(text2);
      const addressed = channel.room?.unreadMentions || 0;
      if (addressed) {
        const badge = document.createElement("span");
        badge.className = "unread-badge unread-badge--mention";
        badge.textContent = `@${addressed}`;
        badge.title = addressed === 1 ? "Addressed to you, not read yet" : `${addressed} addressed to you, not read yet`;
        button.appendChild(badge);
      } else appendUnreadBadge(button, UNREAD_CHANNEL_PREFIX + channel.id);
      appendDraftBadge(button, channelConvKey(channel.id));
      button.addEventListener("click", () => selectChannel(channel));
      sidebarEl.appendChild(button);
    }
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "new-channel-button";
    toggle.innerHTML = "";
    if (showChannelForm) {
      toggle.append(xIconEl(), document.createTextNode(" Cancel"));
    } else {
      toggle.textContent = "+ New channel";
    }
    toggle.addEventListener("click", () => {
      showChannelForm = !showChannelForm;
      renderSidebar();
    });
    sidebarEl.appendChild(toggle);
    if (showChannelForm) sidebarEl.appendChild(channelFormEl());
    {
      const header2 = document.createElement("div");
      header2.className = "sidebar-section-header";
      header2.textContent = "You";
      sidebarEl.appendChild(header2);
      const entry = document.createElement("button");
      entry.type = "button";
      entry.className = "open-questions-entry profile-entry";
      const name = profileDisplayName();
      entry.appendChild(avatarEl({ id: "human:you", name, hasAvatar: false }));
      const label = document.createElement("span");
      label.className = "profile-entry__label";
      const login = githubProfile.account?.login;
      label.textContent = login ? `${name} \xB7 @${login}` : name;
      entry.appendChild(label);
      const waiting = githubProfile.lists ? githubProfile.lists.issues.length + githubProfile.lists.pulls.length + githubProfile.lists.reviews.length : 0;
      if (waiting) {
        const badge = document.createElement("span");
        badge.className = "open-questions-entry__count";
        badge.textContent = String(waiting);
        badge.title = "Open issues and pull requests assigned to you or waiting for your review";
        entry.appendChild(badge);
      }
      entry.setAttribute("aria-label", `Profile${waiting ? `, ${waiting} waiting for you on GitHub` : ""}`);
      entry.addEventListener("click", openProfileView);
      sidebarEl.appendChild(entry);
      const media = document.createElement("button");
      media.type = "button";
      media.className = "open-questions-entry media-entry";
      media.innerHTML = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-5-5-9 8"/></svg>';
      const mediaLabel = document.createElement("span");
      mediaLabel.textContent = "Shared media";
      media.appendChild(mediaLabel);
      media.addEventListener("click", () => openMediaView({ all: true }));
      sidebarEl.appendChild(media);
    }
    if (openQuestions) {
      const header2 = document.createElement("div");
      header2.className = "sidebar-section-header";
      header2.textContent = "Open questions";
      sidebarEl.appendChild(header2);
      const entry = document.createElement("button");
      entry.type = "button";
      entry.className = "open-questions-entry";
      entry.innerHTML = '<span class="open-questions-entry__icon" aria-hidden="true">\u2753</span>';
      const label = document.createElement("span");
      label.textContent = openQuestions.length ? "Waiting for an answer" : "None open";
      entry.appendChild(label);
      if (openQuestions.length) {
        const badge = document.createElement("span");
        badge.className = "open-questions-entry__count";
        badge.textContent = String(openQuestions.length);
        entry.appendChild(badge);
      }
      entry.addEventListener("click", openQuestionsView);
      sidebarEl.appendChild(entry);
    }
  }
  var openQuestions = null;
  function openQuestionsView() {
    artifactViewerEl.hidden = false;
    const panel = document.createElement("div");
    panel.className = "artifact-viewer__panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    const header = document.createElement("div");
    header.className = "artifact-viewer__header";
    const title = document.createElement("h2");
    title.textContent = "Open questions";
    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "Close";
    close.addEventListener("click", closeArtifact);
    header.append(title, close);
    const body = document.createElement("div");
    body.className = "artifact-viewer__body";
    const addForm = document.createElement("form");
    addForm.className = "open-questions-add";
    const addInput = document.createElement("input");
    addInput.type = "text";
    addInput.placeholder = "Add an open question\u2026";
    addInput.setAttribute("aria-label", "New open question");
    const addButton = document.createElement("button");
    addButton.type = "submit";
    addButton.textContent = "Add";
    addForm.append(addInput, addButton);
    addForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const text2 = addInput.value.trim();
      if (!text2) return;
      socket.send(JSON.stringify({ type: "question_add", text: text2 }));
      addInput.value = "";
    });
    const list2 = document.createElement("ul");
    list2.className = "open-questions-list";
    if (!openQuestions?.length) {
      const empty = document.createElement("li");
      empty.className = "open-questions-list__empty";
      empty.textContent = "No open questions. \u2753 on a colleague's message puts one here.";
      list2.appendChild(empty);
    }
    for (const q2 of openQuestions || []) {
      const li = document.createElement("li");
      const text2 = document.createElement("div");
      text2.className = "open-questions-list__text";
      text2.textContent = q2.text;
      const meta = document.createElement("div");
      meta.className = "open-questions-list__meta";
      const date = new Date(q2.createdAt).toLocaleDateString([], { day: "2-digit", month: "2-digit" });
      meta.textContent = [q2.source ? `from ${q2.source}` : null, `noted by ${q2.askedBy}`, date].filter(Boolean).join(" \xB7 ");
      const done = document.createElement("button");
      done.type = "button";
      done.className = "open-questions-list__done";
      done.textContent = "Done";
      done.addEventListener("click", () => socket.send(JSON.stringify({ type: "question_done", id: q2.id })));
      const main = document.createElement("div");
      main.append(text2, meta);
      li.append(main, done);
      list2.appendChild(li);
    }
    body.append(addForm, list2);
    panel.append(header, body);
    artifactViewerEl.replaceChildren(panel);
    artifactViewerEl.dataset.view = "questions";
  }
  function channelFormEl() {
    const formEl = document.createElement("form");
    formEl.id = "channel-form";
    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.placeholder = "Channel name";
    nameInput.required = true;
    formEl.appendChild(nameInput);
    const membersHint = document.createElement("p");
    membersHint.className = "channel-form__hint";
    membersHint.textContent = "Who is in it? Pick at least one.";
    formEl.appendChild(membersHint);
    const members = document.createElement("div");
    members.className = "channel-form__members";
    for (const colleague of colleaguesList) {
      const label = document.createElement("label");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.value = colleague.id;
      label.append(checkbox, document.createTextNode(" " + colleague.name));
      members.appendChild(label);
    }
    formEl.appendChild(members);
    const submit = document.createElement("button");
    submit.type = "submit";
    submit.textContent = "Create";
    formEl.appendChild(submit);
    const syncSubmit = () => {
      submit.disabled = !nameInput.value.trim() || !members.querySelector("input:checked");
    };
    nameInput.addEventListener("input", syncSubmit);
    members.addEventListener("change", syncSubmit);
    syncSubmit();
    formEl.addEventListener("submit", (event) => {
      event.preventDefault();
      const memberIds = [...members.querySelectorAll("input:checked")].map((c3) => c3.value);
      const name = nameInput.value.trim();
      if (!name || memberIds.length === 0) return;
      socket.send(JSON.stringify({ type: "create_channel", name, memberIds }));
      showChannelForm = false;
      renderSidebar();
    });
    return formEl;
  }
  async function loadRoster({ preserveSelection = false } = {}) {
    const statusRes = await fetch("api/status");
    const { persisted, teamName, version, claudeToken, pushKey: serverPushKey, person } = await statusRes.json();
    personName = person || "";
    loadGithubProfile();
    fetch("api/open-questions").then((r3) => r3.json()).then((list2) => {
      openQuestions = list2;
      renderSidebar();
    }).catch(() => {
    });
    renderClaudeToken(claudeToken);
    pushKey = serverPushKey || null;
    issueLinkEl.href = buildIssueUrl({ version, userAgent: navigator.userAgent });
    noPersistenceBannerEl.hidden = persisted;
    brandNameEl.textContent = teamName;
    brandNameEl.title = teamName;
    BASE_TITLE = `${teamName} chat`;
    refreshUnreadTitle();
    brandLogoEl.src = "logo.png";
    refreshPlanUsage();
    const res = await fetch("api/colleagues");
    colleaguesList = await res.json();
    const rosterIds = new Set(colleaguesList.map((c3) => c3.id));
    for (const id of [...colleaguesById.keys()]) {
      if (!isSubagentThread(id) && !rosterIds.has(id)) colleaguesById.delete(id);
    }
    for (const colleague of colleaguesList) colleaguesById.set(colleague.id, colleague);
    try {
      const subRes = await fetch("api/subagent-threads");
      if (subRes.ok) restoreSubagentPanels(await subRes.json());
    } catch {
    }
    const channelsRes = await fetch("api/channels");
    const channels = await channelsRes.json();
    channelsById.clear();
    for (const channel of channels) channelsById.set(channel.id, channel);
    const statsRes = await fetch("api/colleague-stats");
    for (const [key, stats] of Object.entries(await statsRes.json())) colleagueStats.set(key, stats);
    const permissionsRes = await fetch("api/permissions");
    permissionStates.clear();
    for (const state of await permissionsRes.json()) applyPermissionState(state);
    const gatekeeperUsageRes = await fetch("api/gatekeeper-usage");
    gatekeeperUsage = await gatekeeperUsageRes.json();
    await Promise.all(
      colleaguesList.map(async (colleague) => {
        const sessionsRes = await fetch(`api/sessions?colleagueId=${encodeURIComponent(colleague.id)}`);
        colleagueSessions.set(colleague.id, await sessionsRes.json());
      })
    );
    refreshNotifyPermissionButton();
    if (!preserveSelection && "Notification" in window && Notification.permission === "default") {
      Notification.requestPermission().then(refreshNotifyPermissionButton).catch(() => {
      });
    }
    renderSidebar();
    if (preserveSelection) {
      renderPaneHeader();
      return;
    }
    const restore = pickConversationToRestore(recallOpenConversation(), {
      colleagueIds: colleaguesList.map((c3) => c3.id),
      channelIds: [...channelsById.keys()],
      sessionIdsByColleague: Object.fromEntries([...colleagueSessions].map(([id, sessions]) => [id, sessions.map((x2) => x2.id)])),
      defaultSessionId: DEFAULT_SESSION_ID
    });
    const fromNotification = (() => {
      try {
        const raw = new URLSearchParams(location.search).get("open");
        return raw ? JSON.parse(raw) : null;
      } catch {
        return null;
      }
    })();
    if (fromNotification) {
      window.history.replaceState(null, "", location.pathname);
      openConversationTarget(fromNotification);
      return;
    }
    if (isPhoneLayout()) return;
    if (restore?.channelId) selectChannel(channelsById.get(restore.channelId));
    else if (restore) selectColleague(colleaguesById.get(restore.colleagueId), restore.sessionId);
    else if (colleaguesList.length > 0) selectColleague(colleaguesList[0]);
  }
  notifyPermissionButtonEl.addEventListener("click", () => {
    Notification.requestPermission().then(refreshNotifyPermissionButton).catch(() => {
    });
  });
  function loadAttachmentFromFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      pendingAttachment = { name: file.name || "pasted-image", mimeType: file.type, dataUrl, data: dataUrl.split(",")[1] };
      renderAttachmentPreview();
    };
    reader.readAsDataURL(file);
  }
  fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    if (!file) return;
    loadAttachmentFromFile(file);
  });
  input.addEventListener("paste", (event) => {
    const items = event.clipboardData?.items;
    if (!items) return;
    const imageItem = [...items].find((item) => item.type.startsWith("image/"));
    if (!imageItem) return;
    event.preventDefault();
    const file = imageItem.getAsFile();
    if (file) loadAttachmentFromFile(file);
  });
  function renderAttachmentPreview() {
    attachmentPreviewEl.innerHTML = "";
    attachmentPreviewEl.hidden = !pendingAttachment;
    if (!pendingAttachment) return;
    const img = document.createElement("img");
    img.src = pendingAttachment.dataUrl;
    img.alt = pendingAttachment.name;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.appendChild(xIconEl());
    remove.setAttribute("aria-label", `Discard attachment ${pendingAttachment.name}`);
    remove.addEventListener("click", () => {
      pendingAttachment = null;
      fileInput.value = "";
      renderAttachmentPreview();
    });
    attachmentPreviewEl.append(img, remove);
  }
  var mentionAutocompleteEl = document.getElementById("mention-autocomplete");
  var mentionState = null;
  function mentionCandidates(query) {
    const channel = activeChannelId && channelsById.get(activeChannelId);
    const q2 = query.toLowerCase();
    const named = colleaguesList.filter((c3) => c3.id.toLowerCase().startsWith(q2) || c3.name.toLowerCase().startsWith(q2)).map((c3) => ({ id: c3.id, name: c3.name, inChannel: channel ? channel.memberIds.includes(c3.id) : void 0 })).sort((a3, b2) => a3.inChannel !== b2.inChannel ? a3.inChannel ? -1 : 1 : a3.name.localeCompare(b2.name));
    const everyone = channel ? ["all", "everyone"].filter((kw) => kw.startsWith(q2)).map((kw) => ({ id: kw, name: "Everyone in this channel", inChannel: true })) : [];
    const people = channel?.room ? (channel.room.members || []).map((m4) => ({ id: personHandle(m4.name), name: m4.name, person: true })).filter((p3) => p3.id.startsWith(q2) || p3.name.toLowerCase().startsWith(q2)).filter((p3) => !colleaguesById.has(p3.id)) : [];
    return [...people, ...named, ...everyone];
  }
  function mentionsMe(text2) {
    const room = [...channelsById.values()].find((c3) => c3.room)?.room;
    const me = room?.you?.name || roomSelfName;
    if (!me) return false;
    const handle = personHandle(me);
    return [...String(text2 || "").matchAll(/@([a-z][a-z0-9_-]*)/gi)].some((m4) => m4[1].toLowerCase() === handle);
  }
  var roomSelfName = null;
  var PERSON_COLORS = ["#1f9d74", "#d9730d", "#8b5cf6", "#0e9fb3", "#be185d", "#7c8a12"];
  function personColor(senderId) {
    const id = String(senderId).replace(/^human:/, "");
    const room = [...channelsById.values()].find((c3) => c3.room)?.room;
    const ids = (room?.members || []).map((m4) => m4.id).sort();
    const index = ids.indexOf(id);
    if (index !== -1) return PERSON_COLORS[index % PERSON_COLORS.length];
    let h3 = 0;
    for (const ch of id) h3 = h3 * 31 + ch.charCodeAt(0) >>> 0;
    return PERSON_COLORS[h3 % PERSON_COLORS.length];
  }
  function personHandle(name) {
    return String(name || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9_-]/g, "");
  }
  function currentMentionToken() {
    const caret = input.selectionStart;
    const match = input.value.slice(0, caret).match(/@([a-z0-9_-]*)$/i);
    return match ? { start: caret - match[0].length, end: caret, query: match[1] } : null;
  }
  var CHAT_COMMANDS = [
    {
      name: "new",
      description: "Start a new conversation with her",
      where: "colleague",
      run: () => {
        const colleague = colleaguesById.get(activeColleagueId);
        if (colleague) selectColleague(colleague, NEW_SESSION);
      }
    },
    {
      name: "call",
      description: "Start or join the video call of the team room",
      where: "room",
      run: () => startOrJoinRoomCall(activeChannelId)
    },
    // GitHub search: the words after the command search as you type, picking
    // a result puts its link in the composer (the message then shows its card).
    { name: "issue", argumentHint: "<search words>", description: "Find a GitHub issue and put its link here", search: "issue", run: () => "keep" },
    { name: "pr", argumentHint: "<search words>", description: "Find a GitHub pull request and put its link here", search: "pull", run: () => "keep" }
  ];
  function chatCommandsHere() {
    const room = Boolean(activeChannelId && channelsById.get(activeChannelId)?.room);
    const colleague = Boolean(!activeChannelId && activeColleagueId && !isSubagentThread(activeColleagueId));
    return CHAT_COMMANDS.filter((c3) => c3.where === "room" ? room : c3.where === "colleague" ? colleague : true);
  }
  var colleagueCommands = /* @__PURE__ */ new Map();
  function colleagueCommandsFor(colleagueId) {
    const known = colleagueCommands.get(colleagueId);
    if (known && (known.loading || Date.now() - known.at < (known.started ? 12e4 : 5e3))) return known;
    const entry = { at: Date.now(), started: true, commands: known?.commands || [], loading: true };
    colleagueCommands.set(colleagueId, entry);
    const sessionId = activeSessionId && activeSessionId !== NEW_SESSION ? activeSessionId : "";
    fetch(`api/commands?colleagueId=${encodeURIComponent(colleagueId)}${sessionId ? `&sessionId=${encodeURIComponent(sessionId)}` : ""}`).then((r3) => r3.json()).then((data) => {
      entry.started = Boolean(data.started);
      entry.commands = data.supported ? data.commands : [];
    }).catch(() => {
    }).finally(() => {
      entry.loading = false;
      entry.at = Date.now();
      if (mentionState?.kind === "command") refreshSlashList();
    });
    return entry;
  }
  function currentSlashToken() {
    const caret = input.selectionStart;
    const before = input.value.slice(0, caret);
    const search = before.match(/^\/(issue|pr)\s+([\s\S]*)$/i);
    if (search) return { start: 0, end: input.value.length, query: "", search: search[1].toLowerCase() === "pr" ? "pull" : "issue", words: search[2].trim() };
    const match = before.match(/^\/([A-Za-z0-9:_-]*)$/);
    return match ? { start: 0, end: caret, query: match[1] } : null;
  }
  var githubSearchTimer = null;
  var githubSearchState = { key: "", loading: false, results: [], error: null, owner: null };
  var githubSearchAll = false;
  function githubSearchFor(kind, words) {
    const key = `${kind}
${githubSearchAll}
${words}`;
    if (githubSearchState.key === key) return githubSearchState;
    clearTimeout(githubSearchTimer);
    githubSearchState = { key, loading: Boolean(words), results: [], error: null, owner: githubSearchState.owner };
    if (!words) return githubSearchState;
    const state = githubSearchState;
    githubSearchTimer = setTimeout(() => {
      fetch(`api/github-search?kind=${kind}&q=${encodeURIComponent(words)}${githubSearchAll ? "&all=1" : ""}`).then((r3) => r3.json()).then((data) => {
        state.results = data.results || [];
        state.error = data.error || null;
        state.owner = data.owner || null;
      }).catch(() => {
        state.error = "failed";
      }).finally(() => {
        state.loading = false;
        if (githubSearchState === state && mentionState?.kind === "command") refreshSlashList();
      });
    }, 300);
    return state;
  }
  function slashCandidates(query) {
    const q2 = query.toLowerCase();
    const fits = (name2) => name2.toLowerCase().startsWith(q2);
    const own = chatCommandsHere().filter((c3) => fits(c3.name)).map((c3) => ({ name: c3.name, description: c3.description, argumentHint: c3.argumentHint || "", chat: true }));
    if (activeChannelId || !activeColleagueId || isSubagentThread(activeColleagueId)) return { matches: own, note: null };
    const hers = colleagueCommandsFor(activeColleagueId);
    const theirs = hers.commands.filter((c3) => fits(c3.name) && !own.some((o3) => o3.name === c3.name)).map((c3) => ({ name: c3.name, description: c3.description, argumentHint: c3.argumentHint }));
    const name = colleaguesById.get(activeColleagueId)?.name || "her";
    const note = hers.loading && !hers.commands.length ? `Loading ${name}'s commands\u2026` : !hers.started ? `${name}'s own commands show once this conversation has started.` : null;
    return { matches: [...own, ...theirs], note };
  }
  function refreshSlashList() {
    const token = currentSlashToken();
    if (!token) {
      closeMentionAutocomplete();
      return;
    }
    if (token.search) {
      const found = githubSearchFor(token.search, token.words);
      const what = `${githubSearchAll ? "" : "open "}${token.search === "pull" ? "pull requests" : "issues"}`;
      const where = found.owner ? ` in ${found.owner}` : "";
      const note2 = !token.words ? `Type words to search ${what}${where}; repo:owner/name searches one repository.` : found.loading ? `Searching ${what}\u2026` : found.error === "unavailable" ? "GitHub search needs the GitHub CLI (gh) on this server." : found.error ? "The search did not work. Try other words." : !found.results.length ? `No ${what} found${where}.` : null;
      const keep2 = mentionState?.kind === "command" && mentionState.search ? Math.min(mentionState.selectedIndex, Math.max(found.results.length - 1, 0)) : 0;
      mentionState = { kind: "command", ...token, matches: found.loading ? [] : found.results.map((r3) => ({ ...r3, result: true })), note: note2, selectedIndex: keep2, searchSwitch: Boolean(token.words) };
      renderMentionAutocomplete();
      return;
    }
    const { matches, note } = slashCandidates(token.query);
    if (!matches.length && !note) {
      closeMentionAutocomplete();
      return;
    }
    const keep = mentionState?.kind === "command" ? Math.min(mentionState.selectedIndex, Math.max(matches.length - 1, 0)) : 0;
    mentionState = { kind: "command", ...token, matches, note, selectedIndex: keep };
    renderMentionAutocomplete();
  }
  function runChatCommand(text2) {
    const match = String(text2).trim().match(/^\/([A-Za-z0-9:_-]+)(?:\s+([\s\S]*))?$/);
    if (!match) return false;
    const command = chatCommandsHere().find((c3) => c3.name === match[1].toLowerCase());
    if (!command) return false;
    return command.run(match[2] || "") || true;
  }
  function closeMentionAutocomplete() {
    mentionState = null;
    mentionAutocompleteEl.hidden = true;
    mentionAutocompleteEl.innerHTML = "";
  }
  function renderMentionAutocomplete() {
    mentionAutocompleteEl.innerHTML = "";
    mentionAutocompleteEl.hidden = false;
    mentionAutocompleteEl.classList.toggle("mention-autocomplete--commands", mentionState.kind === "command");
    if (mentionState.kind === "command") {
      mentionState.matches.forEach((candidate, index) => {
        const li = document.createElement("li");
        li.className = "command-candidate";
        if (candidate.result) {
          li.classList.add("command-candidate--result", `command-candidate--${candidate.state}`);
          li.setAttribute("aria-selected", String(index === mentionState.selectedIndex));
          const where = document.createElement("span");
          where.className = "command-candidate__name";
          where.textContent = `${candidate.repo} #${candidate.number}`;
          const state = document.createElement("span");
          state.className = "command-candidate__args";
          state.textContent = `${GH_STATE_LABEL[candidate.state] || candidate.state}${candidate.updatedAt ? ` \xB7 ${relativeTime(candidate.updatedAt)}` : ""}`;
          const title = document.createElement("span");
          title.className = "command-candidate__description";
          title.textContent = candidate.title;
          li.append(where, state, title);
          li.addEventListener("mousedown", (event) => {
            event.preventDefault();
            acceptMention(candidate);
          });
          if (index === mentionState.selectedIndex) requestAnimationFrame(() => li.scrollIntoView({ block: "nearest" }));
          mentionAutocompleteEl.appendChild(li);
          return;
        }
        li.setAttribute("aria-selected", String(index === mentionState.selectedIndex));
        const name = document.createElement("span");
        name.className = "command-candidate__name";
        name.textContent = `/${candidate.name}`;
        li.appendChild(name);
        if (candidate.argumentHint) {
          const hint = document.createElement("span");
          hint.className = "command-candidate__args";
          hint.textContent = candidate.argumentHint;
          li.appendChild(hint);
        }
        const what = document.createElement("span");
        what.className = "command-candidate__description";
        what.textContent = candidate.description || "";
        li.appendChild(what);
        li.addEventListener("mousedown", (event) => {
          event.preventDefault();
          acceptMention(candidate);
        });
        if (index === mentionState.selectedIndex) requestAnimationFrame(() => li.scrollIntoView({ block: "nearest" }));
        mentionAutocompleteEl.appendChild(li);
      });
      if (mentionState.note) {
        const li = document.createElement("li");
        li.className = "command-candidate command-candidate--note";
        li.textContent = mentionState.note;
        mentionAutocompleteEl.appendChild(li);
      }
      if (mentionState.searchSwitch) {
        const li = document.createElement("li");
        li.className = "command-candidate command-candidate--switch";
        li.setAttribute("role", "switch");
        li.setAttribute("aria-checked", String(githubSearchAll));
        li.textContent = githubSearchAll ? "Showing closed and merged too \xB7 show only open ones" : "Only open ones \xB7 show closed and merged too";
        li.addEventListener("mousedown", (event) => {
          event.preventDefault();
          githubSearchAll = !githubSearchAll;
          refreshSlashList();
        });
        mentionAutocompleteEl.appendChild(li);
      }
      return;
    }
    mentionState.matches.forEach((candidate, index) => {
      const li = document.createElement("li");
      li.setAttribute("aria-selected", String(index === mentionState.selectedIndex));
      const known = colleaguesById.get(candidate.id);
      if (candidate.person) {
        li.appendChild(avatarEl({ id: `human:${candidate.id}`, name: candidate.name, hasAvatar: false }));
      } else if (known) {
        li.appendChild(avatarEl(known));
      } else {
        const icon = document.createElement("div");
        icon.className = "avatar avatar--initial";
        icon.textContent = "@";
        li.appendChild(icon);
      }
      li.appendChild(document.createTextNode(candidate.name));
      if (candidate.inChannel === false) {
        li.classList.add("mention-candidate--outside");
        const hint = document.createElement("span");
        hint.className = "mention-candidate__hint";
        hint.textContent = "not in this channel";
        li.appendChild(hint);
      }
      li.addEventListener("mousedown", (event) => {
        event.preventDefault();
        acceptMention(candidate);
      });
      mentionAutocompleteEl.appendChild(li);
    });
  }
  function acceptMention(candidate) {
    if (!candidate) return;
    const { start, end } = mentionState;
    const insertion = candidate.result ? `${candidate.url} ` : mentionState.kind === "command" ? `/${candidate.name} ` : `@${candidate.id} `;
    input.value = input.value.slice(0, start) + insertion + input.value.slice(end);
    const caret = start + insertion.length;
    input.focus();
    input.setSelectionRange(caret, caret);
    autoResizeComposer();
    closeMentionAutocomplete();
  }
  var COMPOSER_MAX_HEIGHT = 192;
  function autoResizeComposer() {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, COMPOSER_MAX_HEIGHT) + "px";
  }
  input.addEventListener("input", () => {
    if (channelsById.get(activeChannelId)?.room) announceTyping();
    autoResizeComposer();
    if (currentSlashToken()) {
      refreshSlashList();
      return;
    }
    const token = currentMentionToken();
    const matches = token ? mentionCandidates(token.query) : [];
    if (matches.length === 0) {
      closeMentionAutocomplete();
      return;
    }
    mentionState = { kind: "mention", ...token, matches, selectedIndex: 0 };
    renderMentionAutocomplete();
  });
  input.addEventListener("keydown", (event) => {
    if (mentionState && mentionState.matches.length) {
      const { matches } = mentionState;
      if (event.key === "ArrowDown") {
        event.preventDefault();
        mentionState.selectedIndex = (mentionState.selectedIndex + 1) % matches.length;
        renderMentionAutocomplete();
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        mentionState.selectedIndex = (mentionState.selectedIndex - 1 + matches.length) % matches.length;
        renderMentionAutocomplete();
      } else if (event.key === "Enter" || event.key === "Tab") {
        event.preventDefault();
        acceptMention(matches[mentionState.selectedIndex]);
      } else if (event.key === "Escape") {
        closeMentionAutocomplete();
      }
      return;
    }
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (event.altKey && !sendMenuButtonEl.hidden) form.requestSubmit(queueButtonEl);
      else form.requestSubmit();
    }
  });
  input.addEventListener("blur", () => closeMentionAutocomplete());
  function newMessageId() {
    if (globalThis.crypto?.randomUUID) return crypto.randomUUID();
    return `m-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }
  var replyTarget = null;
  var replyBarEl = document.createElement("div");
  replyBarEl.id = "reply-bar";
  replyBarEl.hidden = true;
  form.parentNode.insertBefore(replyBarEl, form);
  function excerptOf(text2) {
    return String(text2 || "").split("\n").filter((line) => !line.startsWith(">")).join(" ").replace(/\s+/g, " ").trim().slice(0, 160);
  }
  function quoteOf(target) {
    return `> **${target.name}:** ${target.excerpt}${target.excerpt.length >= 160 ? "\u2026" : ""}

`;
  }
  function startReply(senderId, name, text2, roomId = null) {
    replyTarget = { senderId, name, excerpt: excerptOf(text2) || "Picture", roomId };
    replyBarEl.hidden = false;
    replyBarEl.innerHTML = "";
    const label = document.createElement("span");
    label.className = "reply-bar__text";
    label.textContent = `Reply to ${name}: ${replyTarget.excerpt}`;
    const cancel = document.createElement("button");
    cancel.type = "button";
    cancel.setAttribute("aria-label", "Cancel reply");
    cancel.appendChild(xIconEl());
    cancel.addEventListener("click", clearReply);
    replyBarEl.append(label, cancel);
    input.focus();
  }
  function replyToChannelItem(item) {
    const isYou = item.senderId === "you";
    const sender = colleaguesById.get(item.senderId);
    const name = isYou ? "You" : item.senderName || sender?.name || "";
    const isRoom = Boolean(channelsById.get(activeChannelId)?.room);
    startReply(isYou ? null : item.senderId, name, item.text, isRoom ? item.roomId : null);
  }
  var ROOM_EMOJI = ["\u{1F44D}", "\u2764\uFE0F", "\u{1F602}", "\u{1F62E}", "\u{1F622}", "\u{1F64F}"];
  var reactionPickerFor = null;
  var reactionPickerHeldAt = 0;
  var reactionPickerBelow = false;
  var pickerKeys = /* @__PURE__ */ new WeakMap();
  var pickerKeyCount = 0;
  function pickerKeyOf(item) {
    if (item.roomId != null) return `r${item.roomId}`;
    if (!pickerKeys.has(item)) pickerKeys.set(item, `m${++pickerKeyCount}`);
    return pickerKeys.get(item);
  }
  function renderActiveMessages() {
    if (activeChannelId) renderChannelMessages();
    else renderMessages();
  }
  function toggleRoomReaction(roomId, emoji) {
    socket.send(JSON.stringify({ type: "room_react", roomId, emoji }));
  }
  function toggleReactionPicker(key, { held = false } = {}) {
    reactionPickerFor = reactionPickerFor === key ? null : key;
    reactionPickerHeldAt = held ? Date.now() : 0;
    const bubble = messagesEl.querySelector(`.message[data-picker-key="${key}"] > span`);
    reactionPickerBelow = Boolean(bubble) && bubble.getBoundingClientRect().top - messagesEl.getBoundingClientRect().top < 112;
    renderActiveMessages();
    const picker = messagesEl.querySelector(".reaction-picker");
    if (picker) {
      const rect = picker.getBoundingClientRect();
      const margin = 8;
      const shift = rect.right > window.innerWidth - margin ? window.innerWidth - margin - rect.right : rect.left < margin ? margin - rect.left : 0;
      if (shift) picker.style.transform = `translateX(${Math.round(shift)}px)`;
    }
  }
  function closeReactionPicker() {
    if (reactionPickerFor === null) return;
    reactionPickerFor = null;
    renderActiveMessages();
  }
  document.addEventListener("click", (event) => {
    if (Date.now() - reactionPickerHeldAt < 800) return;
    if (reactionPickerFor !== null && !event.target.closest?.(".reaction-picker")) closeReactionPicker();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeReactionPicker();
  });
  function deleteRoomMessage(item) {
    if (item.roomId == null || socket.readyState !== WebSocket.OPEN) return;
    const what = item.attachments?.length ? item.text ? "message and its pictures" : "picture" : "message";
    if (!window.confirm(`Delete this ${what} for everybody? This cannot be undone.`)) return;
    socket.send(JSON.stringify({ type: "room_message_delete", id: item.roomId }));
  }
  function deleteRoomArtifact(item) {
    if (!item.artifact || socket.readyState !== WebSocket.OPEN) return;
    if (!window.confirm(`Delete \u201C${item.artifact.title}\u201D from the room for everybody? This cannot be undone.`)) return;
    socket.send(JSON.stringify({ type: "room_artifact_delete", id: item.artifact.id }));
  }
  function jumpToRoomMessage(roomId) {
    const el = messagesEl.querySelector(`.message[data-room-id="${Number(roomId)}"]`);
    if (!el) return;
    el.scrollIntoView({ block: "center", behavior: "smooth" });
    el.classList.remove("message--highlight");
    void el.offsetWidth;
    el.classList.add("message--highlight");
    setTimeout(() => el.classList.remove("message--highlight"), 1600);
  }
  (function installRoomGestures() {
    const SWIPE_REPLY_PX = 56;
    const HOLD_MS = 450;
    let start = null;
    let holdTimer = null;
    const itemFor = (el) => (channelMessages.get(activeChannelId) || []).find((m4) => m4.roomId === Number(el.dataset.roomId));
    const reset = () => {
      clearTimeout(holdTimer);
      if (start?.el) {
        start.el.style.transform = "";
        start.el.classList.remove("message--swiping");
      }
      start = null;
    };
    messagesEl.addEventListener("touchstart", (e3) => {
      if (e3.touches.length !== 1 || !activeChannelId) return;
      if (e3.target.closest("iframe, input, textarea, .reaction-picker")) return;
      const onControl = Boolean(e3.target.closest("button, a, img"));
      const el = e3.target.closest(".message--room");
      if (!el) return;
      const item = itemFor(el);
      if (!item) return;
      start = { x: e3.touches[0].clientX, y: e3.touches[0].clientY, dx: 0, el, item, swiping: false };
      holdTimer = onControl ? null : setTimeout(() => {
        if (!start || start.swiping) return;
        navigator.vibrate?.(10);
        toggleReactionPicker(pickerKeyOf(item), { held: true });
      }, HOLD_MS);
    }, { passive: true });
    messagesEl.addEventListener("touchmove", (e3) => {
      if (!start) return;
      const dx = e3.touches[0].clientX - start.x;
      const dy = e3.touches[0].clientY - start.y;
      if (!start.swiping) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        clearTimeout(holdTimer);
        if (dx <= 0 || Math.abs(dy) >= dx) {
          reset();
          return;
        }
        start.swiping = true;
        start.el.classList.add("message--swiping");
      }
      if (e3.cancelable) e3.preventDefault();
      start.dx = dx;
      start.el.style.transform = `translateX(${Math.min(Math.max(dx, 0), SWIPE_REPLY_PX + 24)}px)`;
    }, { passive: false });
    const end = () => {
      if (!start) return;
      const { swiping, item, dx } = start;
      reset();
      if (swiping && dx >= SWIPE_REPLY_PX) replyToChannelItem(item);
    };
    messagesEl.addEventListener("touchend", end);
    messagesEl.addEventListener("touchcancel", reset);
    messagesEl.addEventListener("contextmenu", (e3) => {
      if (e3.target.closest(".message--room") && window.matchMedia("(hover: none)").matches) e3.preventDefault();
    });
  })();
  function clearReply() {
    replyTarget = null;
    replyBarEl.hidden = true;
    replyBarEl.innerHTML = "";
  }
  var REACTION_SET = [
    { key: "yes", emoji: "\u{1F44D}", label: "Yes, go ahead" },
    { key: "no", emoji: "\u2716\uFE0F", label: "No, or another proposal" },
    { key: "knowledge", emoji: "\u{1F4D6}", label: "Use or record this in the team knowledge" },
    { key: "question", emoji: "\u2753", label: "Note this as an open question" }
  ];
  function reactionsFor(item) {
    const lastLine = String(item.text || "").trim().split("\n").filter(Boolean).pop() || "";
    const asks = /\?[)*_\s]*$/.test(lastLine);
    return REACTION_SET.filter((r3) => r3.key !== "yes" || asks);
  }
  function sendReaction(key, colleagueId, name, text2, roomId = null) {
    const reaction = REACTION_SET.find((r3) => r3.key === key);
    if (!reaction) return;
    const inRoom = activeChannelId && roomId != null;
    const body = inRoom ? reaction.emoji : quoteOf({ name, excerpt: excerptOf(text2) }) + reaction.emoji;
    if (key === "question" && openQuestions) {
      const full = String(text2 || "").split("\n").filter((l3) => !l3.startsWith(">")).join(" ").replace(/\s+/g, " ").trim().slice(0, 600);
      socket.send(JSON.stringify({ type: "question_add", text: full, source: name }));
    }
    if (activeChannelId) {
      socket.send(JSON.stringify({ type: "channel_message", channelId: activeChannelId, text: body, attachments: [], replyTo: inRoom ? roomId : colleagueId, reaction: key }));
      return;
    }
    const convK = activeConvKey();
    if (!history.has(convK)) history.set(convK, []);
    const typing = isTyping(convK);
    const kind = pickSendKind({ typing, requested: void 0 });
    const clientId = newMessageId();
    history.get(convK).push({ role: "you", text: body, attachments: [], createdAt: (/* @__PURE__ */ new Date()).toISOString(), pending: typing, clientId, kind });
    renderMessages({ forceScrollToBottom: true });
    socket.send(JSON.stringify({ colleagueId: activeColleagueId, sessionId: activeSessionId, id: clientId, kind, text: body, attachments: [], reaction: key }));
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    closeMentionAutocomplete();
    if (!sendMenuEl.hidden) {
      closeSendMenu();
      input.focus();
    }
    const typed = input.value.trim();
    if (!typed && !pendingAttachment) return;
    const ran = !pendingAttachment && runChatCommand(typed);
    if (ran) {
      if (ran !== "keep") {
        input.value = "";
        autoResizeComposer();
        clearReply();
      }
      return;
    }
    const roomReply = replyTarget?.roomId != null && Boolean(channelsById.get(activeChannelId)?.room);
    const replyTo = roomReply ? replyTarget.roomId : replyTarget?.senderId || null;
    const text2 = replyTarget && typed && !roomReply ? quoteOf(replyTarget) + typed : typed;
    clearReply();
    if (activeChannelId) {
      const channelAttachments = pendingAttachment ? [pendingAttachment] : [];
      socket.send(JSON.stringify({
        type: "channel_message",
        channelId: activeChannelId,
        text: text2,
        replyTo,
        attachments: channelAttachments.map((a3) => ({ name: a3.name, mimeType: a3.mimeType, data: a3.data }))
      }));
      drafts.delete(channelConvKey(activeChannelId));
      input.value = "";
      autoResizeComposer();
      pendingAttachment = null;
      fileInput.value = "";
      renderAttachmentPreview();
      return;
    }
    if (!activeColleagueId) return;
    if (activeSessionId === NEW_SESSION) {
      if (pendingFirstMessage) return;
      const requestId = newMessageId();
      pendingFirstMessage = { requestId, text: input.value, attachment: pendingAttachment };
      const title = (typed || "New conversation").replace(/\s+/g, " ").slice(0, 40);
      socket.send(JSON.stringify({ type: "create_session", colleagueId: activeColleagueId, title, requestId }));
      drafts.delete(activeConvKey());
      return;
    }
    const key = activeConvKey();
    if (cliInfo.get(key)?.handedOver) {
      if (!window.confirm("The terminal may be using this session. Take it back and send?")) return;
      cliInfo.set(key, { ...cliInfo.get(key), handedOver: false });
      renderHandoverNotice();
      socket.send(JSON.stringify({ type: "take_back_terminal", colleagueId: activeColleagueId, sessionId: activeSessionId }));
    }
    if (!history.has(key)) history.set(key, []);
    const attachments = pendingAttachment ? [pendingAttachment] : [];
    const typing = isTyping(key);
    const kind = pickSendKind({ typing, requested: event.submitter?.dataset.kind });
    const clientId = newMessageId();
    history.get(key).push({ role: "you", text: text2, attachments, createdAt: (/* @__PURE__ */ new Date()).toISOString(), pending: typing, clientId, kind });
    renderMessages({ forceScrollToBottom: true });
    {
      const rosterColleague = colleaguesById.get(activeColleagueId);
      if (rosterColleague) {
        rosterColleague.lastMessage = { role: "you", text: text2 || "Sent an attachment" };
        renderSidebar();
      }
    }
    socket.send(JSON.stringify({
      colleagueId: activeColleagueId,
      sessionId: activeSessionId,
      id: clientId,
      kind,
      text: text2,
      attachments: attachments.map((a3) => ({ name: a3.name, mimeType: a3.mimeType, data: a3.data }))
    }));
    drafts.delete(key);
    input.value = "";
    autoResizeComposer();
    pendingAttachment = null;
    fileInput.value = "";
    renderAttachmentPreview();
  });
  var PULL_TRIGGER_PX = 56;
  var PULL_MAX_PX = 72;
  var PULL_DAMPING = 0.45;
  var PULL_MIN_SPIN_MS = 450;
  function attachPullToRefresh(scroller, onRefresh, surface) {
    const indicator = document.createElement("div");
    indicator.className = "pull-refresh";
    indicator.style.setProperty("--pull-surface", surface);
    indicator.setAttribute("aria-hidden", "true");
    const spinner = document.createElement("span");
    spinner.className = "pull-refresh__spinner";
    indicator.appendChild(spinner);
    document.body.appendChild(indicator);
    let startY = null;
    let pull = 0;
    let busy = false;
    function setPull(px) {
      pull = px;
      indicator.style.setProperty("--pull", `${px}px`);
      indicator.style.setProperty("--pull-progress", String(Math.min(px / PULL_TRIGGER_PX, 1)));
      indicator.classList.toggle("pull-refresh--armed", px >= PULL_TRIGGER_PX);
    }
    function hide() {
      setPull(0);
      indicator.classList.remove("pull-refresh--visible");
    }
    scroller.addEventListener("touchstart", (e3) => {
      if (busy || e3.touches.length !== 1) return;
      if (scroller.scrollTop > 0) return;
      startY = e3.touches[0].clientY;
      const rect = scroller.getBoundingClientRect();
      indicator.style.left = `${rect.left}px`;
      indicator.style.width = `${rect.width}px`;
      indicator.style.top = `${rect.top}px`;
      indicator.classList.remove("pull-refresh--settling");
    }, { passive: true });
    scroller.addEventListener("touchmove", (e3) => {
      if (startY === null) return;
      const delta = e3.touches[0].clientY - startY;
      if (delta <= 0 || scroller.scrollTop > 0) {
        startY = null;
        hide();
        return;
      }
      e3.preventDefault();
      indicator.classList.add("pull-refresh--visible");
      setPull(Math.min(delta * PULL_DAMPING, PULL_MAX_PX));
    }, { passive: false });
    async function release() {
      if (startY === null) return;
      startY = null;
      indicator.classList.add("pull-refresh--settling");
      if (pull < PULL_TRIGGER_PX) {
        hide();
        return;
      }
      busy = true;
      indicator.classList.add("pull-refresh--busy");
      setPull(PULL_TRIGGER_PX);
      try {
        reconnectIfDead();
        await Promise.all([
          onRefresh(),
          new Promise((resolve) => setTimeout(resolve, PULL_MIN_SPIN_MS))
        ]);
      } catch {
      } finally {
        busy = false;
        indicator.classList.remove("pull-refresh--busy");
        hide();
      }
    }
    scroller.addEventListener("touchend", release, { passive: true });
    scroller.addEventListener("touchcancel", release, { passive: true });
  }
  async function refreshActiveConversation() {
    if (activeChannelId) {
      const channelId = activeChannelId;
      await loadChannelHistory(channelId, { force: true });
      if (activeChannelId === channelId) renderChannelMessages();
      return;
    }
    if (!activeColleagueId) return;
    const key = activeConvKey();
    const colleagueId = activeColleagueId;
    const sessionId = activeSessionId;
    await loadColleagueHistory(colleagueId, sessionId, key, { force: true });
    if (activeConvKey() === key) renderMessages();
  }
  attachPullToRefresh(messagesEl, refreshActiveConversation, "var(--bg)");
  attachPullToRefresh(sidebarEl, () => loadRoster({ preserveSelection: true }), "var(--bg-sidebar)");
  loadRoster();
  refreshWorkforceStatus();
})();
/*! Bundled license information:

markdown-it/dist/markdown-it.mjs:
  (*! markdown-it 15.0.3 https://github.com/markdown-it/markdown-it @license MIT *)
*/
