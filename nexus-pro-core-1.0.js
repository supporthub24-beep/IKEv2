/**
 * ============================================================================
 * NEXUS PRO CORE — v1.0.1  (Readable / deobfuscated build)
 * ============================================================================
 *
 * এই ফাইলটি একটি Chrome extension এর "Core" JavaScript payload — Lovable
 * পৃষ্ঠায় inject হয়ে floating side-panel, quick actions ও extra ফিচার
 * যোগ করে। মূল ফাইলটি obfuscated ছিল; webcrack + prettier দিয়ে readable
 * করা হয়েছে। ভেরিয়েবল নামগুলো এখনো mangled (O, Ok, Ob…), কিন্তু কাঠামো
 * পড়া যায়।
 *
 * ── কী কী আছে (উপরের অংশ পড়লেই বোঝা যায়) ────────────────────────────────
 *   • i18n dictionary (pt-BR / en / es) — line ~11 থেকে শুরু
 *       account, store, community, sound, help, shortcuts,
 *       download_zip, notes, skills, remove_watermark, update,
 *       monitor_on/off, minimize/restore, toggle_menu_size…
 *
 *   • Backend endpoint  (line 238):
 *       https://gulnmfrsbaxbtnuahdkk.supabase.co
 *       — এটি extension-এর নিজস্ব Supabase (তৃতীয় পক্ষ), আপনার panel-এর
 *         backend নয়।
 *
 *   • Feature edge functions call: /functions/v1/fn-vl04 (line ~5913-5920)
 *
 *   • Injected UI: floating panel, MutationObserver গুলো Lovable-এর DOM
 *     পরিবর্তন track করে (line 3156, 3239, 6316, 6671, 6863, 7166)।
 *
 *   • Keyboard shortcuts: document.addEventListener("keydown", …)
 *     (line 822, 1835, 4440)।
 *
 *   • HTML escape helper `PH` (line 3027) — XSS-safe rendering-এর জন্য।
 *
 * ── প্রধান function গুলোর roadmap ─────────────────────────────────────────
 *   line   name    ভূমিকা (কোড পড়ে অনুমান)
 *   165    r       core init / bootstrap
 *   203    L       logger factory
 *   212    i       small util (currying)
 *   219    N       feature detect / env probe
 *   243    b,m,l   log helpers (debug/info)
 *   281    S       state getter
 *   313    z       state persister (3-arg setter)
 *   349    U       storage read
 *   424    t       DOM ready helper
 *   455    g       theme / style injector
 *   542    C       async license/session bootstrap
 *   619    d       modal / dialog builder
 *   652    v       toast/notification (default 2500ms)
 *   689-   y0..yZ  UI components (buttons, panels, forms)
 *   1953   yQ      error dialog renderer
 *   2030   yx      async command dispatcher
 *   2691-  P1..P8  network / fetch pipeline
 *          PP      helper
 *          PH      html escape
 *   5913   ফিচার call → Supabase fn-vl04
 *
 * ── পড়ার সহজ উপায় ──────────────────────────────────────────────────────
 *   1. উপরের i18n object দেখলে বোঝা যাবে extension-টি user-কে কী কী
 *      বাটন/ফিচার offer করে।
 *   2. তারপর line 238-এর URL — এই backend এর সাথেই সব কথা হয়।
 *   3. কোনো ফিচার খুঁজতে: i18n string ধরে (যেমন "remove_watermark")
 *      grep করুন → সেখান থেকে কোন function ব্যবহার হচ্ছে জানা যাবে।
 *   4. Line 5913 এর আশেপাশে দেখলে বোঝা যাবে server কীভাবে ডাকা হয়।
 *
 * ============================================================================
 */

(function () {
  "use strict";
  if (window.__NEXUS_PRO_CORE__) {
    return;
  }
  window.__NEXUS_PRO_CORE__ = {
    version: "1.0.1",
    loadedAt: Date.now(),
  };
  const M = {
    "pt-BR": {
      account: "Minha conta",
      store: "Loja",
      community: "Comunidade",
      sound: "Som",
      help: "Ajuda",
      shortcuts: "Atalhos",
      download_zip: "Baixar ZIP",
      notes: "Anotação",
      skills: "Skills",
      remove_watermark: "Remover marca",
      update: "Atualizar",
      monitor_on: "Monitor ON",
      monitor_off: "Monitor OFF",
      minimize: "Minimizar painel",
      restore: "Restaurar painel",
      toggle_menu_size: "Alternar tamanho do menu",
      activate_monitor: "Ativar monitor",
      deactivate_monitor: "Desativar monitor",
      minimize_restore: "Minimizar / restaurar painel",
      aria_account: "Minha conta",
      aria_store: "Loja de créditos",
      aria_community: "Comunidade no WhatsApp",
      aria_sound: "Alternar som",
      aria_help: "Ajuda e suporte",
      aria_shortcuts: "Atalhos rápidos",
      aria_download: "Baixar projeto (Pro+)",
      aria_notes: "Notas do projeto",
      aria_skills: "Instalar Skill (Pro+)",
      aria_watermark: "Remover marca d'água do Lovable",
      aria_update: "Atualizar extensão",
      title_store: "Loja de créditos",
      title_community: "Entrar na comunidade (WhatsApp)",
      title_sound: "Ativar/desativar som de notificações",
      title_help: "Ajuda / Suporte",
      title_shortcuts: "Atalhos rápidos",
      title_download: "Baixar projeto como ZIP (Pro+)",
      title_notes: "Notas rápidas do projeto",
      title_skills: "Instalar Skill personalizada (Pro+)",
      title_watermark: "Remover marca d'água do Lovable (envia comando ao chat)",
      title_update: "Atualizar extensão (hot refresh)",
      action_shortcuts: "Atalhos",
      action_clear_cache: "Atualizar extensão",
      action_skills: "Instalar Skill",
      action_download: "Baixar projeto",
      action_notes: "Notas do projeto",
      action_help: "Ajuda / Suporte",
      action_sound: "Som",
      action_watermark: "Remover marca d'água",
      action_community: "Comunidade",
      action_store: "Loja de créditos",
      feat_loading: "Carregando módulo…",
      feat_init_fail: "Falha ao inicializar.",
      feat_migrating: "Funcionalidade em migração — em breve.",
      acc_title: "Minha Conta",
      acc_no_license:
        "Nenhuma licença ativa neste navegador. Ative sua chave para ver os dados da conta.",
      acc_load_error: "Não foi possível carregar seus dados.",
      acc_retry: "Tentar novamente",
      acc_exit: "Sair",
      acc_status_active: "Ativa",
      acc_status_inactive: "Inativa",
      acc_plan_current: "Plano atual",
      acc_time_left: "Tempo restante",
      acc_expires_in: "Expira em",
      acc_license: "Licença",
      acc_lifetime: "Vitalício",
      acc_commands: "Comandos",
      acc_savings: "Economia",
      acc_credits: "Créditos",
      acc_activated_at: "Ativada em",
      acc_renew: "Renovar",
      acc_support: "Suporte",
      acc_logout: "Sair da Conta",
      acc_logout_confirm: "Deseja realmente sair? Sua licença será desativada neste navegador.",
    },
    en: {
      account: "My account",
      store: "Store",
      community: "Community",
      sound: "Sound",
      help: "Help",
      shortcuts: "Shortcuts",
      download_zip: "Download ZIP",
      notes: "Notes",
      skills: "Skills",
      remove_watermark: "Remove brand",
      update: "Refresh",
      monitor_on: "Monitor ON",
      monitor_off: "Monitor OFF",
      minimize: "Minimize panel",
      restore: "Restore panel",
      toggle_menu_size: "Toggle menu size",
      activate_monitor: "Turn monitor on",
      deactivate_monitor: "Turn monitor off",
      minimize_restore: "Minimize / restore panel",
      aria_account: "My account",
      aria_store: "Credits store",
      aria_community: "WhatsApp community",
      aria_sound: "Toggle sound",
      aria_help: "Help and support",
      aria_shortcuts: "Quick shortcuts",
      aria_download: "Download project (Pro+)",
      aria_notes: "Project notes",
      aria_skills: "Install Skill (Pro+)",
      aria_watermark: "Remove Lovable watermark",
      aria_update: "Refresh extension",
      title_store: "Credits store",
      title_community: "Join the community (WhatsApp)",
      title_sound: "Toggle notification sound",
      title_help: "Help / Support",
      title_shortcuts: "Quick shortcuts",
      title_download: "Download project as ZIP (Pro+)",
      title_notes: "Quick project notes",
      title_skills: "Install custom Skill (Pro+)",
      title_watermark: "Remove Lovable watermark (sends command to chat)",
      title_update: "Refresh extension (hot refresh)",
      action_shortcuts: "Shortcuts",
      action_clear_cache: "Refresh extension",
      action_skills: "Install Skill",
      action_download: "Download project",
      action_notes: "Project notes",
      action_help: "Help / Support",
      action_sound: "Sound",
      action_watermark: "Remove watermark",
      action_community: "Community",
      action_store: "Credits store",
      feat_loading: "Loading module…",
      feat_init_fail: "Failed to initialize.",
      feat_migrating: "Feature is being migrated — coming soon.",
      acc_title: "My Account",
      acc_no_license:
        "No active license in this browser. Activate your key to see your account details.",
      acc_load_error: "Couldn't load your data.",
      acc_retry: "Try again",
      acc_exit: "Exit",
      acc_status_active: "Active",
      acc_status_inactive: "Inactive",
      acc_plan_current: "Current plan",
      acc_time_left: "Time left",
      acc_expires_in: "Expires on",
      acc_license: "License",
      acc_lifetime: "Lifetime",
      acc_commands: "Commands",
      acc_savings: "Savings",
      acc_credits: "Credits",
      acc_activated_at: "Activated on",
      acc_renew: "Renew",
      acc_support: "Support",
      acc_logout: "Log out",
      acc_logout_confirm:
        "Do you really want to log out? Your license will be deactivated in this browser.",
    },
  };
  function r() {
    try {
      let OK = null;
      const Ok = window.__ext_branding_support;
      if (Ok && Ok.default_language) {
        OK = String(Ok.default_language);
      }
      if (!OK) {
        const OI = localStorage.getItem("ext_branding");
        if (OI) {
          const Oq = JSON.parse(OI);
          if (Oq && Oq.default_language) {
            OK = String(Oq.default_language);
          }
        }
      }
      if (!OK) {
        return "pt-BR";
      }
      if (OK === "en") {
        return "en";
      }
      if (OK === "hybrid") {
        const Ob =
          typeof navigator !== "undefined" && navigator.language
            ? String(navigator.language).toLowerCase()
            : "pt-br";
        if (Ob.startsWith("en")) {
          return "en";
        } else {
          return "pt-BR";
        }
      }
      return "pt-BR";
    } catch (Om) {
      return "pt-BR";
    }
  }
  function L(OK) {
    const Ok = M[r()] || M["pt-BR"];
    return (Ok && Ok[OK]) || M["pt-BR"][OK] || OK;
  }
  try {
    window.__nxT = L;
    window.__nxResolveLang = r;
  } catch (OK) {}
  const Y = new Set();
  const i = (Ok, OI) => {
    const Oq = setInterval(Ok, OI);
    Y.add(Oq);
    return Oq;
  };
  const u = new AbortController();
  const E = u.signal;
  const N = () => {
    for (const Ok of Y) {
      try {
        clearInterval(Ok);
      } catch (OI) {}
    }
    Y.clear();
    try {
      u.abort();
    } catch (Oq) {}
  };
  try {
    window.addEventListener("pagehide", N, {
      once: true,
    });
    window.addEventListener("beforeunload", N, {
      once: true,
    });
  } catch (Ok) {}
  const K = "https://gulnmfrsbaxbtnuahdkk.supabase.co";
  const k =
    /(?:https?:\/\/api\.lovable\.dev)?\/(?:v\d+\/)?projects\/[^/]+\/(?:chat|messages)(\/|\?|$|#)/i;
  const I = /(^|\.)(lovable\.dev|lovable\.app|lovableproject\.com)$/i;
  const q = "ext_session_headers";
  const b = (...OI) => {
    try {
      console.log("%c[NexusPRO]", "color:#7c3aed;font-weight:bold", ...OI);
    } catch (Oq) {}
  };
  const m = (...OI) => {
    try {
      console.warn("%c[NexusPRO]", "color:#f59e0b;font-weight:bold", ...OI);
    } catch (Oq) {}
  };
  const l = (() => {
    try {
      return localStorage.getItem("nexus_debug") === "1";
    } catch (OI) {
      return false;
    }
  })();
  const F = (...OI) => {
    if (!l) {
      return;
    }
    try {
      console.info("%c[NexusPRO]", "color:#7c3aed", ...OI);
    } catch (Oq) {}
  };
  if (window.__NEXUS_MONITOR__ === undefined || window.__NEXUS_MONITOR__ === null) {
    try {
      const OI = localStorage.getItem("nexus_monitor_enabled");
      if (OI === null || OI === undefined) {
        window.__NEXUS_MONITOR__ = true;
        localStorage.setItem("nexus_monitor_enabled", "1");
      } else {
        window.__NEXUS_MONITOR__ = OI === "1";
      }
    } catch (Oq) {
      window.__NEXUS_MONITOR__ = true;
    }
  }
  function S() {
    return window.__NEXUS_MONITOR__ === true;
  }
  function T(Ob) {
    try {
      const Om = new URL(Ob, location.href);
      return I.test(Om.hostname);
    } catch (Ol) {
      return false;
    }
  }
  function j(Ob) {
    if (typeof Ob !== "string") {
      return false;
    }
    if (!k.test(Ob)) {
      return false;
    }
    try {
      return I.test(new URL(Ob, location.href).hostname);
    } catch (Om) {
      return true;
    }
  }
  function R(Ob) {
    const Om = String(Ob).match(/\/projects\/([^/]+)\/(?:chat|messages|details)/i);
    if (Om) {
      return Om[1];
    } else {
      return null;
    }
  }
  function z(Ob, Om, Ol) {
    const OF = String(Ol).toLowerCase();
    try {
      if (Om && Om.headers) {
        if (Om.headers instanceof Headers) {
          return Om.headers.get(Ol);
        }
        if (Array.isArray(Om.headers)) {
          for (const [OS, OT] of Om.headers) {
            if (String(OS).toLowerCase() === OF) {
              return OT;
            }
          }
        } else if (typeof Om.headers === "object") {
          for (const Oj of Object.keys(Om.headers)) {
            if (Oj.toLowerCase() === OF) {
              return Om.headers[Oj];
            }
          }
        }
      }
      if (Ob instanceof Request) {
        return Ob.headers.get(Ol);
      }
    } catch (OR) {}
    return null;
  }
  const B = "'Space Grotesk',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif";
  function w(Ob) {
    return String(Ob == null ? "" : Ob)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function U() {
    if (typeof document === "undefined") {
      return;
    }
    if (document.getElementById("nxa-font-link")) {
      return;
    }
    try {
      const Ob = document.createElement("link");
      Ob.rel = "preconnect";
      Ob.href = "https://fonts.googleapis.com";
      const Om = document.createElement("link");
      Om.rel = "preconnect";
      Om.href = "https://fonts.gstatic.com";
      Om.crossOrigin = "";
      const Ol = document.createElement("link");
      Ol.id = "nxa-font-link";
      Ol.rel = "stylesheet";
      Ol.href =
        "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap";
      (document.head || document.documentElement).appendChild(Ob);
      (document.head || document.documentElement).appendChild(Om);
      (document.head || document.documentElement).appendChild(Ol);
    } catch (OF) {}
  }
  function A(Ob, Om) {
    const Ol = Om || 800;
    const OF = Math.floor(Math.random() * 300);
    return Math.min(8000, Ol * Math.pow(2, Ob)) + OF;
  }
  function Q(Ob) {
    if (!Ob || typeof Ob !== "string") {
      return;
    }
    const Om = Ob.replace(/^Bearer\s+/i, "").trim();
    if (Om && Om.split(".").length === 3) {
      window.__NEXUS_LOVABLE_TOKEN__ = Om;
    }
  }
  function D(Ob, Om) {
    try {
      const Ol = [
        "x-browser-session-id",
        "x-client-git-sha",
        "sec-ch-ua",
        "sec-ch-ua-platform",
        "sec-ch-ua-mobile",
        "accept-language",
        "accept-encoding",
        "referer",
        "origin",
        "priority",
        "sec-fetch-dest",
        "sec-fetch-mode",
        "sec-fetch-site",
      ];
      const OF = window.__NEXUS_SESSION_HEADERS__ || yg(localStorage.getItem(q) || "{}") || {};
      let OS = false;
      for (const OT of Ol) {
        const Oj = z(Ob, Om, OT);
        if (Oj && typeof Oj === "string" && Oj.length <= 8000 && OF[OT] !== Oj) {
          OF[OT] = Oj;
          OS = true;
        }
      }
      if (OF.cookie) {
        delete OF.cookie;
        OS = true;
      }
      window.__NEXUS_SESSION_HEADERS__ = OF;
      if (OS) {
        localStorage.setItem(q, JSON.stringify(OF));
      }
    } catch (OR) {}
  }
  function t() {
    try {
      const Ob = window.__NEXUS_SESSION_HEADERS__ || yg(localStorage.getItem(q) || "{}") || {};
      if (Ob && typeof Ob === "object") {
        return {
          ...Ob,
        };
      } else {
        return {};
      }
    } catch (Om) {
      return {};
    }
  }
  function x(Ob) {
    try {
      const Om = String(Ob || "")
        .replace(/^Bearer\s+/i, "")
        .split(".")[1];
      if (!Om) {
        return {};
      }
      const Ol = Om.replace(/-/g, "+").replace(/_/g, "/");
      const OF = Ol + "=".repeat((4 - (Ol.length % 4)) % 4);
      return JSON.parse(decodeURIComponent(escape(atob(OF)))) || {};
    } catch (OS) {
      return {};
    }
  }
  const c = 60000;
  const s = "nexus_pro_audio_config_v1";
  function g() {
    try {
      const Ob = localStorage.getItem(s);
      if (!Ob) {
        return {
          at: 0,
          data: {},
        };
      }
      const Om = JSON.parse(Ob);
      if (Om && Om.data && typeof Om.data === "object") {
        return {
          at: Number(Om.at) || 0,
          data: Z(Om.data),
        };
      }
    } catch (Ol) {}
    return {
      at: 0,
      data: {},
    };
  }
  const G = g();
  let J = G.data || {};
  let o = G.at || 0;
  let X = null;
  let a = null;
  let h = false;
  const f = {};
  const e = {};
  const W = new Set();
  function p(Ob) {
    try {
      const Om = typeof Ob === "string" ? Ob.trim() : "";
      if (!Om) {
        return null;
      }
      if (/^https?:\/\//i.test(Om)) {
        return Om;
      }
      const Ol = window.__NEXUS_SUPABASE_URL__ || K;
      return (
        Ol.replace(/\/$/, "") +
        "/storage/v1/object/public/extension-audios/" +
        Om.replace(/^\/+/, "")
      );
    } catch (OF) {
      return null;
    }
  }
  function Z(Ob) {
    const Om = {};
    try {
      if (!Ob || typeof Ob !== "object") {
        return Om;
      }
      Object.keys(Ob).forEach((Ol) => {
        const OF = Ob[Ol];
        if (!Array.isArray(OF)) {
          return;
        }
        const OS = [];
        OF.forEach((OT) => {
          const Oj =
            typeof OT === "string"
              ? {
                  url: OT,
                  weight: 1,
                  enabled: true,
                }
              : OT;
          const OR = p(Oj && Oj.url);
          if (!OR) {
            return;
          }
          OS.push({
            ...Oj,
            url: OR,
          });
        });
        if (OS.length) {
          Om[Ol] = OS;
        }
      });
    } catch (Ol) {}
    return Om;
  }
  async function C(Ob = false) {
    const Om = Date.now();
    if (!Ob && o && Om - o < c) {
      return J;
    }
    if (X) {
      return X;
    }
    const Ol = (async () => {
      try {
        const OF = window.__NEXUS_SUPABASE_URL__ || K;
        const OS = window.__NEXUS_SUPABASE_ANON__ || "";
        if (!OS) {
          return J;
        }
        const OT = window.fetch && window.fetch.bind(window);
        if (!OT) {
          return J;
        }
        const Oj = await OT(
          OF +
            "/rest/v1/extension_audio_variants?select=function_key,audio_url,weight,enabled,sort_order&enabled=eq.true&order=sort_order.asc",
          {
            headers: {
              apikey: OS,
              Authorization: "Bearer " + OS,
            },
            cache: "no-store",
            credentials: "omit",
            mode: "cors",
          },
        );
        if (!Oj.ok) {
          return J;
        }
        const OR = await Oj.json();
        const Oz = {};
        if (Array.isArray(OR)) {
          OR.forEach((OB) => {
            const Ow = p(OB.audio_url);
            if (!Ow || !OB.function_key) {
              return;
            }
            (Oz[OB.function_key] ||= []).push({
              url: Ow,
              weight: OB.weight,
              enabled: OB.enabled,
              sort_order: OB.sort_order,
            });
          });
        }
        J = Oz;
        o = Date.now();
        try {
          localStorage.setItem(
            s,
            JSON.stringify({
              at: o,
              data: Oz,
            }),
          );
        } catch (OB) {}
        y0(Oz);
        return J;
      } catch (Ow) {
        return J;
      }
    })();
    X = Ol;
    try {
      return await Ol;
    } finally {
      if (X === Ol) {
        X = null;
      }
    }
  }
  function d(Ob, Om) {
    if (!Om || !Om.length) {
      return null;
    }
    const Ol = Om.filter((Oj) => Oj && Oj.enabled !== false && Oj.url);
    if (!Ol.length) {
      return null;
    }
    if (Ol.length === 1) {
      f[Ob] = Ol[0].url;
      return Ol[0].url;
    }
    const OF = () => {
      const Oj = Ol.reduce((Oz, OB) => Oz + (OB.weight > 0 ? OB.weight : 1), 0);
      let OR = Math.random() * Oj;
      for (const Oz of Ol) {
        const OB = Oz.weight > 0 ? Oz.weight : 1;
        if (OR < OB) {
          return Oz.url;
        }
        OR -= OB;
      }
      return Ol[0].url;
    };
    let OS = OF();
    let OT = 0;
    while (OS === f[Ob] && OT < 8) {
      OS = OF();
      OT++;
    }
    f[Ob] = OS;
    return OS;
  }
  function v(Ob = 2500) {
    try {
      if (!y2()) {
        return Promise.resolve(J);
      }
      J = Z(J);
      if (J && Array.isArray(J.welcome) && J.welcome.length) {
        y0(J);
        return Promise.resolve(J);
      }
      if (!a) {
        a = C(true).finally(() => {
          a = null;
        });
      }
      return new Promise((Om) => {
        let Ol = false;
        const OF = (OT) => {
          if (Ol) {
            return;
          }
          Ol = true;
          Om(OT || J);
        };
        const OS = setTimeout(() => OF(J), Math.max(500, Ob || 2500));
        a.then((OT) => {
          clearTimeout(OS);
          OF(OT);
        }).catch(() => {
          clearTimeout(OS);
          OF(J);
        });
      });
    } catch (Om) {
      return Promise.resolve(J);
    }
  }
  function y0(Ob) {
    try {
      if (!Ob || typeof document === "undefined") {
        return;
      }
      const Om = document.head || document.documentElement;
      if (!Om) {
        return;
      }
      Object.keys(Ob).forEach((Ol) => {
        const OF = Ob[Ol];
        if (!Array.isArray(OF)) {
          return;
        }
        OF.forEach((OS) => {
          const OT = OS && OS.url;
          if (
            !OT ||
            document.querySelector(
              'link[data-nx-audio-prefetch="' + OT.replace(/"/g, "&quot;") + '"]',
            )
          ) {
            return;
          }
          const Oj = document.createElement("link");
          Oj.rel = Ol === "welcome" ? "preload" : "prefetch";
          Oj.as = "audio";
          Oj.href = OT;
          Oj.setAttribute("data-nx-audio-prefetch", OT);
          Om.appendChild(Oj);
        });
      });
    } catch (Ol) {}
  }
  function y1(Ob) {
    try {
      let Om = true;
      try {
        Om = y2();
      } catch (Oj) {}
      if (!Om) {
        return false;
      }
      J = Z(J);
      const Ol = d(Ob, J[Ob]);
      if (!Ol) {
        if (Ob === "welcome") {
          h = true;
          v(3000)
            .then(() => {
              try {
                if (window.__nxpAudioUnlocked) {
                  y1("welcome");
                }
              } catch (OR) {}
            })
            .catch(() => {});
        }
        return false;
      }
      const OF = new Audio(Ol);
      OF.preload = "auto";
      OF.volume = 0.5;
      W.add(OF);
      const OS = () => {
        try {
          W.delete(OF);
        } catch (OR) {}
      };
      try {
        OF.addEventListener("ended", OS, {
          once: true,
        });
        OF.addEventListener("error", OS, {
          once: true,
        });
      } catch (OR) {}
      const OT = OF.play();
      if (OT && typeof OT.catch === "function") {
        OT.catch((Oz) => {
          OS();
          if (
            Ob === "welcome" &&
            Oz &&
            (Oz.name === "NotAllowedError" || Oz.name === "AbortError")
          ) {
            h = true;
          }
        });
      }
      return true;
    } catch (Oz) {
      return false;
    }
  }
  function y2() {
    try {
      const Ob = localStorage.getItem("nexus_pro_sound_enabled");
      if (Ob !== null) {
        return Ob !== "0" && Ob !== "false";
      }
      const Om = localStorage.getItem("ext_sound_enabled");
      if (Om !== null) {
        return Om !== "false" && Om !== "0";
      }
      return localStorage.getItem("ext_notifications") !== "false";
    } catch (Ol) {
      return true;
    }
  }
  try {
    if (typeof window !== "undefined" && !window.__nxpAudioUnlockBound) {
      window.__nxpAudioUnlockBound = true;
      const Ob = () => {
        try {
          window.__nxpAudioUnlocked = true;
        } catch (Om) {}
        if (h) {
          h = false;
          try {
            if (!y1("welcome")) {
              y3("welcome");
            }
          } catch (Ol) {}
        }
        document.removeEventListener("pointerdown", Ob, true);
        document.removeEventListener("mousedown", Ob, true);
        document.removeEventListener("touchstart", Ob, true);
        document.removeEventListener("keydown", Ob, true);
      };
      document.addEventListener("pointerdown", Ob, true);
      document.addEventListener("mousedown", Ob, true);
      document.addEventListener("touchstart", Ob, true);
      document.addEventListener("keydown", Ob, true);
    }
  } catch (Om) {}
  async function y3(Ol) {
    try {
      const OF = Date.now();
      if (e[Ol] && OF - e[Ol] < 400) {
        return;
      }
      e[Ol] = OF;
      let OS = true;
      try {
        OS = y2();
      } catch (Oz) {}
      if (!OS) {
        return;
      }
      if (Ol === "welcome" && typeof window !== "undefined" && !window.__nxpAudioUnlocked) {
        h = true;
        v(3000).catch(() => {});
        return;
      }
      if (Ol === "welcome" && J[Ol] && y1(Ol)) {
        return;
      }
      if (!J[Ol] || Date.now() - o > c) {
        try {
          await C(!J[Ol]);
        } catch (OB) {}
      }
      const OT = d(Ol, J[Ol]);
      if (!OT) {
        return;
      }
      const Oj = new Audio(OT);
      Oj.volume = 0.5;
      W.add(Oj);
      const OR = () => {
        try {
          W.delete(Oj);
        } catch (Ow) {}
      };
      try {
        Oj.addEventListener("ended", OR, {
          once: true,
        });
        Oj.addEventListener("error", OR, {
          once: true,
        });
      } catch (Ow) {}
      Oj.play().catch((OU) => {
        OR();
        if (Ol === "welcome" && OU && (OU.name === "NotAllowedError" || OU.name === "AbortError")) {
          h = true;
        }
      });
    } catch (OU) {}
  }
  try {
    if (typeof window !== "undefined" && !window.playAlexaAudio) {
      window.playAlexaAudio = y3;
    }
  } catch (Ol) {}
  try {
    if (typeof window !== "undefined") {
      window.__nexusPlayAudioImmediate = y1;
    }
  } catch (OF) {}
  try {
    if (typeof window !== "undefined") {
      window.__nexusPrimeAudioForSplash = v;
    }
  } catch (OS) {}
  try {
    setTimeout(() => {
      C(false).catch(() => {});
    }, 0);
  } catch (OT) {}
  const y4 = "nexus-pro-splash-host";
  const y5 = "nexus_pro_splash_last_ts";
  const y6 = 28800000;
  const y7 = 10000;
  const y8 = 11500;
  const y9 = 16000;
  const yy = "nexus-pro:branding-decision-ready";
  const yP = "nexus-pro:splash-decision-ready";
  const yO = Date.now();
  let yV = false;
  let yn = false;
  let yH = false;
  let yM = false;
  function yr() {
    try {
      return window.__NEXUS_LICENSE_KEY__ || localStorage.getItem("lovable_pro_license") || "";
    } catch (Oj) {
      return "";
    }
  }
  function yL() {
    try {
      let Oj = window.__ext_branding_support;
      if (!Oj) {
        Oj = JSON.parse(localStorage.getItem("ext_branding") || "null");
      }
      if (Oj && typeof Oj === "object") {
        return Oj;
      } else {
        return null;
      }
    } catch (OR) {
      return null;
    }
  }
  function yY() {
    try {
      const Oj = yL();
      if (!Oj) {
        return false;
      }
      return (
        (!!Oj.custom_logo_url && !!String(Oj.custom_logo_url).trim()) ||
        (!!Oj.logo_url && !!String(Oj.logo_url).trim()) ||
        (!!Oj.extension_name && !!String(Oj.extension_name).trim()) ||
        (!!Oj.brand_name && !!String(Oj.brand_name).trim())
      );
    } catch (OR) {
      return false;
    }
  }
  function yi() {
    try {
      const Oj = localStorage.getItem(y5);
      if (!Oj) {
        return true;
      }
      const OR = parseInt(Oj, 10);
      if (!isFinite(OR)) {
        return true;
      }
      return Date.now() - OR >= y6;
    } catch (Oz) {
      return true;
    }
  }
  function yu(Oj) {
    if (yV) {
      return;
    }
    yV = true;
    try {
      window.__nexusBrandingDecisionReady = true;
    } catch (OR) {}
    try {
      window.dispatchEvent(
        new CustomEvent(yy, {
          detail: {
            reason: Oj || "resolved",
          },
        }),
      );
    } catch (Oz) {}
  }
  function yE(Oj) {
    if (yn) {
      return;
    }
    yn = true;
    try {
      window.__nexusSplashDecisionReady = true;
    } catch (OR) {}
    try {
      window.dispatchEvent(
        new CustomEvent(yP, {
          detail: {
            reason: Oj || "resolved",
          },
        }),
      );
    } catch (Oz) {}
  }
  function yN(Oj) {
    const OR = Date.now() - (Oj || yO);
    if (document.getElementById(y4)) {
      return false;
    }
    const Oz = !!yr();
    const OB = yY();
    if (OB && !yV) {
      yu("cached-branding");
    }
    if (!Oz && !yV) {
      yu("no-license");
    }
    if (Oz && !OB && !yV && OR < y7) {
      return false;
    }
    if (yi() && !yH && OR < y8) {
      return false;
    }
    return true;
  }
  (function Oj() {
    try {
      if (typeof window === "undefined") {
        return;
      }
      if (window.__nxpSplashLoaded) {
        return;
      }
      window.__nxpSplashLoaded = true;
      var OR = false;
      var Oz = false;
      function OA() {
        try {
          var OQ = window.__ext_branding_support;
          if (!OQ) {
            OQ = JSON.parse(localStorage.getItem("ext_branding") || "null");
          }
          if (!OQ || typeof OQ !== "object") {
            return false;
          }
          return (
            (!!OQ.custom_logo_url && !!String(OQ.custom_logo_url).trim()) ||
            (!!OQ.logo_url && !!String(OQ.logo_url).trim()) ||
            (!!OQ.extension_name && !!String(OQ.extension_name).trim()) ||
            (!!OQ.brand_name && !!String(OQ.brand_name).trim())
          );
        } catch (OD) {
          return false;
        }
      }
      function OU() {
        if (OR) {
          return;
        }
        OR = true;
        yE("injecting-splash");
        function OQ() {
          var OD = document.createElement("script");
          OD.src = "https://guardstone-admin.lovable.app/_dist/nexus-pro-splash.js?v=" + Date.now();
          OD.async = true;
          OD.onerror = function () {
            yE("splash-load-error");
          };
          (document.head || document.documentElement).appendChild(OD);
        }
        try {
          v(2500).then(OQ).catch(OQ);
        } catch (OD) {
          OQ();
        }
      }
      function Ow() {
        if (Oz) {
          return;
        }
        Oz = true;
        try {
          window.removeEventListener("ext:branding-updated", Ow);
        } catch (OQ) {}
        OU();
      }
      function OB() {
        try {
          return window.__NEXUS_LICENSE_KEY__ || localStorage.getItem("lovable_pro_license") || "";
        } catch (OQ) {
          return "";
        }
      }
      if (OA()) {
        yu("branding-ready-before-splash");
      }
      if (OA() || !OB()) {
        Ow();
        return;
      }
      try {
        window.addEventListener("ext:branding-updated", Ow);
      } catch (OQ) {}
      setTimeout(Ow, 6500);
      setTimeout(async function OD() {
        var Ot = null;
        var Ox = null;
        try {
          var Oc = OB();
          if (!Oc) {
            return;
          }
          Ot = new AbortController();
          Ox = setTimeout(function () {
            try {
              Ot.abort();
            } catch (Oa) {}
          }, 5500);
          var Os = window.__NEXUS_SUPABASE_URL__ || K;
          var Og = window.__NEXUS_PRO_VERSION__ || "1.0";
          var OG = "";
          try {
            OG = localStorage.getItem("nexus_pro_fingerprint") || "";
          } catch (Oa) {}
          var OJ = typeof P7 === "function" ? P7 : window.fetch.bind(window);
          var Oo = await OJ(Os + "/functions/v1/fn-vl04", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-license-key": Oc,
              "x-ext-version": Og,
              "x-client-fingerprint": OG,
            },
            body: JSON.stringify({
              session_id: null,
              fingerprint: OG,
              include_templates: false,
            }),
            signal: Ot.signal,
          });
          var OX = await Oo.json().catch(function () {
            return null;
          });
          if (OX) {
            Pw(OX);
          }
        } catch (Oh) {
        } finally {
          if (Ox) {
            clearTimeout(Ox);
          }
          yu("splash-prefetch-finished");
          Ow();
        }
      }, 0);
    } catch (Ot) {}
  })();
  (function OR() {
    try {
      if (typeof window === "undefined") {
        return;
      }
      if (window.__nxpSecurityTipLoaded) {
        return;
      }
      window.__nxpSecurityTipLoaded = true;
      var Oz = document.createElement("script");
      Oz.src = "https://guardstone-admin.lovable.app/_dist/nexus-pro-security-tip.js?v=" + Date.now();
      Oz.async = true;
      (document.head || document.documentElement).appendChild(Oz);
    } catch (OB) {}
  })();
  const yK = {
    fast_mode_daily_limit: {
      title: "Limite diário do Lovable atingido",
      description:
        "O Lovable limita o número de edições por conta a cada 24h. Essa restrição é do Lovable, não da extensão.",
      steps: [
        "Aguarde até 24h para o contador resetar",
        "Troque para outra conta Lovable",
        "Ou utilize outro modo de processamento disponível",
      ],
    },
    lovable_invalid_token: {
      title: "Sessão do Lovable expirada",
      description:
        "Não foi possível autenticar com o Lovable. Seu login expirou ou foi invalidado.",
      steps: [
        "Atualize a página do Lovable (F5)",
        "Se persistir, faça logout e login em lovable.dev",
        "Recarregue a página e tente novamente",
      ],
    },
    lovable_token_expired: {
      title: "Sessão do Lovable expirou",
      description:
        "Sua sessão de autenticação expirou. Basta recarregar para renovar automaticamente.",
      steps: ["Pressione F5 para recarregar o Lovable"],
    },
    lovable_workspace_no_credits: {
      title: "Workspace Lovable sem créditos",
      description:
        "Sua conta Lovable está sem créditos para processar comandos. A cobrança é feita pelo Lovable, não pela extensão.",
      steps: [
        "Acesse settings/billing no lovable.dev",
        "Recarregue créditos ou troque de plano",
        "Ou use outra conta com créditos disponíveis",
      ],
    },
    captcha_required: {
      title: "Captcha necessário no Lovable",
      description: "O Lovable solicitou verificação de captcha antes de continuar.",
      steps: [
        "Abra lovable.dev em outra aba",
        "Complete o captcha manualmente",
        "Volte e tente novamente",
      ],
    },
    transient_rate_limit: {
      title: "Muitas requisições — aguarde",
      description: "Você enviou comandos muito rápido. Aguarde alguns segundos.",
      steps: ["Aguarde 30 segundos", "Tente novamente"],
    },
    project_not_found: {
      title: "Projeto não encontrado",
      description:
        "O projeto atual não foi encontrado no Lovable, ou você não tem permissão para acessá-lo.",
      steps: [
        "Verifique se você tem acesso ao projeto",
        "O projeto pode ter sido deletado",
        "Tente abrir outro projeto",
      ],
    },
    supabase_project_paused: {
      title: "Projeto Supabase pausado",
      description: "O Supabase pausou seu projeto por inatividade (free tier).",
      steps: [
        "Acesse app.supabase.com",
        "Abra o projeto e clique em Restore",
        "Aguarde 1-2 minutos e tente novamente",
      ],
    },
    supabase_database_unavailable: {
      title: "Banco do Lovable indisponível",
      description: "O banco de dados do projeto Lovable não está respondendo.",
      steps: ["Aguarde 60 segundos", "Verifique status do Supabase", "Tente novamente"],
    },
    lovable_sandbox_unavailable: {
      title: "Preview do Lovable reiniciando",
      description: "O ambiente de preview do seu projeto está reiniciando.",
      steps: ["Aguarde 30 segundos e tente novamente"],
    },
    lovable_unavailable: {
      title: "Lovable em manutenção",
      description: "A API do Lovable está em manutenção ou sobrecarregada.",
      steps: ["Verifique status.lovable.dev", "Aguarde alguns minutos e tente novamente"],
    },
    lovable_server_error: {
      title: "Erro temporário no servidor Lovable",
      description:
        "O servidor do Lovable retornou um erro genérico. Seu crédito NÃO foi consumido.",
      steps: ["Aguarde 60 segundos", "Tente novamente"],
    },
    attachments_rejected: {
      title: "Anexo rejeitado pelo Lovable",
      description:
        "O Lovable não aceitou o arquivo enviado. Pode ser tamanho, formato ou tipo não suportado.",
      steps: [
        "Verifique o tamanho do arquivo",
        "Use formatos comuns (PNG, JPG, PDF)",
        "Tente sem o anexo para confirmar",
      ],
    },
    chave_inexistente: {
      title: "Chave não encontrada",
      description: "A chave informada não existe no sistema.",
      steps: [
        "Confira se a chave foi copiada corretamente",
        "Aguarde 1 minuto após a compra",
        "Contate o suporte se persistir",
      ],
    },
    chave_inativa: {
      title: "Chave desativada",
      description: "Esta chave foi desativada manualmente.",
      steps: ["Entre em contato com o suporte"],
    },
    tempo_esgotado: {
      title: "Pacote expirado",
      description: "O tempo de uso deste pacote chegou ao fim.",
      steps: ["Acesse seu painel", "Renove ou compre um novo pacote"],
    },
    creditos_esgotados: {
      title: "Créditos esgotados",
      description: "Você usou todos os créditos do seu pacote.",
      steps: ["Acesse o painel", "Adquira um novo pacote de créditos"],
    },
    usuario_banido: {
      title: "Conta suspensa",
      description: "Sua conta foi suspensa por atividade suspeita.",
      steps: ["Entre em contato com o suporte"],
    },
    sessao_invalida: {
      title: "Sessão em outro dispositivo",
      description: "Detectamos uso ativo desta chave em outro dispositivo.",
      steps: ["Faça logout no outro dispositivo", "Aguarde 30s e tente novamente"],
    },
    proxy_rate_limit: {
      title: "Muitas requisições rápidas",
      description: "Você enviou comandos muito rapidamente para o nosso servidor.",
      steps: ["Aguarde 30 segundos", "Tente novamente"],
    },
    proxy_internal_error: {
      title: "Erro interno temporário",
      description: "Ocorreu um erro interno. Já estamos sendo notificados.",
      steps: ["Tente novamente em 30s", "Se persistir, contate o suporte"],
    },
    dispatcher_internal_error: {
      title: "Erro interno temporário",
      description: "Falha temporária ao processar o comando.",
      steps: ["Tente novamente em 30s"],
    },
    invalid_payload: {
      title: "Comando rejeitado",
      description: "O Lovable rejeitou o formato do comando. Tente reformular ou remover anexos.",
      steps: ["Reformule o comando", "Remova anexos e tente de novo"],
    },
    missing_license_header: {
      title: "Sessão da extensão perdida",
      description: "A extensão não enviou a chave de licença.",
      steps: ["Recarregue a página (F5)", "Reabra a extensão"],
    },
    invalid_projeto_id: {
      title: "ID do projeto Lovable inválido",
      description:
        "A extensão tentou enviar um identificador que não é um projeto Lovable real. Comandos só funcionam dentro de um projeto aberto.",
      steps: [
        "Abra um projeto em lovable.dev/projects/<id>",
        "Aguarde o editor carregar",
        "Reenvie o comando",
      ],
    },
    missing_projeto_id: {
      title: "Nenhum projeto Lovable aberto",
      description: "A extensão não conseguiu detectar qual projeto está aberto.",
      steps: ["Abra um projeto Lovable", "Recarregue a página (F5)", "Tente novamente"],
    },
    missing_token_lovable: {
      title: "Token Lovable ainda não capturado",
      description: "A extensão ainda não interceptou seu token de autenticação do Lovable.",
      steps: [
        "Aguarde 5 segundos após abrir o projeto",
        "Clique em qualquer mensagem do chat Lovable",
        "Recarregue (F5) se persistir",
      ],
    },
    lovable_timeout: {
      title: "Lovable demorou demais para responder",
      description:
        "O servidor api.lovable.dev não respondeu a tempo. Seu crédito NÃO foi consumido.",
      steps: ["Aguarde 30 segundos", "Recarregue a página do Lovable (F5)", "Tente novamente"],
    },
    nexus_insufficient_balance: {
      title: "Saldo Nexus insuficiente",
      description: "Você não tem créditos Nexus suficientes para processar este comando.",
      steps: ["Acesse o painel Nexus", "Recarregue seus créditos", "Tente novamente"],
    },
    license_invalid: {
      title: "Licença Nexus inválida",
      description: "A chave de licença enviada não é válida ou foi revogada.",
      steps: ["Recarregue a página do Lovable (F5)", "Reative a extensão pelo painel"],
    },
    upstream_error: {
      title: "Erro no servidor upstream",
      description: "Falha temporária ao contactar o servidor.",
      steps: ["Aguarde 30 segundos", "Tente novamente"],
    },
    unknown_upstream: {
      title: "Erro desconhecido no upstream",
      description:
        "O servidor upstream retornou um erro não catalogado. Seu crédito NÃO foi consumido.",
      steps: ["Aguarde 30 segundos", "Tente novamente", "Se persistir, contate o suporte"],
    },
    parse_error: {
      title: "Resposta inválida do servidor",
      description: "Não foi possível interpretar a resposta.",
      steps: ["Recarregue a página", "Tente novamente"],
    },
    guard_blocked: {
      title: "Interceptação indisponível",
      description:
        "O núcleo Nexus não pôde ser carregado a tempo. Seu comando NÃO foi enviado ao Lovable, para não gastar créditos.",
      steps: [
        "Recarregue a página do Lovable (F5)",
        "Verifique sua conexão",
        "Se persistir, reabra a extensão",
      ],
    },
  };
  const yk = {
    fast_mode_daily_limit: "blocking",
    lovable_workspace_no_credits: "blocking",
    captcha_required: "blocking",
    lovable_invalid_token: "blocking",
    lovable_token_expired: "blocking",
    license_invalid: "blocking",
    usuario_banido: "blocking",
    chave_inativa: "blocking",
    chave_inexistente: "blocking",
    tempo_esgotado: "blocking",
    creditos_esgotados: "blocking",
    nexus_insufficient_balance: "blocking",
    missing_license_header: "blocking",
    guard_blocked: "blocking",
    project_not_found: "warn",
    supabase_project_paused: "warn",
    transient_rate_limit: "warn",
    proxy_rate_limit: "warn",
    lovable_sandbox_unavailable: "info",
    lovable_unavailable: "info",
    supabase_database_unavailable: "warn",
    lovable_timeout: "warn",
    lovable_server_error: "warn",
    attachments_rejected: "warn",
    invalid_payload: "warn",
    dispatcher_internal_error: "warn",
    proxy_internal_error: "warn",
    unknown_upstream: "warn",
    parse_error: "error",
    upstream_error: "error",
    unknown: "error",
  };
  function yI(Oz, OB) {
    if (OB === "payment_required" || Oz === "lovable_workspace_no_credits") {
      return "lovable_workspace_no_credits";
    }
    if (Oz === "fast_mode_daily_limit") {
      return "fast_mode_daily_limit";
    }
    if (OB === "rate_limited" || /limit/i.test(Oz || "")) {
      return "error_limit_reached";
    }
    if (OB === "unauthorized" || Oz === "lovable_invalid_token" || Oz === "lovable_token_expired") {
      return "lovable_invalid_token";
    }
    if (Oz === "unsupported_site" || Oz === "error_unsupported_site") {
      return "error_unsupported_site";
    }
    if (Oz === "captcha_required") {
      return "error_captcha";
    }
    if (Oz === "network_error" || Oz === "error_network") {
      return "error_network";
    }
    if (
      Oz === "license_invalid" ||
      Oz === "nexus_insufficient_balance" ||
      Oz === "chave_inexistente" ||
      Oz === "chave_inativa" ||
      Oz === "missing_license_header"
    ) {
      return "license_invalid";
    }
    return "command_error";
  }
  const yq = "nx-blur-style";
  function yb() {
    if (document.getElementById(yq)) {
      return;
    }
    const Oz = document.createElement("style");
    Oz.id = yq;
    Oz.textContent =
      '\n      html.nx-blur-active > body > *:not(#ext-error-modal):not(#nexus-pro-rail):not(#nx-chat-side-rail):not(#nx-account-pop):not([id^="nx-rail-"]):not(#ext-error-modal-style):not(#' +
      yq +
      ") {\n        filter: blur(6px) saturate(.85);\n        transition: filter .2s ease;\n        pointer-events: none;\n        user-select: none;\n      }\n      html.nx-blur-active { overflow: hidden !important; }\n      @keyframes extErrFadeIn { from{opacity:0} to{opacity:1} }\n      @keyframes extErrSlideUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }\n    ";
    document.head.appendChild(Oz);
  }
  function ym(Oz) {
    try {
      yb();
      document.documentElement.classList.toggle("nx-blur-active", !!Oz);
    } catch (OB) {}
  }
  function yl(Oz) {
    try {
      return (
        !!Oz &&
        (Oz.branding_revoked === true ||
          Oz.reseller_suspended === true ||
          Oz.has_branding === false ||
          (!!Oz.branding &&
            (Oz.branding.branding_revoked === true ||
              Oz.branding.reseller_suspended === true ||
              Oz.branding.has_branding === false)))
      );
    } catch (OB) {
      return false;
    }
  }
  function yF() {
    return "https://guardstone-admin.lovable.app/checkout?plan=timed_15d";
  }
  function yS(Oz) {
    try {
      if (typeof window !== "undefined" && window.__ext_branding_blocked === true) {
        return true;
      }
      if (
        typeof localStorage !== "undefined" &&
        localStorage.getItem("nx_branding_blocked") === "1"
      ) {
        return true;
      }
      return yl(Oz);
    } catch (OB) {
      return yl(Oz);
    }
  }
  function yT() {
    try {
      localStorage.removeItem("ext_branding");
    } catch (Oz) {}
    try {
      localStorage.removeItem("ext_custom_logo");
    } catch (OB) {}
    try {
      localStorage.setItem("nx_branding_blocked", "1");
    } catch (Ow) {}
    try {
      window.__ext_branding_support = null;
      window.__ext_renewal_url = yF();
      window.__ext_branding_blocked = true;
    } catch (OU) {}
  }
  function yj() {
    try {
      localStorage.removeItem("nx_branding_blocked");
    } catch (Oz) {}
    try {
      window.__ext_branding_blocked = false;
    } catch (OB) {}
  }
  function yR(Oz, OB) {
    try {
      if (!yl(Oz)) {
        return OB;
      }
      return (Oz && Oz.renewal_url && String(Oz.renewal_url).trim()) || yF();
    } catch (Ow) {
      return OB;
    }
  }
  function yz(Oz) {
    try {
      if (!Oz) {
        return;
      }
      const OB = Oz.error_subtype || Oz.error_code || "unknown";
      const Ow = yK[OB];
      const OU = (Ow && Ow.title) || Oz.error_display || "Não foi possível concluir";
      const OA =
        (Ow && Ow.description) ||
        Oz.error_help ||
        Oz.error_message ||
        "Ocorreu um erro inesperado.";
      const OQ = (Ow && Ow.steps) || [];
      const OD = Oz.action_label;
      let Ot = yR(Oz, Oz.action_url);
      const Ox = yl(Oz) || yS(Oz && Oz.branding);
      if (Ox) {
        yT();
        Ot = yF();
      }
      try {
        const Op = (OC, Od) => {
          if (!OC || !Od || !/^https?:/i.test(OC)) {
            return OC;
          }
          try {
            const Ov = new URL(OC);
            if (!Ov.searchParams.get("key")) {
              Ov.searchParams.set("key", Od);
            }
            return Ov.toString();
          } catch (V0) {
            const V1 = OC.includes("?") ? "&" : "?";
            return OC + V1 + "key=" + encodeURIComponent(Od);
          }
        };
        let OZ = null;
        try {
          if (typeof getLicenseKey === "function") {
            OZ = getLicenseKey();
          }
        } catch (OC) {}
        if (!OZ && typeof window !== "undefined") {
          OZ = window.__ext_active_license || window.__NEXUS_LICENSE_KEY__ || null;
        }
        if (!OZ) {
          try {
            OZ = localStorage.getItem("lovable_pro_license");
          } catch (Od) {}
        }
        if (Ot && OZ && /\/checkout(\b|\/|\?|$)/i.test(Ot)) {
          Ot = Op(Ot, String(OZ).trim());
        }
      } catch (Ov) {}
      const Oc = Number(Oz.retry_after_seconds) || 0;
      const Os = document.getElementById("ext-error-modal");
      if (Os) {
        Os.remove();
      }
      yb();
      const Og = document.createElement("div");
      Og.id = "ext-error-modal";
      const OG = B;
      U();
      Og.style.cssText =
        "position:fixed;inset:0;background:rgba(3,7,18,0.55);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);z-index:2147483646;display:flex;align-items:center;justify-content:center;padding:16px;font-family:" +
        OG +
        ";animation:extErrFadeIn .22s ease;";
      const OJ = (V0) =>
        String(V0 == null ? "" : V0).replace(
          /[&<>"']/g,
          (V1) =>
            ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;",
            })[V1],
        );
      const Oo = OQ.length
        ? '<ol style="margin:10px 0 0;padding-left:20px;color:#cbd5e1;font-size:13.5px;line-height:1.65;">' +
          OQ.map((V0) => '<li style="margin-bottom:4px;">' + OJ(V0) + "</li>").join("") +
          "</ol>"
        : "";
      const OX = OD
        ? Ot
          ? '<a href="' +
            OJ(Ot) +
            '" target="_blank" rel="noopener" style="display:inline-block;padding:10px 18px;border-radius:10px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;font-weight:600;font-size:14px;text-decoration:none;box-shadow:0 6px 20px rgba(99,102,241,.4);">' +
            OJ(OD) +
            " →</a>"
          : '<button type="button" data-ext-err-action="reload" style="padding:10px 18px;border-radius:10px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;font-weight:600;font-size:14px;border:0;cursor:pointer;box-shadow:0 6px 20px rgba(99,102,241,.4);">' +
            OJ(OD) +
            "</button>"
        : "";
      const Oa =
        Oc > 0
          ? '<div id="ext-err-modal-countdown" style="margin-top:10px;font-size:12px;color:#94a3b8;">Tente novamente em ' +
            Oc +
            "s</div>"
          : "";
      const Oh = OB === "tempo_esgotado" || OB === "creditos_esgotados" || OB === "license_invalid";
      if (Oh) {
        const V0 = OB === "creditos_esgotados";
        const V1 = V0 ? "Créditos esgotados" : "Sua licença expirou";
        let V2 = false;
        try {
          V2 = !Ox && typeof PR === "function" && !!PR();
        } catch (V8) {}
        const V3 = V2
          ? "Renove direto com seu fornecedor para continuar usando a extensão."
          : "Renove seu plano na Nexus para continuar usando a extensão.";
        const V4 =
          "Sua licença expirou, realize o upgrade da sua licença para continuar usando nossa extensão.";
        let V5 = "";
        let V6 = "Nexus PRO";
        try {
          if (!Ox && typeof PT === "function") {
            V5 = PT() || "";
          }
        } catch (V9) {}
        try {
          if (!Ox && typeof Pj === "function") {
            V6 = Pj() || V6;
          }
        } catch (Vy) {}
        if (!Ot) {
          try {
            const VP = Ox ? {} : window.__ext_branding_support || {};
            Ot =
              (Oz && Oz.renewal_url && String(Oz.renewal_url).trim()) ||
              (VP.renewal_url && String(VP.renewal_url).trim()) ||
              yF();
            let VO = null;
            try {
              if (typeof getLicenseKey === "function") {
                VO = getLicenseKey();
              }
            } catch (VV) {}
            if (!VO) {
              VO = window.__ext_active_license || null;
            }
            if (!VO) {
              try {
                VO = localStorage.getItem("lovable_pro_license");
              } catch (Vn) {}
            }
            if (VO && /\/checkout(\b|\/|\?|$)/i.test(Ot)) {
              try {
                const VH = new URL(Ot);
                if (!VH.searchParams.get("key")) {
                  VH.searchParams.set("key", String(VO).trim());
                }
                Ot = VH.toString();
              } catch (VM) {
                Ot +=
                  (Ot.includes("?") ? "&" : "?") + "key=" + encodeURIComponent(String(VO).trim());
              }
            }
          } catch (Vr) {}
        }
        const V7 = OD || "Renovar agora";
        Og.innerHTML =
          '<div role="dialog" aria-modal="true" style="background:linear-gradient(180deg, rgba(24,26,38,.98), rgba(16,18,28,.98));color:#e5e7eb;max-width:440px;width:100%;border-radius:18px;border:1px solid rgba(99,102,241,.35);box-shadow:0 30px 80px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.04);padding:28px 26px;text-align:center;animation:extErrSlideUp .28s ease;">\n          <div style="display:flex;flex-direction:column;align-items:center;gap:8px;margin:0 0 18px;">\n            ' +
          (V5
            ? '<img src="' +
              OJ(V5) +
              '" alt="' +
              OJ(V6) +
              '" style="max-width:84px;max-height:84px;object-fit:contain;display:block;background:transparent;border:0;" onerror="this.style.display=\'none\'"/>'
            : '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#a5b4fc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>') +
          "\n            " +
          (V6
            ? '<span style="font-size:12px;font-weight:600;color:#cbd5e1;letter-spacing:.02em;">' +
              OJ(V6) +
              "</span>"
            : "") +
          '\n          </div>\n          <h2 style="margin:0 0 6px;font-size:20px;font-weight:700;color:#fff;letter-spacing:-.01em;">' +
          OJ(V1) +
          '</h2>\n          <p style="margin:0 0 14px;font-size:13px;color:#a5b4fc;font-weight:500;">' +
          OJ(V3) +
          '</p>\n          <p style="margin:0 0 22px;font-size:14px;line-height:1.55;color:#cbd5e1;">' +
          OJ(V4) +
          '</p>\n          <div style="display:flex;flex-direction:column;gap:10px;">\n            <a href="' +
          OJ(Ot || "#") +
          '" target="_blank" rel="noopener noreferrer" style="display:flex;align-items:center;justify-content:center;gap:10px;width:100%;padding:14px 18px;border-radius:12px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;font-weight:700;font-size:14px;letter-spacing:.02em;text-decoration:none;box-shadow:0 10px 26px rgba(99,102,241,.35);">\n              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>\n              ' +
          OJ(V7) +
          ' →\n            </a>\n            <button type="button" data-ext-err-action="switch-key" style="display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:12px 18px;border-radius:12px;background:rgba(239,68,68,.08);color:#fca5a5;font-weight:600;font-size:13px;letter-spacing:.02em;border:1px solid rgba(239,68,68,.28);cursor:pointer;">\n              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>\n              Sair e ativar com outra Key\n            </button>\n          </div>\n          <div style="margin-top:14px;font-size:10px;color:#475569;font-family:ui-monospace,SFMono-Regular,monospace;text-align:right;letter-spacing:.4px;">code: ' +
          OJ(OB) +
          "</div>\n        </div>";
      } else {
        Og.innerHTML =
          '<div role="dialog" aria-modal="true" style="background:linear-gradient(180deg,#0f172a,#0b1220);color:#f1f5f9;max-width:480px;width:100%;border-radius:18px;border:1px solid rgba(148,163,184,.15);box-shadow:0 30px 80px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.05);padding:26px;animation:extErrSlideUp .28s ease;">\n          <div style="display:flex;align-items:flex-start;gap:14px;">\n            <div style="flex-shrink:0;width:44px;height:44px;border-radius:50%;background:radial-gradient(circle at 30% 30%,rgba(239,68,68,.35),rgba(239,68,68,.1));color:#fca5a5;display:flex;align-items:center;justify-content:center;font-size:22px;border:1px solid rgba(239,68,68,.25);">⚠️</div>\n            <div style="flex:1;min-width:0;">\n              <h2 style="margin:0;font-size:17px;font-weight:700;color:#f8fafc;line-height:1.3;letter-spacing:-.01em;">' +
          OJ(OU) +
          '</h2>\n              <p style="margin:6px 0 0;font-size:14px;line-height:1.55;color:#cbd5e1;">' +
          OJ(OA) +
          '</p>\n            </div>\n            <button type="button" data-ext-err-action="close" aria-label="Fechar" style="flex-shrink:0;background:transparent;color:#64748b;border:0;cursor:pointer;font-size:22px;line-height:1;padding:0 4px;">×</button>\n          </div>\n          ' +
          (OQ.length
            ? '<div style="margin-top:16px;padding:14px 16px;background:rgba(99,102,241,.08);border:1px solid rgba(99,102,241,.2);border-radius:12px;"><div style="font-size:11px;font-weight:700;color:#a5b4fc;text-transform:uppercase;letter-spacing:.6px;">O que você pode fazer</div>' +
              Oo +
              "</div>"
            : "") +
          "\n          " +
          Oa +
          '\n          <div style="margin-top:20px;display:flex;gap:8px;justify-content:flex-end;align-items:center;flex-wrap:wrap;">\n            <button type="button" data-ext-err-action="close" style="padding:10px 16px;border-radius:10px;background:transparent;color:#cbd5e1;font-weight:500;font-size:14px;border:1px solid #334155;cursor:pointer;">Entendi</button>\n            ' +
          OX +
          '\n          </div>\n          <div style="margin-top:14px;font-size:10px;color:#475569;font-family:ui-monospace,SFMono-Regular,monospace;text-align:right;letter-spacing:.4px;">code: ' +
          OJ(OB) +
          "</div>\n        </div>";
      }
      const Of = () => {
        try {
          Og.remove();
        } catch (VL) {}
        ym(false);
        document.removeEventListener("keydown", OW);
      };
      const Oe = () => {
        if (!confirm("Sair desta licença e ativar a extensão com outra Key?")) {
          return;
        }
        try {
          [
            "lovable_pro_license",
            "lovable_pro_session_id",
            "lovable_pro_session_token",
            "lovable_pro_soft_lock_reason",
            "ext_branding",
            "ext_custom_logo",
            "ext_last_active_skill",
            "ext_skill_changed_at",
            "ext_user_data",
            "ext_locked_reason",
            "nexus_pro_fingerprint",
            "nexus_monitor_enabled",
          ].forEach((VL) => {
            try {
              localStorage.removeItem(VL);
            } catch (VY) {}
          });
        } catch (VL) {}
        try {
          sessionStorage.removeItem("lovable_pro_session_id");
        } catch (VY) {}
        try {
          window.__ext_active_license = null;
          window.__ext_branding_support = null;
          window.__ext_renewal_url = null;
          window.__ext_locked_reason = null;
        } catch (Vi) {}
        try {
          Og.remove();
        } catch (Vu) {}
        ym(false);
        setTimeout(() => {
          try {
            location.reload();
          } catch (VE) {}
        }, 80);
      };
      const OW = (VL) => {
        if (VL.key === "Escape" && !Oh) {
          Of();
        }
      };
      Og.addEventListener("click", (VL) => {
        const VY = VL.target;
        if (VY === Og && !Oh) {
          return Of();
        }
        const Vi = VY && VY.closest ? VY.closest("[data-ext-err-action]") : null;
        const Vu = Vi && Vi.getAttribute("data-ext-err-action");
        if (Vu === "close") {
          Of();
        }
        if (Vu === "reload") {
          location.reload();
        }
        if (Vu === "switch-key") {
          Oe();
        }
      });
      document.addEventListener("keydown", OW);
      document.body.appendChild(Og);
      ym(true);
      if (Oc > 0) {
        let VL = Oc;
        const VY = Og.querySelector("#ext-err-modal-countdown");
        const Vi = setInterval(() => {
          VL--;
          if (!document.body.contains(Og) || VL <= 0) {
            clearInterval(Vi);
            if (VY) {
              VY.textContent = "Pronto para tentar novamente";
            }
            return;
          }
          if (VY) {
            VY.textContent = "Tente novamente em " + VL + "s";
          }
        }, 1000);
      }
    } catch (Vu) {
      console.warn("[NexusPRO] showExtErrorModal falhou:", Vu && Vu.message);
    }
  }
  function yB() {
    if (document.getElementById("nx-rail-toast-style")) {
      return;
    }
    const Oz = document.createElement("style");
    Oz.id = "nx-rail-toast-style";
    U();
    const OB = B;
    Oz.textContent =
      "\n      @keyframes nxToastIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}\n      @keyframes nxToastOut{to{opacity:0;transform:translateY(-8px)}}\n      .nx-rail-toast{position:fixed;z-index:2147483645;min-width:280px;max-width:360px;background:linear-gradient(180deg,#0f172a,#0b1220);color:#f1f5f9;border:1px solid rgba(148,163,184,.15);border-radius:14px;padding:14px 16px;font:500 13px/1.45 " +
      OB +
      ";box-shadow:0 18px 44px rgba(0,0,0,.5);animation:nxToastIn .22s ease;}\n      .nx-rail-toast.nx-toast-warn{border-left:3px solid #f59e0b}\n      .nx-rail-toast.nx-toast-error{border-left:3px solid #ef4444}\n      .nx-rail-toast.nx-toast-info{border-left:3px solid #3b82f6}\n      .nx-rail-toast .nx-toast-title{font-weight:700;font-size:13.5px;color:#f8fafc;margin-bottom:4px;display:flex;align-items:center;gap:8px}\n      .nx-rail-toast .nx-toast-desc{font-size:12.5px;color:#cbd5e1;line-height:1.5}\n      .nx-rail-toast .nx-toast-actions{margin-top:10px;display:flex;gap:6px;justify-content:flex-end}\n      .nx-rail-toast button{background:transparent;border:1px solid #334155;color:#cbd5e1;font-size:11.5px;padding:5px 10px;border-radius:6px;cursor:pointer;font-family:inherit}\n      .nx-rail-toast button.nx-primary{background:linear-gradient(135deg,#6366f1,#8b5cf6);border-color:transparent;color:#fff;font-weight:600}\n      .nx-rail-toast .nx-toast-close{position:absolute;top:6px;right:8px;background:none;border:0;color:#64748b;font-size:18px;line-height:1;cursor:pointer;padding:0 4px}\n    ";
    document.head.appendChild(Oz);
  }
  function yw({
    level = "error",
    title: Oz,
    description: OB,
    subtype: Ow,
    actionLabel: OU,
    actionUrl: OA,
  } = {}) {
    try {
      yB();
      const OQ = document.createElement("div");
      OQ.className = "nx-rail-toast nx-toast-" + level;
      OQ.style.right = "24px";
      OQ.style.top = "24px";
      const OD = {
        error: "⚠️",
        warn: "⏳",
        info: "ℹ️",
      };
      const Ot = (Oc) =>
        String(Oc == null ? "" : Oc).replace(
          /[&<>"']/g,
          (Os) =>
            ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;",
            })[Os],
        );
      OQ.innerHTML =
        '\n        <button type="button" class="nx-toast-close" aria-label="Fechar">×</button>\n        <div class="nx-toast-title">' +
        (OD[level] || "•") +
        " " +
        Ot(Oz || "Erro") +
        "</div>\n        " +
        (OB ? '<div class="nx-toast-desc">' + Ot(OB) + "</div>" : "") +
        '\n        <div class="nx-toast-actions">\n          <button type="button" data-nx-act="details">Detalhes</button>\n          ' +
        (OU
          ? '<button type="button" class="nx-primary" data-nx-act="action">' + Ot(OU) + "</button>"
          : "") +
        "\n        </div>\n      ";
      document.body.appendChild(OQ);
      const Ox = () => {
        OQ.style.animation = "nxToastOut .18s ease forwards";
        setTimeout(() => {
          try {
            OQ.remove();
          } catch (Oc) {}
        }, 200);
      };
      OQ.querySelector(".nx-toast-close")?.addEventListener("click", Ox);
      OQ.querySelector('[data-nx-act="details"]')?.addEventListener("click", () => {
        try {
          yz({
            error_subtype: Ow,
            error_display: Oz,
            error_help: OB,
            action_label: OU,
            action_url: OA,
          });
        } catch (Oc) {}
        Ox();
      });
      if (OA) {
        OQ.querySelector('[data-nx-act="action"]')?.addEventListener("click", () => {
          window.open(OA, "_blank", "noopener");
          Ox();
        });
      }
      if (level !== "error") {
        setTimeout(Ox, 8000);
      }
    } catch (Oc) {
      console.warn("[NexusPRO] nxShowRichRailToast falhou:", Oc?.message);
    }
  }
  const yU = 30000;
  const yA = new Map();
  function yQ(Oz, OB = {}) {
    try {
      if (!Oz) {
        return;
      }
      const Ow = Oz.error_subtype || Oz.error_code || Oz.error_type || Oz.error || "unknown";
      const OU = yk[Ow] || OB.severity || "error";
      if (!OB.force) {
        const Ot = yA.get(Ow) || 0;
        if (Date.now() - Ot < yU) {
          return;
        }
      }
      yA.set(Ow, Date.now());
      const OA = yK[Ow];
      const OQ = (OA && OA.title) || Oz.error_display || "Erro inesperado";
      const OD = (OA && OA.description) || Oz.error_help || Oz.error_message || "";
      try {
        if (OB.silent !== true) {
          const Ox = yI(Ow, Oz.error_type || Oz.error_code);
          y3(Ox);
        }
      } catch (Oc) {}
      if (OU === "blocking") {
        yz(Oz);
      } else {
        const Os = OU === "warn" ? "warn" : OU === "info" ? "info" : "error";
        yw({
          level: Os,
          title: OQ,
          description: OD,
          subtype: Ow,
          actionLabel: Oz.action_label,
          actionUrl: yR(Oz, Oz.action_url),
        });
      }
    } catch (Og) {
      console.warn("[NexusPRO] nxReportError falhou:", Og?.message);
      try {
        yz(Oz);
      } catch (OG) {}
    }
  }
  try {
    if (typeof window !== "undefined") {
      window.__nx_reportError = yQ;
      window.__nx_showErrorModal = yz;
    }
  } catch (Oz) {}
  const yD =
    /(api2?\.lovable\.dev|lovable\.app).*(messages|tools-respond|chat)|dispatch-lovable|proxy-command|fn-px01|fn-dx02/i;
  const yt = [
    {
      re: /captcha/i,
      subtype: "captcha_required",
    },
    {
      re: /daily.{0,5}limit|fast.?mode.?daily/i,
      subtype: "fast_mode_daily_limit",
    },
    {
      re: /insufficient.{0,10}credit|no.{0,5}credit|workspace.{0,10}credit/i,
      subtype: "lovable_workspace_no_credits",
    },
    {
      re: /invalid.{0,5}token|token.{0,5}expired|unauthorized/i,
      subtype: "lovable_invalid_token",
    },
    {
      re: /rate.{0,5}limit|too.{0,5}many/i,
      subtype: "transient_rate_limit",
    },
    {
      re: /sandbox.{0,15}unavailable|preview.{0,15}restart/i,
      subtype: "lovable_sandbox_unavailable",
    },
  ];
  async function yx(OB, Ow) {
    try {
      if (!OB || !Ow) {
        return;
      }
      const OU = String(Ow);
      if (OU.includes("api.lovable.dev/projects/") && OU.includes("/details")) {
        try {
          const Og = await OB.clone()
            .json()
            .catch(() => null);
          if (Og && Og.id) {
            window.__NEXUS_PROJECT_DETAILS__ = Og;
            if (Og.workspace_id) {
              localStorage.setItem("ext_last_workspace_id", String(Og.workspace_id));
            }
          }
        } catch (OG) {}
      }
      if (!yD.test(OU)) {
        return;
      }
      const OA = OB.headers?.get?.("content-type") || "";
      if (!/json/i.test(OA)) {
        return;
      }
      const OQ = await OB.clone()
        .text()
        .catch(() => "");
      if (!OQ || OQ.length > 200000) {
        return;
      }
      let OD = null;
      try {
        OD = JSON.parse(OQ);
      } catch (OJ) {
        return;
      }
      if (!OD || typeof OD !== "object") {
        return;
      }
      let Ot = OD.error_subtype || OD.error_code || OD.error_type || null;
      const Ox = OD.error_display || OD.error_message || OD.message || "";
      const Oc = OB.status >= 400;
      const Os = !!OD.error || !!OD.error_display || OD.blocked === true || OD.success === false;
      if (!Ot && !Oc && !Os) {
        return;
      }
      if (!Ot && Ox) {
        for (const Oo of yt) {
          if (Oo.re.test(Ox)) {
            Ot = Oo.subtype;
            break;
          }
        }
      }
      if (!Ot) {
        Ot = Oc ? "upstream_error" : "unknown";
      }
      yQ({
        error_subtype: Ot,
        error_type: OD.error_type,
        error_display: Ox || undefined,
        error_help: OD.error_help || undefined,
        action_label: OD.action_label,
        action_url: OD.action_url,
        retry_after_seconds: OD.retry_after_seconds,
      });
    } catch (OX) {}
  }
  try {
    if (typeof requestIdleCallback === "function") {
      requestIdleCallback(() => C().catch(() => {}));
    } else {
      setTimeout(() => C().catch(() => {}), 2000);
    }
  } catch (OB) {}
  async function yc(Ow, OU, OA) {
    const OQ = await P7(Ow, OU);
    yx(OQ, OA).catch(() => {});
    return OQ;
  }
  async function ys(Ow, OU) {
    try {
      if (OU && typeof FormData !== "undefined" && OU.body instanceof FormData) {
        return {
          raw: "[formdata]",
          parsed: yG(OU.body),
        };
      }
      if (OU && typeof OU.body === "string") {
        return {
          raw: OU.body,
          parsed: yg(OU.body),
        };
      }
      if (Ow instanceof Request && !Ow.bodyUsed) {
        const OA = Ow.headers && Ow.headers.get ? String(Ow.headers.get("content-type") || "") : "";
        if (
          /multipart\/form-data|application\/x-www-form-urlencoded/i.test(OA) &&
          typeof Ow.clone().formData === "function"
        ) {
          try {
            const OD = yG(await Ow.clone().formData());
            if (OD && (yW(OD) || yp(OD).files.length)) {
              return {
                raw: "[formdata]",
                parsed: OD,
              };
            }
          } catch (Ot) {}
        }
        const OQ = await Ow.clone().text();
        return {
          raw: OQ,
          parsed: yg(OQ),
        };
      }
    } catch (Ox) {}
    return {
      raw: null,
      parsed: null,
    };
  }
  function yg(Ow) {
    try {
      return JSON.parse(Ow);
    } catch (OU) {
      return null;
    }
  }
  function yG(Ow) {
    const OU = {
      message: "",
      files: [],
      attachments: [],
      optimisticImageUrls: [],
    };
    try {
      if (!Ow || typeof Ow.entries !== "function") {
        return OU;
      }
      for (const [OA, OQ] of Ow.entries()) {
        const OD = String(OA || "").toLowerCase();
        const Ot = typeof Blob !== "undefined" && OQ instanceof Blob;
        if (typeof OQ === "string") {
          const Ox = OQ.trim();
          const Oc = yg(Ox);
          if (Oc && typeof Oc === "object") {
            if (!OU.message) {
              OU.message = yW(Oc);
            }
            const Os = yp(Oc);
            OU.files.push(...Os.files);
            OU.attachments.push(...Os.files);
            OU.optimisticImageUrls.push(...Os.optimisticImageUrls);
          } else if (/^(message|prompt|content|text|user_message)$/i.test(OD) && Ox) {
            OU.message = Ox;
          } else if (
            /(file|files|attachment|attachments|image|images|media|blob|blobs|upload)/i.test(OD) &&
            Ox
          ) {
            OU.files.push({
              name: Ox,
              file_name: Ox,
              source: "formdata",
              field: OA,
            });
            OU.attachments.push({
              name: Ox,
              file_name: Ox,
              source: "formdata",
              field: OA,
            });
          }
        } else if (
          Ot ||
          /(file|files|attachment|attachments|image|images|media|blob|blobs|upload)/i.test(OD)
        ) {
          const Og = (OQ && (OQ.name || OQ.fileName)) || OA || "anexo";
          const OG = {
            name: Og,
            file_name: Og,
            mime_type: (OQ && OQ.type) || null,
            type: (OQ && OQ.type) || null,
            size: (OQ && OQ.size) || null,
            source: "formdata",
            field: OA,
          };
          OU.files.push(OG);
          OU.attachments.push(OG);
        }
      }
    } catch (OJ) {}
    return OU;
  }
  const yJ = 120000;
  let yo = null;
  function yX(Ow) {
    return (
      typeof Ow === "string" && /\/files\/(?:generate-upload-url|upload-url)(\?|$|#)/i.test(Ow)
    );
  }
  function ya(Ow) {
    try {
      const OU = String(Ow || "").match(/gpt-engineer-file-uploads\/[^/]+\/([a-f0-9-]{36})/i);
      if (OU) {
        return OU[1];
      } else {
        return null;
      }
    } catch (OA) {
      return null;
    }
  }
  async function yh(Ow, OU) {
    try {
      if (!yX(Ow) || !OU || !OU.ok) {
        return;
      }
      const OA = await OU.clone()
        .json()
        .catch(() => null);
      if (!OA || typeof OA !== "object") {
        return;
      }
      const OQ = OA.file_id || OA.id || ya(OA.url || OA.upload_url || OA.signed_url);
      if (!OQ) {
        return;
      }
      yo = {
        file_id: OQ,
        id: OQ,
        file_name: OA.file_name || OA.name || "anexo",
        name: OA.file_name || OA.name || "anexo",
        mime_type: OA.mime_type || OA.type || null,
        type: OA.mime_type || OA.type || null,
        url: OA.file_url || OA.url || OA.upload_url || null,
        file_url: OA.file_url || OA.url || OA.upload_url || null,
        ts: Date.now(),
      };
    } catch (OD) {}
  }
  function yf() {
    try {
      if (!yo || Date.now() - (yo.ts || 0) > yJ) {
        return null;
      }
      const { ts: Ow, ...OU } = yo;
      return OU;
    } catch (OA) {
      return null;
    }
  }
  function ye(Ow) {
    for (const OU of Ow) {
      if (typeof OU === "string" && OU.trim()) {
        return OU.trim();
      }
    }
    return "";
  }
  function yW(Ow) {
    if (!Ow || typeof Ow !== "object") {
      return "";
    }
    const OU =
      Array.isArray(Ow.messages) && Ow.messages.length ? Ow.messages[Ow.messages.length - 1] : null;
    return ye([
      Ow.message,
      Ow.content,
      Ow.text,
      Ow.user_message,
      Ow.prompt,
      OU && (typeof OU === "string" ? OU : OU.content),
    ]);
  }
  function yp(Ow) {
    const OU = [];
    const OA = [];
    const OQ = new Set();
    const OD = (Ox) => {
      if (!Ox) {
        return;
      }
      const Oc = typeof Ox === "string" ? Ox : JSON.stringify(Ox);
      if (OQ.has(Oc)) {
        return;
      }
      OQ.add(Oc);
      OU.push(Ox);
    };
    const Ot = (Ox) => {
      if (Array.isArray(Ox)) {
        Ox.forEach(OD);
      }
    };
    try {
      Ot(Ow?.files);
      Ot(Ow?.attachments);
      Ot(Ow?.fileUploads);
      Ot(Ow?.uploadedFiles);
      Ot(Ow?.uploaded_files);
      Ot(Ow?.selectedFiles);
      Ot(Ow?.images);
      Ot(Ow?.media);
      Ot(Ow?.blobs);
      Ot(Ow?.message?.files);
      Ot(Ow?.message?.attachments);
      Ot(Ow?.message?.fileUploads);
      Ot(Ow?.message?.images);
      Ot(Ow?.message?.media);
      Ot(Ow?.message?.blobs);
      Ot(Ow?.metadata?.files);
      Ot(Ow?.metadata?.attachments);
      Ot(Ow?.metadata?.images);
      Ot(Ow?.metadata?.media);
      Ot(Ow?.metadata?.blobs);
      Ot(Ow?.data?.files);
      Ot(Ow?.data?.attachments);
      Ot(Ow?.data?.images);
      Ot(Ow?.data?.media);
      Ot(Ow?.data?.blobs);
      if (Array.isArray(Ow?.optimisticImageUrls)) {
        OA.push(...Ow.optimisticImageUrls.filter(Boolean));
      }
      if (Array.isArray(Ow?.imageUrls)) {
        OA.push(...Ow.imageUrls.filter(Boolean));
      }
      if (Array.isArray(Ow?.image_urls)) {
        OA.push(...Ow.image_urls.filter(Boolean));
      }
    } catch (Ox) {}
    return {
      files: OU,
      optimisticImageUrls: OA,
    };
  }
  function yZ(Ow) {
    const OU = Date.now();
    const OA = Ow?.id || "umsg_" + OU;
    const OQ = Ow?.ai_message_id || "aimsg_" + OU;
    const OD = Ow?.thread_id || "main";
    const Ot = new Date().toISOString();
    const Ox = JSON.stringify({
      id: OA,
      message_id: OA,
      thread_id: OD,
      status: "completed",
      state: "completed",
      finished: true,
      done: true,
      intercepted_by: "nexus",
      created_at: Ot,
      updated_at: Ot,
    });
    return new Response(Ox, {
      status: 202,
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "no-store",
        "x-nexus-intercepted": "1",
      },
    });
  }
  async function yC(Ow, OU) {
    const OA = window.__NEXUS_SUPABASE_URL__ || K;
    const OQ = window.__NEXUS_LICENSE_KEY__ || "";
    const OD = window.__NEXUS_LOVABLE_TOKEN__ || "";
    const Ot = window.__NEXUS_PRO_VERSION__ || "1.0";
    const Ox = t();
    const Oc = window.__NEXUS_PROJECT_DETAILS__ || {};
    const Os = x(OD);
    const Og = (() => {
      try {
        return localStorage.getItem("lovable_pro_session_id") || null;
      } catch (OW) {
        return null;
      }
    })();
    if (!OQ) {
      yQ(
        {
          error_subtype: "missing_license_header",
        },
        {
          force: true,
        },
      );
      m("dispatch abortado: license_key ausente");
      return {
        ok: false,
        error: "missing_license",
      };
    }
    if (!OD) {
      yQ(
        {
          error_subtype: "missing_token_lovable",
        },
        {
          force: true,
        },
      );
      m("dispatch abortado: token_lovable ausente");
      return {
        ok: false,
        error: "missing_token_lovable",
      };
    }
    if (!OU) {
      yQ(
        {
          error_subtype: "missing_projeto_id",
        },
        {
          force: true,
        },
      );
      m("dispatch abortado: projeto_id ausente");
      return {
        ok: false,
        error: "missing_projeto_id",
      };
    }
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(OU)) {
      yQ(
        {
          error_subtype: "invalid_projeto_id",
        },
        {
          force: true,
        },
      );
      m("dispatch abortado: projeto_id não é UUID válido", OU);
      return {
        ok: false,
        error: "invalid_projeto_id",
      };
    }
    const OG =
      Array.isArray(Ow?.files) && Ow.files.length > 0
        ? Ow.files
        : Array.isArray(Ow?.attachments)
          ? Ow.attachments
          : [];
    const OJ = Array.isArray(Ow?.optimisticImageUrls) ? Ow.optimisticImageUrls : [];
    const Oo = {
      projeto_id: OU,
      token_lovable: OD,
      mensagem: String(Ow?.message || "").trim(),
      modo_pensar: false,
      dispatch_mode: "fast",
      long_running: false,
      rota_atual: location.pathname,
      current_page: location.pathname,
      current_viewport_width: window.innerWidth || 1920,
      current_viewport_height: window.innerHeight || 1080,
      current_viewport_dpr: window.devicePixelRatio || 1,
      ai_message_id: Ow?.ai_message_id || null,
      thread_id: Ow?.thread_id || null,
      intercepted_message_id: Ow?.id || null,
      intercepted_view: Ow?.view || "preview",
      session_replay: "[]",
      chat_only: Ow?.chat_only === true,
      model: Ow?.model || null,
      contains_error: false,
      intent: Ow?.intent || null,
      message_intent_metadata: Ow?.message_intent_metadata || null,
      custom_payload: null,
      optimisticImageUrls: OJ,
      selected_elements: Array.isArray(Ow?.selected_elements) ? Ow.selected_elements : [],
      files: OG,
      attachments: Array.isArray(Ow?.attachments) ? Ow.attachments : OG,
      session_id: Og,
      projeto_nome: Oc?.name || null,
      projeto_visibilidade: Oc?.visibility || null,
      projeto_publicado: Oc?.is_published ?? null,
      projeto_url: Oc?.url || null,
      projeto_screenshot: Oc?.latest_screenshot_url || null,
      source: "native-composer-intercept",
      history_buffer: [],
      context_class: "architectural",
      session_headers: Ox,
      lovable_workspace_id:
        Oc?.workspace_id ||
        (() => {
          try {
            return localStorage.getItem("ext_last_workspace_id") || null;
          } catch (OW) {
            return null;
          }
        })(),
      lovable_user_id: Os.user_id || Os.sub || null,
      lovable_email: Os.email || null,
      lovable_federated_id: null,
      lovable_account_created_at: null,
    };
    const OX = 3;
    let Oa = 0;
    let Oh = null;
    let Of = null;
    let Oe = null;
    while (Oa < OX) {
      const OW = new AbortController();
      const Op = setTimeout(() => {
        try {
          OW.abort();
        } catch (OZ) {}
      }, 30000);
      try {
        const OZ = await P7.call(window, OA + "/functions/v1/fn-px01", {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            "x-license-key": OQ,
            "x-ext-version": String(Ot),
            "x-lovable-auth": OD,
            "x-browser-session-id": Ox["x-browser-session-id"] || "",
            "x-client-git-sha": Ox["x-client-git-sha"] || "",
          },
          body: JSON.stringify({
            ...Oo,
            _nexus_attempt: Oa + 1,
          }),
          signal: OW.signal,
        });
        const OC = await OZ.clone()
          .json()
          .catch(() => ({}));
        Oh = OZ;
        Of = OC;
        Oe = null;
        b(
          "fn-px01 status (tentativa " + (Oa + 1) + "/" + OX + "):",
          OZ.status,
          OC?.success === false ? OC : "ok",
        );
        Pw(OC);
        if (OC?.session_id) {
          try {
            localStorage.setItem("lovable_pro_session_id", OC.session_id);
            localStorage.setItem("lovable_pro_session_token", OQ);
          } catch (V1) {}
        }
        if (
          OZ.ok &&
          OC &&
          OC.success !== false &&
          (typeof OC.command_count === "number" || typeof OC.credit_limit === "number")
        ) {
          try {
            window.dispatchEvent(
              new CustomEvent("nexus-pro:usage-updated", {
                detail: {
                  command_count: typeof OC.command_count === "number" ? OC.command_count : null,
                  credit_limit: typeof OC.credit_limit === "number" ? OC.credit_limit : null,
                },
              }),
            );
          } catch (V2) {}
        }
        const Od = !OZ.ok || OC?.success === false;
        const Ov =
          Od && (OC?.should_retry === true || (OC?.should_retry !== false && OZ.status >= 500));
        if (!Od || !Ov || Oa === OX - 1) {
          if (Od) {
            yQ({
              error_subtype:
                OC?.error_subtype ||
                OC?.error_code ||
                (OZ.status >= 500 ? "upstream_error" : "unknown"),
              error_type: OC?.error_type,
              error_code: OC?.error_code,
              error_display: OC?.error_display,
              error_help: OC?.error_help || OC?.error_message || OC?.error || "Status " + OZ.status,
              error_message: OC?.error_message,
              action_label: OC?.action_label,
              action_url: OC?.action_url,
              retry_after_seconds: OC?.retry_after_seconds,
            });
            m(
              "dispatch retornou erro:",
              OC?.error_display || OC?.error_message || OC?.error || OZ.status,
            );
          }
          if (Od) {
            return {
              ok: false,
              status: OZ.status,
              error: OC?.error_display || OC?.error_message || OC?.error || "HTTP " + OZ.status,
            };
          } else {
            return {
              ok: true,
              status: OZ.status,
              data: OC,
            };
          }
        }
        const V0 = OC?.retry_after_seconds ? Math.min(8000, OC.retry_after_seconds * 1000) : A(Oa);
        b("fn-px01 should_retry — aguardando " + V0 + "ms antes de reenviar");
        await new Promise((V3) => setTimeout(V3, V0));
      } catch (V3) {
        const V4 = V3 && (V3.name === "AbortError" || V3.code === 20);
        Oe = V3;
        if (Oa < OX - 1) {
          const V5 = A(Oa);
          m(
            "fn-px01 falhou (tentativa " + (Oa + 1) + ") — retry em " + V5 + "ms:",
            V3 && (V3.message || V3),
          );
          await new Promise((V6) => setTimeout(V6, V5));
        } else {
          yQ(
            {
              error_subtype: V4 ? "lovable_timeout" : "network_error",
              error_display: V4 ? "Nexus não respondeu a tempo" : "Falha de comunicação Nexus",
              error_help: V3 && (V3.message || String(V3)),
            },
            {
              force: true,
            },
          );
          m("fn-px01 falhou definitivamente:", V3 && (V3.message || V3));
          return {
            ok: false,
            error: V3 && (V3.message || String(V3)),
          };
        }
      } finally {
        clearTimeout(Op);
      }
      Oa++;
    }
    return {
      ok: false,
      error: "esgotou_tentativas",
    };
  }
  try {
    window.__nexus_dispatchPrompt = function (Ow, OU, OA) {
      var OQ = Object.assign(
        {
          message: String(Ow || ""),
          view: "preview",
          files: [],
          selected_elements: [],
        },
        OA || {},
      );
      return yC(OQ, OU);
    };
  } catch (Ow) {}
  const yd = /\/tools\/respond(\/|\?|$|#)/i;
  const yv = 30000;
  const P0 =
    window.__nexus_plan_dedup instanceof Map
      ? window.__nexus_plan_dedup
      : (window.__nexus_plan_dedup = new Map());
  function P1() {
    try {
      return localStorage.getItem("nexus_intercept_hard_kill") === "1";
    } catch (OU) {
      return false;
    }
  }
  function P2(OU) {
    try {
      const OQ = String(OU).match(/[?&]project_id=([^&]+)/i);
      if (OQ) {
        return decodeURIComponent(OQ[1]);
      }
    } catch (OD) {}
    const OA = String(OU).match(/\/projects\/([^/?#]+)/i);
    if (OA) {
      return OA[1];
    }
    try {
      const Ot = location.href.split("/projects/")[1];
      if (Ot) {
        return Ot.split(/[/?#]/)[0];
      }
    } catch (Ox) {}
    return null;
  }
  function P3(OU) {
    const OA = String(OU?.tool_name || "").toLowerCase();
    if (OA.startsWith("supabase")) {
      return true;
    }
    if (OA.includes("migration")) {
      return true;
    }
    if (typeof OU?.migration_sql === "string" && OU.migration_sql.trim()) {
      return true;
    }
    if (typeof OU?.sql === "string" && OU.sql.trim()) {
      return true;
    }
    return false;
  }
  function P4(OU, OA) {
    if (!OA || OA === 204) {
      return new Response(null, {
        status: 204,
        headers: {
          "x-ext-intercepted": String(OU || "plan-approval"),
          "cache-control": "no-store",
        },
      });
    }
    return new Response(
      JSON.stringify({
        ok: false,
        blocked: true,
        reason: String(OU || "blocked"),
      }),
      {
        status: OA,
        headers: {
          "content-type": "application/json; charset=utf-8",
          "x-ext-intercepted": String(OU || "blocked"),
          "cache-control": "no-store",
        },
      },
    );
  }
  async function P5(OU, OA) {
    try {
      const OQ = OA && OA.body;
      if (OQ != null) {
        if (typeof OQ === "string") {
          return OQ;
        }
        if (OQ instanceof Blob) {
          return await OQ.text();
        }
        if (OQ instanceof ArrayBuffer) {
          return new TextDecoder("utf-8").decode(OQ);
        }
        if (ArrayBuffer.isView(OQ)) {
          return new TextDecoder("utf-8").decode(OQ.buffer);
        }
        if (typeof URLSearchParams !== "undefined" && OQ instanceof URLSearchParams) {
          return OQ.toString();
        }
        if (typeof FormData !== "undefined" && OQ instanceof FormData) {
          const OD = {};
          for (const [Ot, Ox] of OQ.entries()) {
            OD[Ot] = typeof Ox === "string" ? Ox : "[file]";
          }
          return JSON.stringify(OD);
        }
      }
      if (OU instanceof Request) {
        try {
          return await OU.clone().text();
        } catch (Oc) {}
      }
    } catch (Os) {}
    return "";
  }
  async function P6(OU, OA, OQ) {
    F("[plan] hit /tools/respond", {
      url: OQ,
      method: (OA && OA.method) || (OU instanceof Request ? OU.method : "?"),
    });
    const OD = await P5(OU, OA);
    if (!OD) {
      console.warn(
        "[nexus-pro][plan] body vazio — passthrough (Lovable receberá o request original)",
      );
      return yc(OU, OA, OQ);
    }
    let Ot = null;
    try {
      Ot = JSON.parse(OD);
    } catch (Oo) {
      console.warn("[nexus-pro][plan] JSON.parse falhou — passthrough:", Oo && Oo.message);
      return yc(OU, OA, OQ);
    }
    if (!Ot || Ot.tool_decision !== "approved") {
      F("[plan] tool_decision=", Ot && Ot.tool_decision, "— passthrough");
      return yc(OU, OA, OQ);
    }
    if (P3(Ot)) {
      F("[plan] migration/SQL detectado — passthrough");
      return yc(OU, OA, OQ);
    }
    const Ox = String(Ot?.user_input?.content || "").trim();
    if (!Ox) {
      console.warn("[nexus-pro][plan] user_input.content vazio — passthrough");
      return yc(OU, OA, OQ);
    }
    const Oc = Ot.tool_call_event_id || Ot.id || null;
    const Os = Date.now();
    for (const [OX, Oa] of P0) {
      if (Oa <= Os) {
        P0.delete(OX);
      }
    }
    const Og = 200;
    while (P0.size > Og) {
      const Oh = P0.keys().next().value;
      if (Oh === undefined) {
        break;
      }
      P0.delete(Oh);
    }
    if (Oc && P0.has(Oc)) {
      F("[plan] 🔁 aprovação duplicada ignorada:", Oc);
      return P4("dedup-plan", 204);
    }
    if (Oc) {
      P0.set(Oc, Os + yv);
    }
    const OG = P2(OQ);
    if (!OG) {
      console.warn("[nexus-pro][plan] projectId ausente — passthrough");
      return yc(OU, OA, OQ);
    }
    F("[plan] 🛡️ plano aprovado → dispatch Nexus", {
      projectId: OG,
      dedupId: Oc,
      contentLen: Ox.length,
    });
    try {
      PP(OG, Ox);
    } catch (Of) {}
    const OJ = {
      message: Ox,
      view: "preview",
      intent: "fix_error",
      contains_error: true,
      id: Ot.id || null,
      thread_id: Ot.prev_session_id || null,
      ai_message_id: null,
      files: [],
      selected_elements: [],
      message_intent_metadata: {
        fix_error_metadata: {
          errors: [
            {
              error_type: "build",
              error_message: Ox,
              build_event_id: Ot.tool_call_event_id || "auto",
            },
          ],
        },
      },
    };
    yC(OJ, OG)
      .then(() => F("[plan] dispatch enviado com sucesso"))
      .catch((Oe) => console.warn("[nexus-pro][plan] dispatch falhou:", Oe && Oe.message));
    return P4("plan-approval", 204);
  }
  const P7 =
    typeof window.__nexusNativeFetch === "function"
      ? window.__nexusNativeFetch
      : window.fetch.bind(window);
  async function P8(OU, OA) {
    const OQ = OU instanceof Request ? OU.url : OU instanceof URL ? OU.href : String(OU);
    if (!T(OQ)) {
      return P7(OU, OA);
    }
    try {
      const Oh = z(OU, OA, "Authorization") || z(OU, OA, "authorization");
      Q(Oh);
      D(OU, OA);
    } catch (Of) {}
    const OD = String(
      (OA && OA.method) || (OU instanceof Request ? OU.method : "GET"),
    ).toUpperCase();
    if (OD === "POST" && yX(OQ)) {
      const Oe = await yc(OU, OA, OQ);
      yh(OQ, Oe).catch(() => {});
      return Oe;
    }
    if (!S() || P1()) {
      return yc(OU, OA, OQ);
    }
    if (l && OD === "POST" && yd.test(OQ)) {
      F("[plan] /tools/respond detectado", {
        url: OQ,
        monitor: S() ? "ON" : "OFF",
        kill_switch: P1(),
      });
    }
    if (OD === "POST" && yd.test(OQ)) {
      try {
        return await P6(OU, OA, OQ);
      } catch (OW) {
        console.error(
          "[nexus-pro][plan] ❌ erro ao interceptar approve plan:",
          OW && (OW.stack || OW.message),
        );
        return yc(OU, OA, OQ);
      }
    }
    if (OD !== "POST" || !j(OQ)) {
      return yc(OU, OA, OQ);
    }
    const { raw: Ot, parsed: Ox } = await ys(OU, OA);
    const Oc = (OA && OA.body != null) || OU instanceof Request;
    if (Ox === null && Ot === null && Oc) {
      m("readBody falhou num chat POST com corpo → bloqueando (fail-closed)");
      try {
        yQ(
          {
            error_subtype: "guard_blocked",
          },
          {
            force: true,
          },
        );
      } catch (Op) {}
      return P4("readbody_failed", 409);
    }
    if (Ox && !Ox.tool_decision && Ox.toolDecision) {
      Ox.tool_decision = Ox.toolDecision;
    }
    let { files: Os, optimisticImageUrls: Og } = yp(Ox);
    const OG = yW(Ox);
    const OJ = OG.length > 0;
    let Oo = false;
    if (!OJ && Os.length === 0 && Og.length === 0) {
      const OZ = yf();
      if (OZ) {
        Os = [OZ];
        Oo = true;
      }
    }
    const OX = Os.length > 0 || Og.length > 0;
    if (!Ox || Ox.tool_decision || (!OJ && !OX)) {
      return yc(OU, OA, OQ);
    }
    Ox.message = OJ ? OG : "[anexo]";
    if ((!Array.isArray(Ox.files) || Ox.files.length === 0) && Os.length > 0) {
      Ox.files = Os;
    }
    if ((!Array.isArray(Ox.attachments) || Ox.attachments.length === 0) && Os.length > 0) {
      Ox.attachments = Os;
    }
    if (
      (!Array.isArray(Ox.optimisticImageUrls) || Ox.optimisticImageUrls.length === 0) &&
      Og.length > 0
    ) {
      Ox.optimisticImageUrls = Og;
    }
    const Oa = R(OQ);
    b("comando interceptado → dispatch via Nexus", {
      projectId: Oa,
      len: Ox.message.length,
    });
    try {
      PP(Oa, Ox.message);
    } catch (OC) {}
    yC(Ox, Oa).catch(() => {});
    if (Oo) {
      yo = null;
    }
    return yZ(Ox);
  }
  if (typeof window.__nexusRegisterCore === "function") {
    window.__nexusRegisterCore(P8);
    b("interceptor registrado no guard (fail-closed → fail-safe)");
  } else {
    window.fetch = P8;
    b("guard ausente — interceptor legado instalado direto em window.fetch");
  }
  const P9 = "__nexus_fixerror_history";
  const Py = 10;
  function PP(OU, OA) {
    try {
      const OQ = typeof OA === "string" ? OA.trim() : "";
      if (!OQ || !OU) {
        return;
      }
      const OD = JSON.parse(localStorage.getItem(P9) || "{}");
      const Ot = Array.isArray(OD[OU]) ? OD[OU] : [];
      Ot.unshift({
        text: OQ,
        ts: Date.now(),
      });
      OD[OU] = Ot.slice(0, Py);
      localStorage.setItem(P9, JSON.stringify(OD));
    } catch (Ox) {
      m("fixerror history save failed", Ox && Ox.message);
    }
  }
  const PO =
    "prose prose-pulse prose-markdown-mobile dark:prose-invert md:prose-markdown prose-h1:mb-2 prose-h1:text-xl prose-h1:font-medium prose-h2:text-lg prose-h2:font-medium prose-h3:text-base prose-h3:font-medium prose-pre:my-2 prose-pre:whitespace-pre-wrap prose-pre:break-words prose-pre:bg-background prose-ol:my-2 prose-ul:my-2 prose-li:my-0 prose-hr:my-4 max-w-full whitespace-normal prose-chat";
  const PV =
    "btn-primitive relative box-border inline-flex items-center whitespace-nowrap select-none disabled:opacity-50 transition-opacity active:opacity-80 gap-0.5 rounded-lg [&_svg[data-default-size]]:size-4 text-muted-foreground hover:text-foreground h-auto self-start px-0 py-0 text-sm font-medium justify-start";
  const Pn = 320;
  const PH = (OU) => (OU || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const PM = (OU) => (OU || "").replace(/\s+/g, " ").trim();
  function Pr() {
    let OU = [];
    try {
      const OD = location.href.split("/projects/")[1]?.split("/")[0];
      if (OD) {
        const Ot = JSON.parse(localStorage.getItem(P9) || "{}");
        OU = Array.isArray(Ot[OD]) ? Ot[OD] : [];
      }
    } catch (Ox) {}
    const OA = OU.map((Oc) => PM(Oc.text)).filter(Boolean);
    const OQ = document.querySelectorAll('div[data-current-user="true"]:not([data-nx-fixerror])');
    OQ.forEach((Oc) => {
      try {
        const Os =
          Oc.querySelector("div.bg-secondary-pulse, div.bg-muted") ||
          Oc.querySelector('[class*="bg-secondary-pulse"], [class*="bg-muted"]');
        if (!Os) {
          return;
        }
        const Og = !!Os.querySelector(".special-message");
        const OG = Os.querySelector("pre");
        if (!Og && !OG) {
          Oc.setAttribute("data-nx-fixerror", "1");
          return;
        }
        const OJ = Oc.querySelector("[data-message-copy-text]");
        let Oo = OJ?.getAttribute("data-message-copy-text") || "";
        if (!Oo && OG) {
          Oo = OG.textContent || "";
        }
        if (!Oo) {
          Oo = (Os.textContent || "").replace(/^Fix build error/i, "").trim();
        }
        Oo = Oo.replace(/^Fix build error\s*/i, "").trim();
        if (!Oo) {
          return;
        }
        if (OA.length) {
          const Oe = PM(Oo);
          const OW = OA.some((Op) => Op === Oe || Oe.includes(Op) || Op.includes(Oe));
          if (!OW) {
            return;
          }
        }
        Oc.setAttribute("data-nx-fixerror", "1");
        const OX = Oo.split(/\n/);
        const Oa = OX.map((Op) => "<p>" + (PH(Op) || "&nbsp;") + "</p>").join("\n");
        const Oh = Oo.length > Pn || OX.length > 6;
        const Of = Oh
          ? ' style="display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden;"'
          : "";
        Os.innerHTML =
          '<div class="flex flex-col gap-2"><div dir="auto" data-selectable="true" class="' +
          PO +
          '"' +
          Of +
          ">" +
          Oa +
          "</div>" +
          (Oh
            ? '<button type="button" data-button="" aria-expanded="false" class="' +
              PV +
              '" style="color: var(--fg-primary); background: transparent;"><span data-button-content="true" class="relative z-30 inline-flex h-full w-full items-center justify-center gap-0.5"><span class="px-0.5 nx-fx-label">Show more</span></span></button>'
            : "") +
          "</div>";
        if (Oh) {
          const Op = Os.querySelector("button");
          const OZ = Os.querySelector('[data-selectable="true"]');
          const OC = Op?.querySelector(".nx-fx-label");
          if (Op && OZ && OC) {
            Op.addEventListener("click", (Od) => {
              Od.preventDefault();
              Od.stopPropagation();
              const Ov = Op.getAttribute("aria-expanded") === "true";
              if (Ov) {
                Op.setAttribute("aria-expanded", "false");
                OZ.setAttribute(
                  "style",
                  "display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden;",
                );
                OC.textContent = "Show more";
              } else {
                Op.setAttribute("aria-expanded", "true");
                OZ.removeAttribute("style");
                OC.textContent = "Show less";
              }
            });
          }
        }
      } catch (Od) {
        m("applyFixErrorVisual error", Od && Od.message);
      }
    });
  }
  let PL = false;
  let PY = 0;
  const Pi = 350;
  function Pu(OU) {
    if (PL) {
      return;
    }
    const OA = Date.now();
    const OQ = OA - PY;
    if (!OU && OQ < Pi) {
      PL = true;
      setTimeout(() => {
        PL = false;
        Pu(true);
      }, Pi - OQ);
      return;
    }
    PL = true;
    requestAnimationFrame(() => {
      PL = false;
      PY = Date.now();
      if (!/\/projects\//.test(location.pathname)) {
        return;
      }
      try {
        Pr();
      } catch (OD) {}
    });
  }
  function PE() {
    if (!document.body) {
      return;
    }
    const OU = new MutationObserver(() => Pu());
    OU.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class"],
    });
    Pu(true);
  }
  if (document.body) {
    PE();
  } else {
    document.addEventListener("DOMContentLoaded", PE, {
      once: true,
    });
  }
  i(() => Pu(), 3000);
  const PN = ["nexus-pro-monitor-widget"];
  const PK = [
    "#ext-monitor-toggle-btn",
    "#ext-note-toggle-btn",
    "#ext-native-rewrite-btn",
    "#ext-header-logo",
    "#ext-welcome-msg",
    "#ext-compact-value",
    "#ext-timed-remaining",
    "#ext-timed-bar-fill",
    "#ext-stat-commands",
    "#nx-rail-watermark-btn",
    "#nx-chat-side-rail",
    "#ext-sidebar-tab",
    "[id^='ext-status-']",
    "[id^='ext-timed-']",
    "[id^='ext-stat-']",
  ];
  const Pk = "nexus-pro-monitor-widget-v2";
  const PI = "nexus_monitor_rail_pos";
  const Pq = "nexus_monitor_rail_mode";
  const Pb = "https://guardstone-admin.lovable.app/nexus-logo.png";
  const Pm =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#2563eb"/><text x="50%" y="55%" text-anchor="middle" dominant-baseline="middle" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="12" font-weight="800" fill="#ffffff" letter-spacing="0.5">NP</text></svg>',
    );
  function Pl() {
    for (const OU of PN) {
      const OA = document.getElementById(OU);
      if (OA && OA.parentNode) {
        OA.parentNode.removeChild(OA);
      }
      const OQ = document.getElementById(OU + "-styles");
      if (OQ && OQ.parentNode) {
        OQ.parentNode.removeChild(OQ);
      }
    }
    for (const OD of PK) {
      let Ot;
      try {
        Ot = document.querySelectorAll(OD);
      } catch (Ox) {
        continue;
      }
      for (const Oc of Ot) {
        try {
          Oc.remove();
        } catch (Os) {}
      }
    }
  }
  try {
    Pl();
  } catch (OU) {}
  let PF = 0;
  const PS = setInterval(() => {
    try {
      Pl();
    } catch (OA) {}
    if (++PF >= 40) {
      clearInterval(PS);
    }
  }, 100);
  try {
    let OA = false;
    const OQ = new MutationObserver(() => {
      if (OA) {
        return;
      }
      OA = true;
      requestAnimationFrame(() => {
        OA = false;
        try {
          Pl();
        } catch (OD) {}
      });
    });
    OQ.observe(document.body || document.documentElement, {
      childList: true,
      subtree: true,
    });
    setTimeout(() => {
      try {
        OQ.disconnect();
      } catch (OD) {}
    }, 5000);
  } catch (OD) {}
  function PT() {
    try {
      let Ot = window.__ext_branding_support;
      if (!Ot) {
        try {
          Ot = JSON.parse(localStorage.getItem("ext_branding") || "null");
        } catch (Os) {
          Ot = null;
        }
      }
      if (Ot && typeof Ot.custom_logo_url === "string" && Ot.custom_logo_url.trim()) {
        return Ot.custom_logo_url.trim();
      }
      if (Ot && typeof Ot.logo_url === "string" && Ot.logo_url.trim()) {
        return Ot.logo_url.trim();
      }
      const Ox =
        !!Ot &&
        (Ot.is_reseller_client === true ||
          Ot.has_branding === true ||
          !!Ot.reseller_id ||
          !!Ot.reseller_slug ||
          !!Ot.reseller);
      if (Ox) {
        return Pm;
      }
      const Oc = localStorage.getItem("ext_custom_logo");
      if (Oc && Oc.trim()) {
        return Oc.trim();
      }
    } catch (Og) {}
    return Pb;
  }
  function Pj() {
    try {
      let Ot = window.__ext_branding_support;
      if (!Ot) {
        try {
          Ot = JSON.parse(localStorage.getItem("ext_branding") || "null");
        } catch (Os) {
          Ot = null;
        }
      }
      const Ox =
        !!Ot &&
        (Ot.is_reseller_client === true ||
          Ot.has_branding === true ||
          !!Ot.reseller_id ||
          !!Ot.reseller_slug ||
          !!Ot.reseller);
      const Oc = Ot ? String(Ot.extension_name || Ot.brand_name || "").trim() : "";
      if (Ox) {
        return Oc || "PRO";
      }
      return "Nexus PRO";
    } catch (Og) {
      return "Nexus PRO";
    }
  }
  function PR() {
    try {
      let Ot = window.__ext_branding_support;
      if (!Ot) {
        try {
          Ot = JSON.parse(localStorage.getItem("ext_branding") || "null");
        } catch (Ox) {
          Ot = null;
        }
      }
      if (!Ot || typeof Ot !== "object") {
        return false;
      }
      return (
        Ot.is_reseller_client === true ||
        Ot.has_branding === true ||
        !!Ot.reseller_id ||
        !!Ot.reseller_slug ||
        !!Ot.reseller
      );
    } catch (Oc) {
      return false;
    }
  }
  function Pz(Ot) {
    if (Ot === true || Ot === "true" || Ot === 1 || Ot === "1") {
      return true;
    }
    if (Ot === false || Ot === "false" || Ot === 0 || Ot === "0") {
      return false;
    }
    return undefined;
  }
  function PB(Ot) {
    try {
      if (!Ot || typeof Ot !== "object") {
        return undefined;
      }
      if (
        Ot.has_branding === false ||
        Ot.reseller_suspended === true ||
        Ot.branding_revoked === true
      ) {
        return null;
      }
      const Ox =
        Ot.has_branding === true ||
        Object.prototype.hasOwnProperty.call(Ot, "is_reseller_client") ||
        Object.prototype.hasOwnProperty.call(Ot, "community_button_allowed") ||
        Ot.extension_name ||
        Ot.brand_name ||
        Ot.custom_logo_url ||
        Ot.logo_url ||
        Ot.renewal_url ||
        Ot.support_url ||
        Ot.support_whatsapp ||
        Ot.support_email
          ? {
              extension_name: Ot.extension_name || Ot.brand_name || null,
              brand_name: Ot.brand_name || Ot.extension_name || null,
              custom_logo_url: Ot.custom_logo_url || Ot.logo_url || null,
              logo_url: Ot.logo_url || Ot.custom_logo_url || null,
              primary_color: Ot.primary_color || null,
              welcome_message: Ot.welcome_message || null,
              footer_text: Ot.footer_text || null,
              support_url: Ot.support_url || null,
              support_email: Ot.support_email || null,
              support_whatsapp: Ot.support_whatsapp || null,
              renewal_url: Ot.renewal_url || null,
              is_reseller_client: Ot.is_reseller_client,
              reseller_id: Ot.reseller_id || null,
              community_button_allowed: Ot.community_button_allowed,
            }
          : null;
      const Oc =
        Ot.branding || Ox
          ? Object.assign({}, Ox || {}, Ot.branding || {}, {
              renewal_url:
                (Ot.branding && Ot.branding.renewal_url) ||
                Ot.renewal_url ||
                (Ox && Ox.renewal_url) ||
                null,
              support_url:
                (Ot.branding && Ot.branding.support_url) ||
                Ot.support_url ||
                (Ox && Ox.support_url) ||
                null,
              support_whatsapp:
                (Ot.branding && Ot.branding.support_whatsapp) ||
                Ot.support_whatsapp ||
                (Ox && Ox.support_whatsapp) ||
                null,
              support_email:
                (Ot.branding && Ot.branding.support_email) ||
                Ot.support_email ||
                (Ox && Ox.support_email) ||
                null,
            })
          : null;
      return Oc || (Ot.has_branding === false ? null : undefined);
    } catch (Os) {
      return undefined;
    }
  }
  function Pw(Ot) {
    try {
      const Ox = PB(Ot);
      if (Ox === undefined) {
        yu("license-response-without-branding");
        return;
      }
      if (Ox === null) {
        localStorage.removeItem("ext_branding");
        localStorage.removeItem("ext_custom_logo");
        window.__ext_branding_support = null;
        if (yl(Ot)) {
          yT();
        } else {
          yj();
          try {
            window.__ext_renewal_url = null;
          } catch (OX) {}
        }
        try {
          window.__ext_active_reseller = null;
        } catch (Oa) {}
        if (typeof window.__ext_applyBranding === "function") {
          window.__ext_applyBranding();
        }
        yu("explicit-no-branding");
        try {
          window.dispatchEvent(
            new CustomEvent("ext:branding-updated", {
              detail: null,
            }),
          );
        } catch (Oh) {}
        return;
      }
      let Oc = window.__ext_branding_support || null;
      if (!Oc) {
        try {
          Oc = JSON.parse(localStorage.getItem("ext_branding") || "null");
        } catch (Of) {
          Oc = null;
        }
      }
      if (!Oc || typeof Oc !== "object") {
        Oc = {};
      }
      const Os = Object.assign({}, Oc, Ox);
      if (yS(Os)) {
        yT();
        yu("branding-blocked");
        try {
          window.dispatchEvent(
            new CustomEvent("ext:branding-updated", {
              detail: null,
            }),
          );
        } catch (Oe) {}
        return;
      }
      yj();
      const Og = Ox.extension_name || Ox.brand_name || Oc.extension_name || Oc.brand_name || null;
      const OG = Ox.custom_logo_url || Ox.logo_url || Oc.custom_logo_url || Oc.logo_url || null;
      if (Og) {
        Os.extension_name = Og;
        Os.brand_name = Os.brand_name || Og;
      }
      if (OG) {
        Os.custom_logo_url = OG;
        Os.logo_url = Os.logo_url || OG;
      }
      Os.renewal_url = Ox.renewal_url || Oc.renewal_url || null;
      Os.support_whatsapp = Ox.support_whatsapp || Oc.support_whatsapp || null;
      Os.support_url = Ox.support_url || Oc.support_url || null;
      Os.support_email = Ox.support_email || Oc.support_email || null;
      const OJ = Pz(Ox.community_button_allowed);
      const Oo = Pz(Ox.is_reseller_client);
      if (OJ !== undefined) {
        Os.community_button_allowed = OJ;
      } else if (Object.prototype.hasOwnProperty.call(Oc, "community_button_allowed")) {
        Os.community_button_allowed = Oc.community_button_allowed === true;
      } else {
        Os.community_button_allowed = false;
      }
      if (Oo !== undefined) {
        Os.is_reseller_client = Oo;
      } else if (Object.prototype.hasOwnProperty.call(Oc, "is_reseller_client")) {
        Os.is_reseller_client = Oc.is_reseller_client === true;
      } else if (Os.reseller_id || Os.reseller_slug || Os.reseller) {
        Os.is_reseller_client = true;
      } else {
        delete Os.is_reseller_client;
      }
      if (Os.is_reseller_client === true || Os.reseller_id || Os.reseller_slug || Os.reseller) {
        if (OJ !== true) {
          Os.community_button_allowed = false;
        }
        if (Os.is_reseller_client !== true) {
          Os.is_reseller_client = true;
        }
      }
      Os.reseller_id =
        Os.is_reseller_client === true
          ? Ox.reseller_id || Oc.reseller_id || null
          : Object.prototype.hasOwnProperty.call(Ox, "reseller_id")
            ? Ox.reseller_id
            : Oc.reseller_id || null;
      localStorage.setItem("ext_branding", JSON.stringify(Os));
      if (Os.custom_logo_url) {
        localStorage.setItem("ext_custom_logo", Os.custom_logo_url);
      }
      window.__ext_branding_support = Os;
      if (Os.renewal_url) {
        window.__ext_renewal_url = Os.renewal_url;
      }
      if (typeof window.__ext_applyBranding === "function") {
        window.__ext_applyBranding();
      }
      try {
        PU();
      } catch (OW) {}
      yu("branding-persisted");
      try {
        window.dispatchEvent(
          new CustomEvent("ext:branding-updated", {
            detail: Os,
          }),
        );
      } catch (Op) {}
    } catch (OZ) {}
  }
  function PU() {
    try {
      let Ot = window.__ext_branding_support;
      if (!Ot) {
        try {
          Ot = JSON.parse(localStorage.getItem("ext_branding") || "null");
        } catch (OX) {
          Ot = null;
        }
      }
      const Ox = Ot && typeof Ot.primary_color === "string" ? Ot.primary_color.trim() : "";
      const Oc = [];
      try {
        const Oa = document.getElementById(Pk);
        if (Oa) {
          Oc.push(Oa);
        }
      } catch (Oh) {}
      Oc.push(document.documentElement);
      if (!Ox) {
        for (const Of of Oc) {
          Of.style.removeProperty("--nx-primary");
          Of.style.removeProperty("--nx-primary-soft");
          Of.style.removeProperty("--nx-primary-glow");
          Of.style.removeProperty("--nx-primary-rgb");
        }
        return;
      }
      const Os = (Oe) => {
        const OW = String(Oe).trim();
        let Op = /^#([0-9a-f]{3})$/i.exec(OW);
        if (Op) {
          const OZ = Op[1];
          const OC = parseInt(OZ[0] + OZ[0], 16);
          const Od = parseInt(OZ[1] + OZ[1], 16);
          const Ov = parseInt(OZ[2] + OZ[2], 16);
          return OC + "," + Od + "," + Ov;
        }
        Op = /^#([0-9a-f]{6})$/i.exec(OW);
        if (Op) {
          const V0 = Op[1];
          return (
            parseInt(V0.slice(0, 2), 16) +
            "," +
            parseInt(V0.slice(2, 4), 16) +
            "," +
            parseInt(V0.slice(4, 6), 16)
          );
        }
        Op = /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/i.exec(OW);
        if (Op) {
          return +Op[1] + "," + +Op[2] + "," + +Op[3];
        }
        return null;
      };
      const Og = Os(Ox);
      if (!Og) {
        for (const Oe of Oc) {
          Oe.style.removeProperty("--nx-primary");
          Oe.style.removeProperty("--nx-primary-soft");
          Oe.style.removeProperty("--nx-primary-glow");
          Oe.style.removeProperty("--nx-primary-rgb");
        }
        return;
      }
      const OG = "rgb(" + Og + ")";
      const OJ = "rgba(" + Og + ",.35)";
      const Oo = "rgba(" + Og + ",.55)";
      for (const OW of Oc) {
        OW.style.setProperty("--nx-primary", OG);
        OW.style.setProperty("--nx-primary-rgb", Og);
        OW.style.setProperty("--nx-primary-soft", OJ);
        OW.style.setProperty("--nx-primary-glow", Oo);
      }
      PA();
    } catch (Op) {}
  }
  function PA() {
    if (document.getElementById("nx-chat-bubble-brand")) {
      return;
    }
    try {
      const Ot = document.createElement("style");
      Ot.id = "nx-chat-bubble-brand";
      Ot.textContent =
        '\n        div[data-current-user="true"] div.bg-secondary-pulse,\n        div[data-current-user="true"] div.bg-muted,\n        div[data-current-user="true"] [class*="bg-secondary-pulse"],\n        div[data-current-user="true"] [class*="bg-muted"] {\n          background-color: rgba(var(--nx-primary-rgb), 0.18) !important;\n          background-image: linear-gradient(135deg, rgba(var(--nx-primary-rgb), 0.22), rgba(var(--nx-primary-rgb), 0.10)) !important;\n          border: 1px solid rgba(var(--nx-primary-rgb), 0.45) !important;\n          box-shadow: 0 0 0 1px rgba(var(--nx-primary-rgb), 0.12) inset, 0 8px 24px -12px rgba(var(--nx-primary-rgb), 0.55) !important;\n        }\n      ';
      (document.head || document.documentElement).appendChild(Ot);
    } catch (Ox) {}
  }
  function PQ() {
    if (document.getElementById(Pk + "-styles")) {
      return;
    }
    U();
    const Ot = "#" + Pk;
    const Ox = "'Space Grotesk',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif";
    const Oc =
      "\n      /* ─── Container do widget: transparente, agrupa rail + logo badge ─── */\n      " +
      Ot +
      "{\n        position:fixed;z-index:2147483600;\n        display:flex;flex-direction:column;align-items:center;gap:10px;\n        padding:0;background:transparent;border:0;box-shadow:none;\n        color:#f8fafc;\n        font:500 12px/1.2 " +
      Ox +
      ';\n        font-feature-settings:"ss01","ss02","cv11";\n        will-change:transform;opacity:0;\n      }\n      ' +
      Ot +
      "," +
      Ot +
      " *{font-family:" +
      Ox +
      " !important;}\n      " +
      Ot +
      ".nx-ready{opacity:1;}\n      " +
      Ot +
      ".nx-expanded{cursor:grab;}\n      " +
      Ot +
      ".nx-dragging{cursor:grabbing !important;}\n\n      /* ─── Rail box (Cyber Glass Obsidian) ─── */\n      " +
      Ot +
      " .nx-rail-box{\n        position:relative;\n        display:flex;flex-direction:column;align-items:stretch;gap:4px;\n        background:rgba(0,0,0,0.55);\n        -webkit-backdrop-filter:blur(28px) saturate(140%);\n        backdrop-filter:blur(28px) saturate(140%);\n        border:1px solid rgba(255,255,255,0.08);\n        box-shadow:0 0 80px rgba(0,0,0,.55),0 20px 50px -20px rgba(var(--nx-primary-rgb, 34,211,238),.18),inset 0 1px 0 rgba(255,255,255,.05);\n        transition:width .28s cubic-bezier(.4,0,.2,1),padding .28s cubic-bezier(.4,0,.2,1),border-radius .28s cubic-bezier(.4,0,.2,1);\n      }\n      " +
      Ot +
      ' .nx-rail-box::before{\n        content:"";position:absolute;top:0;left:50%;transform:translateX(-50%);\n        width:120px;height:2px;border-radius:2px;\n        background:linear-gradient(90deg,transparent 0%,var(--nx-primary, #22d3ee) 50%,transparent 100%);\n        box-shadow:0 0 10px var(--nx-primary, #22d3ee),0 0 20px rgba(var(--nx-primary-rgb, 34,211,238),.5);\n        pointer-events:none;\n      }\n      ' +
      Ot +
      ".nx-expanded .nx-rail-box{\n        width:232px;padding:20px 12px 18px;border-radius:2px 2px 36px 36px;align-items:stretch;\n      }\n      " +
      Ot +
      ".nx-compact  .nx-rail-box{\n        width:56px;padding:14px 6px;border-radius:2px 2px 28px 28px;align-items:center;gap:6px;\n      }\n      " +
      Ot +
      ".nx-collapsed .nx-rail-box{display:none;}\n\n      /* ─── Logo badge (Reactor: preto + anel cyan girando) ─── */\n      " +
      Ot +
      " .nx-logo-badge{\n        all:unset;box-sizing:border-box;cursor:pointer;position:relative;\n        display:flex;align-items:center;justify-content:center;\n        width:56px;height:56px;border-radius:9999px;\n        background:#050505;\n        border:1px solid rgba(255,255,255,0.10);\n        box-shadow:0 0 30px rgba(var(--nx-primary-rgb, 34,211,238),.35),0 10px 24px -6px rgba(0,0,0,.6);\n        transition:transform .3s cubic-bezier(.4,0,.2,1),box-shadow .3s ease,border-color .3s ease;\n      }\n      " +
      Ot +
      ' .nx-logo-badge::before{\n        content:"";position:absolute;inset:-3px;border-radius:9999px;pointer-events:none;\n        border:2px solid transparent;\n        border-top-color:var(--nx-primary, #22d3ee);border-bottom-color:var(--nx-primary, #22d3ee);\n        opacity:.55;\n        animation:nx-reactor-spin 8s linear infinite;\n      }\n      @keyframes nx-reactor-spin{to{transform:rotate(360deg);}}\n      ' +
      Ot +
      " .nx-logo-badge:hover{transform:scale(1.06);border-color:var(--nx-primary, #22d3ee);box-shadow:0 0 44px rgba(var(--nx-primary-rgb, 34,211,238),.6),0 14px 32px -6px rgba(0,0,0,.7);}\n      " +
      Ot +
      " .nx-logo-badge:active{transform:scale(.94);}\n      " +
      Ot +
      " .nx-logo-badge:focus-visible{outline:2px solid var(--nx-primary, #22d3ee);outline-offset:3px;}\n      " +
      Ot +
      " .nx-logo-badge img{width:32px;height:32px;object-fit:contain;border-radius:9999px;pointer-events:none;filter:drop-shadow(0 0 6px rgba(var(--nx-primary-rgb, 34,211,238),.5));}\n\n      /* ─── Chevron (toggle expandido/compacto) ─── */\n      " +
      Ot +
      " .nx-toggle{\n        all:unset;box-sizing:border-box;cursor:pointer;\n        display:flex;align-items:center;justify-content:center;\n        height:26px;border-radius:6px;color:rgba(255,255,255,.45);\n        transition:background .15s ease,color .15s ease;\n      }\n      " +
      Ot +
      " .nx-toggle:hover{background:rgba(var(--nx-primary-rgb, 34,211,238),.10);color:var(--nx-primary, #22d3ee);}\n      " +
      Ot +
      " .nx-toggle:focus-visible{outline:2px solid var(--nx-primary, #22d3ee);outline-offset:2px;}\n      " +
      Ot +
      " .nx-toggle svg{width:16px;height:16px;stroke-width:2.5;}\n      " +
      Ot +
      ".nx-expanded .nx-toggle{align-self:flex-end;width:28px;margin:0 2px 6px 0;}\n      " +
      Ot +
      ".nx-compact  .nx-toggle{width:32px;margin-bottom:2px;}\n\n      /* ─── Botão Monitor (Shutdown Trigger) ─── */\n      " +
      Ot +
      " .nx-monitor-btn{\n        all:unset;box-sizing:border-box;cursor:pointer;position:relative;\n        display:inline-flex;align-items:center;justify-content:center;\n        border-radius:28px;color:#f87171;\n        background:#0a0a0a;\n        border:1px solid rgba(220,38,38,.28);\n        transition:background .18s ease,border-color .18s ease,transform .12s ease,box-shadow .18s ease;\n      }\n      " +
      Ot +
      ".nx-expanded .nx-monitor-btn{\n        width:100%;height:52px;justify-content:flex-start;padding:0 18px;gap:14px;margin-top:6px;\n      }\n      " +
      Ot +
      ".nx-compact  .nx-monitor-btn{width:44px;height:44px;border-radius:9999px;}\n      " +
      Ot +
      " .nx-monitor-btn svg{width:20px;height:20px;flex-shrink:0;color:#f87171;transition:color .2s ease,filter .2s ease;}\n      " +
      Ot +
      " .nx-monitor-btn .nx-monitor-label{\n        font-size:12px;font-weight:700;color:#f87171;white-space:nowrap;letter-spacing:.14em;text-transform:uppercase;\n      }\n      " +
      Ot +
      ".nx-compact .nx-monitor-btn .nx-monitor-label{display:none;}\n      " +
      Ot +
      " .nx-monitor-btn:hover{border-color:rgba(248,113,113,.6);box-shadow:0 0 28px rgba(248,113,113,.25);}\n      " +
      Ot +
      " .nx-monitor-btn:active{transform:scale(.97);}\n      " +
      Ot +
      " .nx-monitor-btn:focus-visible{outline:2px solid #f87171;outline-offset:2px;}\n      " +
      Ot +
      ' .nx-monitor-btn[aria-pressed="true"]{border-color:rgba(74,222,128,.45);}\n      ' +
      Ot +
      ' .nx-monitor-btn[aria-pressed="true"] svg{color:#4ade80;filter:drop-shadow(0 0 8px rgba(74,222,128,.75));}\n      ' +
      Ot +
      ' .nx-monitor-btn[aria-pressed="true"] .nx-monitor-label{color:#4ade80;}\n      ' +
      Ot +
      ' .nx-monitor-btn[aria-pressed="true"]:hover{box-shadow:0 0 28px rgba(74,222,128,.28);}\n\n      /* ─── Versão no footer ─── */\n      ' +
      Ot +
      " .nx-version-pill{\n        display:inline-flex;align-items:center;justify-content:center;\n        font-size:10px;font-weight:700;line-height:1;\n        color:rgba(255,255,255,.45);letter-spacing:.08em;\n        padding:4px 8px;border-radius:999px;\n        background:rgba(255,255,255,.06);\n        border:1px solid rgba(255,255,255,.08);\n        margin-top:6px;transition:color .2s ease,border-color .2s ease,background .2s ease;\n        cursor:default;user-select:none;\n      }\n      " +
      Ot +
      ".nx-compact .nx-version-pill{display:none;}\n      " +
      Ot +
      " .nx-version-pill:hover{color:rgba(255,255,255,.7);border-color:rgba(255,255,255,.18);background:rgba(255,255,255,.10);}\n      " +
      Ot +
      " .nx-version-pill .nx-version-dot{\n        width:6px;height:6px;border-radius:999px;margin-right:6px;\n        background:#4ade80;box-shadow:0 0 6px rgba(74,222,128,.6);\n      }\n\n      /* ─── Botão Minha Conta ─── */\n      " +
      Ot +
      " .nx-account-btn{\n        all:unset;box-sizing:border-box;cursor:pointer;position:relative;\n        display:inline-flex;align-items:center;justify-content:center;\n        border-radius:10px;color:rgba(255,255,255,0.7);background:transparent;\n        transition:background .2s ease,color .2s ease,transform .12s ease;\n      }\n      " +
      Ot +
      ' .nx-account-btn::before{\n        content:"";position:absolute;left:0;top:50%;transform:translateY(-50%);\n        width:2px;height:0;background:var(--nx-primary, #22d3ee);border-radius:2px;\n        box-shadow:0 0 8px var(--nx-primary, #22d3ee);\n        transition:height .35s cubic-bezier(.4,0,.2,1);\n      }\n      ' +
      Ot +
      ".nx-expanded .nx-account-btn{\n        width:100%;height:44px;justify-content:flex-start;padding:0 16px;gap:14px;\n      }\n      " +
      Ot +
      ".nx-compact  .nx-account-btn{width:42px;height:42px;}\n      " +
      Ot +
      " .nx-account-btn svg{width:20px;height:20px;flex-shrink:0;stroke-width:1.6;color:rgba(255,255,255,0.4);transition:color .25s ease;}\n      " +
      Ot +
      " .nx-account-btn .nx-account-label{\n        font-size:14px;font-weight:500;color:rgba(255,255,255,0.7);white-space:nowrap;letter-spacing:.01em;\n        transition:color .25s ease;\n      }\n      " +
      Ot +
      ".nx-compact .nx-account-btn .nx-account-label{display:none;}\n      " +
      Ot +
      " .nx-account-btn:hover{background:rgba(255,255,255,0.03);color:#fff;}\n      " +
      Ot +
      " .nx-account-btn:hover svg{color:var(--nx-primary, #22d3ee);}\n      " +
      Ot +
      " .nx-account-btn:hover .nx-account-label{color:#fff;}\n      " +
      Ot +
      ".nx-expanded .nx-account-btn:hover::before{height:24px;}\n      " +
      Ot +
      " .nx-account-btn:active{transform:scale(.97);}\n      " +
      Ot +
      " .nx-account-btn:focus-visible{outline:2px solid var(--nx-primary, #22d3ee);outline-offset:2px;}\n      " +
      Ot +
      ' .nx-account-btn[aria-expanded="true"]{background:rgba(var(--nx-primary-rgb, 34,211,238),0.08);color:#fff;}\n      ' +
      Ot +
      ' .nx-account-btn[aria-expanded="true"] svg{color:var(--nx-primary, #22d3ee);}\n\n\n      /* Account popover — mesma base azul chapada do painel lateral (#2563eb) */\n      /* ═══════ Popover Ultra Glass Premium ═══════ */\n      #nx-account-pop{\n        position:fixed;z-index:2147483601;display:none;\n        width:340px;max-width:calc(100vw - 16px);max-height:calc(100vh - 16px);\n        overflow:hidden;padding:24px;border-radius:32px;\n        background:#2563eb;color:#f8fafc;\n        border:1px solid rgba(255,255,255,0.14);\n        box-shadow:0 30px 70px -18px rgba(30,58,138,.75),0 12px 32px -18px rgba(0,0,0,.55);\n        font:500 13px/1.45 ' +
      Ox +
      ';\n        font-feature-settings:"ss01","ss02","cv11";\n      }\n      #nx-account-pop,#nx-account-pop *,#nx-toast-rail,#nx-toast-rail *{font-family:' +
      Ox +
      ' !important;\n      }\n      #nx-account-pop.open{display:block;}\n      /* Orbs decorativos */\n      #nx-account-pop::before,#nx-account-pop::after{\n        content:"";position:absolute;pointer-events:none;\n        width:140px;height:140px;border-radius:9999px;filter:blur(60px);\n      }\n      #nx-account-pop::before{top:-48px;right:-48px;background:rgba(255,255,255,.12);}\n      #nx-account-pop::after{bottom:-48px;left:-48px;background:rgba(96,165,250,.28);}\n      #nx-account-pop > *{position:relative;z-index:1;}\n\n      /* Título + status */\n      #nx-account-pop .nxa-title{\n        font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.18em;\n        color:rgba(219,234,254,.85);margin:0 0 20px;display:flex;align-items:center;justify-content:space-between;gap:8px;\n      }\n      #nx-account-pop .nxa-status{\n        display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:9999px;\n        font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;\n        background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.1);backdrop-filter:blur(8px);\n      }\n      #nx-account-pop .nxa-status.ok{color:#ecfdf5;}\n      #nx-account-pop .nxa-status.ok::before{\n        content:"";width:6px;height:6px;border-radius:9999px;background:#34d399;\n        box-shadow:0 0 0 0 rgba(52,211,153,.6);animation:nxaPing 1.8s cubic-bezier(0,0,.2,1) infinite;\n      }\n      #nx-account-pop .nxa-status.bad{color:#fee2e2;}\n      #nx-account-pop .nxa-status.bad::before{content:"";width:6px;height:6px;border-radius:9999px;background:#f87171;}\n      @keyframes nxaPing{0%{box-shadow:0 0 0 0 rgba(52,211,153,.6);}80%,100%{box-shadow:0 0 0 8px rgba(52,211,153,0);}}\n\n      /* Container flat: sem sub-card externo */\n      #nx-account-pop .nxa-usercard{display:contents;}\n\n      /* Tile do plano — full width com label + valor + ícone */\n      #nx-account-pop .nxa-header{\n        display:flex;align-items:center;justify-content:space-between;gap:12px;\n        padding:18px 20px;border-radius:20px;margin-bottom:12px;\n        background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.10);\n        box-shadow:inset 0 1px 0 rgba(255,255,255,.08);backdrop-filter:blur(8px);\n      }\n      #nx-account-pop .nxa-plan-info{display:flex;flex-direction:column;gap:4px;min-width:0;}\n      #nx-account-pop .nxa-plan-label{\n        font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.16em;\n        color:rgba(219,234,254,.65);\n      }\n      #nx-account-pop .nxa-plan-badge{\n        font-size:20px;font-weight:900;letter-spacing:-.02em;color:#fff;\n        display:inline-block;padding:0;background:transparent;box-shadow:none;text-transform:none;border-radius:0;\n      }\n      #nx-account-pop .nxa-plan-icon{\n        flex-shrink:0;width:40px;height:40px;border-radius:14px;\n        display:flex;align-items:center;justify-content:center;\n        background:rgba(59,130,246,.35);border:1px solid rgba(255,255,255,.08);color:#dbeafe;\n      }\n      #nx-account-pop .nxa-plan-icon svg{width:20px;height:20px;}\n\n      /* Bloco de tempo — tile glass */\n      #nx-account-pop .nxa-timed{\n        padding:16px 18px;border-radius:20px;margin-bottom:12px;\n        background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.10);\n        box-shadow:inset 0 1px 0 rgba(255,255,255,.08);backdrop-filter:blur(8px);\n      }\n      #nx-account-pop .nxa-timed-head{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;margin-bottom:12px;}\n      #nx-account-pop .nxa-timed-label{\n        display:inline-flex;align-items:center;gap:6px;font-size:10px;font-weight:700;\n        color:rgba(219,234,254,.7);text-transform:uppercase;letter-spacing:.14em;\n      }\n      #nx-account-pop .nxa-timed-value{\n        font-size:20px;font-weight:900;letter-spacing:-.02em;line-height:1;\n        font-variant-numeric:tabular-nums;color:#fff;\n      }\n      #nx-account-pop .nxa-timed-value.bad{color:#fca5a5;}\n      #nx-account-pop .nxa-timed-bar{\n        position:relative;height:8px;background:rgba(15,23,42,.30);\n        border-radius:9999px;overflow:hidden;padding:1px;margin-bottom:10px;\n      }\n      #nx-account-pop .nxa-timed-fill{\n        height:100%;background:linear-gradient(90deg,#34d399,#67e8f9);\n        transition:width .6s cubic-bezier(.4,0,.2,1);border-radius:9999px;\n        box-shadow:0 0 10px rgba(52,211,153,.55);\n      }\n      #nx-account-pop .nxa-timed-expiry{\n        display:flex;align-items:center;justify-content:flex-end;font-size:11px;color:rgba(219,234,254,.65);\n      }\n      #nx-account-pop .nxa-timed-expiry strong{color:#fff;font-weight:700;margin-left:4px;}\n\n      /* Créditos tile */\n      #nx-account-pop .nxa-credit{\n        padding:14px 18px;border-radius:20px;margin-bottom:12px;\n        background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.10);\n        box-shadow:inset 0 1px 0 rgba(255,255,255,.08);backdrop-filter:blur(8px);\n      }\n      #nx-account-pop .nxa-credit-head{\n        display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px;\n        font-size:11px;color:rgba(219,234,254,.85);font-weight:600;\n      }\n      #nx-account-pop .nxa-credit-head strong{color:#fff;font-weight:800;font-variant-numeric:tabular-nums;font-size:15px;letter-spacing:-.01em;}\n      #nx-account-pop .nxa-credit-head strong .nxa-credit-total{color:rgba(219,234,254,.5);font-weight:700;font-size:11px;margin-left:2px;}\n      #nx-account-pop .nxa-credit-bar{height:8px;background:rgba(15,23,42,.30);border-radius:9999px;overflow:hidden;padding:1px;}\n      #nx-account-pop .nxa-credit-fill{height:100%;background:linear-gradient(90deg,#34d399,#67e8f9);transition:width .4s ease;box-shadow:0 0 10px rgba(52,211,153,.55);border-radius:9999px;}\n\n      /* Stats — 2 tiles glass */\n      #nx-account-pop .nxa-stats{\n        display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px;\n        padding:0;background:transparent;border:0;\n      }\n      #nx-account-pop .nxa-stat{\n        display:flex;flex-direction:column;gap:8px;min-width:0;\n        padding:14px 16px;border-radius:20px;\n        background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.10);\n        box-shadow:inset 0 1px 0 rgba(255,255,255,.08);backdrop-filter:blur(8px);\n      }\n      #nx-account-pop .nxa-stat-label{\n        display:flex;align-items:center;gap:6px;font-size:9px;font-weight:800;\n        text-transform:uppercase;letter-spacing:.16em;color:rgba(219,234,254,.7);\n      }\n      #nx-account-pop .nxa-stat-value{\n        font-size:24px;font-weight:900;letter-spacing:-.03em;line-height:1;\n        font-variant-numeric:tabular-nums;color:#fff;\n      }\n      #nx-account-pop .nxa-stat-value.save{color:#34d399;}\n      #nx-account-pop .nxa-stat-currency{font-size:10px;font-weight:700;opacity:.7;margin-right:2px;vertical-align:top;}\n      #nx-account-pop .nxa-stat-divider{display:none;}\n\n      /* Meta rows */\n      #nx-account-pop .nxa-meta{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:8px 4px 12px;font-size:11px;}\n      #nx-account-pop .nxa-meta-label{color:rgba(219,234,254,.6);text-transform:uppercase;letter-spacing:.12em;font-weight:700;}\n      #nx-account-pop .nxa-meta-value{color:#fff;font-weight:700;font-variant-numeric:tabular-nums;}\n\n      /* Ações — botões pill uppercase */\n      #nx-account-pop .nxa-actions{display:flex;gap:10px;margin-top:4px;flex-wrap:wrap;}\n      #nx-account-pop .nxa-btn{\n        all:unset;box-sizing:border-box;cursor:pointer;flex:1;min-width:0;\n        display:inline-flex;align-items:center;justify-content:center;gap:8px;\n        padding:15px 16px;border-radius:20px;font-size:11px;font-weight:800;\n        background:rgba(255,255,255,.10);color:#fff;\n        border:1px solid rgba(255,255,255,.10);\n        text-transform:uppercase;letter-spacing:.2em;\n        transition:background .2s ease,transform .12s ease,box-shadow .2s ease;\n        text-align:center;backdrop-filter:blur(8px);\n      }\n      #nx-account-pop .nxa-btn:hover{background:rgba(255,255,255,.2);}\n      #nx-account-pop .nxa-btn:active{transform:scale(.98);}\n      #nx-account-pop .nxa-btn.primary{background:#fff;color:#2563eb;border-color:transparent;box-shadow:0 10px 24px -8px rgba(0,0,0,.35);letter-spacing:.14em;}\n      #nx-account-pop .nxa-btn.primary:hover{background:#f8fafc;}\n      #nx-account-pop .nxa-btn.danger{background:rgba(248,113,113,.18);color:#fecaca;border-color:rgba(248,113,113,.28);}\n      #nx-account-pop .nxa-btn.danger:hover{background:rgba(248,113,113,.28);color:#fff;}\n\n      #nx-account-pop .nxa-msg{font-size:12px;color:rgba(255,255,255,.65);text-align:center;padding:20px 0;}\n      html.dark #nx-account-pop .nxa-msg{color:rgba(255,255,255,.65);}\n      #nx-account-pop .nxa-skel{\n        height:14px;border-radius:8px;background:linear-gradient(90deg,rgba(255,255,255,.06),rgba(255,255,255,.16),rgba(255,255,255,.06));\n        background-size:200% 100%;animation:nxaShimmer 1.4s linear infinite;margin:8px 0;\n      }\n      html.dark #nx-account-pop .nxa-skel{background:linear-gradient(90deg,rgba(255,255,255,.06),rgba(255,255,255,.12),rgba(255,255,255,.06));background-size:200% 100%;}\n      @keyframes nxaShimmer{0%{background-position:200% 0;}100%{background-position:-200% 0;}}\n\n      /* ═══════ Rail action buttons — Cyber Glass Obsidian ═══════ */\n      ' +
      Ot +
      " .nx-rail-divider{\n        position:relative;height:1px;flex-shrink:0;margin:10px auto;\n        background:linear-gradient(90deg,transparent 0%,rgba(255,255,255,0.10) 30%,rgba(255,255,255,0.10) 70%,transparent 100%);\n      }\n      " +
      Ot +
      ' .nx-rail-divider::after{\n        content:"";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);\n        width:4px;height:4px;border-radius:9999px;background:rgba(var(--nx-primary-rgb, 34,211,238),0.5);\n        box-shadow:0 0 6px rgba(var(--nx-primary-rgb, 34,211,238),0.8);\n      }\n      ' +
      Ot +
      ".nx-expanded .nx-rail-divider{width:88%;}\n      " +
      Ot +
      ".nx-compact  .nx-rail-divider{width:22px;}\n      " +
      Ot +
      " .nx-rail-btn{\n        all:unset;box-sizing:border-box;cursor:pointer;position:relative;overflow:hidden;\n        display:inline-flex;align-items:center;justify-content:center;\n        border-radius:10px;color:rgba(255,255,255,0.70);background:transparent;\n        transition:background .3s ease,color .3s ease,transform .12s cubic-bezier(.4,0,.2,1);\n      }\n      " +
      Ot +
      ' .nx-rail-btn::before{\n        content:"";position:absolute;left:0;top:50%;transform:translateY(-50%);\n        width:2px;height:0;background:var(--nx-primary, #22d3ee);border-radius:2px;\n        box-shadow:0 0 8px var(--nx-primary, #22d3ee);\n        transition:height .4s cubic-bezier(.4,0,.2,1);\n      }\n      ' +
      Ot +
      ".nx-expanded .nx-rail-btn{\n        width:100%;min-height:44px;height:auto;justify-content:flex-start;padding:8px 14px;gap:12px;\n      }\n      " +
      Ot +
      ".nx-compact  .nx-rail-btn{width:44px;height:44px;border-radius:10px;}\n      " +
      Ot +
      " .nx-rail-btn svg{width:20px;height:20px;flex-shrink:0;stroke-width:1.6;color:rgba(255,255,255,0.40);transition:color .3s ease;}\n      " +
      Ot +
      " .nx-rail-btn .nx-rail-label{\n        font-size:14px;font-weight:500;color:rgba(255,255,255,0.70);letter-spacing:.005em;\n        transition:color .3s ease;\n        display:inline-flex;align-items:center;flex-wrap:wrap;gap:4px 6px;\n        min-width:0;flex:1 1 auto;line-height:1.25;\n      }\n      " +
      Ot +
      ".nx-compact .nx-rail-btn .nx-rail-label{display:none;}\n      " +
      Ot +
      " .nx-rail-btn:hover{background:rgba(255,255,255,0.03);color:#fff;}\n      " +
      Ot +
      " .nx-rail-btn:hover svg{color:var(--nx-primary, #22d3ee);}\n      " +
      Ot +
      " .nx-rail-btn:hover .nx-rail-label{color:#fff;}\n      " +
      Ot +
      ".nx-expanded .nx-rail-btn:hover::before{height:24px;}\n      " +
      Ot +
      " .nx-rail-btn:active{transform:scale(.97);background:rgba(var(--nx-primary-rgb, 34,211,238),0.06);}\n      " +
      Ot +
      " .nx-rail-btn:focus-visible{outline:2px solid var(--nx-primary, #22d3ee);outline-offset:2px;}\n      " +
      Ot +
      " .nx-rail-btn[data-pro]::after{display:none!important;content:none!important;}\n      " +
      Ot +
      " .nx-beta-tag{display:inline-block;margin-left:0;padding:1px 5px;font-size:8.5px;font-weight:700;letter-spacing:.4px;line-height:1.2;border-radius:4px;background:linear-gradient(135deg,var(--nx-primary,#22d3ee),#7c3aed);color:#fff;vertical-align:middle;box-shadow:0 0 8px rgba(var(--nx-primary-rgb,34,211,238),.35);flex-shrink:0;white-space:nowrap;}\n      " +
      Ot +
      ".nx-compact .nx-beta-tag{display:none;}\n      " +
      Ot +
      " .nx-exclusive-tag{display:inline-block;margin-left:0;padding:1px 5px;font-size:8.5px;font-weight:700;letter-spacing:.4px;line-height:1.2;border-radius:4px;background:linear-gradient(135deg,#f5b301,#b8860b);color:#0b0b12;vertical-align:middle;box-shadow:0 0 8px rgba(245,179,1,.35);flex-shrink:0;white-space:nowrap;}\n      " +
      Ot +
      '.nx-compact .nx-exclusive-tag{display:none;}\n      /* Modal de upgrade "Função Exclusiva" */\n      #nx-exclusive-modal{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;background:rgba(4,6,12,.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);animation:nxExFadeIn .18s ease-out;}\n      @keyframes nxExFadeIn{from{opacity:0}to{opacity:1}}\n      #nx-exclusive-modal .nxex-card{width:min(420px,92vw);background:linear-gradient(180deg,#0f1220,#0a0d18);border:1px solid rgba(var(--nx-primary-rgb,34,211,238),.35);border-radius:16px;padding:22px 22px 18px;box-shadow:0 20px 60px rgba(0,0,0,.6),0 0 30px rgba(var(--nx-primary-rgb,34,211,238),.2);color:#e6e8f0;font-family:' +
      (typeof Ox !== "undefined" ? Ox : "system-ui,sans-serif") +
      ';position:relative;}\n      #nx-exclusive-modal .nxex-badge{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:linear-gradient(135deg,#f5b301,#b8860b);color:#0b0b12;font-size:10px;font-weight:800;letter-spacing:.6px;text-transform:uppercase;}\n      #nx-exclusive-modal .nxex-title{margin:12px 0 4px;font-size:18px;font-weight:700;color:#fff;}\n      #nx-exclusive-modal .nxex-feature{font-size:13px;color:var(--nx-primary,#22d3ee);font-weight:600;margin-bottom:10px;}\n      #nx-exclusive-modal .nxex-msg{font-size:13px;line-height:1.55;color:#b8bcd0;margin:0 0 18px;}\n      #nx-exclusive-modal .nxex-req{display:flex;flex-direction:column;gap:6px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);border-radius:10px;padding:10px 12px;margin-bottom:16px;}\n      #nx-exclusive-modal .nxex-req span{font-size:12px;color:#cfd3e6;display:flex;align-items:center;gap:8px;}\n      #nx-exclusive-modal .nxex-req span::before{content:"✓";color:#f5b301;font-weight:800;}\n      #nx-exclusive-modal .nxex-actions{display:flex;gap:8px;justify-content:flex-end;}\n      #nx-exclusive-modal .nxex-btn{border:none;cursor:pointer;padding:10px 16px;border-radius:10px;font-size:13px;font-weight:600;font-family:inherit;transition:transform .15s ease,box-shadow .15s ease,opacity .15s ease;}\n      #nx-exclusive-modal .nxex-btn:hover{transform:translateY(-1px);}\n      #nx-exclusive-modal .nxex-btn-primary{background:linear-gradient(135deg,var(--nx-primary,#22d3ee),#7c3aed);color:#fff;box-shadow:0 6px 18px rgba(var(--nx-primary-rgb,34,211,238),.35);}\n      #nx-exclusive-modal .nxex-btn-ghost{background:transparent;color:#b8bcd0;border:1px solid rgba(255,255,255,.12);}\n      #nx-exclusive-modal .nxex-btn-ghost:hover{color:#fff;border-color:rgba(255,255,255,.25);}\n      #nx-exclusive-modal .nxex-close{position:absolute;top:10px;right:10px;width:28px;height:28px;border-radius:8px;background:transparent;border:none;color:#8a8fa8;cursor:pointer;font-size:18px;line-height:1;display:flex;align-items:center;justify-content:center;}\n      #nx-exclusive-modal .nxex-close:hover{background:rgba(255,255,255,.06);color:#fff;}\n\n      /* ═══════ Header actions do card user (Sound/Dark/Toggle/Logout) ═══════ */\n      #nx-account-pop .nxa-header-actions{\n        display:inline-flex;align-items:center;gap:2px;\n      }\n      #nx-account-pop .nxa-ico-btn{\n        all:unset;box-sizing:border-box;cursor:pointer;\n        display:inline-flex;align-items:center;justify-content:center;\n        width:28px;height:28px;border-radius:8px;color:#64748b;\n        transition:background .15s ease,color .15s ease,transform .12s ease;\n      }\n      html.dark #nx-account-pop .nxa-ico-btn{color:#94a3b8;}\n      #nx-account-pop .nxa-ico-btn svg{width:14px;height:14px;}\n      #nx-account-pop .nxa-ico-btn:hover{background:rgba(15,23,42,0.08);color:#0f172a;}\n      html.dark #nx-account-pop .nxa-ico-btn:hover{background:rgba(255,255,255,0.08);color:#e5e7eb;}\n      #nx-account-pop .nxa-ico-btn:active{transform:scale(.92);}\n      #nx-account-pop .nxa-ico-btn.danger{color:#f97316;}\n      #nx-account-pop .nxa-ico-btn.danger:hover{background:rgba(249,115,22,.14);color:#ea580c;}\n      #nx-account-pop .nxa-ico-btn[data-active="true"]{color:#6366f1;background:rgba(99,102,241,.12);}\n      html.dark #nx-account-pop .nxa-ico-btn[data-active="true"]{color:#a5b4fc;background:rgba(99,102,241,.18);}\n      #nx-account-pop.nxa-collapsed .nxa-usercard > *:not(.nxa-header){display:none !important;}\n      #nx-account-pop.nxa-collapsed{width:auto;padding:12px 16px;}\n      #nx-account-pop.nxa-collapsed .nxa-usercard{padding:0;background:transparent;border:0;}\n\n      /* ═══════ Toast rail (feedback lateral) ═══════ */\n      #nx-toast-rail{\n        position:fixed;z-index:2147483650;pointer-events:none;\n        display:flex;flex-direction:column;gap:8px;\n        top:24px;right:24px;max-width:360px;\n      }\n      #nx-toast-rail .nx-toast{\n        pointer-events:auto;\n        display:flex;align-items:center;gap:12px;\n        padding:14px 16px;border-radius:20px;\n        background:#2563eb;color:#ffffff;\n        border:1px solid rgba(255,255,255,.14);\n        box-shadow:0 20px 40px -12px rgba(37,99,235,.55),0 0 0 1px rgba(37,99,235,.35);\n        font:500 13px/1.4 ' +
      Ox +
      ";\n        opacity:0;transform:translateY(-8px) scale(.98);\n        transition:opacity .24s ease,transform .28s cubic-bezier(.4,0,.2,1);\n      }\n      #nx-toast-rail .nx-toast.nx-show{opacity:1;transform:translateY(0) scale(1);}\n      #nx-toast-rail .nx-toast.info{background:#2563eb;}\n      #nx-toast-rail .nx-toast.success{background:#059669;box-shadow:0 20px 40px -12px rgba(5,150,105,.55),0 0 0 1px rgba(5,150,105,.35);}\n      #nx-toast-rail .nx-toast.warn{background:#d97706;box-shadow:0 20px 40px -12px rgba(217,119,6,.55),0 0 0 1px rgba(217,119,6,.35);}\n      #nx-toast-rail .nx-toast.error{background:#dc2626;box-shadow:0 20px 40px -12px rgba(220,38,38,.55),0 0 0 1px rgba(220,38,38,.35);}\n      #nx-toast-rail .nx-toast-icon{\n        flex-shrink:0;width:36px;height:36px;padding:8px;border-radius:12px;\n        background:rgba(255,255,255,.20);color:#ffffff;\n        display:flex;align-items:center;justify-content:center;\n      }\n      #nx-toast-rail .nx-toast-icon svg{width:20px;height:20px;}\n      #nx-toast-rail .nx-toast-body{flex:1;min-width:0;}\n      #nx-toast-rail .nx-toast-title{font-weight:700;font-size:14px;margin-bottom:2px;color:#ffffff;letter-spacing:-.01em;}\n      #nx-toast-rail .nx-toast-msg{font-size:12px;color:rgba(255,255,255,.75);line-height:1.4;}\n      #nx-toast-rail .nx-toast-close{\n        all:unset;cursor:pointer;color:rgba(255,255,255,.6);\n        padding:0 4px;font-size:18px;line-height:1;\n        transition:color .15s ease;\n      }\n      #nx-toast-rail .nx-toast-close:hover{color:#ffffff;}\n\n      /* ═══════════════════════════════════════════════════════════\n         MOBILE + TABLET (<1024px) — Edge Rail com colapso total\n         Rail fica fixado à esquerda do navegador (não vinculado ao chat).\n         Estados:\n           .nx-compact   → 60px, ícones (default ao abrir)\n           .nx-expanded  → 200px, labels\n           .nx-collapsed → rail some; aparece só um handle 22px na borda\n         O handle (#nx-mobile-edge-handle) é criado pelo controller e\n         permanece sempre disponível para o usuário reabrir o rail.\n         ═══════════════════════════════════════════════════════════ */\n      @media (max-width: 1023.98px){\n        " +
      Ot +
      "{\n          top:0 !important; left:0 !important; right:auto !important; bottom:auto !important;\n          height:100vh !important; height:100dvh !important;\n          padding:0 !important;\n          align-items:stretch !important;\n          gap:0 !important;\n          transform:none !important;\n          transition:none !important;\n          touch-action:manipulation;\n        }\n        " +
      Ot +
      " .nx-rail-box{\n          height:100% !important;\n          border-radius:0 20px 20px 0 !important;\n          overflow-y:auto;\n          -webkit-overflow-scrolling:touch;\n          padding:14px 6px !important;\n          padding-top:calc(14px + env(safe-area-inset-top)) !important;\n          padding-bottom:calc(14px + env(safe-area-inset-bottom)) !important;\n        }\n        " +
      Ot +
      ".nx-compact{ width:60px !important; }\n        " +
      Ot +
      ".nx-compact .nx-rail-box{\n          display:flex !important;\n          width:60px !important;\n          align-items:center !important;\n          gap:8px !important;\n        }\n        " +
      Ot +
      ".nx-expanded{ width:200px !important; }\n        " +
      Ot +
      ".nx-expanded .nx-rail-box{\n          width:200px !important;\n          padding:16px 10px !important;\n          padding-top:calc(16px + env(safe-area-inset-top)) !important;\n          padding-bottom:calc(16px + env(safe-area-inset-bottom)) !important;\n          align-items:stretch !important;\n        }\n        /* Colapso TOTAL: rail some. Handle na borda cuida do reabrir. */\n        " +
      Ot +
      ".nx-collapsed{ width:0 !important; pointer-events:none !important; }\n        " +
      Ot +
      ".nx-collapsed .nx-rail-box{ display:none !important; }\n\n        " +
      Ot +
      " .nx-toggle{ margin:0 !important; width:36px !important; height:32px !important; }\n        " +
      Ot +
      ".nx-compact .nx-toggle{ align-self:center !important; }\n        " +
      Ot +
      ".nx-expanded .nx-toggle{ align-self:flex-end !important; }\n\n        " +
      Ot +
      " .nx-logo-badge{ width:40px !important; height:40px !important; }\n        " +
      Ot +
      " .nx-logo-badge img{ width:24px !important; height:24px !important; }\n        " +
      Ot +
      ".nx-dragging{ cursor:default !important; }\n        " +
      Ot +
      ".nx-compact .nx-monitor-btn,\n        " +
      Ot +
      ".nx-compact .nx-account-btn,\n        " +
      Ot +
      ".nx-compact .nx-rail-btn{ width:44px !important; height:44px !important; }\n        #nx-account-pop{\n          left:8px !important; right:8px !important; width:auto !important;\n          max-width:calc(100vw - 16px) !important;\n          max-height:calc(100dvh - 32px) !important;\n          overflow-y:auto;\n        }\n\n        /* Edge handle — sempre disponível para reabrir/fechar */\n        #nx-mobile-edge-handle{\n          position:fixed;\n          top:calc(50% + env(safe-area-inset-top) / 2);\n          left:0; transform:translateY(-50%);\n          width:22px; height:64px;\n          display:none;\n          align-items:center; justify-content:center;\n          background:rgba(0,0,0,0.55);\n          -webkit-backdrop-filter:blur(24px) saturate(140%);\n          backdrop-filter:blur(24px) saturate(140%);\n          border:1px solid rgba(255,255,255,0.08);\n          border-left:0;\n          border-radius:0 12px 12px 0;\n          box-shadow:0 8px 24px rgba(0,0,0,.45),0 0 0 1px rgba(var(--nx-primary-rgb, 34,211,238),.15);\n          color:var(--nx-primary, #22d3ee); cursor:pointer;\n          z-index:2147483601;\n          touch-action:manipulation;\n          transition:width .2s ease, background .2s ease;\n        }\n        #nx-mobile-edge-handle:hover{ width:26px; background:rgba(0,0,0,0.7); }\n        #nx-mobile-edge-handle:active{ background:rgba(0,0,0,0.8); }\n        #nx-mobile-edge-handle svg{ width:14px; height:14px; }\n        #nx-mobile-edge-handle.nx-visible{ display:flex; }\n      }\n      @media (min-width: 1024px){\n        #nx-mobile-edge-handle{ display:none !important; }\n      }\n\n\n      /* ─── Responsive Small Screens (<480px or <600px height) ─── */ \n      @media (max-width: 480px), (max-height: 600px) { \n        " +
      Ot +
      ".nx-compact { overflow: hidden !important; } \n        " +
      Ot +
      ".nx-expanded .nx-rail-box { \n          width: 52px !important; \n          padding: 12px 6px !important; \n          border-radius: 2px 2px 24px 24px !important; \n          align-items: center !important; \n        } \n        " +
      Ot +
      ".nx-expanded .nx-monitor-label, \n        " +
      Ot +
      ".nx-expanded .nx-account-label, \n        " +
      Ot +
      ".nx-expanded .nx-rail-label { \n          display: none !important; \n        } \n        " +
      Ot +
      " .nx-monitor-btn, \n        " +
      Ot +
      " .nx-account-btn, \n        " +
      Ot +
      " .nx-rail-btn { \n          width: 40px !important; \n          height: 40px !important; \n          padding: 0 !important; \n          justify-content: center !important; \n          border-radius: 9999px !important; \n        } \n        " +
      Ot +
      " .nx-rail-box { \n          max-height: 90vh !important; \n          height: auto !important; \n        } \n        " +
      Ot +
      " { \n          top: 0 !important; \n          left: 0 !important; \n          height: auto !important; \n          width: auto !important; \n          max-height: 90vh !important; \n        } \n      }\n    ";
    const Os = document.createElement("style");
    Os.id = Pk + "-styles";
    Os.textContent = Oc;
    document.head.appendChild(Os);
    try {
      PU();
    } catch (Og) {}
  }
  const PD =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>';
  const Pt =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>';
  const Px =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';
  const Pc =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>';
  const Ps =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/></svg>';
  const Pg =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
  const PG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>';
  const PJ =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>';
  const Po =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10"/><path d="M20.49 15a9 9 0 0 1-14.85 3.36L1 14"/></svg>';
  const PX =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>';
  const Pa =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>';
  const Ph =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/></svg>';
  const Pf =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/></svg>';
  const Pe = Pf;
  const PW =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>';
  const Pp =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>';
  const PZ =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
  const PC =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
  const Pd =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  const Pv =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
  const O0 =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>';
  const O1 =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';
  const O2 = "nx-toast-rail";
  function O3(Ot) {
    try {
      const Ox =
        typeof Ot === "string"
          ? {
              message: Ot,
            }
          : Ot || {};
      const Oc = Ox.type || "info";
      const Os = Ox.title || null;
      const Og = Ox.message || "";
      const OG = typeof Ox.duration === "number" ? Ox.duration : 4200;
      let OJ = document.getElementById(O2);
      if (!OJ) {
        OJ = document.createElement("div");
        OJ.id = O2;
        document.body.appendChild(OJ);
      }
      const Oo = document.createElement("div");
      Oo.className = "nx-toast " + Oc;
      const OX = {
        info: O1,
        success: O1,
        warn: O1,
        error: O1,
      };
      Oo.innerHTML =
        '<span class="nx-toast-icon">' +
        (OX[Oc] || O1) +
        '</span><div class="nx-toast-body">' +
        (Os ? '<div class="nx-toast-title">' + O4(Os) + "</div>" : "") +
        '<div class="nx-toast-msg">' +
        O4(Og) +
        '</div></div><button type="button" class="nx-toast-close" aria-label="Fechar">×</button>';
      OJ.appendChild(Oo);
      requestAnimationFrame(() => Oo.classList.add("nx-show"));
      const Oa = () => {
        Oo.classList.remove("nx-show");
        setTimeout(() => {
          try {
            Oo.remove();
          } catch (Oh) {}
        }, 260);
      };
      Oo.querySelector(".nx-toast-close").addEventListener("click", Oa);
      if (OG > 0) {
        setTimeout(Oa, OG);
      }
      return Oa;
    } catch (Oh) {}
  }
  function O4(Ot) {
    return String(Ot == null ? "" : Ot)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  window.nxShowRailToast = O3;
  const O5 = "https://guardstone-admin.lovable.app/_dist/";
  const O6 = "3.9";
  const O7 = new Map();
  function O8(Ot) {
    if (O7.has(Ot)) {
      return O7.get(Ot);
    }
    const Ox = new Promise((Oc, Os) => {
      const Og = O5 + "nexus-pro-" + Ot + ".js?v=" + O6;
      const OG = document.createElement("script");
      OG.src = Og;
      OG.async = true;
      OG.dataset.nxFeature = Ot;
      const OJ = setTimeout(() => {
        Os(new Error("timeout"));
        try {
          OG.remove();
        } catch (Oo) {}
      }, 8000);
      OG.onload = () => {
        clearTimeout(OJ);
        Oc(Ot);
      };
      OG.onerror = () => {
        clearTimeout(OJ);
        Os(new Error("load_error"));
      };
      document.head.appendChild(OG);
    });
    O7.set(Ot, Ox);
    return Ox;
  }
  window.__nexus_loadFeature = O8;
  function O9() {
    try {
      let Ot = false;
      try {
        Ot = !!localStorage.getItem("nx_cm_active_job");
      } catch (Oc) {}
      let Ox = false;
      try {
        Ox = typeof Or === "function" && Or();
      } catch (Os) {}
      if (!Ot && !Ox) {
        return;
      }
      if (typeof window.__nexus_feature_cloud_migrator === "function") {
        return;
      }
      O8("cloud-migrator").catch(() => {});
    } catch (Og) {}
  }
  try {
    setTimeout(O9, 2500);
  } catch (Ot) {}
  try {
    window.addEventListener("nexus-pro:usage-updated", () => {
      setTimeout(O9, 200);
    });
  } catch (Ox) {}
  function Oy(Oc) {
    const Os = {
      feature: Oc,
    };
    if (Oc === "cloud-migrator") {
      try {
        const Og =
          (typeof yr === "function" ? yr() : "") ||
          window.__ext_active_license ||
          window.__NEXUS_LICENSE_KEY__ ||
          localStorage.getItem("lovable_pro_license") ||
          localStorage.getItem("lovable_pro_session_token") ||
          "";
        if (Og) {
          Os.licenseKey = String(Og).trim();
          window.__ext_active_license = Os.licenseKey;
          window.__NEXUS_LICENSE_KEY__ = Os.licenseKey;
        }
      } catch (OG) {}
    }
    return Os;
  }
  function OP(Oc, Os) {
    const Og = (Os && Os.label) || Oc;
    const OG = (Os && Os.hook) || "__nexus_feature_" + Oc.replace(/-/g, "_");
    const OJ = Oy(Oc);
    if (typeof window[OG] === "function") {
      try {
        window[OG](OJ);
        return;
      } catch (Oo) {}
    }
    O3({
      type: "info",
      title: Og,
      message: L("feat_loading"),
      duration: 2200,
    });
    O8(Oc)
      .then(() => {
        if (typeof window[OG] === "function") {
          try {
            window[OG](Oy(Oc));
          } catch (OX) {
            O3({
              type: "error",
              title: Og,
              message: L("feat_init_fail"),
            });
          }
        } else {
          O3({
            type: "warn",
            title: Og,
            message: L("feat_migrating"),
          });
        }
      })
      .catch(() => {
        O3({
          type: "warn",
          title: Og,
          message: L("feat_migrating"),
        });
      });
  }
  try {
    const Oc = localStorage.getItem("ext_floating_notes_v1");
    if (Oc && Oc.length > 4) {
      setTimeout(() => {
        O8("notes")
          .then(() => {
            if (typeof window.__nexus_feature_notes_restore === "function") {
              try {
                window.__nexus_feature_notes_restore();
              } catch (Os) {}
            }
          })
          .catch(() => {});
      }, 800);
    }
  } catch (Os) {}
  function OO() {
    try {
      return String(
        (typeof yr === "function" ? yr() : "") ||
          window.__ext_active_license ||
          window.__NEXUS_LICENSE_KEY__ ||
          localStorage.getItem("lovable_pro_license") ||
          localStorage.getItem("lovable_pro_session_token") ||
          "",
      ).trim();
    } catch (Og) {
      return "";
    }
  }
  function OV() {
    try {
      const Og = sessionStorage.getItem("nexus_pro_account_cache_v1");
      if (!Og) {
        return null;
      }
      const OG = JSON.parse(Og);
      const OJ = OG && OG.data && typeof OG.data === "object" ? OG.data : null;
      if (!OJ) {
        return null;
      }
      try {
        if (OJ.branding_revoked === true || OJ.reseller_suspended === true) {
          return null;
        }
        if (
          OJ.locked_reason === "expirado" ||
          OJ.motivo === "expirado" ||
          OJ.motivo === "tempo_esgotado"
        ) {
          return null;
        }
        if (OJ.expires_at && new Date(OJ.expires_at).getTime() <= Date.now()) {
          return null;
        }
      } catch (Oo) {}
      return OJ;
    } catch (OX) {
      return null;
    }
  }
  function On(Og, OG) {
    try {
      const OJ = String(Og || "")
        .toLowerCase()
        .match(OG);
      if (OJ) {
        return Number(OJ[1]) || 0;
      } else {
        return 0;
      }
    } catch (Oo) {
      return 0;
    }
  }
  function OH(Og) {
    try {
      const OG = String(Og || "")
        .trim()
        .toLowerCase();
      if (!OG) {
        return 0;
      }
      let OJ = OG.match(/(\d+(?:\.\d+)?)\s*(d|dia|dias|day|days)\b/);
      if (OJ) {
        return Number(OJ[1]) || 0;
      }
      OJ = OG.match(/(\d+(?:\.\d+)?)\s*(h|hr|hrs|hora|horas|hour|hours)\b/);
      if (OJ) {
        return (Number(OJ[1]) || 0) / 24;
      }
      OJ = OG.match(/(\d+(?:\.\d+)?)\s*(month|months|mes|meses)\b/);
      if (OJ) {
        return (Number(OJ[1]) || 0) * 30;
      }
      OJ = OG.match(/(\d+(?:\.\d+)?)\s*(year|years|ano|anos)\b/);
      if (OJ) {
        return (Number(OJ[1]) || 0) * 365;
      }
      return 0;
    } catch (Oo) {
      return 0;
    }
  }
  function OM() {
    try {
      const Og = OV();
      if (!Og) {
        if (OO()) {
          return "unknown";
        } else {
          return "ineligible";
        }
      }
      if (Og.valida === false || Og.license_expired === true) {
        return "ineligible";
      }
      const OG = String(Og.tipo || Og.type || Og.plan || "").toLowerCase();
      const OJ = String(Og.plan_name || Og.plan || "").toLowerCase();
      const Oo =
        /^(pro|unlimited|ilimitado|lifetime|vitalicio|vitalício)$/.test(OG) ||
        /\b(pro|unlimited|ilimitado|lifetime|vitalicio|vitalício)\b/.test(OJ);
      if (Oo) {
        return "eligible";
      }
      const OX = Number(Og.credit_limit || Og.credits_limit || Og.plan_credits || 0) || 0;
      const Oa = On(OG, /pack[_\s-]*(\d+)\b/);
      const Oh = On(OJ, /(\d+)\s*(cr|cred|credito|creditos|crédito|créditos|credit|credits)\b/);
      const Of = Math.max(OX, Oa, Oh);
      if (Of >= 100) {
        return "eligible";
      }
      const Oe = OH(Og.duration_interval);
      const OW = On(OG, /(?:timed|time|tempo)[_\s-]*(\d+)d\b/);
      const Op = On(OJ, /(\d+)\s*(d|dia|dias|day|days)\b/);
      let OZ = 0;
      let OC = 0;
      try {
        const Ov = Og.expires_at ? new Date(Og.expires_at).getTime() : 0;
        const V0 = Og.activated_at ? new Date(Og.activated_at).getTime() : 0;
        const V1 = Og.created_at ? new Date(Og.created_at).getTime() : 0;
        if (Ov > 0 && Ov <= Date.now()) {
          return "ineligible";
        }
        if (Ov > 0 && V0 > 0 && Ov > V0) {
          OZ = (Ov - V0) / 86400000;
        }
        if (!OZ && Ov > 0 && V1 > 0 && Ov > V1) {
          OZ = (Ov - V1) / 86400000;
        }
        if (Ov > 0 && Ov > Date.now()) {
          OC = (Ov - Date.now()) / 86400000;
        }
      } catch (V2) {}
      const Od = Math.max(Oe, OW, Op, OZ);
      if (Od >= 7 || OC >= 7) {
        return "eligible";
      }
      if (/^timed(_credits)?$/.test(OG) && !/\d/.test(OJ) && !Oe && !OC) {
        return "unknown";
      }
      return "ineligible";
    } catch (V3) {
      return "ineligible";
    }
  }
  function Or() {
    return OM() === "eligible";
  }
  function OL() {
    try {
      const Og = document.querySelectorAll(
        '[data-nx-requires="migrator"], [data-nx-exclusive="1"]',
      );
      Og.forEach((OG) => {
        OG.removeAttribute("hidden");
        OG.setAttribute("aria-hidden", "false");
      });
    } catch (OG) {}
  }
  try {
    window.addEventListener("nexus-pro:usage-updated", () => {
      setTimeout(OL, 0);
    });
  } catch (Og) {}
  function OY(OG) {
    try {
      const OJ = document.getElementById("nx-exclusive-modal");
      if (OJ) {
        try {
          OJ.remove();
        } catch (Od) {}
      }
      const Oo =
        window.__ext_branding_support && typeof window.__ext_branding_support === "object"
          ? window.__ext_branding_support
          : (function () {
              try {
                return JSON.parse(localStorage.getItem("ext_branding") || "null");
              } catch (Ov) {
                return null;
              }
            })();
      const OX =
        !!Oo &&
        (Oo.is_reseller_client === true ||
          Oo.has_branding === true ||
          !!Oo.reseller_id ||
          !!Oo.reseller_slug ||
          !!Oo.reseller);
      let Oa = "";
      let Oh = "Ver planos";
      let Of = "";
      const Oe = (Ov) => {
        try {
          if (!Ov || !/^https?:/i.test(Ov)) {
            return Ov;
          }
          if (!/\/checkout(\b|\/|\?|$)/i.test(Ov)) {
            return Ov;
          }
          let V0 = null;
          try {
            if (typeof getLicenseKey === "function") {
              V0 = getLicenseKey();
            }
          } catch (V1) {}
          if (!V0 && typeof window !== "undefined") {
            V0 = window.__ext_active_license || window.__NEXUS_LICENSE_KEY__ || null;
          }
          if (!V0) {
            try {
              V0 = localStorage.getItem("lovable_pro_license");
            } catch (V2) {}
          }
          if (!V0) {
            return Ov;
          }
          try {
            const V3 = new URL(Ov);
            if (!V3.searchParams.get("key")) {
              V3.searchParams.set("key", String(V0).trim());
            }
            return V3.toString();
          } catch (V4) {
            const V5 = Ov.includes("?") ? "&" : "?";
            return Ov + V5 + "key=" + encodeURIComponent(String(V0).trim());
          }
        } catch (V6) {
          return Ov;
        }
      };
      if (OX) {
        Oh = "Renovar / Falar com suporte";
        const Ov =
          Oo && Oo.support_whatsapp ? String(Oo.support_whatsapp).replace(/[^0-9+]/g, "") : "";
        Oa =
          (Oo && Oo.renewal_url) ||
          (Oo && Oo.support_url) ||
          (Ov ? "https://wa.me/" + Ov.replace(/^\+/, "") : "") ||
          (Oo && Oo.support_email ? "mailto:" + Oo.support_email : "") ||
          "";
        if (!Oa) {
          Of = "Entre em contato com seu revendedor para renovar o plano.";
        }
        Oa = Oe(Oa);
      } else {
        Oh = "Ver planos Nexus";
        try {
          Oa =
            typeof yF === "function" ? yF() : "https://guardstone-admin.lovable.app/checkout?plan=timed_15d";
        } catch (V0) {
          Oa = "https://guardstone-admin.lovable.app/checkout?plan=timed_15d";
        }
        Oa = Oe(Oa);
      }
      const OW = document.createElement("div");
      OW.id = "nx-exclusive-modal";
      OW.setAttribute("role", "dialog");
      OW.setAttribute("aria-modal", "true");
      OW.setAttribute("aria-label", "Função exclusiva");
      const Op = String(OG || "Função exclusiva").replace(
        /[<>&]/g,
        (V1) =>
          ({
            "<": "&lt;",
            ">": "&gt;",
            "&": "&amp;",
          })[V1],
      );
      OW.innerHTML =
        '\n        <div class="nxex-card" role="document">\n          <button type="button" class="nxex-close" aria-label="Fechar">×</button>\n          <span class="nxex-badge">✦ Exclusivo</span>\n          <h3 class="nxex-title">Função Exclusiva</h3>\n          <div class="nxex-feature">' +
        Op +
        '</div>\n          <p class="nxex-msg">Esta função está disponível apenas para planos com pelo menos:</p>\n          <div class="nxex-req">\n            <span>Pack a partir de <strong>100 créditos</strong></span>\n            <span>ou Plano com duração a partir de <strong>7 dias</strong></span>\n          </div>\n          ' +
        (Of ? '<p class="nxex-msg" style="color:#f5b301">' + Of + "</p>" : "") +
        '\n          <div class="nxex-actions">\n            <button type="button" class="nxex-btn nxex-btn-ghost" data-nxex-close>Fechar</button>\n            ' +
        (Oa
          ? '<a class="nxex-btn nxex-btn-primary" href="' +
            Oa +
            '" target="_blank" rel="noopener noreferrer" data-nxex-cta>' +
            Oh +
            "</a>"
          : "") +
        "\n          </div>\n        </div>\n      ";
      const OZ = () => {
        try {
          OW.remove();
        } catch (V1) {}
        try {
          document.removeEventListener("keydown", OC);
        } catch (V2) {}
      };
      const OC = (V1) => {
        if (V1.key === "Escape") {
          OZ();
        }
      };
      OW.addEventListener("click", (V1) => {
        if (V1.target === OW) {
          OZ();
        }
        const V2 = V1.target;
        if (V2 && (V2.hasAttribute("data-nxex-close") || V2.classList.contains("nxex-close"))) {
          V1.preventDefault();
          OZ();
        }
        if (V2 && V2.hasAttribute("data-nxex-cta")) {
          setTimeout(OZ, 100);
        }
      });
      document.addEventListener("keydown", OC);
      (document.body || document.documentElement).appendChild(OW);
    } catch (V1) {}
  }
  try {
    window.__nexus_openExclusiveModal = OY;
  } catch (OG) {}
  function Oi() {
    Pl();
    if (document.getElementById(Pk)) {
      return;
    }
    PQ();
    const OJ = document.createElement("div");
    OJ.id = Pk;
    OJ.setAttribute("role", "region");
    OJ.setAttribute("aria-label", Pj() + " — monitor");
    const Oo = PT();
    OJ.innerHTML =
      '\n      <div class="nx-rail-box">\n        <button type="button" class="nx-toggle" data-nx-toggle-mode aria-label="' +
      L("toggle_menu_size") +
      '">\n          <span class="nx-toggle-icon"></span>\n        </button>\n        <button type="button" class="nx-account-btn" data-nx-account aria-expanded="false" aria-label="' +
      L("aria_account") +
      '">\n          ' +
      Pg +
      '\n          <span class="nx-account-label">' +
      L("account") +
      "</span>\n        </button>\n        " +
      (PR()
        ? ""
        : '<button type="button" class="nx-rail-btn" data-nx-action="store" aria-label="' +
          L("aria_store") +
          '" title="' +
          L("title_store") +
          " " +
          w(Pj()) +
          '">\n          ' +
          Pp +
          '\n          <span class="nx-rail-label">' +
          L("store") +
          "</span>\n        </button>") +
      "\n        " +
      (PR()
        ? ""
        : '<button type="button" class="nx-rail-btn" data-nx-action="community" aria-label="' +
          L("aria_community") +
          '" title="' +
          L("title_community") +
          '">\n          ' +
          PW +
          '\n          <span class="nx-rail-label">' +
          L("community") +
          "</span>\n        </button>") +
      '\n        <button type="button" class="nx-rail-btn" data-nx-action="sound" aria-label="' +
      L("aria_sound") +
      '" title="' +
      L("title_sound") +
      '">\n          ' +
      PZ +
      '\n          <span class="nx-rail-label">' +
      L("sound") +
      '</span>\n        </button>\n        <button type="button" class="nx-rail-btn" data-nx-action="help" aria-label="' +
      L("aria_help") +
      '" title="' +
      L("title_help") +
      '">\n          ' +
      PJ +
      '\n          <span class="nx-rail-label">' +
      L("help") +
      '</span>\n        </button>\n        <div class="nx-rail-divider" aria-hidden="true"></div>\n        <button type="button" class="nx-rail-btn" data-nx-action="shortcuts" aria-label="' +
      L("aria_shortcuts") +
      '" title="' +
      L("title_shortcuts") +
      '">\n          ' +
      PG +
      '\n          <span class="nx-rail-label">' +
      L("shortcuts") +
      '</span>\n        </button>\n        <button type="button" class="nx-rail-btn" data-nx-action="download" data-pro="1" data-nx-exclusive="1" aria-label="' +
      L("aria_download") +
      '" title="' +
      L("title_download") +
      '">\n          ' +
      Pa +
      '\n          <span class="nx-rail-label">' +
      L("download_zip") +
      ' <span class="nx-exclusive-tag">Exclusivo</span></span>\n        </button>\n        <button type="button" class="nx-rail-btn" data-nx-action="notes" aria-label="' +
      L("aria_notes") +
      '" title="' +
      L("title_notes") +
      '">\n          ' +
      Ph +
      '\n          <span class="nx-rail-label">' +
      L("notes") +
      '</span>\n        </button>\n        <button type="button" class="nx-rail-btn" data-nx-action="skills" data-pro="1" data-nx-exclusive="1" aria-label="' +
      L("aria_skills") +
      '" title="' +
      L("title_skills") +
      '">\n          ' +
      PX +
      '\n          <span class="nx-rail-label">' +
      L("skills") +
      ' <span class="nx-exclusive-tag">Exclusivo</span></span>\n        </button>\n        <button type="button" class="nx-rail-btn" data-nx-action="watermark" data-nx-exclusive="1" aria-label="' +
      L("aria_watermark") +
      '" title="' +
      L("title_watermark") +
      '">\n          ' +
      Pf +
      '\n          <span class="nx-rail-label">' +
      L("remove_watermark") +
      ' <span class="nx-exclusive-tag">Exclusivo</span></span>\n        </button>\n        <button type="button" class="nx-rail-btn" data-nx-action="cloud-migrator" data-nx-requires="migrator" data-nx-exclusive="1" aria-label="Migrar Cloud para Supabase (Beta)" title="Migrar Lovable Cloud → Supabase (Beta)">\n          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6"/><path d="m15 15 3 3 4-5"/></svg>\n          <span class="nx-rail-label">Migrar Cloud <span class="nx-beta-tag">BETA</span> <span class="nx-exclusive-tag">Exclusivo</span></span>\n        </button>\n        <button type="button" class="nx-rail-btn" data-nx-action="clear-cache" aria-label="' +
      L("aria_update") +
      '" title="' +
      L("title_update") +
      '">\n          ' +
      Po +
      '\n          <span class="nx-rail-label">' +
      L("update") +
      '</span>\n        </button>\n        <div class="nx-rail-divider" aria-hidden="true"></div>\n        <button type="button" class="nx-monitor-btn" data-nx-monitor aria-pressed="false" aria-label="' +
      L("activate_monitor") +
      '">\n          ' +
      Ps +
      '\n          <span class="nx-monitor-label">' +
      L("monitor_off") +
      '</span>\n        </button>\n        <div class="nx-version-pill" data-nx-version aria-label="Versão da extensão">\n          <span class="nx-version-dot" aria-hidden="true"></span>\n          <span class="nx-version-text">v' +
      (window.__NEXUS_PRO_VERSION__ || "1.0") +
      '</span>\n        </div>\n      </div>\n      <button type="button" class="nx-logo-badge" data-nx-logo aria-label="' +
      L("minimize") +
      '" title="' +
      L("minimize_restore") +
      '">\n        <img class="nx-logo" alt="Logo" src="' +
      Oo +
      '" />\n      </button>\n    ';
    const OX = OJ.querySelector(".nx-logo");
    OX.addEventListener("error", () => {
      const Vn = OX.getAttribute("src") || "";
      if (Vn !== Pb && Vn.indexOf("data:image") !== 0) {
        OX.src = Pb;
      } else if (Vn !== Pm) {
        OX.src = Pm;
      }
    });
    try {
      const Vn = () => {
        try {
          const VM = PT();
          if (VM && OX.getAttribute("src") !== VM) {
            OX.src = VM;
          }
          const Vr = Pj();
          OJ.setAttribute("aria-label", Vr + " — monitor");
          const VL = OJ.querySelector('.nx-rail-btn[data-nx-action="store"]');
          if (VL) {
            VL.setAttribute("title", L("title_store") + " " + Vr);
          }
          const VY = OJ.querySelector('.nx-rail-btn[data-nx-action="community"]');
          if (PR() && VY) {
            VY.remove();
          }
          try {
            const Vi = (VN, VK) => {
              const Vk = OJ.querySelector(VN);
              if (Vk) {
                Vk.textContent = VK;
              }
            };
            const Vu = (VN, VK) => {
              const Vk = OJ.querySelector(VN);
              if (!Vk) {
                return;
              }
              Vk.innerHTML = w(VK) + ' <span class="nx-exclusive-tag">Exclusivo</span>';
            };
            const VE = (VN, VK) => {
              const Vk = OJ.querySelector(VN);
              if (!Vk) {
                return;
              }
              for (const VI in VK) {
                Vk.setAttribute(VI, VK[VI]);
              }
            };
            Vi(".nx-account-label", L("account"));
            VE("[data-nx-account]", {
              "aria-label": L("aria_account"),
            });
            VE("[data-nx-toggle-mode]", {
              "aria-label": L("toggle_menu_size"),
            });
            Vi('[data-nx-action="store"] .nx-rail-label', L("store"));
            VE('[data-nx-action="store"]', {
              "aria-label": L("aria_store"),
            });
            Vi('[data-nx-action="community"] .nx-rail-label', L("community"));
            VE('[data-nx-action="community"]', {
              "aria-label": L("aria_community"),
              title: L("title_community"),
            });
            Vi('[data-nx-action="sound"] .nx-rail-label', L("sound"));
            VE('[data-nx-action="sound"]', {
              "aria-label": L("aria_sound"),
              title: L("title_sound"),
            });
            Vi('[data-nx-action="help"] .nx-rail-label', L("help"));
            VE('[data-nx-action="help"]', {
              "aria-label": L("aria_help"),
              title: L("title_help"),
            });
            Vi('[data-nx-action="shortcuts"] .nx-rail-label', L("shortcuts"));
            VE('[data-nx-action="shortcuts"]', {
              "aria-label": L("aria_shortcuts"),
              title: L("title_shortcuts"),
            });
            Vu('[data-nx-action="download"] .nx-rail-label', L("download_zip"));
            VE('[data-nx-action="download"]', {
              "aria-label": L("aria_download"),
              title: L("title_download"),
            });
            Vi('[data-nx-action="notes"] .nx-rail-label', L("notes"));
            VE('[data-nx-action="notes"]', {
              "aria-label": L("aria_notes"),
              title: L("title_notes"),
            });
            Vu('[data-nx-action="skills"] .nx-rail-label', L("skills"));
            VE('[data-nx-action="skills"]', {
              "aria-label": L("aria_skills"),
              title: L("title_skills"),
            });
            Vu('[data-nx-action="watermark"] .nx-rail-label', L("remove_watermark"));
            VE('[data-nx-action="watermark"]', {
              "aria-label": L("aria_watermark"),
              title: L("title_watermark"),
            });
            Vi('[data-nx-action="clear-cache"] .nx-rail-label', L("update"));
            VE('[data-nx-action="clear-cache"]', {
              "aria-label": L("aria_update"),
              title: L("title_update"),
            });
            VE("[data-nx-logo]", {
              "aria-label": L("minimize"),
              title: L("minimize_restore"),
            });
            try {
              OW();
            } catch (VN) {}
          } catch (VK) {}
        } catch (Vk) {}
      };
      const VH = () => {
        try {
          Vn();
        } catch (VM) {}
        try {
          PU();
        } catch (Vr) {}
      };
      window.addEventListener("ext:branding-updated", VH, {
        signal: E,
      });
      setTimeout(Vn, 500);
      setTimeout(Vn, 2500);
    } catch (VM) {}
    let Oa = "expanded";
    try {
      const Vr = localStorage.getItem(Pq);
      if (Vr === "compact" || Vr === "collapsed" || Vr === "expanded") {
        Oa = Vr;
      }
    } catch (VL) {}
    function Oh() {
      return (
        document.getElementById("sidebar-panel") ||
        document.querySelector('[data-panel-id*="chat" i]') ||
        document.querySelector('[data-chat-panel="true"]') ||
        document
          .querySelector("form#chat-input")
          ?.closest('aside, [data-panel], [role="complementary"], main') ||
        document.querySelector("aside")
      );
    }
    function Of() {
      if (OJ.__nxDragging) {
        return;
      }
      if (Oa === "expanded") {
        let VE = null;
        try {
          VE = JSON.parse(localStorage.getItem(PI) || "null");
        } catch (Vq) {}
        const VN = OJ.offsetWidth || 188;
        const VK = OJ.offsetHeight || 200;
        let Vk;
        let VI;
        if (VE && Number.isFinite(VE.x) && Number.isFinite(VE.y)) {
          Vk = VE.x;
          VI = VE.y;
        } else {
          Vk = window.innerWidth - VN - 24;
          VI = Math.max(20, (window.innerHeight - VK) / 2);
        }
        Vk = Math.max(8, Math.min(window.innerWidth - VN - 8, Vk));
        VI = Math.max(8, Math.min(window.innerHeight - VK - 8, VI));
        OJ.style.setProperty("left", Math.round(Vk) + "px", "important");
        OJ.style.setProperty("top", Math.round(VI) + "px", "important");
        OJ.style.setProperty("right", "auto", "important");
        OJ.style.setProperty("bottom", "auto", "important");
        OJ.style.transform = "none";
        OJ.classList.add("nx-ready");
        return;
      }
      const VY = Oh();
      const Vi = OJ.offsetWidth || 44;
      const Vu = OJ.offsetHeight || 80;
      if (VY) {
        const Vb = VY.getBoundingClientRect();
        if (Vb.width >= 80 && Vb.height >= 200) {
          const Vm = Math.min(window.innerWidth - Vi - 8, Math.round(Vb.right + 8));
          const Vl = Math.max(80, Math.round(Vb.bottom - Vu - 24));
          OJ.style.setProperty("left", Vm + "px", "important");
          OJ.style.setProperty("top", Vl + "px", "important");
          OJ.style.setProperty("right", "auto", "important");
          OJ.style.setProperty("bottom", "auto", "important");
          OJ.style.transform = "none";
          OJ.classList.add("nx-ready");
          return;
        }
      }
      OJ.style.setProperty("left", "auto", "important");
      OJ.style.setProperty("top", "auto", "important");
      OJ.style.setProperty("right", "20px", "important");
      OJ.style.setProperty("bottom", "20px", "important");
      OJ.style.transform = "none";
      OJ.classList.add("nx-ready");
    }
    function Oe() {
      OJ.classList.remove("nx-expanded", "nx-compact", "nx-collapsed");
      OJ.classList.add("nx-" + Oa);
      const VY = OJ.querySelector(".nx-toggle-icon");
      if (VY) {
        VY.innerHTML = Oa === "expanded" ? PD : Pt;
      }
      const Vi = OJ.querySelector("[data-nx-logo]");
      if (Vi) {
        const Vu = Oa === "collapsed";
        Vi.setAttribute("aria-label", Vu ? L("restore") : L("minimize"));
        Vi.setAttribute("title", Vu ? L("restore") : L("minimize"));
      }
      try {
        localStorage.setItem(Pq, Oa);
      } catch (VE) {}
      requestAnimationFrame(Of);
    }
    function OW() {
      const VY = window.__NEXUS_MONITOR__ === true;
      const Vi = OJ.querySelector("[data-nx-monitor]");
      const Vu = Vi && Vi.querySelector(".nx-monitor-label");
      if (Vi) {
        Vi.setAttribute("aria-pressed", VY ? "true" : "false");
        Vi.setAttribute("aria-label", VY ? L("deactivate_monitor") : L("activate_monitor"));
      }
      if (Vu) {
        Vu.textContent = VY ? L("monitor_on") : L("monitor_off");
      }
      try {
        V6(VY);
      } catch (VE) {}
    }
    function Op() {
      const VY = window.__NEXUS_PRO_VERSION__ || "1.0";
      const Vi = OJ.querySelector("[data-nx-version]");
      const Vu = Vi && Vi.querySelector(".nx-version-text");
      if (Vu) {
        Vu.textContent = "v" + VY;
      }
    }
    const OZ = "data-nx-monitor-border";
    const OC = "#3b82f6";
    const Od = "#ef4444";
    const Ov = "nx-monitor-off-warning";
    function V0() {
      try {
        let VY = window.__ext_branding_support;
        if (!VY) {
          try {
            VY = JSON.parse(localStorage.getItem("ext_branding") || "null");
          } catch (Vu) {
            VY = null;
          }
        }
        const Vi = VY && typeof VY.primary_color === "string" ? VY.primary_color.trim() : "";
        if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(Vi)) {
          return Vi;
        }
        if (/^rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}/i.test(Vi)) {
          return Vi;
        }
      } catch (VE) {}
      return OC;
    }
    function V1() {
      const VY = V0();
      const Vi = document.getElementById("nx-monitor-border-styles");
      if (Vi && Vi.getAttribute("data-nx-color-on") === VY) {
        return;
      }
      if (Vi && Vi.parentNode) {
        Vi.parentNode.removeChild(Vi);
      }
      const Vu = document.createElement("style");
      Vu.id = "nx-monitor-border-styles";
      Vu.setAttribute("data-nx-color-on", VY);
      Vu.textContent =
        "@keyframes nxMonitorPulse{0%,100%{box-shadow:0 0 4px " +
        VY +
        ",0 0 10px " +
        VY +
        ",0 0 20px " +
        VY +
        ";}50%{box-shadow:0 0 2px " +
        VY +
        ",0 0 6px " +
        VY +
        ",0 0 12px " +
        VY +
        ";}}@keyframes nxMonitorPulseOff{0%,100%{box-shadow:0 0 4px " +
        Od +
        ",0 0 10px " +
        Od +
        ",0 0 20px " +
        Od +
        ";}50%{box-shadow:0 0 2px " +
        Od +
        ",0 0 6px " +
        Od +
        ",0 0 12px " +
        Od +
        ";}}#" +
        Ov +
        "{margin:6px 0 14px;padding:8px 12px;border-radius:10px;background:rgba(239,68,68,.08);border:1px solid rgba(239,68,68,.45);color:#ef4444;font-size:12px;font-weight:600;line-height:1.35;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;display:flex;align-items:center;gap:8px;letter-spacing:.01em;}#" +
        Ov +
        " svg{flex-shrink:0;width:16px;height:16px;}";
      document.head.appendChild(Vu);
    }
    function V2() {
      const VY =
        document.querySelector("form#chat-input") ||
        document.querySelector("form[data-chat-input]") ||
        document.querySelector('form[class*="chat"]');
      if (!VY) {
        return null;
      }
      return VY.closest('[class*="rounded"]') || VY.querySelector('[class*="rounded"]') || VY;
    }
    function V3(VY) {
      const Vi = VY ? [VY] : Array.from(document.querySelectorAll("[" + OZ + "]"));
      Vi.forEach((Vu) => {
        if (!Vu) {
          return;
        }
        Vu.style.removeProperty("outline");
        Vu.style.removeProperty("outline-offset");
        Vu.style.removeProperty("box-shadow");
        Vu.style.removeProperty("animation");
        Vu.removeAttribute(OZ);
      });
    }
    function V4() {
      const VY = document.getElementById(Ov);
      if (VY && VY.parentNode) {
        VY.parentNode.removeChild(VY);
      }
    }
    function V5(VY) {
      let Vi = document.getElementById(Ov);
      if (!Vi) {
        Vi = document.createElement("div");
        Vi.id = Ov;
        Vi.setAttribute("role", "alert");
        Vi.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg><span>Atenção: Monitor desligado, comandos enviados a partir de agora vão gastar créditos!</span>';
      }
      if (VY && Vi.parentNode !== VY.parentNode) {
        if (VY.parentNode) {
          VY.parentNode.insertBefore(Vi, VY);
        }
      }
    }
    function V6(VY) {
      V1();
      const Vi = V2();
      if (!Vi) {
        V4();
        return;
      }
      document.querySelectorAll("[" + OZ + "]").forEach((VN) => {
        if (VN !== Vi) {
          V3(VN);
        }
      });
      const Vu = VY ? V0() : Od;
      const VE = VY ? "nxMonitorPulse" : "nxMonitorPulseOff";
      Vi.setAttribute(OZ, VY ? "on" : "off");
      Vi.style.setProperty("outline", "2px solid " + Vu, "important");
      Vi.style.setProperty("outline-offset", "0px", "important");
      Vi.style.setProperty(
        "box-shadow",
        "0 0 4px " + Vu + ",0 0 10px " + Vu + ",0 0 20px " + Vu,
        "important",
      );
      Vi.style.setProperty("animation", VE + " 2.2s ease-in-out infinite", "important");
      if (VY) {
        V4();
      } else {
        V5(Vi);
      }
    }
    i(() => {
      try {
        V6(window.__NEXUS_MONITOR__ === true);
      } catch (VY) {}
    }, 800);
    OJ.querySelector("[data-nx-toggle-mode]").addEventListener("click", (VY) => {
      VY.stopPropagation();
      if (OJ.__nxJustDragged) {
        OJ.__nxJustDragged = false;
        return;
      }
      if (Oa === "collapsed") {
        try {
          Oa = localStorage.getItem("nx_prev_layout") || "compact";
        } catch (Vi) {
          Oa = "compact";
        }
      } else {
        Oa = Oa === "expanded" ? "compact" : "expanded";
      }
      Oe();
    });
    OJ.querySelector("[data-nx-logo]").addEventListener("click", (VY) => {
      VY.stopPropagation();
      if (OJ.__nxJustDragged) {
        OJ.__nxJustDragged = false;
        return;
      }
      if (Oa !== "collapsed") {
        try {
          localStorage.setItem("nx_prev_layout", Oa);
        } catch (Vi) {}
        Oa = "collapsed";
      } else {
        let Vu = "compact";
        try {
          Vu = localStorage.getItem("nx_prev_layout") || "compact";
        } catch (VE) {}
        Oa = Vu === "expanded" || Vu === "compact" ? Vu : "compact";
      }
      Oe();
    });
    OJ.querySelector("[data-nx-monitor]").addEventListener("click", (VY) => {
      VY.stopPropagation();
      const Vi = window.__NEXUS_MONITOR__ !== true;
      if (typeof window.__nexus_setMonitor === "function") {
        window.__nexus_setMonitor(Vi);
      } else {
        window.__NEXUS_MONITOR__ = Vi;
        try {
          localStorage.setItem("nexus_monitor_enabled", Vi ? "1" : "0");
        } catch (Vu) {}
      }
      OW();
    });
    const V7 = {
      get shortcuts() {
        return L("action_shortcuts");
      },
      get "clear-cache"() {
        return L("action_clear_cache");
      },
      get skills() {
        return L("action_skills");
      },
      get download() {
        return L("action_download");
      },
      get notes() {
        return L("action_notes");
      },
      get help() {
        return L("action_help");
      },
      get sound() {
        return L("action_sound");
      },
      get watermark() {
        return L("action_watermark");
      },
      get community() {
        return L("action_community");
      },
      get store() {
        return L("action_store");
      },
      "cloud-migrator": "Migrar Cloud → Supabase",
    };
    const V8 = "https://chat.whatsapp.com/FhXZ7CUbvn07wMJZEqm5AU?s=cl&p=i&mlu=2";
    const V9 = "https://infinity-tokens.online";
    function Vy() {
      try {
        const VY = window.__ext_branding_support || {};
        if (typeof VY.community_url === "string" && /^https?:/i.test(VY.community_url)) {
          return VY.community_url;
        }
      } catch (Vi) {}
      try {
        const Vu = JSON.parse(localStorage.getItem("ext_branding") || "{}") || {};
        if (typeof Vu.community_url === "string" && /^https?:/i.test(Vu.community_url)) {
          return Vu.community_url;
        }
      } catch (VE) {}
      return V8;
    }
    function VP(VY, Vi, Vu, VE) {
      const VN = OJ.querySelector('.nx-rail-btn[data-nx-action="' + VY + '"]');
      if (!VN) {
        return;
      }
      const VK = VE ? Vi : Vu;
      const Vk = VN.querySelector(".nx-rail-label");
      VN.innerHTML = VK + (Vk ? Vk.outerHTML : "");
    }
    try {
      const VY = localStorage.getItem("nexus_pro_sound_enabled") !== "0";
      VP("sound", PZ, PC, VY);
      try {
        document.documentElement.removeAttribute("data-nx-wm-hidden");
        localStorage.removeItem("nexus_pro_watermark_hidden");
      } catch (Vi) {}
    } catch (Vu) {}
    OJ.querySelectorAll(".nx-rail-btn[data-nx-action]").forEach((VE) => {
      VE.addEventListener("click", (VN) => {
        VN.stopPropagation();
        if (OJ.__nxJustDragged) {
          OJ.__nxJustDragged = false;
          return;
        }
        const VK = VE.getAttribute("data-nx-action");
        const Vk = V7[VK] || VK;
        if (VK === "clear-cache") {
          O3({
            type: "info",
            title: Vk,
            message: "Recarregando extensão…",
            duration: 1600,
          });
          try {
            const VI = ["nexus_pro_account_cache_v1", "ext_ui_config_cache_v1"];
            VI.forEach((Vq) => {
              try {
                sessionStorage.removeItem(Vq);
              } catch (Vb) {}
            });
          } catch (Vq) {}
          setTimeout(() => {
            try {
              location.reload();
            } catch (Vb) {}
          }, 400);
          return;
        }
        if (VK === "sound") {
          const Vb = localStorage.getItem("nexus_pro_sound_enabled") !== "0";
          const Vm = !Vb;
          try {
            localStorage.setItem("nexus_pro_sound_enabled", Vm ? "1" : "0");
          } catch (Vl) {}
          VP("sound", PZ, PC, Vm);
          O3({
            type: Vm ? "success" : "info",
            title: Vk,
            message: Vm ? "Som ativado" : "Som desativado",
            duration: 1400,
          });
          return;
        }
        if (VK === "community") {
          try {
            window.open(Vy(), "_blank", "noopener,noreferrer");
          } catch (VF) {}
          O3({
            type: "info",
            title: Vk,
            message: "Abrindo WhatsApp…",
            duration: 1400,
          });
          return;
        }
        if (VK === "store") {
          try {
            window.open(V9, "_blank", "noopener,noreferrer");
          } catch (VS) {}
          O3({
            type: "info",
            title: Vk,
            message: "Abrindo loja de créditos…",
            duration: 1400,
          });
          return;
        }
        if (VE.getAttribute("data-nx-exclusive") === "1") {
          const VT = OM();
          if (VT === "ineligible") {
            try {
              OY(Vk);
            } catch (Vj) {}
            return;
          }
          if (VT === "unknown") {
            try {
              if (typeof window.__nexus_refreshLicense === "function") {
                window.__nexus_refreshLicense();
              }
            } catch (VR) {}
          }
        }
        OP(VK, {
          label: Vk,
        });
      });
    });
    (function VE() {
      const VN = "nx-account-pop";
      const VK = "nexus_pro_fingerprint";
      const Vk = "nexus_pro_account_cache_v1";
      const VI = 300000;
      const Vq = 3600000;
      let Vb = (function Va() {
        try {
          const Vh = sessionStorage.getItem(Vk);
          if (!Vh) {
            return {
              at: 0,
              data: null,
            };
          }
          const Vf = JSON.parse(Vh);
          if (Vf && Vf.data && typeof Vf.at === "number") {
            return Vf;
          }
        } catch (Ve) {}
        return {
          at: 0,
          data: null,
        };
      })();
      let Vm = null;
      let Vl = false;
      function VF() {
        try {
          sessionStorage.setItem(Vk, JSON.stringify(Vb));
        } catch (Vh) {}
      }
      window.addEventListener("nexus-pro:usage-updated", (Vh) => {
        try {
          const Vf = Vh && Vh.detail;
          if (!Vf) {
            return;
          }
          const Ve = Vb.data || {};
          const VW = {
            ...Ve,
          };
          if (typeof Vf.command_count === "number") {
            VW.command_count = Vf.command_count;
          }
          if (typeof Vf.credit_limit === "number") {
            VW.credit_limit = Vf.credit_limit;
          }
          const Vp = [
            "type",
            "tipo",
            "plan_name",
            "plan",
            "duration_interval",
            "activated_at",
            "expires_at",
            "created_at",
            "valida",
            "license_expired",
          ];
          for (const VC of Vp) {
            if (Object.prototype.hasOwnProperty.call(Vf, VC) && Vf[VC] !== undefined) {
              VW[VC] = Vf[VC];
            }
          }
          if (VW.valida !== true) {
            VW.valida = true;
          }
          Vb = {
            at: Date.now(),
            data: VW,
          };
          VF();
          const VZ = document.getElementById(VN);
          if (VZ && VZ.classList.contains("open")) {
            Vs(VZ, VW);
          }
        } catch (Vd) {}
      });
      function VS() {
        try {
          let Vh = localStorage.getItem(VK);
          if (!Vh) {
            Vh =
              window.crypto && crypto.randomUUID
                ? crypto.randomUUID()
                : Date.now() + "-" + Math.random().toString(36).slice(2);
            localStorage.setItem(VK, Vh);
          }
          return Vh;
        } catch (Vf) {
          return "";
        }
      }
      function VT() {
        try {
          return (
            window.__NEXUS_LICENSE_KEY__ ||
            window.__ext_active_license ||
            localStorage.getItem("lovable_pro_license") ||
            localStorage.getItem("lovable_pro_session_token") ||
            ""
          );
        } catch (Vh) {
          return "";
        }
      }
      function Vj() {
        try {
          return (
            window.__ext_branding_support ||
            JSON.parse(localStorage.getItem("ext_branding") || "null") ||
            {}
          );
        } catch (Vh) {
          return {};
        }
      }
      const VR = w;
      function Vz(Vh) {
        if (!Vh) {
          return "—";
        }
        try {
          const Vf = new Date(Vh);
          if (isNaN(Vf.getTime())) {
            return "—";
          }
          return Vf.toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
          });
        } catch (Ve) {
          return "—";
        }
      }
      function VB(Vh) {
        if (!Vh) {
          return {
            text: "Vitalício",
            tone: "ok",
          };
        }
        try {
          const Vf = new Date(Vh).getTime() - Date.now();
          if (isNaN(Vf)) {
            return {
              text: "—",
              tone: "bad",
            };
          }
          if (Vf <= 0) {
            return {
              text: "Expirado",
              tone: "bad",
            };
          }
          const Ve = Math.floor(Vf / 86400000);
          const VW = Math.floor((Vf % 86400000) / 3600000);
          const Vp = Math.floor((Vf % 3600000) / 60000);
          if (Ve > 0) {
            return {
              text: Ve + "d " + VW + "h",
              tone: Ve < 3 ? "bad" : "ok",
            };
          }
          if (VW > 0) {
            return {
              text: VW + "h " + Vp + "m",
              tone: "bad",
            };
          }
          return {
            text: Vp + "m",
            tone: "bad",
          };
        } catch (VZ) {
          return {
            text: "—",
            tone: "bad",
          };
        }
      }
      function Vw(Vh) {
        try {
          if (!Vh || typeof Vh !== "object") {
            return false;
          }
          if (
            Vh.branding_revoked === true ||
            Vh.reseller_suspended === true ||
            Vh.has_branding === false
          ) {
            return true;
          }
          if (
            Vh.locked_reason === "expirado" ||
            Vh.motivo === "expirado" ||
            Vh.motivo === "tempo_esgotado"
          ) {
            return true;
          }
          if (Vh.expires_at && new Date(Vh.expires_at).getTime() <= Date.now()) {
            return true;
          }
        } catch (Vf) {}
        return false;
      }
      function VU() {
        U();
        let Vh = document.getElementById(VN);
        if (Vh) {
          return Vh;
        }
        Vh = document.createElement("div");
        Vh.id = VN;
        document.body.appendChild(Vh);
        document.addEventListener(
          "click",
          (Vf) => {
            if (!Vh.classList.contains("open")) {
              return;
            }
            if (Vh.contains(Vf.target)) {
              return;
            }
            if (Vf.target && Vf.target.closest && Vf.target.closest("[data-nx-account]")) {
              return;
            }
            VQ();
          },
          {
            signal: E,
          },
        );
        document.addEventListener(
          "keydown",
          (Vf) => {
            if (Vf.key === "Escape" && Vh.classList.contains("open")) {
              VQ();
            }
          },
          {
            signal: E,
          },
        );
        return Vh;
      }
      function VA() {
        const Vh = document.getElementById(VN);
        const Vf = OJ.querySelector("[data-nx-account]");
        if (!Vh || !Vf) {
          return;
        }
        const Ve = Vh.style.visibility;
        Vh.style.visibility = "hidden";
        Vh.style.display = "block";
        const VW = OJ.getBoundingClientRect();
        const Vp = Vh.offsetHeight || 340;
        const VZ = Vh.offsetWidth || 340;
        const VC = window.innerHeight;
        const Vd = window.innerWidth;
        let Vv = Math.round(VW.right + 10);
        if (Vv + VZ > Vd - 8) {
          Vv = Math.round(VW.left - VZ - 10);
        }
        if (Vv < 8) {
          Vv = Math.max(8, Math.min(Vv, Vd - VZ - 8));
        }
        let n0 = Math.round(VW.top + (VW.height - Vp) / 2);
        n0 = Math.max(8, Math.min(n0, VC - Vp - 8));
        Vh.style.left = Vv + "px";
        Vh.style.top = n0 + "px";
        Vh.style.display = "";
        Vh.style.visibility = Ve;
      }
      function VQ() {
        const Vh = document.getElementById(VN);
        const Vf = OJ.querySelector("[data-nx-account]");
        if (Vh) {
          Vh.classList.remove("open");
        }
        if (Vf) {
          Vf.setAttribute("aria-expanded", "false");
        }
      }
      function VD() {
        const Vh = VU();
        const Vf = OJ.querySelector("[data-nx-account]");
        Vh.classList.add("open");
        if (Vf) {
          Vf.setAttribute("aria-expanded", "true");
        }
        const Ve = Vb.data && Date.now() - Vb.at < Vq && !Vw(Vb.data);
        console.info("[nexus-pro][account] open", {
          hasUsable: Ve,
          hasCache: !!Vb.data,
          cacheAge: Vb.data ? Date.now() - Vb.at : null,
          licenseKey: !!VT(),
        });
        if (Ve) {
          try {
            Vs(Vh, Vb.data);
          } catch (Vp) {
            console.error("[nexus-pro][account] renderCard(cache) threw:", Vp);
            Vx(Vh, "Erro ao renderizar cache: " + (Vp && Vp.message));
          }
          VA();
        } else {
          Vt(Vh);
          VA();
        }
        const VW = Ve && Date.now() - Vb.at < VI;
        if (VW) {
          console.info("[nexus-pro][account] using fresh cache, no refetch");
          return;
        }
        console.info("[nexus-pro][account] fetching…");
        VG()
          .then((VZ) => {
            console.info("[nexus-pro][account] loadAccount resolved", {
              ok: VZ && VZ.ok,
              error: VZ && VZ.error,
              popOpen: Vh.classList.contains("open"),
            });
            if (!Vh.classList.contains("open")) {
              return;
            }
            if (VZ.ok) {
              try {
                Vs(Vh, VZ.data);
              } catch (VC) {
                console.error("[nexus-pro][account] renderCard(fresh) threw:", VC);
                Vx(Vh, "Erro ao renderizar: " + (VC && VC.message));
              }
            } else if (!Ve) {
              Vx(Vh, VZ.error);
            }
            if (!Ve) {
              VA();
            }
          })
          .catch((VZ) => {
            console.error("[nexus-pro][account] loadAccount promise rejected:", VZ);
            if (Vh.classList.contains("open") && !Ve) {
              Vx(Vh, "Falha: " + (VZ && VZ.message));
            }
          });
      }
      function Vt(Vh) {
        Vh.innerHTML =
          '<div class="nxa-title">' +
          VR(L("acc_title")) +
          '</div><div class="nxa-skel" style="width:60%"></div><div class="nxa-skel" style="width:90%"></div><div class="nxa-skel" style="width:75%"></div><div class="nxa-skel" style="width:85%"></div>';
      }
      function Vx(Vh, Vf) {
        Vh.innerHTML =
          '<div class="nxa-title">' +
          VR(L("acc_title")) +
          '</div><div class="nxa-msg">' +
          VR(Vf || L("acc_load_error")) +
          '</div><div class="nxa-actions"><button type="button" class="nxa-btn" data-nxa-retry>' +
          VR(L("acc_retry")) +
          '</button><button type="button" class="nxa-btn danger" data-nxa-logout>' +
          VR(L("acc_exit")) +
          "</button></div>";
        Vg(Vh);
      }
      function Vc(Vh) {
        Vh.innerHTML =
          '<div class="nxa-title">' +
          VR(L("acc_title")) +
          '</div><div class="nxa-msg">' +
          VR(L("acc_no_license")) +
          "</div>";
      }
      function Vs(Vh, Vf) {
        const Ve = Vj();
        const VW = (Vf.tipo || Vf.plan || "Plano").toString().toUpperCase();
        const Vp = Vf.valida === true || Vf.valida === "true";
        const VZ = VB(Vf.expires_at);
        const VC = Number(Vf.command_count || 0);
        const Vd = Number(Vf.credit_limit);
        const Vv = Number.isFinite(Vd) && Vd > 0;
        const n0 = Vv ? Math.min(100, Math.round((VC / Vd) * 100)) : 0;
        let n1 = 0;
        try {
          if (Vf.expires_at) {
            const nu = new Date(Vf.expires_at).getTime();
            const nE = Vf.activated_at ? new Date(Vf.activated_at).getTime() : nu - 2592000000;
            const nN = Date.now();
            const nK = Math.max(1, nu - nE);
            const nk = Math.max(0, nu - nN);
            n1 = Math.min(100, Math.max(0, Math.round((nk / nK) * 100)));
          } else if (Vp) {
            n1 = 100;
          }
        } catch (nI) {}
        const n2 = (VC * 2).toFixed(2).replace(".", ",");
        const n3 = Vp
          ? '<span class="nxa-status ok">● ' + VR(L("acc_status_active")) + "</span>"
          : '<span class="nxa-status bad">● ' +
            VR(Vf.motivo || L("acc_status_inactive")) +
            "</span>";
        const n4 = (nq, nb) => {
          if (!nq || !nb) {
            return nq;
          }
          if (!/^https?:/i.test(nq)) {
            return nq;
          }
          try {
            const nm = new URL(nq);
            if (!nm.searchParams.get("key")) {
              nm.searchParams.set("key", nb);
            }
            return nm.toString();
          } catch (nl) {
            const nF = nq.includes("?") ? "&" : "?";
            return nq + nF + "key=" + encodeURIComponent(nb);
          }
        };
        const n5 = (nq) => {
          nq = nq && String(nq).trim();
          if (!nq) {
            return null;
          }
          if (/^(https?:|mailto:|tel:|whatsapp:|tg:)/i.test(nq)) {
            return nq;
          }
          if (nq.startsWith("//")) {
            return "https:" + nq;
          }
          if (nq.startsWith("/")) {
            return "https://guardstone-admin.lovable.app" + nq;
          }
          const nb = nq.indexOf("/");
          const nm = nb === -1 ? nq : nq.slice(0, nb);
          if (nm.includes(".")) {
            return "https://" + nq;
          }
          return "https://guardstone-admin.lovable.app/" + nq;
        };
        const n6 = "https://guardstone-admin.lovable.app/checkout?plan=timed_15d";
        const n7 = yS(Vf) || yS(Ve);
        if (n7) {
          yT();
        }
        let n8 = n7
          ? n6
          : n5(Ve.renewal_url || (typeof window !== "undefined" && window.__ext_renewal_url) || n6);
        try {
          if (n8 && /^https?:/i.test(n8)) {
            const nq = new URL(n8);
            if (nq.hostname.endsWith("nexxus-pro.online") && !nq.searchParams.get("plan")) {
              nq.searchParams.set("plan", "timed_15d");
              n8 = nq.toString();
            }
          }
        } catch (nb) {}
        try {
          const nm = VT();
          if (n8 && nm) {
            n8 = n4(n8, String(nm).trim());
          }
        } catch (nl) {}
        const n9 = n7 ? "" : Ve.support_whatsapp || "";
        const ny = n9 ? "https://wa.me/" + String(n9).replace(/[^0-9]/g, "") : "";
        const nP = [];
        if (n8) {
          nP.push(
            '<a class="nxa-btn primary" href="' +
              VR(n8) +
              '" target="_blank" rel="noopener">' +
              VR(L("acc_renew")) +
              "</a>",
          );
        }
        if (ny) {
          nP.push(
            '<a class="nxa-btn" href="' +
              VR(ny) +
              '" target="_blank" rel="noopener">' +
              VR(L("acc_support")) +
              "</a>",
          );
        }
        nP.push(
          '<button type="button" class="nxa-btn danger" data-nxa-logout>' +
            VR(L("acc_logout")) +
            "</button>",
        );
        const nO =
          '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
        const nV =
          '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
        const nn =
          '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>';
        const nH = Vf.expires_at ? "time" : Vv ? "credit" : Vp ? "lifetime" : "unknown";
        const nM =
          nH === "time"
            ? '<div class="nxa-timed"><div class="nxa-timed-head"><span class="nxa-timed-label">' +
              nO +
              VR(L("acc_time_left")) +
              '</span><strong class="nxa-timed-value ' +
              (VZ.tone === "bad" ? "bad" : "") +
              '">' +
              VR(VZ.text) +
              '</strong></div><div class="nxa-timed-bar"><div class="nxa-timed-fill" style="width:' +
              n1 +
              '%"></div></div><div class="nxa-timed-expiry">' +
              VR(L("acc_expires_in")) +
              " <strong>" +
              VR(Vz(Vf.expires_at)) +
              "</strong></div></div>"
            : nH === "lifetime"
              ? '<div class="nxa-timed nxa-timed-lifetime"><div class="nxa-timed-head"><span class="nxa-timed-label">' +
                nO +
                VR(L("acc_license")) +
                '</span><strong class="nxa-timed-value">' +
                VR(L("acc_lifetime")) +
                "</strong></div></div>"
              : "";
        const nr =
          '<div class="nxa-stats"><div class="nxa-stat"><div class="nxa-stat-label cmd">' +
          nV +
          "<span>" +
          VR(L("acc_commands")) +
          '</span></div><div class="nxa-stat-value">' +
          VC.toLocaleString(r() === "en" ? "en-US" : "pt-BR") +
          '</div></div><div class="nxa-stat-divider"></div><div class="nxa-stat"><div class="nxa-stat-label save">' +
          nn +
          "<span>" +
          VR(L("acc_savings")) +
          '</span></div><div class="nxa-stat-value save"><span class="nxa-stat-currency">R$</span>' +
          n2 +
          "</div></div></div>";
        const nL =
          nH === "credit"
            ? '<div class="nxa-credit"><div class="nxa-credit-head"><span>' +
              VR(L("acc_credits")) +
              "</span><strong>" +
              VC +
              '<span class="nxa-credit-total">/' +
              Vd +
              '</span></strong></div><div class="nxa-credit-bar"><div class="nxa-credit-fill" style="width:' +
              n0 +
              '%"></div></div></div>'
            : "";
        const nY = Vf.activated_at
          ? '<div class="nxa-meta"><span class="nxa-meta-label">' +
            VR(L("acc_activated_at")) +
            '</span><span class="nxa-meta-value">' +
            VR(Vz(Vf.activated_at)) +
            "</span></div>"
          : "";
        const ni =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z"/></svg>';
        Vh.innerHTML =
          '<div class="nxa-title"><span>' +
          VR(L("acc_title")) +
          "</span>" +
          n3 +
          '</div><div class="nxa-usercard"><div class="nxa-header"><div class="nxa-plan-info"><span class="nxa-plan-label">' +
          VR(L("acc_plan_current")) +
          '</span><span class="nxa-plan-badge">' +
          VR(VW) +
          '</span></div><div class="nxa-plan-icon">' +
          ni +
          "</div></div>" +
          nM +
          nL +
          nr +
          nY +
          '<div class="nxa-actions">' +
          nP.join("") +
          "</div></div>";
        Vg(Vh);
      }
      function Vg(Vh) {
        const Vf = Vh.querySelector("[data-nxa-retry]");
        if (Vf) {
          Vf.addEventListener("click", () => {
            Vb = {
              at: 0,
              data: null,
            };
            try {
              sessionStorage.removeItem(Vk);
            } catch (n1) {}
            Vt(Vh);
            VA();
            VG().then((n2) => {
              if (n2.ok) {
                Vs(Vh, n2.data);
              } else {
                Vx(Vh, n2.error);
              }
            });
          });
        }
        const Ve = Vh.querySelector("[data-nxa-logout]");
        if (Ve) {
          Ve.addEventListener("click", () => {
            if (!confirm(L("acc_logout_confirm"))) {
              return;
            }
            try {
              const n1 = [
                "lovable_pro_license",
                "lovable_pro_session_id",
                "lovable_pro_session_token",
                "lovable_pro_soft_lock_reason",
                "ext_branding",
                "ext_custom_logo",
                "nexus_pro_fingerprint",
                "nexus_monitor_enabled",
              ];
              n1.forEach((n2) => {
                try {
                  localStorage.removeItem(n2);
                } catch (n3) {}
              });
              try {
                sessionStorage.removeItem("lovable_pro_session_id");
              } catch (n2) {}
              try {
                sessionStorage.removeItem(Vk);
              } catch (n3) {}
            } catch (n4) {}
            location.reload();
          });
        }
        const VW = "nexus_pro_sound_enabled";
        const Vp = "nexus_pro_theme_pref";
        const VZ = "nexus_pro_card_collapsed";
        const VC = Vh.querySelector('[data-nxa-hdr="sound"]');
        if (VC) {
          const n1 = (function () {
            try {
              return localStorage.getItem(VW) !== "0";
            } catch (n3) {
              return true;
            }
          })();
          const n2 = (n3) => {
            VC.setAttribute("aria-pressed", n3 ? "true" : "false");
            VC.setAttribute("data-active", n3 ? "true" : "false");
            VC.innerHTML = n3 ? PZ : PC;
            VC.title = n3 ? "Sons: ativados" : "Sons: desativados";
          };
          n2(n1);
          VC.addEventListener("click", (n3) => {
            n3.stopPropagation();
            const n4 = VC.getAttribute("aria-pressed") === "true";
            const n5 = !n4;
            try {
              localStorage.setItem(VW, n5 ? "1" : "0");
            } catch (n6) {}
            window.__NEXUS_SOUND_ENABLED__ = n5;
            n2(n5);
            O3({
              type: "info",
              message: n5 ? "Sons ativados" : "Sons desativados",
              duration: 1600,
            });
          });
          window.__NEXUS_SOUND_ENABLED__ = n1;
        }
        const Vd = Vh.querySelector('[data-nxa-hdr="theme"]');
        if (Vd) {
          const n3 = () => document.documentElement.classList.contains("dark");
          const n4 = () => {
            const n5 = n3();
            Vd.innerHTML = n5 ? Pv : Pd;
            Vd.title = n5 ? "Mudar para tema claro" : "Mudar para tema escuro";
          };
          n4();
          Vd.addEventListener("click", (n5) => {
            n5.stopPropagation();
            const n6 = n3();
            const n7 = !n6;
            try {
              document.documentElement.classList.toggle("dark", n7);
              localStorage.setItem(Vp, n7 ? "dark" : "light");
            } catch (n8) {}
            n4();
            O3({
              type: "info",
              message: "Tema " + (n7 ? "escuro" : "claro") + " ativado",
              duration: 1600,
            });
          });
        }
        const Vv = Vh.querySelector('[data-nxa-hdr="toggle"]');
        if (Vv) {
          const n5 = (n7) => {
            Vh.classList.toggle("nxa-collapsed", n7);
            Vv.innerHTML = n7 ? Px : Pc;
            Vv.title = n7 ? "Expandir card" : "Recolher card";
          };
          const n6 = (function () {
            try {
              return localStorage.getItem(VZ) === "1";
            } catch (n7) {
              return false;
            }
          })();
          n5(n6);
          Vv.addEventListener("click", (n7) => {
            n7.stopPropagation();
            const n8 = !Vh.classList.contains("nxa-collapsed");
            try {
              localStorage.setItem(VZ, n8 ? "1" : "0");
            } catch (n9) {}
            n5(n8);
          });
        }
        const n0 = Vh.querySelector('[data-nxa-hdr="logout"]');
        if (n0 && Ve) {
          n0.addEventListener("click", (n7) => {
            n7.stopPropagation();
            Ve.click();
          });
        }
      }
      async function VG(Vh) {
        const Vf = VT();
        if (!Vf) {
          return {
            ok: false,
            error: "Nenhuma licença encontrada.",
          };
        }
        const Ve = Vb.data && Date.now() - Vb.at < VI && !Vw(Vb.data);
        if (!Vh && Ve) {
          return {
            ok: true,
            data: Vb.data,
          };
        }
        if (Vm) {
          return Vm;
        }
        const VW = window.__NEXUS_SUPABASE_URL__ || "https://gulnmfrsbaxbtnuahdkk.supabase.co";
        const Vp = window.__NEXUS_PRO_VERSION__ || "1.0";
        const VZ = VS();
        const VC = new AbortController();
        const Vd = setTimeout(() => VC.abort(), 8000);
        Vm = (async () => {
          try {
            const Vv = await window.fetch(VW + "/functions/v1/fn-vl04", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "x-license-key": Vf,
                "x-ext-version": Vp,
                "x-client-fingerprint": VZ,
              },
              body: JSON.stringify({
                session_id: null,
                fingerprint: VZ,
                include_templates: false,
              }),
              signal: VC.signal,
            });
            const n0 = await Vv.json().catch(() => null);
            if (!Vv.ok && Vv.status !== 403 && Vv.status !== 426) {
              return {
                ok: false,
                error: "Falha ao carregar (HTTP " + Vv.status + ").",
              };
            }
            if (!n0) {
              return {
                ok: false,
                error: "Resposta inválida do servidor.",
              };
            }
            Pw(n0);
            Vb = {
              at: Date.now(),
              data: n0,
            };
            VF();
            try {
              if (typeof OL === "function") {
                OL();
              }
            } catch (n1) {}
            return {
              ok: true,
              data: n0,
            };
          } catch (n2) {
            console.warn("[nexus-pro][account] fetch failed:", n2 && n2.message);
            return {
              ok: false,
              error: n2 && n2.name === "AbortError" ? "Tempo esgotado." : "Erro de conexão.",
            };
          } finally {
            clearTimeout(Vd);
            Vm = null;
          }
        })();
        return Vm;
      }
      function VJ() {
        Vb = {
          at: 0,
          data: null,
        };
        try {
          sessionStorage.removeItem(Vk);
        } catch (Vh) {}
        VG(true).then((Vf) => {
          if (!Vf.ok) {
            return;
          }
          const Ve = document.getElementById(VN);
          if (Ve && Ve.classList.contains("open")) {
            Vs(Ve, Vf.data);
            VA();
          }
        });
      }
      window.addEventListener(
        "storage",
        (Vh) => {
          if (Vh && Vh.key === "nexus_pro_license_renewed_at") {
            VJ();
          }
        },
        {
          signal: E,
        },
      );
      window.addEventListener("nexus-pro:license-renewed", () => VJ(), {
        signal: E,
      });
      try {
        window.__nexus_refreshLicense = VJ;
      } catch (Vh) {}
      i(() => {
        try {
          if (!VT()) {
            return;
          }
          if (!Vb.data) {
            return;
          }
          if (Vw(Vb.data)) {
            VJ();
          }
        } catch (Vf) {}
      }, 60000);
      const Vo = OJ.querySelector("[data-nx-account]");
      if (Vo) {
        Vo.addEventListener("click", (Vf) => {
          Vf.stopPropagation();
          const Ve = document.getElementById(VN);
          if (Ve && Ve.classList.contains("open")) {
            VQ();
          } else if (!VT()) {
            const VW = VU();
            VW.classList.add("open");
            Vo.setAttribute("aria-expanded", "true");
            Vc(VW);
            VA();
          } else {
            VD();
          }
        });
      }
      window.addEventListener(
        "resize",
        () => {
          const Vf = document.getElementById(VN);
          if (Vf && Vf.classList.contains("open")) {
            VA();
          }
        },
        {
          passive: true,
        },
      );
      function VX() {
        if (Vl) {
          return;
        }
        Vl = true;
        const Vf = () => {
          if (!VT()) {
            return;
          }
          const Ve = Vb.data && Date.now() - Vb.at < VI;
          if (Ve) {
            return;
          }
          VG().catch(() => {});
        };
        try {
          if (typeof window.requestIdleCallback === "function") {
            window.requestIdleCallback(Vf, {
              timeout: 2500,
            });
          } else {
            setTimeout(Vf, 800);
          }
        } catch (Ve) {
          setTimeout(Vf, 800);
        }
      }
      VX();
      if (Vo) {
        const Vf = () => {
          if (!VT()) {
            return;
          }
          const Ve = Vb.data && Date.now() - Vb.at < VI;
          if (Ve || Vm) {
            return;
          }
          VG().catch(() => {});
        };
        Vo.addEventListener("mouseenter", Vf, {
          passive: true,
        });
        Vo.addEventListener("focus", Vf, {
          passive: true,
        });
      }
    })();
    window.addEventListener("storage", (VN) => {
      if (!VN) {
        return;
      }
      if (VN.key === "ext_branding" || VN.key === "ext_custom_logo") {
        const VK = PT();
        if (OX.src !== VK) {
          OX.src = VK;
        }
      }
      if (VN.key === "nexus_monitor_enabled") {
        OW();
      }
      if (VN.key === "__NEXUS_PRO_VERSION__") {
        Op();
      }
    });
    (function VN() {
      let VK = false;
      let Vk = false;
      let VI = 0;
      let Vq = 0;
      let Vb = 0;
      let Vm = 0;
      function Vl(Vz) {
        if (Oa !== "expanded") {
          return;
        }
        if (
          Vz.target &&
          Vz.target.closest(
            "[data-nx-monitor],[data-nx-logo],[data-nx-toggle-mode],[data-nx-account],[data-nx-action]",
          )
        ) {
          return;
        }
        const VB = Vz.touches ? Vz.touches[0] : Vz;
        VK = true;
        Vk = false;
        OJ.__nxDragging = true;
        OJ.classList.add("nx-dragging");
        VI = VB.clientX;
        Vq = VB.clientY;
        const Vw = OJ.getBoundingClientRect();
        Vb = Vw.left;
        Vm = Vw.top;
        if (Vz.cancelable) {
          Vz.preventDefault();
        }
      }
      function VF(Vz) {
        if (!VK) {
          return;
        }
        const VB = Vz.touches ? Vz.touches[0] : Vz;
        const Vw = VB.clientX - VI;
        const VU = VB.clientY - Vq;
        if (Math.abs(Vw) + Math.abs(VU) > 4) {
          Vk = true;
        }
        const VA = OJ.offsetWidth;
        const VQ = OJ.offsetHeight;
        const VD = Math.max(8, Math.min(window.innerWidth - VA - 8, Vb + Vw));
        const Vt = Math.max(8, Math.min(window.innerHeight - VQ - 8, Vm + VU));
        OJ.style.setProperty("left", Math.round(VD) + "px", "important");
        OJ.style.setProperty("top", Math.round(Vt) + "px", "important");
        OJ.style.setProperty("right", "auto", "important");
        OJ.style.setProperty("bottom", "auto", "important");
        OJ.style.transform = "none";
        if (Vz.cancelable) {
          Vz.preventDefault();
        }
      }
      function VS() {
        if (!VK) {
          return;
        }
        VK = false;
        OJ.__nxDragging = false;
        OJ.classList.remove("nx-dragging");
        if (Vk) {
          OJ.__nxJustDragged = true;
          setTimeout(() => {
            OJ.__nxJustDragged = false;
          }, 250);
          try {
            localStorage.setItem(
              PI,
              JSON.stringify({
                x: parseInt(OJ.style.left, 10) || 0,
                y: parseInt(OJ.style.top, 10) || 0,
              }),
            );
          } catch (Vz) {}
        }
      }
      const VT = new AbortController();
      const Vj = {
        signal: VT.signal,
      };
      const VR = {
        signal: VT.signal,
        passive: false,
      };
      OJ.addEventListener("mousedown", Vl, Vj);
      OJ.addEventListener("touchstart", Vl, VR);
      window.addEventListener("mousemove", VF, Vj);
      window.addEventListener("touchmove", VF, VR);
      window.addEventListener("mouseup", VS, Vj);
      window.addEventListener("touchend", VS, Vj);
      window.addEventListener("touchcancel", VS, Vj);
      try {
        window.addEventListener(
          "pagehide",
          () => {
            try {
              VT.abort();
            } catch (Vz) {}
          },
          {
            once: true,
          },
        );
      } catch (Vz) {}
    })();
    (document.body || document.documentElement).appendChild(OJ);
    Oe();
    OW();
    Op();
    try {
      OL();
    } catch (VK) {}
    let VO = false;
    function VV() {
      if (VO || OJ.__nxDragging) {
        return;
      }
      VO = true;
      requestAnimationFrame(() => {
        VO = false;
        try {
          Of();
        } catch (Vk) {}
      });
    }
    window.addEventListener("resize", VV, {
      passive: true,
    });
    i(() => {
      if (Oa !== "expanded") {
        VV();
      }
    }, 2000);
  }
  function Ou() {
    if (document.getElementById(Pk)) {
      return;
    }
    if (yM) {
      return;
    }
    yM = true;
    const OJ = Date.now();
    let Oo = false;
    let OX = null;
    let Oa = null;
    let Oh = null;
    const Of = () => {
      yM = false;
      try {
        if (OX) {
          OX.disconnect();
        }
      } catch (OZ) {}
      try {
        window.removeEventListener("ext:branding-updated", OW);
      } catch (OC) {}
      try {
        window.removeEventListener(yy, OW);
      } catch (Od) {}
      try {
        window.removeEventListener(yP, OW);
      } catch (Ov) {}
      if (Oa) {
        clearTimeout(Oa);
      }
      if (Oh) {
        clearTimeout(Oh);
      }
    };
    const Oe = (OZ) => {
      if (Oo) {
        return;
      }
      if (!OZ && !yN(OJ)) {
        return;
      }
      Oo = true;
      Of();
      try {
        Oi();
      } catch (OC) {}
    };
    function OW() {
      if (Oo) {
        return;
      }
      if (document.getElementById(y4)) {
        yH = true;
        return;
      }
      Oe(false);
    }
    try {
      OX = new MutationObserver(OW);
      OX.observe(document.documentElement, {
        childList: true,
        subtree: true,
      });
    } catch (OZ) {}
    try {
      window.addEventListener("ext:branding-updated", OW);
    } catch (OC) {}
    try {
      window.addEventListener(yy, OW);
    } catch (Od) {}
    try {
      window.addEventListener(yP, OW);
    } catch (Ov) {}
    const Op = () => {
      if (Oo) {
        return;
      }
      OW();
      Oa = setTimeout(Op, 120);
    };
    Op();
    Oh = setTimeout(() => {
      if (Oo) {
        return;
      }
      if (document.getElementById(y4)) {
        return;
      }
      yu("rail-hard-timeout");
      yH = true;
      Oe(true);
    }, y9);
  }
  if (document.body) {
    Ou();
  } else {
    document.addEventListener("DOMContentLoaded", Ou, {
      once: true,
    });
  }
  let OE = 0;
  const ON = setInterval(() => {
    OE++;
    if (!yN(yO)) {
      if (OE >= 20) {
        clearInterval(ON);
      }
      return;
    }
    const OJ = PN.some((OX) => document.getElementById(OX));
    const Oo = !!document.getElementById(Pk);
    if (OJ || !Oo) {
      try {
        Ou();
      } catch (OX) {}
    }
    if (OE >= 20) {
      clearInterval(ON);
    }
  }, 500);
  (function OJ() {
    if (window.__nexus_pro_rewrite_btn_installed) {
      return;
    }
    window.__nexus_pro_rewrite_btn_installed = true;
    const Oo = "ext-native-rewrite-btn";
    const OX = "ext-native-rewrite-style";
    const Oa = (window.__NEXUS_SUPABASE_URL__ || K) + "/functions/v1/rewrite-prompt";
    const Oh = 20;
    const Of =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72Z"/><path d="m14 7 3 3"/><path d="M5 6v4"/><path d="M19 14v4"/><path d="M10 2v2"/><path d="M7 8H3"/><path d="M21 16h-4"/><path d="M11 3H9"/></svg>';
    const Oe =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-6.2-8.55"/></svg>';
    if (!document.getElementById(OX)) {
      const V6 = document.createElement("style");
      V6.id = OX;
      V6.textContent =
        "\n        #" +
        Oo +
        '{\n          --nx-h:32px;--nx-radius:9999px;\n          --nx-fg:var(--fg-primary,#0f172a);\n          --nx-fg-muted:var(--fg-secondary,#64748b);\n          --nx-surface:rgba(255,255,255,0.55);\n          --nx-border:rgba(15,23,42,0.10);\n          --nx-ring:rgba(124,58,237,0.40);\n          --nx-shadow:0 1px 0 rgba(255,255,255,.6) inset,0 1px 2px rgba(15,23,42,.06);\n          display:inline-flex;align-items:center;justify-content:center;gap:7px;\n          height:var(--nx-h);min-width:var(--nx-h);padding:0 13px;\n          border:1px solid var(--nx-border);border-radius:var(--nx-radius);\n          background:var(--nx-surface);color:var(--nx-fg);\n          backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);\n          font:600 12px/1 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;\n          letter-spacing:.01em;white-space:nowrap;cursor:pointer;outline:none;\n          box-shadow:var(--nx-shadow);opacity:.55;margin-left:6px;box-sizing:border-box;\n          transition:opacity .2s ease,background .18s ease,border-color .18s ease,box-shadow .25s ease,transform .12s ease,color .18s ease;\n        }\n        html.dark #' +
        Oo +
        "{\n          --nx-fg:#fafafa;--nx-fg-muted:rgba(255,255,255,.55);\n          --nx-surface:rgba(255,255,255,0.04);--nx-border:rgba(255,255,255,0.10);\n          --nx-shadow:0 1px 0 rgba(255,255,255,.06) inset,0 1px 2px rgba(0,0,0,.4);\n        }\n        #" +
        Oo +
        ".has-text{\n          opacity:1;\n          background:linear-gradient(135deg,rgba(168,85,247,.10),rgba(236,72,153,.08));\n          border-color:rgba(168,85,247,.35);\n        }\n        #" +
        Oo +
        ".has-text:hover{\n          background:linear-gradient(135deg,rgba(168,85,247,.18),rgba(236,72,153,.14));\n          border-color:rgba(168,85,247,.55);\n          box-shadow:var(--nx-shadow),0 4px 14px -4px rgba(168,85,247,.45);\n          transform:translateY(-.5px);\n        }\n        #" +
        Oo +
        ".has-text:active{transform:translateY(.5px);}\n        #" +
        Oo +
        ":focus-visible{box-shadow:var(--nx-shadow),0 0 0 3px var(--nx-ring);}\n        #" +
        Oo +
        " svg{width:14px;height:14px;flex:none;color:#a855f7;filter:drop-shadow(0 0 4px rgba(168,85,247,.45));}\n        #" +
        Oo +
        ":not(.has-text) svg{color:var(--nx-fg-muted);filter:none;}\n        #" +
        Oo +
        ".loading{pointer-events:none;opacity:.85;}\n        #" +
        Oo +
        ".loading svg{animation:nxRwSpin .9s linear infinite !important;color:#a855f7 !important;transform-origin:50% 50%;}\n        @keyframes nxRwSpin{from{transform:rotate(0)}to{transform:rotate(360deg)}}\n        #" +
        Oo +
        ".flash-ok{border-color:#10b981 !important;box-shadow:var(--nx-shadow),0 0 0 3px rgba(16,185,129,.22);}\n        #" +
        Oo +
        ".flash-ok svg{color:#10b981 !important;}\n        #" +
        Oo +
        ".flash-err{border-color:#ef4444 !important;box-shadow:var(--nx-shadow),0 0 0 3px rgba(239,68,68,.22);animation:nxRwShake .35s;}\n        #" +
        Oo +
        ".flash-err svg{color:#ef4444 !important;}\n        @keyframes nxRwShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}\n      ";
      document.head.appendChild(V6);
    }
    function OW() {
      const V7 =
        document.querySelector("form#chat-input") ||
        document.querySelector("form[data-chat-input]");
      if (!V7) {
        return null;
      }
      return (
        V7.querySelector('[contenteditable="true"].ProseMirror') ||
        V7.querySelector('[contenteditable="true"]') ||
        V7.querySelector("textarea")
      );
    }
    function Op() {
      const V7 =
        document.querySelector("form#chat-input") ||
        document.querySelector("form[data-chat-input]");
      if (!V7) {
        return null;
      }
      const V8 =
        V7.querySelector("#chatinput-send-message-button") ||
        V7.querySelector('button[type="submit"]');
      if (V8 && V8.parentElement) {
        return V8.parentElement;
      }
      const V9 = V7.querySelector('[data-testid="chat-input-action-menu-trigger"]');
      if (V9 && V9.parentElement) {
        return V9.parentElement;
      }
      return V7;
    }
    function OZ(V7) {
      if (!V7) {
        return "";
      }
      if (V7.tagName === "TEXTAREA") {
        return V7.value || "";
      }
      return (V7.innerText || V7.textContent || "").trim();
    }
    function OC(V7, V8) {
      if (!V7) {
        return;
      }
      if (V7.tagName === "TEXTAREA") {
        try {
          const V9 = Object.getOwnPropertyDescriptor(
            window.HTMLTextAreaElement.prototype,
            "value",
          ).set;
          V9.call(V7, V8);
        } catch (Vy) {
          V7.value = V8;
        }
        V7.dispatchEvent(
          new Event("input", {
            bubbles: true,
          }),
        );
        return;
      }
      try {
        V7.focus();
        const VP = window.getSelection();
        const VO = document.createRange();
        VO.selectNodeContents(V7);
        VP.removeAllRanges();
        VP.addRange(VO);
        if (!document.execCommand("insertText", false, V8)) {
          V7.innerHTML =
            "<p>" + V8.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\n/g, "<br>") + "</p>";
          V7.dispatchEvent(
            new InputEvent("input", {
              inputType: "insertText",
              data: V8,
              bubbles: true,
            }),
          );
        }
        const VV = document.createRange();
        VV.selectNodeContents(V7);
        VV.collapse(false);
        VP.removeAllRanges();
        VP.addRange(VV);
      } catch (Vn) {
        m("setEditorText falhou:", Vn);
      }
    }
    let Od = null;
    let Ov = null;
    function V0() {
      if (!Od || !Ov) {
        return;
      }
      const V7 = OZ(Ov).trim().length;
      const V8 = V7 >= Oh;
      Od.classList.toggle("has-text", V8);
      Od.setAttribute("aria-disabled", V8 ? "false" : "true");
      Od.setAttribute(
        "aria-label",
        V8
          ? "Reescrever prompt com IA"
          : "Digite pelo menos " + Oh + " caracteres para reescrever (" + V7 + "/" + Oh + ")",
      );
    }
    function V1(V7, V8) {
      if (!V7) {
        return;
      }
      V7.classList.add("flash-err");
      setTimeout(() => V7.classList.remove("flash-err"), 900);
      try {
        m("rewrite abort:", V8);
      } catch (V9) {}
    }
    async function V2(V7) {
      const V8 = OW();
      if (!V8) {
        V1(V7, "no-editor");
        return;
      }
      const V9 = OZ(V8).trim();
      if (V9.length < Oh) {
        V1(V7, "min-chars");
        return;
      }
      const Vy = window.__NEXUS_LICENSE_KEY__ || "";
      if (!Vy) {
        V1(V7, "no-license");
        return;
      }
      V7.classList.add("loading");
      V7.innerHTML = Oe + "<span>Reescrevendo…</span>";
      try {
        const VP = await fetch(Oa, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            "x-license-key": Vy,
            "x-ext-version":
              (window.__NEXUS_PRO_CORE__ && window.__NEXUS_PRO_CORE__.version) || "core-1.0",
          },
          body: JSON.stringify({
            text: V9,
            session_id: null,
          }),
        });
        const VO = await VP.json().catch(() => ({}));
        if (VP.ok && VO.success !== false && VO.rewritten_text) {
          OC(V8, VO.rewritten_text);
          V7.classList.add("flash-ok");
          setTimeout(() => V7.classList.remove("flash-ok"), 900);
        } else {
          V1(V7, VO?.error || "http-" + VP.status);
        }
      } catch (VV) {
        V1(V7, (VV && (VV.message || String(VV))) || "network");
      } finally {
        V7.classList.remove("loading");
        V7.innerHTML = Of + "<span>Reescrever</span>";
        V0();
      }
    }
    function V3() {
      const V7 = OW();
      if (!V7) {
        return;
      }
      const V8 = Op();
      if (!V8) {
        return;
      }
      let V9 = document.getElementById(Oo);
      if (!V9) {
        V9 = document.createElement("button");
        V9.type = "button";
        V9.id = Oo;
        V9.setAttribute("aria-label", "Reescrever prompt com IA");
        V9.innerHTML = Of + "<span>Reescrever</span>";
        V9.addEventListener("click", (VP) => {
          VP.preventDefault();
          VP.stopPropagation();
          V2(V9);
        });
      }
      const Vy =
        V8.querySelector("#chatinput-send-message-button") ||
        V8.querySelector('button[type="submit"]');
      if (Vy && Vy.parentElement === V8) {
        if (V9.nextSibling !== Vy) {
          V8.insertBefore(V9, Vy);
        }
      } else if (V9.parentNode !== V8) {
        V8.appendChild(V9);
      }
      Od = V9;
      Ov = V7;
      if (!V7.__nxRwBound) {
        V7.__nxRwBound = true;
        const VP = () => V0();
        V7.addEventListener("input", VP);
        V7.addEventListener("keyup", VP);
        V7.addEventListener("focus", VP);
        V7.addEventListener("blur", () => setTimeout(VP, 50));
      }
      V0();
    }
    try {
      let V7 = false;
      const V8 =
        'form#chat-input, #chatinput-send-message-button, [contenteditable="true"], textarea';
      const V9 = (VO) => {
        try {
          for (const VV of VO || []) {
            if (VV.type !== "childList") {
              continue;
            }
            for (const Vn of Array.from(VV.addedNodes || []).slice(0, 20)) {
              if (!Vn || Vn.nodeType !== 1) {
                continue;
              }
              if (Vn.matches?.(V8) || Vn.querySelector?.(V8)) {
                return true;
              }
            }
          }
        } catch (VH) {
          return true;
        }
        return false;
      };
      const Vy = () => {
        if (V7) {
          return;
        }
        V7 = true;
        requestAnimationFrame(() => {
          V7 = false;
          try {
            V3();
          } catch (VO) {}
        });
      };
      const VP = new MutationObserver((VO) => {
        if (V9(VO)) {
          Vy();
        }
      });
      if (document.body) {
        VP.observe(document.body, {
          childList: true,
          subtree: true,
        });
      } else {
        document.addEventListener(
          "DOMContentLoaded",
          () =>
            VP.observe(document.body, {
              childList: true,
              subtree: true,
            }),
          {
            once: true,
          },
        );
      }
    } catch (VO) {}
    let V4 = 0;
    const V5 = setInterval(() => {
      try {
        V3();
      } catch (VV) {}
      if (++V4 > 30) {
        clearInterval(V5);
      }
    }, 500);
    if (document.body) {
      V3();
    } else {
      document.addEventListener("DOMContentLoaded", V3, {
        once: true,
      });
    }
  })();
  (function Oo() {
    var OX = "(max-width: 1023.98px)";
    var Oa = "nx-mobile-rail-handle";
    var Oh = "nx-mobile-rail-backdrop";
    var Of = "nx-mobile-edge-handle";
    var Oe = ["nx-compact", "nx-expanded", "nx-collapsed"];
    var OW =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>';
    var Op = null;
    try {
      Op = window.matchMedia(OX);
    } catch (VO) {}
    var OZ = false;
    var OC = null;
    var Od = false;
    function Ov() {
      if (Op) {
        return Op.matches;
      } else {
        return window.innerWidth < 1024;
      }
    }
    function V0() {
      return document.getElementById("nexus-pro-monitor-widget-v2");
    }
    function V1(VV) {
      for (var Vn = 0; Vn < Oe.length; Vn++) {
        if (VV.classList.contains(Oe[Vn])) {
          return true;
        }
      }
      return false;
    }
    function V2() {
      var VV = document.getElementById(Oa);
      if (VV && VV.parentNode) {
        VV.parentNode.removeChild(VV);
      }
      var Vn = document.getElementById(Oh);
      if (Vn && Vn.parentNode) {
        Vn.parentNode.removeChild(Vn);
      }
    }
    function V3() {
      var VV = document.getElementById(Of);
      if (!VV) {
        VV = document.createElement("button");
        VV.id = Of;
        VV.type = "button";
        VV.setAttribute("aria-label", "Abrir Nexus PRO");
        VV.innerHTML = OW;
        VV.addEventListener("click", function (Vn) {
          Vn.preventDefault();
          Vn.stopPropagation();
          var VH = V0();
          if (!VH) {
            return;
          }
          V5(function () {
            VH.classList.remove("nx-collapsed");
            VH.classList.add("nx-compact");
          });
          V4();
        });
        document.body.appendChild(VV);
      }
      return VV;
    }
    function V4() {
      var VV = V3();
      var Vn = V0();
      var VH = Ov() && Vn && Vn.classList.contains("nx-collapsed");
      VV.classList.toggle("nx-visible", !!VH);
    }
    function V5(VV) {
      if (OZ) {
        try {
          VV();
        } catch (VH) {}
        return;
      }
      OZ = true;
      try {
        if (OC) {
          OC.disconnect();
        }
      } catch (VM) {}
      try {
        VV();
      } catch (Vr) {}
      try {
        var Vn = V0();
        if (OC && Vn) {
          OC.observe(Vn, {
            attributes: true,
            attributeFilter: ["class"],
          });
        }
      } catch (VL) {}
      OZ = false;
    }
    function V6() {
      var VV = V0();
      if (!VV) {
        return;
      }
      if (!Ov()) {
        return;
      }
      V5(function () {
        if (VV.classList.contains("nx-mobile-open")) {
          VV.classList.remove("nx-mobile-open");
        }
        if (!V1(VV)) {
          VV.classList.add("nx-collapsed");
        }
      });
    }
    function V7() {
      V2();
      V6();
      V4();
    }
    var V8 = 0;
    var V9 = setInterval(function () {
      if (V0()) {
        clearInterval(V9);
        V7();
        VP();
      } else if (++V8 > 60) {
        clearInterval(V9);
      }
    }, 300);
    function Vy() {
      if (Od) {
        return;
      }
      Od = true;
      requestAnimationFrame(function () {
        Od = false;
        V7();
      });
    }
    if (Op && Op.addEventListener) {
      Op.addEventListener("change", Vy);
    } else if (Op && Op.addListener) {
      Op.addListener(Vy);
    }
    window.addEventListener("resize", Vy, {
      passive: true,
    });
    OC = new MutationObserver(function (VV) {
      if (OZ) {
        return;
      }
      var Vn = V0();
      if (!Vn) {
        return;
      }
      var VH = false;
      for (var VM = 0; VM < VV.length; VM++) {
        var Vr = VV[VM];
        if (Vr.type === "attributes" && Vr.attributeName === "class") {
          if (Ov() && !V1(Vn)) {
            VH = true;
            break;
          }
        }
      }
      if (VH) {
        V6();
        V4();
      }
    });
    function VP() {
      var VV = V0();
      if (VV) {
        try {
          OC.observe(VV, {
            attributes: true,
            attributeFilter: ["class"],
          });
        } catch (Vn) {}
      } else {
        setTimeout(VP, 500);
      }
    }
  })();
  (function OX() {
    if (window.__NEXUS_MARKETPLACE_INIT__) {
      return;
    }
    window.__NEXUS_MARKETPLACE_INIT__ = true;
    var Oa = (window.__NEXUS_PRO_CORE__ && window.__NEXUS_PRO_CORE__.version) || "1.0.0";
    var Oh = "https://guardstone-admin.lovable.app/extensao-core-marketplace.js?v=" + Oa;
    var Of = null;
    function Oe() {
      if (window.__NEXUS_MARKETPLACE__ && typeof window.__NEXUS_MARKETPLACE__.open === "function") {
        return Promise.resolve(window.__NEXUS_MARKETPLACE__);
      }
      if (Of) {
        return Of;
      }
      Of = new Promise(function (V0, V1) {
        var V2 = document.createElement("script");
        V2.src = Oh;
        V2.async = true;
        V2.onload = function () {
          if (window.__NEXUS_MARKETPLACE__) {
            V0(window.__NEXUS_MARKETPLACE__);
          } else {
            V1(new Error("marketplace_bundle_missing_global"));
          }
        };
        V2.onerror = function () {
          Of = null;
          V1(new Error("marketplace_bundle_load_failed"));
        };
        (document.head || document.documentElement).appendChild(V2);
      });
      return Of;
    }
    function OW() {
      if (typeof window.__nxFindNativeChat === "function") {
        try {
          return window.__nxFindNativeChat();
        } catch (V4) {}
      }
      var V0 =
        document.querySelector('form[data-chat="true"]') ||
        document.querySelector('[data-chat-panel="true"] form') ||
        document.querySelector('form:has([contenteditable="true"])') ||
        document.querySelector("form:has(textarea)");
      if (!V0) {
        var V1 = document.querySelector('.ProseMirror[contenteditable="true"]');
        if (V1) {
          V0 = V1.closest("form") || V1.parentElement;
        }
      }
      if (!V0) {
        return null;
      }
      var V2 =
        V0.querySelector('[contenteditable="true"]') ||
        V0.querySelector(".ProseMirror") ||
        V0.querySelector("textarea");
      var V3 =
        V0.querySelector("#chatinput-send-message-button") ||
        V0.querySelector('button[type="submit"]');
      return {
        form: V0,
        editor: V2,
        sendBtn: V3,
      };
    }
    function Op(V0) {
      if (!V0) {
        return;
      }
      try {
        var V1 = OW();
        var V2 = V1 && V1.editor;
        if (!V2) {
          console.warn("[Nexus][marketplace] Editor do Lovable não encontrado.");
          return;
        }
        if (V2.tagName === "TEXTAREA") {
          var V3 = Object.getOwnPropertyDescriptor(
            window.HTMLTextAreaElement.prototype,
            "value",
          ).set;
          V3.call(V2, V0);
          V2.dispatchEvent(
            new Event("input", {
              bubbles: true,
            }),
          );
          V2.focus();
        } else {
          V2.focus();
          if (typeof window.__nxClearNativeEditor === "function") {
            try {
              window.__nxClearNativeEditor(V2);
            } catch (V5) {}
          }
          V2.focus();
          var V4 = document.execCommand("insertText", false, V0);
          if (!V4) {
            V2.innerHTML =
              "<p>" +
              String(V0)
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/\n/g, "<br>") +
              "</p>";
            V2.dispatchEvent(
              new InputEvent("input", {
                inputType: "insertText",
                data: V0,
                bubbles: true,
              }),
            );
          }
        }
      } catch (V6) {
        console.warn("[Nexus][marketplace] Falha ao injetar prompt:", V6);
      }
    }
    function OZ() {
      Oe()
        .then(function (V0) {
          var V1 = window.__NEXUS_PROJECT_ID__ || null;
          if (!V1) {
            try {
              var V2 = String(location.pathname).match(
                /\/projects\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i,
              );
              if (V2) {
                V1 = V2[1];
              }
            } catch (V4) {}
          }
          var V3 = window.__NEXUS_LOVABLE_TOKEN__ || null;
          if (!V1) {
            console.warn("[Nexus][marketplace] projeto_id não detectado em", location.pathname);
          }
          if (!V3) {
            console.warn(
              "[Nexus][marketplace] token_lovable ainda não capturado — clique em qualquer mensagem do chat e tente novamente.",
            );
          }
          V0.open({
            licenseKey: localStorage.getItem("lovable_pro_license") || "",
            projetoId: V1,
            tokenLovable: V3,
            onInstallPrompt: Op,
          });
        })
        .catch(function (V0) {
          console.error("[Nexus][marketplace] Falha ao carregar bundle:", V0);
          try {
            alert("Não foi possível carregar a loja. Verifique sua conexão e tente novamente.");
          } catch (V1) {}
        });
    }
    window.__NEXUS_OPEN_MARKETPLACE__ = OZ;
    var OC = 0;
    var Od = setInterval(function () {
      var V0 = document.getElementById("btn-open-marketplace");
      if (V0 && V0.dataset.bound !== "1") {
        V0.dataset.bound = "1";
        V0.addEventListener("click", function (V1) {
          V1.preventDefault();
          V1.stopPropagation();
          OZ();
        });
      }
      if (++OC > 50) {
        clearInterval(Od);
      }
    }, 300);
    var Ov =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16" aria-hidden="true"><path d="M3 9l1-5h16l1 5"/><path d="M5 9v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9"/><path d="M9 22V12h6v10"/><path d="M3 9h18"/></svg>';
    (function V0() {
      var V1 = "nexus-chat-composer-marketplace-btn";
      var V2 = "nexus-chat-header-marketplace-btn";
      function V3(Vy, VP) {
        var VO = document.createElement("button");
        VO.id = Vy;
        VO.type = "button";
        VO.title = "Loja de efeitos / funcionalidades";
        VO.setAttribute("aria-label", "Loja de efeitos / funcionalidades");
        VO.setAttribute("data-nexus-injected", "1");
        var VV = VP || 28;
        VO.style.cssText =
          "display:inline-flex;align-items:center;justify-content:center;width:" +
          VV +
          "px;height:" +
          VV +
          "px;border-radius:8px;border:1px solid rgba(148,163,184,0.25);background:transparent;color:currentColor;cursor:pointer;transition:background .15s ease,transform .12s ease;margin:0 4px;";
        VO.innerHTML = Ov;
        VO.addEventListener("mouseenter", function () {
          VO.style.background = "rgba(148,163,184,0.16)";
        });
        VO.addEventListener("mouseleave", function () {
          VO.style.background = "transparent";
        });
        VO.addEventListener("click", function (Vn) {
          Vn.preventDefault();
          Vn.stopPropagation();
          VO.style.transform = "scale(0.92)";
          setTimeout(function () {
            VO.style.transform = "";
          }, 120);
          OZ();
        });
        return VO;
      }
      function V4() {
        if (document.getElementById(V1)) {
          return true;
        }
        var Vy = OW();
        if (!Vy || !Vy.form) {
          return false;
        }
        var VP =
          Vy.sendBtn ||
          Vy.form.querySelector("#chatinput-send-message-button") ||
          Vy.form.querySelector('button[type="submit"]');
        var VO = Vy.form.querySelector(
          'button[aria-label*="attach" i], button[aria-label*="anex" i], button[aria-label*="add" i], button[aria-label*="adicion" i], button[data-testid*="attach" i], button[data-testid*="add" i]',
        );
        if (!VO) {
          var VV = Vy.form.querySelectorAll("button");
          for (var Vn = 0; Vn < VV.length; Vn++) {
            var VH = VV[Vn];
            if (VH === VP) {
              continue;
            }
            if (VH.id === V1) {
              continue;
            }
            VO = VH;
            break;
          }
        }
        if (!VO || !VO.parentElement) {
          return false;
        }
        var VM = V3(V1, 28);
        if (VO.nextSibling) {
          VO.parentElement.insertBefore(VM, VO.nextSibling);
        } else {
          VO.parentElement.appendChild(VM);
        }
        return true;
      }
      function V5() {
        var Vy = document.getElementById(V2);
        if (Vy && Vy.parentNode) {
          Vy.parentNode.removeChild(Vy);
        }
      }
      function V6() {
        try {
          V4();
        } catch (Vy) {}
        try {
          V5();
        } catch (VP) {}
      }
      V6();
      var V7 = new MutationObserver(function () {
        V6();
      });
      V7.observe(document.documentElement, {
        childList: true,
        subtree: true,
      });
      var V8 = 0;
      var V9 = setInterval(function () {
        V6();
        if (++V8 > 60) {
          clearInterval(V9);
        }
      }, 5000);
    })();
  })();
  b("core v1.0.0 pronto — monitor:", S() ? "ON" : "OFF");
})();
