import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  E as t,
  I as n,
  L as r,
  N as i,
  O as a,
  P as o,
  R as s,
  S as c,
  _ as l,
  a as u,
  b as d,
  d as f,
  g as p,
  h as m,
  i as h,
  n as g,
  r as _,
  t as v,
  w as y,
  y as ee,
} from "./react.Dxe_2v0O.mjs";
import {
  Et as b,
  H as x,
  K as S,
  Q as C,
  U as w,
  V as T,
  W as E,
  Y as D,
  Z as O,
  _t as k,
  d as te,
  h as ne,
  it as re,
  l as ie,
  m as ae,
  nt as A,
  pt as j,
  q as M,
  s as N,
  st as P,
  tt as F,
  wt as I,
} from "./framer.DsM19L2K.mjs";
import { n as L, t as R } from "./toplevel-deps.DgTVFkOf.mjs";
function z({ webPageId: e, children: t, style: n, ...r }) {
  let i = {}[e] ?? {};
  switch (e) {
    case `augiA20Il`:
    case `doiTukgbN`:
    case `PRJMAhZQy`:
    case `sefFQfegG`:
    case `yix52NZH8`:
    case `K0QH9QSIC`:
    case `LE0BahTAD`:
    case `lHWRwPozD`:
      return f(R, { ...i, key: `Main`, style: n }, t(!0));
    default:
      return t(!1);
  }
}
function B(e) {
  switch (e) {
    case `augiA20Il`:
    case `doiTukgbN`:
    case `PRJMAhZQy`:
    case `sefFQfegG`:
    case `yix52NZH8`:
    case `K0QH9QSIC`:
    case `LE0BahTAD`:
    case `lHWRwPozD`:
      return [
        { hash: `4ycm6a`, mediaQuery: `(min-width: 1200px)` },
        { hash: `cq7j5m`, mediaQuery: `(min-width: 810px) and (max-width: 1199.98px)` },
        { hash: `1c5lzog`, mediaQuery: `(max-width: 809.98px)` },
      ];
    default:
      return;
  }
}
function V({ routeId: e, pathVariables: t, localeId: n }) {
  return (
    (Q ??= C({
      routes: G,
      routeId: e,
      pathVariables: t,
      localeId: n,
      locales: K,
      collectionUtils: q,
    })),
    Q
  );
}
async function H({
  routeId: e,
  pathVariables: n,
  canonicalPathVariables: r,
  localeId: i,
  collectionItemId: u,
  contentLocaleId: p,
  shouldResolveInitialRouteContentState: m = !1,
}) {
  (A({
    checkServerSideRouter: !0,
    disableCustomCode: !1,
    disableHoverOnMobile: !1,
    editorBarDisableFrameAncestorsSecurity: !1,
    motionDivToDiv: !1,
    scrollRestoration: !0,
    synchronousNavigationOnDesktop: !1,
    yieldOnTap: !1,
  }),
    F(Y));
  let g = !X && G[e].abTestingParentId ? { ...G } : G;
  g !== G && D(g, e);
  let _ = G[e].page.preload(),
    v = G[e];
  if (m && u === void 0 && v.collectionId) {
    let t = await V({ routeId: e, pathVariables: n, localeId: i });
    ((p ??= t.contentLocaleId), (r ??= t.canonicalPathVariables));
  }
  let y = f(ne, {
      isWebsite: !0,
      environment: `site`,
      routeId: e,
      pathVariables: n,
      canonicalPathVariables: r,
      routes: g,
      collectionUtils: q,
      serverDatabaseClient: J,
      framerSiteId: Y,
      notFoundPage: E(() => import("./p4l_yRiP8_4QqVo5xJDRvKG04uvVappDEWOqSVyTOpg.l7-nATEB.mjs")),
      isReducedMotion: void 0,
      localeId: i,
      locales: K,
      preserveQueryParams: void 0,
      siteCanonicalURL: `https://essential-meeting-146386.framer.app`,
      EditorBar:
        s === void 0
          ? void 0
          : (() => {
              if (Z) console.log(`[Framer On-Page Editing] Unavailable because navigator is bot`);
              else
                return E(async () => {
                  s.__framer_editorBarDependencies = {
                    __version: 3,
                    framer: { useCurrentRoute: P, useLocaleInfo: j, useRouter: k },
                    react: {
                      createElement: f,
                      Fragment: o,
                      memo: c,
                      useCallback: a,
                      useEffect: ee,
                      useRef: d,
                      useState: l,
                      useLayoutEffect: t,
                    },
                    "react-dom": { createPortal: h },
                  };
                  let { createEditorBar: e } = await import(
                    `data:text/javascript,export%20const%20createEditorBar=()=>()=>null`
                  );
                  return { default: e() };
                });
            })(),
      adaptLayoutToTextDirection: !0,
      LayoutTemplate: z,
      loadSnippetsModule: new te(
        () => import("./YMyZQPiEkEcHCmqBmHihtp4t9fN-Jf5CHOSrhU7oR4Q.4wlFUda8.mjs")
      ),
      initialCollectionItemId: u,
      initialContentLocaleIdOverride: p,
    }),
    b = f(ie, { children: y }),
    x = f(ae, { children: b, value: { routes: {} } });
  return (await _, x);
}
function U() {
  X && s.__framer_events.push(arguments);
}
async function W(e, t) {
  function n(e, t, n = !0) {
    if (e.caught || s.__framer_hadFatalError) return;
    let r = t?.componentStack;
    if (n) {
      if (
        (console.warn(
          `Caught a recoverable error. The site is still functional, but might have some UI flickering or degraded page load performance. If you are the author of this website, update external components and check recently added custom code or code overrides to fix the following server/client mismatches:
`,
          e,
          r
        ),
        Math.random() > 0.01)
      )
        return;
    } else
      console.error(
        `Caught a fatal error. Please report the following to the Framer team via https://www.framer.com/contact/:
`,
        e,
        r
      );
    U(n ? `published_site_load_recoverable_error` : `published_site_load_error`, {
      message: String(e),
      componentStack: r,
      stack: r ? void 0 : e instanceof Error && typeof e.stack == `string` ? e.stack : null,
    });
  }
  try {
    let r, a, o, c, l, u, d;
    if (e)
      ((d = JSON.parse(t.dataset.framerHydrateV2)),
        (r = d.routeId),
        (a = d.localeId),
        (o = d.contentLocaleId),
        (c = d.pathVariables),
        (l = d.canonicalPathVariables),
        (u = d.breakpoints),
        (r = D(G, r)));
    else {
      D(G, void 0);
      let e = performance
        .getEntriesByType(`navigation`)[0]
        ?.serverTiming?.find((e) => e.name === `route`)?.description;
      if (e) {
        let t = new URLSearchParams(e);
        ((r = t.get(`id`)), (a = t.get(`locale`)));
        for (let [e, n] of t.entries()) e.startsWith(`var.`) && ((c ??= {}), (c[e.slice(4)] = n));
      }
      if (!r || !a) {
        let e = T(G, decodeURIComponent(location.pathname), !0, K);
        ((r = e.routeId), (a = e.localeId), (c = e.pathVariables));
      }
    }
    let f = H({
      routeId: r,
      localeId: a,
      contentLocaleId: o,
      pathVariables: c,
      canonicalPathVariables: l,
      collectionItemId: e ? d?.collectionItemId : void 0,
      shouldResolveInitialRouteContentState: !e,
    });
    s !== void 0 &&
      (async () => {
        let e = G[r],
          t = K.find(({ id: e }) => (a ? e === a : e === "default")).code,
          n;
        n =
          d?.collectionItemId === void 0
            ? e?.collectionId
              ? await (
                  await V({ routeId: r, pathVariables: c, localeId: a })
                ).collectionItemId
              : null
            : d.collectionItemId;
        let i = Intl.DateTimeFormat().resolvedOptions(),
          o = i.timeZone,
          l = i.locale;
        (await new Promise((e) => {
          document.prerendering
            ? document.addEventListener(`prerenderingchange`, e, { once: !0 })
            : e();
        }),
          s.__framer_events.push([
            `published_site_pageview`,
            {
              framerSiteId: Y,
              version: 2,
              routePath: e?.path || `/`,
              collectionItemId: n,
              framerLocale: t || null,
              webPageId: e?.abTestingVariantId ?? r,
              abTestId: e?.abTestId,
              referrer: document.referrer || null,
              url: s.location.href,
              hostname: s.location.hostname || null,
              pathname: s.location.pathname || null,
              hash: s.location.hash || null,
              search: s.location.search || null,
              timezone: o,
              locale: l,
            },
            `eager`,
          ]),
          await b({
            priority: `background`,
            ensureContinueBeforeUnload: !0,
            continueAfter: `paint`,
          }),
          document.dispatchEvent(
            new CustomEvent(`framer:pageview`, {
              detail: {
                framerLocale: t || null,
                abTestId: e?.abTestId,
                abTestingVariantId: e?.abTestingVariantId,
                abTestingVariantName: e?.abTestingVariantName,
                webPageId: r,
              },
            })
          ));
      })();
    let p = await f;
    e
      ? (I(`framer-rewrite-breakpoints`, () => {
          (O(u), s.__framer_onRewriteBreakpoints?.(u));
        }),
        (Z ? (e) => e() : i)(() => {
          (M(), re(), v(t, p, { onRecoverableError: n }));
        }))
      : (await S(), _(t, { onRecoverableError: n }).render(p));
  } catch (e) {
    throw (n(e, void 0, !1), e);
  }
}
var G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    if (
      (n(),
      w(),
      y(),
      u(),
      g(),
      L(),
      (G = {
        augiA20Il: {
          elements: { ERz5RKnQt: `looks`, USxycM3FK: `new-in` },
          page: E(() => import("./nhwOVTdy8rgvT6OE1ePWykva6sO6s-HpC3-EaO9Nzc0.cAETLh_Q.mjs")),
          path: `/`,
        },
        doiTukgbN: {
          elements: {},
          page: E(() => import("./QdjP8juHlKO28Psdmzd4et9TEGaVp-EUa38ZopexJSw.BXcdfb6p.mjs")),
          path: `/shop`,
        },
        PRJMAhZQy: {
          elements: {},
          page: E(() => import("./p4l_yRiP8_4QqVo5xJDRvKG04uvVappDEWOqSVyTOpg.l7-nATEB.mjs")),
          path: `/404`,
        },
        sefFQfegG: {
          elements: {},
          page: E(() => import("./DdQdUvlcgqIomNvTh2E_EHZhclY1mVSdAxN57jhmLwg.xb-hQxeG.mjs")),
          path: `/new-in`,
        },
        yix52NZH8: {
          elements: {},
          page: E(() => import("./RfQE1OadrtTT0ChqL23RrVpTiitiy_LFPqGpJsKdubw.D8VwvHTt.mjs")),
          path: `/looks`,
        },
        K0QH9QSIC: {
          elements: {},
          page: E(() => import("./252UXmWPLI2QYTOO8tBfVLqFb4DonS_OW554kpF-S_A.DMFID5y4.mjs")),
          path: `/search`,
        },
        LE0BahTAD: {
          elements: {},
          page: E(() => import("./8z2FnMQ0JZp9uwJ9FL-5h_Zijrg6hMuwMTV8bf-_h88.BI3hUQAv.mjs")),
          path: `/design-system`,
        },
        lHWRwPozD: {
          collectionId: `dP4P0h3yA`,
          elements: {},
          page: E(() => import("./wPBgCuLTrMYTaQ-sDOIc8s53RGrVsCzLOY77q53I7Fo.C4js2US6.mjs")),
          path: `/shop/:TwK2PLDmB`,
        },
      }),
      (K = [{ code: `en-US`, id: `default`, name: `English`, slug: ``, textDirection: `ltr` }]),
      (q = {
        dP4P0h3yA: async () =>
          (await import("./sDfD30Q5p0rAeRr3O32nJAD4OLQZEZxxSQ8y4VrPiwc.DFkcGc-H.mjs"))?.utils,
      }),
      (J = void 0),
      (Y = `05bbe92c5580f379c993736d0fe2a6d94b03736e2a7b664e187a16a58041e4a9`),
      (X = typeof document < `u`),
      (Z = X && /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(r.userAgent)),
      X)
    ) {
      ((s.__framer_importFromPackage = (e, t) => () =>
        f(N, { error: `Package component not supported: "` + t + `" in "` + e + `"` })),
        (s.__framer_events = s.__framer_events || []),
        x());
      let e = document.getElementById(`main`);
      `framerHydrateV2` in e.dataset ? W(!0, e) : W(!1, e);
    }
  }))();
}
$();
export { B as getLayoutTemplateBreakpoints, H as getPageRoot };
//# sourceMappingURL=script_main.BAP-xHiG.mjs.map
