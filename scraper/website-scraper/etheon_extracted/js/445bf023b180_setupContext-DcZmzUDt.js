var g = {};
const ke = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  wixContext: g
}, Symbol.toStringTag, { value: "Module" }));
function I(e, t = !1, s = (r) => r) {
  return () => ({
    __type: "event-definition",
    type: e,
    isDomainEvent: t,
    transformations: s
  });
}
function q(e, t) {
  return {
    __type: "service-plugin-definition",
    componentType: e,
    methods: t
  };
}
var M = "wix_spi_error", W = {
  ASC: "ASC",
  DESC: "DESC"
}, F = {
  ...W,
  BOTH: "BOTH",
  NONE: "NONE"
};
const Be = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  EventDefinition: I,
  SERVICE_PLUGIN_ERROR_TYPE: M,
  SORT_CAPABILITIES: F,
  SORT_DIRECTIONS: W,
  ServicePluginDefinition: q
}, Symbol.toStringTag, { value: "Module" })), K = (e) => {
  switch (e) {
    case "get":
    case "GET":
      return "GET";
    case "post":
    case "POST":
      return "POST";
    case "put":
    case "PUT":
      return "PUT";
    case "delete":
    case "DELETE":
      return "DELETE";
    case "patch":
    case "PATCH":
      return "PATCH";
    case "head":
    case "HEAD":
      return "HEAD";
    case "options":
    case "OPTIONS":
      return "OPTIONS";
    default:
      throw new Error(`Unknown method: ${e}`);
  }
}, k = (e) => (t) => async (s) => {
  let r;
  const n = (o) => {
    if (r = e(s)(o), r.url === void 0)
      throw new Error("Url was not successfully created for this request, please reach out to support channels for assistance.");
    const { method: a, url: i, params: d } = r;
    return {
      ...r,
      method: K(a),
      url: i,
      data: r.data,
      params: d
    };
  };
  try {
    const o = await t.request(n);
    if (r === void 0)
      throw new Error("Request options were not created for this request, please reach out to support channels for assistance.");
    const a = Array.isArray(r.transformResponse) ? r.transformResponse : [r.transformResponse];
    let i = o.data;
    return a.forEach((d) => {
      d && (i = d(o.data, o.headers));
    }), i;
  } catch (o) {
    throw typeof o == "object" && o !== null && "response" in o && typeof o.response == "object" && o.response !== null && "data" in o.response ? o.response.data : o;
  }
}, B = (e) => e.__isAmbassador ? !0 : !!e().__isAmbassador, J = "__metadata", b = "www.wixapis.com", G = "edge.wixapis.com";
class z extends Error {
  message;
  response;
  constructor(t, s) {
    super(t), this.message = t, this.response = s;
  }
  async details() {
    const t = await this.response.json();
    return X(this.response.status, t?.message, t?.details, {
      requestId: this.response.headers.get("X-Wix-Request-Id"),
      details: t
    });
  }
}
const X = (e, t, s, r) => ({
  details: {
    ...!s?.validationError && {
      applicationError: {
        description: t,
        code: e,
        data: r
      }
    },
    ...s
  },
  message: t,
  requestId: r?.requestId
}), Y = (e) => e?.method && ["post", "put", "patch"].includes(e.method.toLocaleLowerCase()) && e.body ? { "Content-Type": "application/json" } : {}, Q = (e) => e && typeof e == "object" && !Array.isArray(e), V = (e) => e.__type === "host";
function Z(e, t) {
  return e.create(t);
}
const ee = "x-wix-bi-gateway";
function te(e, t, s) {
  return {
    [ee]: ne({
      environment: `js-sdk${s ? `-${s}` : ""}`,
      "package-name": e.packageName ?? t?.PACKAGE_NAME,
      "method-fqn": e.methodFqn,
      entity: e.entityFqdn
    })
  };
}
function ne(e) {
  return Object.entries(e).filter(([t, s]) => !!s).map(([t, s]) => `${t}=${s}`).join(",");
}
function se() {
  const e = typeof $wixContext < "u" && $wixContext.initWixModules ? $wixContext.initWixModules : typeof globalThis.__wix_context__ < "u" && globalThis.__wix_context__.initWixModules ? globalThis.__wix_context__.initWixModules : void 0;
  if (e)
    return {
      // @ts-expect-error
      initWixModules(r, n) {
        return P(() => e(r, n));
      },
      fetchWithAuth() {
        throw new Error("fetchWithAuth is not available in this context");
      },
      graphql() {
        throw new Error("graphql is not available in this context");
      }
    };
  const t = typeof $wixContext < "u" ? $wixContext.client : typeof g.client < "u" ? g.client : typeof globalThis.__wix_context__ < "u" ? globalThis.__wix_context__.client : void 0, s = typeof $wixContext < "u" ? $wixContext.elevatedClient : typeof g.elevatedClient < "u" ? g.elevatedClient : typeof globalThis.__wix_context__ < "u" ? globalThis.__wix_context__.elevatedClient : void 0;
  if (!(!t && !s))
    return {
      initWixModules(r, n) {
        if (n) {
          if (!s)
            throw new Error("An elevated client is required to use elevated modules. Make sure to initialize the Wix context with an elevated client before using elevated SDK modules");
          return P(() => s.use(r));
        }
        if (!t)
          throw new Error("Wix context is not available. Make sure to initialize the Wix context before using SDK modules");
        return P(() => t.use(r));
      },
      fetchWithAuth: (r, n) => {
        if (!t)
          throw new Error("Wix context is not available. Make sure to initialize the Wix context before using SDK modules");
        return t.fetchWithAuth(r, n);
      },
      getAuth() {
        if (!t)
          throw new Error("Wix context is not available. Make sure to initialize the Wix context before using SDK modules");
        return t.auth;
      },
      async graphql(r, n, o) {
        if (!t)
          throw new Error("Wix context is not available. Make sure to initialize the Wix context before using SDK modules");
        return t.graphql(r, n, o);
      }
    };
}
function P(e) {
  const t = globalThis.__wix_context__, s = {
    client: g.client,
    elevatedClient: g.elevatedClient
  };
  let r;
  globalThis.__wix_context__ = void 0, g.client = void 0, g.elevatedClient = void 0, typeof $wixContext < "u" && (r = {
    client: $wixContext?.client,
    elevatedClient: $wixContext?.elevatedClient
  }, delete $wixContext.client, delete $wixContext.elevatedClient);
  try {
    return e();
  } finally {
    globalThis.__wix_context__ = t, g.client = s.client, g.elevatedClient = s.elevatedClient, typeof $wixContext < "u" && ($wixContext.client = r.client, $wixContext.elevatedClient = r.elevatedClient);
  }
}
const re = "wix:", Je = {
  _id: "id",
  _createdDate: "createdDate",
  _updatedDate: "updatedDate"
}, O = {
  id: "_id",
  createdDate: "_createdDate",
  updatedDate: "_updatedDate"
};
function Ge(e, t) {
  const { protocol: s } = new URL(e);
  return s === `${t}:` ? `${re}${e}` : e;
}
function ze(e) {
  return Object.fromEntries(Object.entries(e).filter(([, t]) => t !== void 0));
}
function D(e) {
  return de(e).map((t) => t.toLocaleUpperCase()).join("_");
}
const oe = /([\p{Ll}\d])(\p{Lu})/gu, ae = /(\p{Lu})([\p{Lu}][\p{Ll}])/gu, $ = "$1\0$2", ie = /[^\p{L}\d]+/giu;
function de(e) {
  let t = e.trim();
  t = t.replace(oe, $).replace(ae, $), t = t.replace(ie, "\0");
  let s = 0, r = t.length;
  for (; t.charAt(s) === "\0"; )
    s++;
  if (s === r)
    return [];
  for (; t.charAt(r - 1) === "\0"; )
    r--;
  return t.slice(s, r).split(/\0/g);
}
const ce = (e) => "validationError" in (e.response?.data?.details ?? {}), le = (e) => "applicationError" in (e.response?.data?.details ?? {}), ue = (e) => (e.response?.status ?? -1) >= 400 && (e.response?.status ?? -1) < 500;
function pe(e, t = {
  explicitPathsToArguments: {},
  spreadPathsToArguments: {},
  singleArgumentUnchanged: !1
}, s = []) {
  if (typeof e != "object" || e === null)
    throw e;
  if (ce(e))
    return fe(e, t, s);
  if (le(e))
    return he(e);
  if (ue(e)) {
    const r = e.response?.status, n = e.response?.statusText ?? "UNKNOWN", o = e.response?.data?.message ?? n, a = {
      applicationError: {
        description: n,
        code: D(n),
        data: {}
      },
      requestId: e.requestId
    };
    return R(e, {
      message: JSON.stringify({
        message: o,
        details: a
      }, null, 2),
      extraProperties: {
        details: a,
        status: r
      }
    });
  }
  return Ee(e);
}
const fe = (e, t, s) => {
  const r = e.response?.data, n = e.requestId, { fieldViolations: o } = r.details.validationError, a = me(t, o, s)?.sort((l, u) => l.field < u.field ? -1 : 1), i = `INVALID_ARGUMENT: ${a?.map(({ field: l, description: u }) => `"${l}" ${u}`)?.join(", ")}`, d = {
    validationError: { fieldViolations: a },
    requestId: n
  };
  return R(e, {
    message: JSON.stringify({ message: i, details: d }, null, 2),
    extraProperties: {
      details: d,
      status: e.response?.status,
      requestId: n
    }
  });
}, R = (e, { message: t, extraProperties: s }) => Object.assign(e, {
  ...s,
  message: t
}), he = (e) => {
  const t = e.response?.status, s = e.response?.statusText ?? "UNKNOWN", r = e.response?.data?.message ?? s, n = e.response?.data?.details?.applicationError?.description ?? s, o = e.response?.data?.details?.applicationError?.code ?? D(s), a = e.response?.data?.details?.applicationError?.data ?? {}, i = r === n ? r : `${r}: ${n}`, d = {
    applicationError: {
      description: n,
      code: o,
      data: a
    },
    requestId: e.requestId
  };
  return R(e, {
    message: JSON.stringify({ message: i, details: d }, null, 2),
    extraProperties: {
      details: d,
      status: t,
      requestId: e.requestId
    }
  });
}, Ee = (e) => {
  const t = e.requestId ? `System error occurred, request-id: ${e.requestId}` : `System error occurred: ${JSON.stringify(e)}`;
  return R(e, {
    message: t,
    extraProperties: {
      requestId: e.requestId,
      status: e.response?.status,
      code: D(e.response?.statusText ?? "UNKNOWN"),
      ...!e.response && {
        runtimeError: e
      }
    }
  });
}, me = ({ spreadPathsToArguments: e, explicitPathsToArguments: t, singleArgumentUnchanged: s }, r, n) => {
  const o = {
    ...e,
    ...t
  }, a = Object.keys(o);
  return r?.filter((i) => !r.some((l) => l.field.length > i.field.length && l.field.startsWith(i.field) && a.includes(l.field))).map((i) => {
    const d = t[i.field];
    if (d)
      return {
        ...i,
        field: L(d, n)
      };
    const l = a?.sort((u, h) => h.length - u.length)?.find((u) => i.field.startsWith(u));
    if (l) {
      const u = o[l];
      if (u)
        return {
          ...i,
          field: i.field.replace(l, L(u, n))
        };
    }
    return s ? {
      ...i,
      field: `${n[0]}.${i.field}`
    } : i;
  });
}, L = (e, t) => {
  const s = _e(e);
  return s !== null && typeof s < "u" ? e.replace(`$[${s}]`, t[s]) : e;
}, _e = (e) => {
  const t = e.match(/\$\[(?<argIndex>\d+)\]/);
  return t && t.groups && Number(t.groups.argIndex);
};
function we(e, t, s, r, n, o, a, i, d, l, u) {
  return P(() => e({
    request: async (h) => {
      const m = h({
        host: i?.HTTPHost || b
      });
      let p = m;
      p.method === "GET" && p.fallback?.length && (p.params?.toString().length ?? 0) > 4e3 && (p = m.fallback[0]);
      const A = i?.HTTPHost ?? b;
      let c = `https://${l ? G : A}${p.url}`;
      p.params && p.params.toString() && (c += `?${p.params.toString()}`);
      try {
        const f = te(m, t, d), y = {
          method: p.method,
          ...p.data && {
            body: JSON.stringify(p.data)
          },
          headers: {
            ...f
          }
        }, E = await s(c, y);
        if (E.status !== 200) {
          let T = null;
          try {
            T = await E.json();
          } catch {
          }
          const C = Te(E.status, T?.message, T?.details, {
            requestId: E.headers.get("X-Wix-Request-Id"),
            details: T
          }), v = pe(C);
          throw r?.handleError(v, {
            requestOptions: {
              url: p.url,
              method: p.method,
              entityFqdn: m.entityFqdn,
              methodFqn: m.methodFqn
            }
          }), C;
        }
        const w = await E.json();
        return {
          data: (
            // we only transform the response if the optInTransformResponse flag is set
            // this is for backwards compatibility as some users might rely on not transforming the response
            // in older modules. In that case the modules would not have the optInTransformResponse flag set
            p.migrationOptions?.optInTransformResponse && p.transformResponse ? Array.isArray(p.transformResponse) ? p.transformResponse[0](w) : p.transformResponse(w) : w
          ),
          headers: E.headers,
          status: E.status,
          statusText: E.statusText
        };
      } catch (f) {
        throw f.message?.includes("fetch is not defined") && console.error("Node.js v18+ is required"), f;
      }
    },
    fetchWithAuth: s,
    wixAPIFetch: n,
    getActiveToken: o,
    getAuthHeaders: a
  }, { validateRequestSchema: u }));
}
class ye extends Error {
  response;
  requestId;
  constructor(t) {
    super(), this.response = t.response, this.requestId = t.requestId;
  }
}
const Te = (e, t, s, r) => new ye({
  response: {
    data: {
      details: {
        ...!s?.validationError && {
          applicationError: {
            description: t,
            code: e,
            data: r
          }
        },
        ...s
      },
      message: t
    },
    status: e
  },
  requestId: r?.requestId
}), ge = ".";
function xe(e, t, s) {
  if (e == null)
    throw new Error("Cannot set value on null or undefined");
  const r = j(t);
  let n = e;
  for (let o = 0; o < r.length; o++) {
    const a = r[o];
    if (o === r.length - 1) {
      n[a] = s;
      break;
    }
    const i = r[o + 1];
    !(a in n) || n[a] == null ? n[a] = typeof i == "number" ? [] : {} : (typeof n[a] != "object" || n[a] === null) && (n[a] = typeof i == "number" ? [] : {}), n = n[a];
  }
  return e;
}
function j(e) {
  return Array.isArray(e) ? e : e.split(ge).map((t) => Ae(t) ? Number(t) : t);
}
function Ae(e) {
  return /^\d+$/.test(e);
}
function be(e) {
  const t = {};
  for (const [s, r] of Object.entries(e)) {
    if (Pe(s))
      continue;
    const n = j(s);
    xe(t, n, r);
  }
  return t;
}
function Pe(e) {
  return e === "__proto__" || e === "constructor" || e === "prototype";
}
class Ce {
  BRACKET_PATTERN = /\[(\d+)\]/g;
  NUMERIC_PATTERN = /^\d+$/;
  ESCAPED_DOT_PATTERN = /\\\./g;
  ESCAPED_LEFT_BRACKET_PATTERN = /\\\[/g;
  ESCAPED_RIGHT_BRACKET_PATTERN = /\\\]/g;
  SPLIT_PATTERN = /\.|\[(\d+)\]/g;
  DOT_BEFORE_BRACKET_PATTERN = /\.\[/g;
  ESCAPED_DOT_PLACEHOLDER = "__DOT__";
  ESCAPED_RIGHT_BRACKET_PLACEHOLDER = "__RB__";
  ESCAPED_LEFT_BRACKET_PLACEHOLDER = "__LB__";
  modifiedFields;
  cleanedModifiedFields;
  constructor(t) {
    this.modifiedFields = t;
  }
  replaceEscapedCharacters(t) {
    return t.replace(this.ESCAPED_DOT_PATTERN, this.ESCAPED_DOT_PLACEHOLDER).replace(this.ESCAPED_LEFT_BRACKET_PATTERN, this.ESCAPED_LEFT_BRACKET_PLACEHOLDER).replace(this.ESCAPED_RIGHT_BRACKET_PATTERN, this.ESCAPED_RIGHT_BRACKET_PLACEHOLDER);
  }
  restoreEscapedCharacters(t) {
    return t.replace(this.ESCAPED_DOT_PLACEHOLDER, "\\.").replace(this.ESCAPED_RIGHT_BRACKET_PLACEHOLDER, "\\]").replace(this.ESCAPED_LEFT_BRACKET_PLACEHOLDER, "\\[");
  }
  unflatten() {
    return this.cleanedModifiedFields = Object.fromEntries(Object.entries(this.modifiedFields).map(([t, s]) => [
      this.replaceEscapedCharacters(this.bracketToDotNotation(t)),
      s
    ])), be(this.cleanedModifiedFields);
  }
  flatten(t) {
    let s = {};
    for (const r of Object.keys(this.cleanedModifiedFields)) {
      const n = this.splitPath(r), o = this.navigatePath(t, n);
      s = { ...s, ...o };
    }
    return Object.fromEntries(Object.entries(s).map(([r, n]) => [
      this.restoreEscapedCharacters(r),
      n
    ]));
  }
  splitPath(t) {
    const s = [];
    let r = 0;
    const n = Array.from(t.matchAll(this.SPLIT_PATTERN));
    for (const o of n)
      o.index > r && s.push(t.substring(r, o.index)), o[1] && s.push(o[1]), r = o.index + o[0].length;
    return r < t.length && s.push(t.substring(r)), s;
  }
  navigatePath(t, s) {
    let r = t;
    const n = [], o = (d) => {
      if (!Array.isArray(r))
        throw new Error(`Expected array at path ${this.buildPathString(n)}, but got ${typeof r}`);
      n.push(`[${d}]`), r = r[parseInt(d, 10)];
    }, a = (d, l) => {
      const u = d in O ? O[d] : void 0;
      if (u && u in l) {
        n.push(u), r = l[u];
        return;
      }
      const h = Ie(d);
      if (h && h in l) {
        n.push(h), r = l[h];
        return;
      }
      throw new Error(`Cannot find key '${d}' or its transformations at path ${this.buildPathString(n)}`);
    }, i = (d, l) => {
      n.push(d), r = l[d];
    };
    for (const d of s) {
      if (this.NUMERIC_PATTERN.test(d)) {
        o(d);
        continue;
      }
      if (r === null || typeof r != "object")
        throw new Error(`Cannot access property '${d}' on ${typeof r} at path ${this.buildPathString(n)}`);
      const l = r;
      if (d in r) {
        i(d, l);
        continue;
      }
      a(d, l);
    }
    return { [this.buildPathString(n)]: r };
  }
  buildPathString(t) {
    return t.join(".").replace(this.DOT_BEFORE_BRACKET_PATTERN, "[");
  }
  bracketToDotNotation(t) {
    return t.replace(this.BRACKET_PATTERN, (s, r, n) => n > 0 && t[n - 1] === "\\" ? s : "." + r);
  }
}
function ve(e, t) {
  const s = e?.modifiedFields;
  if (!s)
    return null;
  const r = Re(s);
  if (!r)
    return null;
  const { unflattenedModifiedFields: n, modifiedFieldsManipulator: o } = r;
  e = {
    ...e,
    modifiedFields: n
  };
  const a = t(e), i = a?.modifiedFields;
  if (!i)
    return null;
  const d = Se(i, o);
  return d !== null ? (a.modifiedFields = d, a) : null;
}
function Re(e) {
  if (typeof e == "object" && e !== null && !Array.isArray(e))
    try {
      const t = new Ce(e);
      return {
        unflattenedModifiedFields: t.unflatten(),
        modifiedFieldsManipulator: t
      };
    } catch {
      return null;
    }
  return null;
}
function Se(e, t) {
  if (typeof e == "object" && e !== null && !Array.isArray(e))
    try {
      return t.flatten(e);
    } catch {
      return null;
    }
  return null;
}
function Ie(e) {
  return e.replace(/[-_\s]+(.)?/g, (t, s) => s ? s.toUpperCase() : "").replace(/^./, (t) => t.toLowerCase());
}
function U() {
  return {
    emit(e, ...t) {
      for (let s = 0, r = this.events[e] || [], n = r.length; s < n; s++)
        r[s](...t);
    },
    events: {},
    on(e, t) {
      return (this.events[e] ||= []).push(t), () => {
        this.events[e] = this.events[e]?.filter((s) => t !== s);
      };
    }
  };
}
const De = (e) => e.__type === "event-definition";
function H(e, t, s, r) {
  let n;
  if (e.isDomainEvent) {
    const d = s, { deletedEvent: l, actionEvent: u, createdEvent: h, updatedEvent: m, ...p } = d, A = {
      ...r,
      ...p
    };
    l ? l?.deletedEntity ? n = {
      entity: l?.deletedEntity,
      metadata: A
    } : n = { metadata: A } : u ? n = {
      data: u.body,
      metadata: A
    } : m ? n = {
      entity: m.currentEntity,
      metadata: A,
      ...m.modifiedFields ? { modifiedFields: m.modifiedFields } : {}
    } : n = {
      entity: h?.entity,
      metadata: A
    };
  } else
    n = {
      data: s,
      metadata: r
    };
  const o = e.transformations ?? ((d) => d);
  let a = n;
  const i = n;
  if (i.modifiedFields) {
    const d = i.modifiedFields;
    if (typeof d == "object" && d !== null && !Array.isArray(d)) {
      a = structuredClone(n);
      const l = ve(i, o);
      if (l)
        return t(l);
    }
  }
  return t(o(a));
}
function Oe(e) {
  const t = /* @__PURE__ */ new Map(), s = U(), r = {
    ...s,
    getRegisteredEvents: () => t,
    async process(n, o = {
      expectedEvents: []
    }) {
      const { eventType: a, identity: i, instanceId: d, payload: l, accountInfo: u } = await this.parseJWT(n), h = [
        ...o.expectedEvents,
        ...Array.from(t.keys()).map((p) => ({ type: p }))
      ];
      if (h.length > 0 && !h.some(({ type: p }) => p === a))
        throw new Error(`Unexpected event type: ${a}. Expected one of: ${h.map((p) => p.type).join(", ")}`);
      const m = t.get(a) ?? [];
      return await Promise.all(m.map(({ eventDefinition: p, handler: A }) => H(p, A, l, {
        instanceId: d,
        identity: i,
        accountInfo: u
      }))), {
        instanceId: d,
        eventType: a,
        payload: l,
        identity: i,
        accountInfo: u
      };
    },
    async processRequest(n, o) {
      const a = await n.text();
      return this.process(a, o);
    },
    async parseJWT(n) {
      const o = e();
      if (!o.decodeJWT)
        throw new Error("decodeJWT is not supported by the authentication strategy");
      const { decoded: a, valid: i } = await o.decodeJWT(n);
      if (!i)
        throw new Error("JWT is not valid");
      if (typeof a.data != "string")
        throw new Error(`Unexpected type of JWT data: expected string, got ${typeof a.data}`);
      const d = JSON.parse(a.data), l = d.eventType, u = d.accountInfo, h = d.instanceId, m = d.identity ? JSON.parse(d.identity) : void 0, p = JSON.parse(d.data);
      return {
        instanceId: h,
        eventType: l,
        payload: p,
        identity: m,
        accountInfo: u
      };
    },
    async parseRequest(n) {
      const o = await n.text();
      return this.parseJWT(o);
    },
    async executeHandlers(n) {
      const o = Array.from(t.keys()).map((i) => ({ type: i }));
      if (o.length > 0 && !o.some(({ type: i }) => i === n.eventType))
        throw new Error(`Unexpected event type: ${n.eventType}. Expected one of: ${o.map((i) => i.type).join(", ")}`);
      const a = t.get(n.eventType) ?? [];
      await Promise.all(a.map(({ eventDefinition: i, handler: d }) => H(i, d, n.payload, {
        instanceId: n.instanceId,
        identity: n.identity
      })));
    },
    apps: {
      AppInstalled: I("AppInstalled")(),
      AppRemoved: I("AppRemoved")()
    }
  };
  return {
    initModule(n) {
      return (o) => {
        const a = t.get(n.type) ?? [];
        a.push({ eventDefinition: n, handler: o }), t.set(n.type, a), s.emit("registered", n);
      };
    },
    client: r
  };
}
const $e = (e) => e.__type === "service-plugin-definition";
function Le(e) {
  const t = /* @__PURE__ */ new Map(), s = U(), r = {
    ...s,
    getRegisteredServicePlugins: () => t,
    async parseJWT(n) {
      const o = e();
      if (!o.decodeJWT)
        throw new Error("decodeJWT is not supported by the authentication strategy");
      const { decoded: a, valid: i } = await o.decodeJWT(n, !0);
      if (!i)
        throw new Error("JWT is not valid");
      if (typeof a.data != "object" || a.data === null || !("metadata" in a.data) || typeof a.data.metadata != "object" || a.data.metadata === null || !("appExtensionType" in a.data.metadata) || typeof a.data.metadata.appExtensionType != "string")
        throw new Error("Unexpected JWT data: expected object with metadata.appExtensionType string");
      return a.data;
    },
    async process(n) {
      const o = await this.parseJWT(n.body);
      return this.executeHandler(o, n.url);
    },
    async parseRequest(n) {
      const o = await n.text();
      return this.parseJWT(o);
    },
    async processRequest(n) {
      const o = n.url, a = await n.text();
      try {
        const i = await this.process({ url: o, body: a });
        return Response.json(i);
      } catch (i) {
        if (i.errorType === "SPI" && i.applicationCode && i.httpCode)
          return Response.json({ applicationError: { code: i.applicationCode, data: i.data } }, { status: i.httpCode });
        throw i;
      }
    },
    async executeHandler(n, o) {
      const a = n.metadata.appExtensionType.toLowerCase(), i = t.get(a) ?? [];
      if (i.length === 0)
        throw new Error(`No service plugin implementations found for component type ${a}`);
      if (i.length > 1)
        throw new Error(`Multiple service plugin implementations found for component type ${a}. This is currently not supported`);
      const { implementation: d, servicePluginDefinition: l } = i[0], u = l.methods.find((m) => o.endsWith(m.primaryHttpMappingPath));
      if (!u)
        throw new Error("Unexpect request: request url did not match any method: " + o);
      const h = d[u.name];
      if (!h)
        throw new Error(`Got request for service plugin method ${u.name} but no implementation was provided. Available methods: ${Object.keys(d).join(", ")}`);
      return u.transformations.toREST(await h(u.transformations.fromREST(n)));
    }
  };
  return {
    initModule(n) {
      return (o) => {
        const a = t.get(n.componentType.toLowerCase()) ?? [];
        a.push({ servicePluginDefinition: n, implementation: o }), t.set(n.componentType.toLowerCase(), a), s.emit("registered", n);
      };
    },
    client: r
  };
}
const x = "X-Wix-Consistent";
function He(e) {
  const t = e.headers || { Authorization: "" }, s = {
    getAuthHeaders: (c) => Promise.resolve({ headers: {} })
  }, r = e.auth, n = typeof r == "function" ? r : () => r ?? s, o = () => n().getAuthHeaders(e.host), a = async (c, f) => {
    const y = await o(), E = {
      ...f?.headers ?? {},
      ...y.headers,
      ...e.host?.essentials?.passThroughHeaders,
      ...t[x] ? { [x]: t[x] } : {}
    }, w = e.host?.getErrorHandler?.();
    try {
      if (typeof c == "string" || c instanceof URL) {
        const _ = await fetch(c, {
          ...f,
          headers: E
        });
        w?.handleError(_, {
          requestOptions: {
            url: c.toString(),
            method: f?.method
          }
        });
        const T = S(_);
        return T && (t[x] = T), _;
      } else {
        for (const [C, v] of Object.entries(E))
          typeof v == "string" && c.headers.set(C, v);
        const _ = await fetch(c, f);
        w?.handleError(_, {
          requestOptions: {
            url: c.url,
            method: f?.method
          }
        });
        const T = S(_);
        return T && (t[x] = T), _;
      }
    } catch (_) {
      throw w?.handleError(_, {
        requestOptions: {
          url: typeof c == "string" || c instanceof URL ? c.toString() : c.url,
          method: f?.method
        }
      }), _;
    }
  }, { client: i, initModule: d } = Le(n), { client: l, initModule: u } = Oe(n), h = async (c, f) => {
    const y = await o(), E = Y(f), w = await fetch(c, {
      ...f,
      headers: {
        ...E,
        ...t,
        ...y?.headers,
        ...f?.headers,
        ...e.host?.essentials?.passThroughHeaders,
        // Ensure consistent header always takes precedence
        ...t[x] ? { [x]: t[x] } : {}
      }
    }), _ = S(w);
    return _ && (t[x] = _), w;
  }, m = (c, f) => {
    if (De(c))
      return u(c);
    if ($e(c))
      return d(c);
    if (V(c) && e.host)
      return Z(c, e.host);
    if (typeof c == "function") {
      if ("__type" in c && c.__type === M)
        return c;
      const y = e.host?.apiBaseUrl ?? b, E = e.useCDN === void 0 ? n().shouldUseCDN : e.useCDN;
      return we(
        P(() => B(c)) ? k(c) : c,
        f ?? {},
        h,
        e.host?.getErrorHandler?.(),
        (w, _) => {
          const T = new URL(w, `https://${y}`);
          return T.host = y, T.protocol = "https", h(T.toString(), _);
        },
        n().getActiveToken,
        // async wrapper normalizes the sync/async union from AuthenticationStrategy.getAuthHeaders
        async () => o(),
        { HTTPHost: y },
        e.host?.name,
        E,
        e.validateRequestSchema
      );
    } else return Q(c) ? Object.fromEntries(Object.entries(c).map(([y, E]) => [y, m(E, c[J])])) : c;
  }, p = (c) => {
    for (const f in c)
      t[f] = c[f];
  };
  return {
    ...e.modules ? m(e.modules) : {},
    get auth() {
      const c = n(), f = c.getAuthHeaders;
      return c.getAuthHeaders = f.bind(void 0, e.host), c;
    },
    setHeaders: p,
    use: m,
    enableContext(c, f = { elevated: !1 }) {
      c === "global" ? globalThis.__wix_context__ != null ? f.elevated ? globalThis.__wix_context__.elevatedClient = this : globalThis.__wix_context__.client = this : f.elevated ? globalThis.__wix_context__ = { elevatedClient: this } : globalThis.__wix_context__ = { client: this } : f.elevated ? g.elevatedClient = this : g.client = this;
    },
    /**
     * @param relativeUrl The URL to fetch relative to the API base URL
     * @param options The fetch options
     * @returns The fetch Response object
     * @deprecated Use `fetchWithAuth` instead
     */
    fetch: (c, f) => {
      const y = e.host?.apiBaseUrl ?? b, E = new URL(c, `https://${y}`);
      return E.host = y, E.protocol = "https", h(E.toString(), f);
    },
    fetchWithAuth: a,
    async graphql(c, f, y = {
      apiVersion: "alpha"
    }) {
      const E = e?.host?.apiBaseUrl ?? b, w = await h(`https://${E}/graphql/${y.apiVersion}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ query: c, variables: f })
      });
      if (w.status !== 200)
        throw new z(`GraphQL request failed with status ${w.status}`, w);
      const { data: _, errors: T } = await w.json();
      return { data: _ ?? {}, errors: T };
    },
    webhooks: l,
    servicePlugins: i
  };
}
function S(e) {
  return e.headers?.get(x) ?? e.headers?.get(x.toLowerCase());
}
function Ne() {
  let e = null, t = null;
  return { promise: new Promise((r, n) => {
    e = r, t = n;
  }), resolve: e, reject: t };
}
const Me = ({ createHost: e }) => ({
  __type: "host",
  create: (t) => ({}),
  host: (t) => {
    const { applicationId: s } = t ?? {}, r = typeof window < "u" ? window.wixEmbedsAPI : void 0, n = e(t), o = We();
    return {
      ...n,
      apiBaseUrl: o,
      getMonitoringClient: r?.getMonitoringClientFunction?.(s),
      essentials: {
        language: typeof window < "u" ? window.commonConfig?.language : void 0,
        locale: typeof window < "u" ? window.commonConfig?.locale : void 0
      }
    };
  },
  auth: (t) => {
    const s = typeof window < "u" ? window.wixEmbedsAPI : void 0;
    t || (t = s?.getAccessTokenFunction?.());
    let r = !1;
    const { resolve: n, promise: o } = Ne();
    return {
      getAuthHeaders: async () => {
        if (!t && r && (t = await o), !t)
          throw new Error("Failed to resolve auth token");
        return {
          headers: {
            Authorization: await t()
          }
        };
      },
      getAccessTokenInjector: () => (r = !0, (a) => {
        n(a);
      })
    };
  }
});
function We() {
  const t = (typeof window < "u" ? window.wixEmbedsAPI : void 0)?.getExternalBaseUrl?.();
  if (!t)
    return;
  const s = new URL(t);
  return s?.pathname && s.pathname !== "/" ? `${s.hostname}${s.pathname}` : s.hostname;
}
const je = ({ clientSdk: e, applicationId: t }) => ({
  invoke: async ({ namespace: s, method: r, args: n }) => {
    if (!e)
      throw new Error("Wix Site SDK only works in a Wix site environment. Learn more: https://dev.wix.com/docs/sdk/host-modules/site/introduction");
    return e.invoke({
      namespace: s,
      method: r,
      args: n,
      applicationId: t,
      accessToken: "accessToken"
    });
  },
  getAccessToken: () => {
    throw new Error("Not implemented");
  },
  observeState: () => ({
    disconnect: () => {
    }
  })
}), Ue = function(e) {
  const t = (typeof $wixContext < "u" ? $wixContext.clientSdk : void 0) ?? e?.clientSdk ?? (typeof window < "u" ? window?.clientSdk : void 0), { applicationId: s } = e || {};
  if (!s)
    throw new Error('"createHost" was called without a required field "applicationId"');
  return {
    // environment: {},
    channel: je({ clientSdk: t, applicationId: s }),
    close: () => {
    }
  };
}, N = Me({ createHost: Ue }), qe = (e) => {
  const t = N.host({ applicationId: e }), s = N.auth();
  return He({
    auth: s,
    host: t
  }).enableContext("module"), s.getAccessTokenInjector();
}, Fe = se(), Xe = Fe == null ? qe("196175ca-0c1e-41ec-9f9a-ceafda45b2bd") : null;
export {
  I as E,
  O as R,
  Je as S,
  re as W,
  ze as a,
  Be as b,
  ke as c,
  Ge as d,
  Xe as i,
  se as r,
  pe as t,
  g as w
};
