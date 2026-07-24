(function () {
  "use strict";
  if (window.__NEXUS_PRO_CORE__) {
    return;
  }
  window.__NEXUS_PRO_CORE__ = {
    version: "1.0.1",
    loadedAt: Date.now()
  };
  const j = {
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
      acc_no_license: "Nenhuma licença ativa neste navegador. Ative sua chave para ver os dados da conta.",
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
      acc_logout_confirm: "Deseja realmente sair? Sua licença será desativada neste navegador."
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
      acc_no_license: "No active license in this browser. Activate your key to see your account details.",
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
      acc_logout_confirm: "Do you really want to log out? Your license will be deactivated in this browser."
    }
  };
  function A() {
    try {
      let fE = null;
      const fk = window.__ext_branding_support;
      if (fk && fk.default_language) {
        fE = String(fk.default_language);
      }
      if (!fE) {
        const fo = localStorage.getItem("ext_branding");
        if (fo) {
          const fe = JSON.parse(fo);
          if (fe && fe.default_language) {
            fE = String(fe.default_language);
          }
        }
      }
      if (!fE) {
        return "pt-BR";
      }
      if (fE === "en") {
        return "en";
      }
      if (fE === "hybrid") {
        const fO = typeof navigator !== "undefined" && navigator.language ? String(navigator.language).toLowerCase() : "pt-br";
        if (fO.startsWith("en")) {
          return "en";
        } else {
          return "pt-BR";
        }
      }
      return "pt-BR";
    } catch (fQ) {
      return "pt-BR";
    }
  }
  function X(fE) {
    const fk = j[A()] || j["pt-BR"];
    return fk && fk[fE] || j["pt-BR"][fE] || fE;
  }
  try {
    window.__nxT = X;
    window.__nxResolveLang = A;
  } catch (fE) {}
  const B = new Set();
  const i = (fk, fo) => {
    const fe = setInterval(fk, fo);
    B.add(fe);
    return fe;
  };
  const p = new AbortController();
  const x = p.signal;
  const w = () => {
    for (const fk of B) {
      try {
        clearInterval(fk);
      } catch (fo) {}
    }
    B.clear();
    try {
      p.abort();
    } catch (fe) {}
  };
  try {
    window.addEventListener("pagehide", w, {
      once: true
    });
    window.addEventListener("beforeunload", w, {
      once: true
    });
  } catch (fk) {}
  const E = "https://gulnmfrsbaxbtnuahdkk.supabase.co";
  const k = /(?:https?:\/\/api\.lovable\.dev)?\/(?:v\d+\/)?projects\/[^/]+\/(?:chat|messages)(\/|\?|$|#)/i;
  const o = /(^|\.)(lovable\.dev|lovable\.app|lovableproject\.com)$/i;
  const e = "ext_session_headers";
  const O = (...fo) => {
    try {
      console.log("%c[NexusPRO]", "color:#7c3aed;font-weight:bold", ...fo);
    } catch (fe) {}
  };
  const Q = (...fo) => {
    try {
      console.warn("%c[NexusPRO]", "color:#f59e0b;font-weight:bold", ...fo);
    } catch (fe) {}
  };
  const R = (() => {
    try {
      return localStorage.getItem("nexus_debug") === "1";
    } catch (fo) {
      return false;
    }
  })();
  const L = (...fo) => {
    if (!R) {
      return;
    }
    try {
      console.info("%c[NexusPRO]", "color:#7c3aed", ...fo);
    } catch (fe) {}
  };
  if (window.__NEXUS_MONITOR__ === undefined || window.__NEXUS_MONITOR__ === null) {
    try {
      const fo = localStorage.getItem("nexus_monitor_enabled");
      if (fo === null || fo === undefined) {
        window.__NEXUS_MONITOR__ = true;
        localStorage.setItem("nexus_monitor_enabled", "1");
      } else {
        window.__NEXUS_MONITOR__ = fo === "1";
      }
    } catch (fe) {
      window.__NEXUS_MONITOR__ = true;
    }
  }
  function K() {
    return window.__NEXUS_MONITOR__ === true;
  }
  function n(fO) {
    try {
      const fQ = new URL(fO, location.href);
      return o.test(fQ.hostname);
    } catch (fR) {
      return false;
    }
  }
  function h(fO) {
    if (typeof fO !== "string") {
      return false;
    }
    if (!k.test(fO)) {
      return false;
    }
    try {
      return o.test(new URL(fO, location.href).hostname);
    } catch (fQ) {
      return true;
    }
  }
  function N(fO) {
    const fQ = String(fO).match(/\/projects\/([^/]+)\/(?:chat|messages|details)/i);
    if (fQ) {
      return fQ[1];
    } else {
      return null;
    }
  }
  function t(fO, fQ, fR) {
    const fL = String(fR).toLowerCase();
    try {
      if (fQ && fQ.headers) {
        if (fQ.headers instanceof Headers) {
          return fQ.headers.get(fR);
        }
        if (Array.isArray(fQ.headers)) {
          for (const [fK, fn] of fQ.headers) {
            if (String(fK).toLowerCase() === fL) {
              return fn;
            }
          }
        } else if (typeof fQ.headers === "object") {
          for (const fh of Object.keys(fQ.headers)) {
            if (fh.toLowerCase() === fL) {
              return fQ.headers[fh];
            }
          }
        }
      }
      if (fO instanceof Request) {
        return fO.headers.get(fR);
      }
    } catch (fN) {}
    return null;
  }
  const d = "'Space Grotesk',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif";
  function J(fO) {
    return String(fO == null ? "" : fO).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function c() {
    if (typeof document === "undefined") {
      return;
    }
    if (document.getElementById("nxa-font-link")) {
      return;
    }
    try {
      const fO = document.createElement("link");
      fO.rel = "preconnect";
      fO.href = "https://fonts.googleapis.com";
      const fQ = document.createElement("link");
      fQ.rel = "preconnect";
      fQ.href = "https://fonts.gstatic.com";
      fQ.crossOrigin = "";
      const fR = document.createElement("link");
      fR.id = "nxa-font-link";
      fR.rel = "stylesheet";
      fR.href = "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap";
      (document.head || document.documentElement).appendChild(fO);
      (document.head || document.documentElement).appendChild(fQ);
      (document.head || document.documentElement).appendChild(fR);
    } catch (fL) {}
  }
  function U(fO, fQ) {
    const fR = fQ || 800;
    const fL = Math.floor(Math.random() * 300);
    return Math.min(8000, fR * Math.pow(2, fO)) + fL;
  }
  function g(fO) {
    if (!fO || typeof fO !== "string") {
      return;
    }
    const fQ = fO.replace(/^Bearer\s+/i, "").trim();
    if (fQ && fQ.split(".").length === 3) {
      window.__NEXUS_LOVABLE_TOKEN__ = fQ;
    }
  }
  function r(fO, fQ) {
    try {
      const fR = ["x-browser-session-id", "x-client-git-sha", "sec-ch-ua", "sec-ch-ua-platform", "sec-ch-ua-mobile", "accept-language", "accept-encoding", "referer", "origin", "priority", "sec-fetch-dest", "sec-fetch-mode", "sec-fetch-site"];
      const fL = window.__NEXUS_SESSION_HEADERS__ || zW(localStorage.getItem(e) || "{}") || {};
      let fK = false;
      for (const fn of fR) {
        const fh = t(fO, fQ, fn);
        if (fh && typeof fh === "string" && fh.length <= 8000 && fL[fn] !== fh) {
          fL[fn] = fh;
          fK = true;
        }
      }
      if (fL.cookie) {
        delete fL.cookie;
        fK = true;
      }
      window.__NEXUS_SESSION_HEADERS__ = fL;
      if (fK) {
        localStorage.setItem(e, JSON.stringify(fL));
      }
    } catch (fN) {}
  }
  function Z() {
    try {
      const fO = window.__NEXUS_SESSION_HEADERS__ || zW(localStorage.getItem(e) || "{}") || {};
      if (fO && typeof fO === "object") {
        return {
          ...fO
        };
      } else {
        return {};
      }
    } catch (fQ) {
      return {};
    }
  }
  function l(fO) {
    try {
      const fQ = String(fO || "").replace(/^Bearer\s+/i, "").split(".")[1];
      if (!fQ) {
        return {};
      }
      const fR = fQ.replace(/-/g, "+").replace(/_/g, "/");
      const fL = fR + "=".repeat((4 - fR.length % 4) % 4);
      return JSON.parse(decodeURIComponent(escape(atob(fL)))) || {};
    } catch (fK) {
      return {};
    }
  }
  const D = 60000;
  const V = "nexus_pro_audio_config_v1";
  function W() {
    try {
      const fO = localStorage.getItem(V);
      if (!fO) {
        return {
          at: 0,
          data: {}
        };
      }
      const fQ = JSON.parse(fO);
      if (fQ && fQ.data && typeof fQ.data === "object") {
        return {
          at: Number(fQ.at) || 0,
          data: S(fQ.data)
        };
      }
    } catch (fR) {}
    return {
      at: 0,
      data: {}
    };
  }
  const C = W();
  let T = C.data || {};
  let M = C.at || 0;
  let G = null;
  let P = null;
  let s = false;
  const q = {};
  const m = {};
  const y = new Set();
  function b(fO) {
    try {
      const fQ = typeof fO === "string" ? fO.trim() : "";
      if (!fQ) {
        return null;
      }
      if (/^https?:\/\//i.test(fQ)) {
        return fQ;
      }
      const fR = window.__NEXUS_SUPABASE_URL__ || E;
      return fR.replace(/\/$/, "") + "/storage/v1/object/public/extension-audios/" + fQ.replace(/^\/+/, "");
    } catch (fL) {
      return null;
    }
  }
  function S(fO) {
    const fQ = {};
    try {
      if (!fO || typeof fO !== "object") {
        return fQ;
      }
      Object.keys(fO).forEach(fR => {
        const fL = fO[fR];
        if (!Array.isArray(fL)) {
          return;
        }
        const fK = [];
        fL.forEach(fn => {
          const fh = typeof fn === "string" ? {
            url: fn,
            weight: 1,
            enabled: true
          } : fn;
          const fN = b(fh && fh.url);
          if (!fN) {
            return;
          }
          fK.push({
            ...fh,
            url: fN
          });
        });
        if (fK.length) {
          fQ[fR] = fK;
        }
      });
    } catch (fR) {}
    return fQ;
  }
  async function a(fO = false) {
    const fQ = Date.now();
    if (!fO && M && fQ - M < D) {
      return T;
    }
    if (G) {
      return G;
    }
    const fR = (async () => {
      try {
        const fL = window.__NEXUS_SUPABASE_URL__ || E;
        const fK = window.__NEXUS_SUPABASE_ANON__ || "";
        if (!fK) {
          return T;
        }
        const fn = window.fetch && window.fetch.bind(window);
        if (!fn) {
          return T;
        }
        const fh = await fn(fL + "/rest/v1/extension_audio_variants?select=function_key,audio_url,weight,enabled,sort_order&enabled=eq.true&order=sort_order.asc", {
          headers: {
            apikey: fK,
            Authorization: "Bearer " + fK
          },
          cache: "no-store",
          credentials: "omit",
          mode: "cors"
        });
        if (!fh.ok) {
          return T;
        }
        const fN = await fh.json();
        const ft = {};
        if (Array.isArray(fN)) {
          fN.forEach(fd => {
            const fJ = b(fd.audio_url);
            if (!fJ || !fd.function_key) {
              return;
            }
            (ft[fd.function_key] ||= []).push({
              url: fJ,
              weight: fd.weight,
              enabled: fd.enabled,
              sort_order: fd.sort_order
            });
          });
        }
        T = ft;
        M = Date.now();
        try {
          localStorage.setItem(V, JSON.stringify({
            at: M,
            data: ft
          }));
        } catch (fd) {}
        z0(ft);
        return T;
      } catch (fJ) {
        return T;
      }
    })();
    G = fR;
    try {
      return await fR;
    } finally {
      if (G === fR) {
        G = null;
      }
    }
  }
  function u(fO, fQ) {
    if (!fQ || !fQ.length) {
      return null;
    }
    const fR = fQ.filter(fh => fh && fh.enabled !== false && fh.url);
    if (!fR.length) {
      return null;
    }
    if (fR.length === 1) {
      q[fO] = fR[0].url;
      return fR[0].url;
    }
    const fL = () => {
      const fh = fR.reduce((ft, fd) => ft + (fd.weight > 0 ? fd.weight : 1), 0);
      let fN = Math.random() * fh;
      for (const ft of fR) {
        const fd = ft.weight > 0 ? ft.weight : 1;
        if (fN < fd) {
          return ft.url;
        }
        fN -= fd;
      }
      return fR[0].url;
    };
    let fK = fL();
    let fn = 0;
    while (fK === q[fO] && fn < 8) {
      fK = fL();
      fn++;
    }
    q[fO] = fK;
    return fK;
  }
  function Y(fO = 2500) {
    try {
      if (!z2()) {
        return Promise.resolve(T);
      }
      T = S(T);
      if (T && Array.isArray(T.welcome) && T.welcome.length) {
        z0(T);
        return Promise.resolve(T);
      }
      if (!P) {
        P = a(true).finally(() => {
          P = null;
        });
      }
      return new Promise(fQ => {
        let fR = false;
        const fL = fn => {
          if (fR) {
            return;
          }
          fR = true;
          fQ(fn || T);
        };
        const fK = setTimeout(() => fL(T), Math.max(500, fO || 2500));
        P.then(fn => {
          clearTimeout(fK);
          fL(fn);
        }).catch(() => {
          clearTimeout(fK);
          fL(T);
        });
      });
    } catch (fQ) {
      return Promise.resolve(T);
    }
  }
  function z0(fO) {
    try {
      if (!fO || typeof document === "undefined") {
        return;
      }
      const fQ = document.head || document.documentElement;
      if (!fQ) {
        return;
      }
      Object.keys(fO).forEach(fR => {
        const fL = fO[fR];
        if (!Array.isArray(fL)) {
          return;
        }
        fL.forEach(fK => {
          const fn = fK && fK.url;
          if (!fn || document.querySelector("link[data-nx-audio-prefetch=\"" + fn.replace(/"/g, "&quot;") + "\"]")) {
            return;
          }
          const fh = document.createElement("link");
          fh.rel = fR === "welcome" ? "preload" : "prefetch";
          fh.as = "audio";
          fh.href = fn;
          fh.setAttribute("data-nx-audio-prefetch", fn);
          fQ.appendChild(fh);
        });
      });
    } catch (fR) {}
  }
  function z1(fO) {
    try {
      let fQ = true;
      try {
        fQ = z2();
      } catch (fh) {}
      if (!fQ) {
        return false;
      }
      T = S(T);
      const fR = u(fO, T[fO]);
      if (!fR) {
        if (fO === "welcome") {
          s = true;
          Y(3000).then(() => {
            try {
              if (window.__nxpAudioUnlocked) {
                z1("welcome");
              }
            } catch (fN) {}
          }).catch(() => {});
        }
        return false;
      }
      const fL = new Audio(fR);
      fL.preload = "auto";
      fL.volume = 0.5;
      y.add(fL);
      const fK = () => {
        try {
          y.delete(fL);
        } catch (fN) {}
      };
      try {
        fL.addEventListener("ended", fK, {
          once: true
        });
        fL.addEventListener("error", fK, {
          once: true
        });
      } catch (fN) {}
      const fn = fL.play();
      if (fn && typeof fn.catch === "function") {
        fn.catch(ft => {
          fK();
          if (fO === "welcome" && ft && (ft.name === "NotAllowedError" || ft.name === "AbortError")) {
            s = true;
          }
        });
      }
      return true;
    } catch (ft) {
      return false;
    }
  }
  function z2() {
    try {
      const fO = localStorage.getItem("nexus_pro_sound_enabled");
      if (fO !== null) {
        return fO !== "0" && fO !== "false";
      }
      const fQ = localStorage.getItem("ext_sound_enabled");
      if (fQ !== null) {
        return fQ !== "false" && fQ !== "0";
      }
      return localStorage.getItem("ext_notifications") !== "false";
    } catch (fR) {
      return true;
    }
  }
  try {
    if (typeof window !== "undefined" && !window.__nxpAudioUnlockBound) {
      window.__nxpAudioUnlockBound = true;
      const fO = () => {
        try {
          window.__nxpAudioUnlocked = true;
        } catch (fQ) {}
        if (s) {
          s = false;
          try {
            if (!z1("welcome")) {
              z3("welcome");
            }
          } catch (fR) {}
        }
        document.removeEventListener("pointerdown", fO, true);
        document.removeEventListener("mousedown", fO, true);
        document.removeEventListener("touchstart", fO, true);
        document.removeEventListener("keydown", fO, true);
      };
      document.addEventListener("pointerdown", fO, true);
      document.addEventListener("mousedown", fO, true);
      document.addEventListener("touchstart", fO, true);
      document.addEventListener("keydown", fO, true);
    }
  } catch (fQ) {}
  async function z3(fR) {
    try {
      const fL = Date.now();
      if (m[fR] && fL - m[fR] < 400) {
        return;
      }
      m[fR] = fL;
      let fK = true;
      try {
        fK = z2();
      } catch (ft) {}
      if (!fK) {
        return;
      }
      if (fR === "welcome" && typeof window !== "undefined" && !window.__nxpAudioUnlocked) {
        s = true;
        Y(3000).catch(() => {});
        return;
      }
      if (fR === "welcome" && T[fR] && z1(fR)) {
        return;
      }
      if (!T[fR] || Date.now() - M > D) {
        try {
          await a(!T[fR]);
        } catch (fd) {}
      }
      const fn = u(fR, T[fR]);
      if (!fn) {
        return;
      }
      const fh = new Audio(fn);
      fh.volume = 0.5;
      y.add(fh);
      const fN = () => {
        try {
          y.delete(fh);
        } catch (fJ) {}
      };
      try {
        fh.addEventListener("ended", fN, {
          once: true
        });
        fh.addEventListener("error", fN, {
          once: true
        });
      } catch (fJ) {}
      fh.play().catch(fc => {
        fN();
        if (fR === "welcome" && fc && (fc.name === "NotAllowedError" || fc.name === "AbortError")) {
          s = true;
        }
      });
    } catch (fc) {}
  }
  try {
    if (typeof window !== "undefined" && !window.playAlexaAudio) {
      window.playAlexaAudio = z3;
    }
  } catch (fR) {}
  try {
    if (typeof window !== "undefined") {
      window.__nexusPlayAudioImmediate = z1;
    }
  } catch (fL) {}
  try {
    if (typeof window !== "undefined") {
      window.__nexusPrimeAudioForSplash = Y;
    }
  } catch (fK) {}
  try {
    setTimeout(() => {
      a(false).catch(() => {});
    }, 0);
  } catch (fn) {}
  const z4 = "nexus-pro-splash-host";
  const z5 = "nexus_pro_splash_last_ts";
  const z6 = 28800000;
  const z7 = 10000;
  const z8 = 11500;
  const z9 = 16000;
  const zz = "nexus-pro:branding-decision-ready";
  const zI = "nexus-pro:splash-decision-ready";
  const zf = Date.now();
  let zF = false;
  let zv = false;
  let zH = false;
  let zj = false;
  function zA() {
    try {
      return window.__NEXUS_LICENSE_KEY__ || localStorage.getItem("lovable_pro_license") || "";
    } catch (fh) {
      return "";
    }
  }
  function zX() {
    try {
      let fh = window.__ext_branding_support;
      if (!fh) {
        fh = JSON.parse(localStorage.getItem("ext_branding") || "null");
      }
      if (fh && typeof fh === "object") {
        return fh;
      } else {
        return null;
      }
    } catch (fN) {
      return null;
    }
  }
  function zB() {
    try {
      const fh = zX();
      if (!fh) {
        return false;
      }
      return !!fh.custom_logo_url && !!String(fh.custom_logo_url).trim() || !!fh.logo_url && !!String(fh.logo_url).trim() || !!fh.extension_name && !!String(fh.extension_name).trim() || !!fh.brand_name && !!String(fh.brand_name).trim();
    } catch (fN) {
      return false;
    }
  }
  function zi() {
    try {
      const fh = localStorage.getItem(z5);
      if (!fh) {
        return true;
      }
      const fN = parseInt(fh, 10);
      if (!isFinite(fN)) {
        return true;
      }
      return Date.now() - fN >= z6;
    } catch (ft) {
      return true;
    }
  }
  function zp(fh) {
    if (zF) {
      return;
    }
    zF = true;
    try {
      window.__nexusBrandingDecisionReady = true;
    } catch (fN) {}
    try {
      window.dispatchEvent(new CustomEvent(zz, {
        detail: {
          reason: fh || "resolved"
        }
      }));
    } catch (ft) {}
  }
  function zx(fh) {
    if (zv) {
      return;
    }
    zv = true;
    try {
      window.__nexusSplashDecisionReady = true;
    } catch (fN) {}
    try {
      window.dispatchEvent(new CustomEvent(zI, {
        detail: {
          reason: fh || "resolved"
        }
      }));
    } catch (ft) {}
  }
  function zw(fh) {
    const fN = Date.now() - (fh || zf);
    if (document.getElementById(z4)) {
      return false;
    }
    const ft = !!zA();
    const fd = zB();
    if (fd && !zF) {
      zp("cached-branding");
    }
    if (!ft && !zF) {
      zp("no-license");
    }
    if (ft && !fd && !zF && fN < z7) {
      return false;
    }
    if (zi() && !zH && fN < z8) {
      return false;
    }
    return true;
  }
  (function fh() {
    try {
      if (typeof window === "undefined") {
        return;
      }
      if (window.__nxpSplashLoaded) {
        return;
      }
      window.__nxpSplashLoaded = true;
      var fN = false;
      var ft = false;
      function fU() {
        try {
          var fg = window.__ext_branding_support;
          if (!fg) {
            fg = JSON.parse(localStorage.getItem("ext_branding") || "null");
          }
          if (!fg || typeof fg !== "object") {
            return false;
          }
          return !!fg.custom_logo_url && !!String(fg.custom_logo_url).trim() || !!fg.logo_url && !!String(fg.logo_url).trim() || !!fg.extension_name && !!String(fg.extension_name).trim() || !!fg.brand_name && !!String(fg.brand_name).trim();
        } catch (fr) {
          return false;
        }
      }
      function fc() {
        if (fN) {
          return;
        }
        fN = true;
        zx("injecting-splash");
        var fg = function () {
          var fr = document.createElement("script");
          fr.src = "https://guardstone-admin.lovable.app/_dist/nexus-pro-splash.js?v=" + Date.now();
          fr.async = true;
          fr.onerror = function () {
            zx("splash-load-error");
          };
          (document.head || document.documentElement).appendChild(fr);
        };
        try {
          Y(2500).then(fg).catch(fg);
        } catch (fr) {
          fg();
        }
      }
      function fJ() {
        if (ft) {
          return;
        }
        ft = true;
        try {
          window.removeEventListener("ext:branding-updated", fJ);
        } catch (fg) {}
        fc();
      }
      function fd() {
        try {
          return window.__NEXUS_LICENSE_KEY__ || localStorage.getItem("lovable_pro_license") || "";
        } catch (fg) {
          return "";
        }
      }
      if (fU()) {
        zp("branding-ready-before-splash");
      }
      if (fU() || !fd()) {
        fJ();
        return;
      }
      try {
        window.addEventListener("ext:branding-updated", fJ);
      } catch (fg) {}
      setTimeout(fJ, 6500);
      setTimeout(async function fr() {
        var fZ = null;
        var fl = null;
        try {
          var fD = fd();
          if (!fD) {
            return;
          }
          fZ = new AbortController();
          fl = setTimeout(function () {
            try {
              fZ.abort();
            } catch (fP) {}
          }, 5500);
          var fV = window.__NEXUS_SUPABASE_URL__ || E;
          var fW = window.__NEXUS_PRO_VERSION__ || "1.0";
          var fC = "";
          try {
            fC = localStorage.getItem("nexus_pro_fingerprint") || "";
          } catch (fP) {}
          var fT = typeof I7 === "function" ? I7 : window.fetch.bind(window);
          var fM = await fT(fV + "/functions/v1/fn-vl04", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-license-key": fD,
              "x-ext-version": fW,
              "x-client-fingerprint": fC
            },
            body: JSON.stringify({
              session_id: null,
              fingerprint: fC,
              include_templates: false
            }),
            signal: fZ.signal
          });
          var fG = await fM.json().catch(function () {
            return null;
          });
          if (fG) {
            IJ(fG);
          }
        } catch (fs) {} finally {
          if (fl) {
            clearTimeout(fl);
          }
          zp("splash-prefetch-finished");
          fJ();
        }
      }, 0);
    } catch (fZ) {}
  })();
  (function fN() {
    try {
      if (typeof window === "undefined") {
        return;
      }
      if (window.__nxpSecurityTipLoaded) {
        return;
      }
      window.__nxpSecurityTipLoaded = true;
      var ft = document.createElement("script");
      ft.src = "https://guardstone-admin.lovable.app/_dist/nexus-pro-security-tip.js?v=" + Date.now();
      ft.async = true;
      (document.head || document.documentElement).appendChild(ft);
    } catch (fd) {}
  })();
  const zE = {
    fast_mode_daily_limit: {
      title: "Limite diário do Lovable atingido",
      description: "O Lovable limita o número de edições por conta a cada 24h. Essa restrição é do Lovable, não da extensão.",
      steps: ["Aguarde até 24h para o contador resetar", "Troque para outra conta Lovable", "Ou utilize outro modo de processamento disponível"]
    },
    lovable_invalid_token: {
      title: "Sessão do Lovable expirada",
      description: "Não foi possível autenticar com o Lovable. Seu login expirou ou foi invalidado.",
      steps: ["Atualize a página do Lovable (F5)", "Se persistir, faça logout e login em lovable.dev", "Recarregue a página e tente novamente"]
    },
    lovable_token_expired: {
      title: "Sessão do Lovable expirou",
      description: "Sua sessão de autenticação expirou. Basta recarregar para renovar automaticamente.",
      steps: ["Pressione F5 para recarregar o Lovable"]
    },
    lovable_workspace_no_credits: {
      title: "Workspace Lovable sem créditos",
      description: "Sua conta Lovable está sem créditos para processar comandos. A cobrança é feita pelo Lovable, não pela extensão.",
      steps: ["Acesse settings/billing no lovable.dev", "Recarregue créditos ou troque de plano", "Ou use outra conta com créditos disponíveis"]
    },
    captcha_required: {
      title: "Captcha necessário no Lovable",
      description: "O Lovable solicitou verificação de captcha antes de continuar.",
      steps: ["Abra lovable.dev em outra aba", "Complete o captcha manualmente", "Volte e tente novamente"]
    },
    transient_rate_limit: {
      title: "Muitas requisições — aguarde",
      description: "Você enviou comandos muito rápido. Aguarde alguns segundos.",
      steps: ["Aguarde 30 segundos", "Tente novamente"]
    },
    project_not_found: {
      title: "Projeto não encontrado",
      description: "O projeto atual não foi encontrado no Lovable, ou você não tem permissão para acessá-lo.",
      steps: ["Verifique se você tem acesso ao projeto", "O projeto pode ter sido deletado", "Tente abrir outro projeto"]
    },
    supabase_project_paused: {
      title: "Projeto Supabase pausado",
      description: "O Supabase pausou seu projeto por inatividade (free tier).",
      steps: ["Acesse app.supabase.com", "Abra o projeto e clique em Restore", "Aguarde 1-2 minutos e tente novamente"]
    },
    supabase_database_unavailable: {
      title: "Banco do Lovable indisponível",
      description: "O banco de dados do projeto Lovable não está respondendo.",
      steps: ["Aguarde 60 segundos", "Verifique status do Supabase", "Tente novamente"]
    },
    lovable_sandbox_unavailable: {
      title: "Preview do Lovable reiniciando",
      description: "O ambiente de preview do seu projeto está reiniciando.",
      steps: ["Aguarde 30 segundos e tente novamente"]
    },
    lovable_unavailable: {
      title: "Lovable em manutenção",
      description: "A API do Lovable está em manutenção ou sobrecarregada.",
      steps: ["Verifique status.lovable.dev", "Aguarde alguns minutos e tente novamente"]
    },
    lovable_server_error: {
      title: "Erro temporário no servidor Lovable",
      description: "O servidor do Lovable retornou um erro genérico. Seu crédito NÃO foi consumido.",
      steps: ["Aguarde 60 segundos", "Tente novamente"]
    },
    attachments_rejected: {
      title: "Anexo rejeitado pelo Lovable",
      description: "O Lovable não aceitou o arquivo enviado. Pode ser tamanho, formato ou tipo não suportado.",
      steps: ["Verifique o tamanho do arquivo", "Use formatos comuns (PNG, JPG, PDF)", "Tente sem o anexo para confirmar"]
    },
    chave_inexistente: {
      title: "Chave não encontrada",
      description: "A chave informada não existe no sistema.",
      steps: ["Confira se a chave foi copiada corretamente", "Aguarde 1 minuto após a compra", "Contate o suporte se persistir"]
    },
    chave_inativa: {
      title: "Chave desativada",
      description: "Esta chave foi desativada manualmente.",
      steps: ["Entre em contato com o suporte"]
    },
    tempo_esgotado: {
      title: "Pacote expirado",
      description: "O tempo de uso deste pacote chegou ao fim.",
      steps: ["Acesse seu painel", "Renove ou compre um novo pacote"]
    },
    creditos_esgotados: {
      title: "Créditos esgotados",
      description: "Você usou todos os créditos do seu pacote.",
      steps: ["Acesse o painel", "Adquira um novo pacote de créditos"]
    },
    usuario_banido: {
      title: "Conta suspensa",
      description: "Sua conta foi suspensa por atividade suspeita.",
      steps: ["Entre em contato com o suporte"]
    },
    sessao_invalida: {
      title: "Sessão em outro dispositivo",
      description: "Detectamos uso ativo desta chave em outro dispositivo.",
      steps: ["Faça logout no outro dispositivo", "Aguarde 30s e tente novamente"]
    },
    proxy_rate_limit: {
      title: "Muitas requisições rápidas",
      description: "Você enviou comandos muito rapidamente para o nosso servidor.",
      steps: ["Aguarde 30 segundos", "Tente novamente"]
    },
    proxy_internal_error: {
      title: "Erro interno temporário",
      description: "Ocorreu um erro interno. Já estamos sendo notificados.",
      steps: ["Tente novamente em 30s", "Se persistir, contate o suporte"]
    },
    dispatcher_internal_error: {
      title: "Erro interno temporário",
      description: "Falha temporária ao processar o comando.",
      steps: ["Tente novamente em 30s"]
    },
    invalid_payload: {
      title: "Comando rejeitado",
      description: "O Lovable rejeitou o formato do comando. Tente reformular ou remover anexos.",
      steps: ["Reformule o comando", "Remova anexos e tente de novo"]
    },
    missing_license_header: {
      title: "Sessão da extensão perdida",
      description: "A extensão não enviou a chave de licença.",
      steps: ["Recarregue a página (F5)", "Reabra a extensão"]
    },
    invalid_projeto_id: {
      title: "ID do projeto Lovable inválido",
      description: "A extensão tentou enviar um identificador que não é um projeto Lovable real. Comandos só funcionam dentro de um projeto aberto.",
      steps: ["Abra um projeto em lovable.dev/projects/<id>", "Aguarde o editor carregar", "Reenvie o comando"]
    },
    missing_projeto_id: {
      title: "Nenhum projeto Lovable aberto",
      description: "A extensão não conseguiu detectar qual projeto está aberto.",
      steps: ["Abra um projeto Lovable", "Recarregue a página (F5)", "Tente novamente"]
    },
    missing_token_lovable: {
      title: "Token Lovable ainda não capturado",
      description: "A extensão ainda não interceptou seu token de autenticação do Lovable.",
      steps: ["Aguarde 5 segundos após abrir o projeto", "Clique em qualquer mensagem do chat Lovable", "Recarregue (F5) se persistir"]
    },
    lovable_timeout: {
      title: "Lovable demorou demais para responder",
      description: "O servidor api.lovable.dev não respondeu a tempo. Seu crédito NÃO foi consumido.",
      steps: ["Aguarde 30 segundos", "Recarregue a página do Lovable (F5)", "Tente novamente"]
    },
    nexus_insufficient_balance: {
      title: "Saldo Nexus insuficiente",
      description: "Você não tem créditos Nexus suficientes para processar este comando.",
      steps: ["Acesse o painel Nexus", "Recarregue seus créditos", "Tente novamente"]
    },
    license_invalid: {
      title: "Licença Nexus inválida",
      description: "A chave de licença enviada não é válida ou foi revogada.",
      steps: ["Recarregue a página do Lovable (F5)", "Reative a extensão pelo painel"]
    },
    upstream_error: {
      title: "Erro no servidor upstream",
      description: "Falha temporária ao contactar o servidor.",
      steps: ["Aguarde 30 segundos", "Tente novamente"]
    },
    unknown_upstream: {
      title: "Erro desconhecido no upstream",
      description: "O servidor upstream retornou um erro não catalogado. Seu crédito NÃO foi consumido.",
      steps: ["Aguarde 30 segundos", "Tente novamente", "Se persistir, contate o suporte"]
    },
    parse_error: {
      title: "Resposta inválida do servidor",
      description: "Não foi possível interpretar a resposta.",
      steps: ["Recarregue a página", "Tente novamente"]
    },
    guard_blocked: {
      title: "Interceptação indisponível",
      description: "O núcleo Nexus não pôde ser carregado a tempo. Seu comando NÃO foi enviado ao Lovable, para não gastar créditos.",
      steps: ["Recarregue a página do Lovable (F5)", "Verifique sua conexão", "Se persistir, reabra a extensão"]
    }
  };
  const zk = {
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
    unknown: "error"
  };
  function zo(ft, fd) {
    if (fd === "payment_required" || ft === "lovable_workspace_no_credits") {
      return "lovable_workspace_no_credits";
    }
    if (ft === "fast_mode_daily_limit") {
      return "fast_mode_daily_limit";
    }
    if (fd === "rate_limited" || /limit/i.test(ft || "")) {
      return "error_limit_reached";
    }
    if (fd === "unauthorized" || ft === "lovable_invalid_token" || ft === "lovable_token_expired") {
      return "lovable_invalid_token";
    }
    if (ft === "unsupported_site" || ft === "error_unsupported_site") {
      return "error_unsupported_site";
    }
    if (ft === "captcha_required") {
      return "error_captcha";
    }
    if (ft === "network_error" || ft === "error_network") {
      return "error_network";
    }
    if (ft === "license_invalid" || ft === "nexus_insufficient_balance" || ft === "chave_inexistente" || ft === "chave_inativa" || ft === "missing_license_header") {
      return "license_invalid";
    }
    return "command_error";
  }
  const ze = "nx-blur-style";
  function zO() {
    if (document.getElementById(ze)) {
      return;
    }
    const ft = document.createElement("style");
    ft.id = ze;
    ft.textContent = "\n      html.nx-blur-active > body > *:not(#ext-error-modal):not(#nexus-pro-rail):not(#nx-chat-side-rail):not(#nx-account-pop):not([id^=\"nx-rail-\"]):not(#ext-error-modal-style):not(#" + ze + ") {\n        filter: blur(6px) saturate(.85);\n        transition: filter .2s ease;\n        pointer-events: none;\n        user-select: none;\n      }\n      html.nx-blur-active { overflow: hidden !important; }\n      @keyframes extErrFadeIn { from{opacity:0} to{opacity:1} }\n      @keyframes extErrSlideUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }\n    ";
    document.head.appendChild(ft);
  }
  function zQ(ft) {
    try {
      zO();
      document.documentElement.classList.toggle("nx-blur-active", !!ft);
    } catch (fd) {}
  }
  function zR(ft) {
    try {
      return !!ft && (ft.branding_revoked === true || ft.reseller_suspended === true || ft.has_branding === false || !!ft.branding && (ft.branding.branding_revoked === true || ft.branding.reseller_suspended === true || ft.branding.has_branding === false));
    } catch (fd) {
      return false;
    }
  }
  function zL() {
    return "https://guardstone-admin.lovable.app/checkout?plan=timed_15d";
  }
  function zK(ft) {
    try {
      if (typeof window !== "undefined" && window.__ext_branding_blocked === true) {
        return true;
      }
      if (typeof localStorage !== "undefined" && localStorage.getItem("nx_branding_blocked") === "1") {
        return true;
      }
      return zR(ft);
    } catch (fd) {
      return zR(ft);
    }
  }
  function zn() {
    try {
      localStorage.removeItem("ext_branding");
    } catch (ft) {}
    try {
      localStorage.removeItem("ext_custom_logo");
    } catch (fd) {}
    try {
      localStorage.setItem("nx_branding_blocked", "1");
    } catch (fJ) {}
    try {
      window.__ext_branding_support = null;
      window.__ext_renewal_url = zL();
      window.__ext_branding_blocked = true;
    } catch (fc) {}
  }
  function zh() {
    try {
      localStorage.removeItem("nx_branding_blocked");
    } catch (ft) {}
    try {
      window.__ext_branding_blocked = false;
    } catch (fd) {}
  }
  function zN(ft, fd) {
    try {
      if (!zR(ft)) {
        return fd;
      }
      return ft && ft.renewal_url && String(ft.renewal_url).trim() || zL();
    } catch (fJ) {
      return fd;
    }
  }
  function zt(ft) {
    try {
      if (!ft) {
        return;
      }
      const fd = ft.error_subtype || ft.error_code || "unknown";
      const fJ = zE[fd];
      const fc = fJ && fJ.title || ft.error_display || "Não foi possível concluir";
      const fU = fJ && fJ.description || ft.error_help || ft.error_message || "Ocorreu um erro inesperado.";
      const fg = fJ && fJ.steps || [];
      const fr = ft.action_label;
      let fZ = zN(ft, ft.action_url);
      const fl = zR(ft) || zK(ft && ft.branding);
      if (fl) {
        zn();
        fZ = zL();
      }
      try {
        const fb = (fa, fu) => {
          if (!fa || !fu || !/^https?:/i.test(fa)) {
            return fa;
          }
          try {
            const fY = new URL(fa);
            if (!fY.searchParams.get("key")) {
              fY.searchParams.set("key", fu);
            }
            return fY.toString();
          } catch (F0) {
            const F1 = fa.includes("?") ? "&" : "?";
            return fa + F1 + "key=" + encodeURIComponent(fu);
          }
        };
        let fS = null;
        try {
          if (typeof getLicenseKey === "function") {
            fS = getLicenseKey();
          }
        } catch (fa) {}
        if (!fS && typeof window !== "undefined") {
          fS = window.__ext_active_license || window.__NEXUS_LICENSE_KEY__ || null;
        }
        if (!fS) {
          try {
            fS = localStorage.getItem("lovable_pro_license");
          } catch (fu) {}
        }
        if (fZ && fS && /\/checkout(\b|\/|\?|$)/i.test(fZ)) {
          fZ = fb(fZ, String(fS).trim());
        }
      } catch (fY) {}
      const fD = Number(ft.retry_after_seconds) || 0;
      const fV = document.getElementById("ext-error-modal");
      if (fV) {
        fV.remove();
      }
      zO();
      const fW = document.createElement("div");
      fW.id = "ext-error-modal";
      const fC = d;
      c();
      fW.style.cssText = "position:fixed;inset:0;background:rgba(3,7,18,0.55);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);z-index:2147483646;display:flex;align-items:center;justify-content:center;padding:16px;font-family:" + fC + ";animation:extErrFadeIn .22s ease;";
      const fT = F0 => String(F0 == null ? "" : F0).replace(/[&<>"']/g, F1 => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#39;"
      })[F1]);
      const fM = fg.length ? "<ol style=\"margin:10px 0 0;padding-left:20px;color:#cbd5e1;font-size:13.5px;line-height:1.65;\">" + fg.map(F0 => "<li style=\"margin-bottom:4px;\">" + fT(F0) + "</li>").join("") + "</ol>" : "";
      const fG = fr ? fZ ? "<a href=\"" + fT(fZ) + "\" target=\"_blank\" rel=\"noopener\" style=\"display:inline-block;padding:10px 18px;border-radius:10px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;font-weight:600;font-size:14px;text-decoration:none;box-shadow:0 6px 20px rgba(99,102,241,.4);\">" + fT(fr) + " →</a>" : "<button type=\"button\" data-ext-err-action=\"reload\" style=\"padding:10px 18px;border-radius:10px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;font-weight:600;font-size:14px;border:0;cursor:pointer;box-shadow:0 6px 20px rgba(99,102,241,.4);\">" + fT(fr) + "</button>" : "";
      const fP = fD > 0 ? "<div id=\"ext-err-modal-countdown\" style=\"margin-top:10px;font-size:12px;color:#94a3b8;\">Tente novamente em " + fD + "s</div>" : "";
      const fs = fd === "tempo_esgotado" || fd === "creditos_esgotados" || fd === "license_invalid";
      if (fs) {
        const F0 = fd === "creditos_esgotados";
        const F1 = F0 ? "Créditos esgotados" : "Sua licença expirou";
        let F2 = false;
        try {
          F2 = !fl && typeof IN === "function" && !!IN();
        } catch (F8) {}
        const F3 = F2 ? "Renove direto com seu fornecedor para continuar usando a extensão." : "Renove seu plano na Nexus para continuar usando a extensão.";
        const F4 = "Sua licença expirou, realize o upgrade da sua licença para continuar usando nossa extensão.";
        let F5 = "";
        let F6 = "Nexus PRO";
        try {
          if (!fl && typeof In === "function") {
            F5 = In() || "";
          }
        } catch (F9) {}
        try {
          if (!fl && typeof Ih === "function") {
            F6 = Ih() || F6;
          }
        } catch (Fz) {}
        if (!fZ) {
          try {
            const FI = fl ? {} : window.__ext_branding_support || {};
            fZ = ft && ft.renewal_url && String(ft.renewal_url).trim() || FI.renewal_url && String(FI.renewal_url).trim() || zL();
            let Ff = null;
            try {
              if (typeof getLicenseKey === "function") {
                Ff = getLicenseKey();
              }
            } catch (FF) {}
            if (!Ff) {
              Ff = window.__ext_active_license || null;
            }
            if (!Ff) {
              try {
                Ff = localStorage.getItem("lovable_pro_license");
              } catch (Fv) {}
            }
            if (Ff && /\/checkout(\b|\/|\?|$)/i.test(fZ)) {
              try {
                const FH = new URL(fZ);
                if (!FH.searchParams.get("key")) {
                  FH.searchParams.set("key", String(Ff).trim());
                }
                fZ = FH.toString();
              } catch (Fj) {
                fZ += (fZ.includes("?") ? "&" : "?") + "key=" + encodeURIComponent(String(Ff).trim());
              }
            }
          } catch (FA) {}
        }
        const F7 = fr || "Renovar agora";
        fW.innerHTML = "<div role=\"dialog\" aria-modal=\"true\" style=\"background:linear-gradient(180deg, rgba(24,26,38,.98), rgba(16,18,28,.98));color:#e5e7eb;max-width:440px;width:100%;border-radius:18px;border:1px solid rgba(99,102,241,.35);box-shadow:0 30px 80px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.04);padding:28px 26px;text-align:center;animation:extErrSlideUp .28s ease;\">\n          <div style=\"display:flex;flex-direction:column;align-items:center;gap:8px;margin:0 0 18px;\">\n            " + (F5 ? "<img src=\"" + fT(F5) + "\" alt=\"" + fT(F6) + "\" style=\"max-width:84px;max-height:84px;object-fit:contain;display:block;background:transparent;border:0;\" onerror=\"this.style.display='none'\"/>" : "<svg width=\"30\" height=\"30\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#a5b4fc\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/></svg>") + "\n            " + (F6 ? "<span style=\"font-size:12px;font-weight:600;color:#cbd5e1;letter-spacing:.02em;\">" + fT(F6) + "</span>" : "") + "\n          </div>\n          <h2 style=\"margin:0 0 6px;font-size:20px;font-weight:700;color:#fff;letter-spacing:-.01em;\">" + fT(F1) + "</h2>\n          <p style=\"margin:0 0 14px;font-size:13px;color:#a5b4fc;font-weight:500;\">" + fT(F3) + "</p>\n          <p style=\"margin:0 0 22px;font-size:14px;line-height:1.55;color:#cbd5e1;\">" + fT(F4) + "</p>\n          <div style=\"display:flex;flex-direction:column;gap:10px;\">\n            <a href=\"" + fT(fZ || "#") + "\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"display:flex;align-items:center;justify-content:center;gap:10px;width:100%;padding:14px 18px;border-radius:12px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;font-weight:700;font-size:14px;letter-spacing:.02em;text-decoration:none;box-shadow:0 10px 26px rgba(99,102,241,.35);\">\n              <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-3-6.7L21 8\"/><path d=\"M21 3v5h-5\"/></svg>\n              " + fT(F7) + " →\n            </a>\n            <button type=\"button\" data-ext-err-action=\"switch-key\" style=\"display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:12px 18px;border-radius:12px;background:rgba(239,68,68,.08);color:#fca5a5;font-weight:600;font-size:13px;letter-spacing:.02em;border:1px solid rgba(239,68,68,.28);cursor:pointer;\">\n              <svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"/><polyline points=\"16 17 21 12 16 7\"/><line x1=\"21\" y1=\"12\" x2=\"9\" y2=\"12\"/></svg>\n              Sair e ativar com outra Key\n            </button>\n          </div>\n          <div style=\"margin-top:14px;font-size:10px;color:#475569;font-family:ui-monospace,SFMono-Regular,monospace;text-align:right;letter-spacing:.4px;\">code: " + fT(fd) + "</div>\n        </div>";
      } else {
        fW.innerHTML = "<div role=\"dialog\" aria-modal=\"true\" style=\"background:linear-gradient(180deg,#0f172a,#0b1220);color:#f1f5f9;max-width:480px;width:100%;border-radius:18px;border:1px solid rgba(148,163,184,.15);box-shadow:0 30px 80px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.05);padding:26px;animation:extErrSlideUp .28s ease;\">\n          <div style=\"display:flex;align-items:flex-start;gap:14px;\">\n            <div style=\"flex-shrink:0;width:44px;height:44px;border-radius:50%;background:radial-gradient(circle at 30% 30%,rgba(239,68,68,.35),rgba(239,68,68,.1));color:#fca5a5;display:flex;align-items:center;justify-content:center;font-size:22px;border:1px solid rgba(239,68,68,.25);\">⚠️</div>\n            <div style=\"flex:1;min-width:0;\">\n              <h2 style=\"margin:0;font-size:17px;font-weight:700;color:#f8fafc;line-height:1.3;letter-spacing:-.01em;\">" + fT(fc) + "</h2>\n              <p style=\"margin:6px 0 0;font-size:14px;line-height:1.55;color:#cbd5e1;\">" + fT(fU) + "</p>\n            </div>\n            <button type=\"button\" data-ext-err-action=\"close\" aria-label=\"Fechar\" style=\"flex-shrink:0;background:transparent;color:#64748b;border:0;cursor:pointer;font-size:22px;line-height:1;padding:0 4px;\">×</button>\n          </div>\n          " + (fg.length ? "<div style=\"margin-top:16px;padding:14px 16px;background:rgba(99,102,241,.08);border:1px solid rgba(99,102,241,.2);border-radius:12px;\"><div style=\"font-size:11px;font-weight:700;color:#a5b4fc;text-transform:uppercase;letter-spacing:.6px;\">O que você pode fazer</div>" + fM + "</div>" : "") + "\n          " + fP + "\n          <div style=\"margin-top:20px;display:flex;gap:8px;justify-content:flex-end;align-items:center;flex-wrap:wrap;\">\n            <button type=\"button\" data-ext-err-action=\"close\" style=\"padding:10px 16px;border-radius:10px;background:transparent;color:#cbd5e1;font-weight:500;font-size:14px;border:1px solid #334155;cursor:pointer;\">Entendi</button>\n            " + fG + "\n          </div>\n          <div style=\"margin-top:14px;font-size:10px;color:#475569;font-family:ui-monospace,SFMono-Regular,monospace;text-align:right;letter-spacing:.4px;\">code: " + fT(fd) + "</div>\n        </div>";
      }
      const fq = () => {
        try {
          fW.remove();
        } catch (FX) {}
        zQ(false);
        document.removeEventListener("keydown", fy);
      };
      const fm = () => {
        if (!confirm("Sair desta licença e ativar a extensão com outra Key?")) {
          return;
        }
        try {
          ["lovable_pro_license", "lovable_pro_session_id", "lovable_pro_session_token", "lovable_pro_soft_lock_reason", "ext_branding", "ext_custom_logo", "ext_last_active_skill", "ext_skill_changed_at", "ext_user_data", "ext_locked_reason", "nexus_pro_fingerprint", "nexus_monitor_enabled"].forEach(FX => {
            try {
              localStorage.removeItem(FX);
            } catch (FB) {}
          });
        } catch (FX) {}
        try {
          sessionStorage.removeItem("lovable_pro_session_id");
        } catch (FB) {}
        try {
          window.__ext_active_license = null;
          window.__ext_branding_support = null;
          window.__ext_renewal_url = null;
          window.__ext_locked_reason = null;
        } catch (Fi) {}
        try {
          fW.remove();
        } catch (Fp) {}
        zQ(false);
        setTimeout(() => {
          try {
            location.reload();
          } catch (Fx) {}
        }, 80);
      };
      const fy = FX => {
        if (FX.key === "Escape" && !fs) {
          fq();
        }
      };
      fW.addEventListener("click", FX => {
        const FB = FX.target;
        if (FB === fW && !fs) {
          return fq();
        }
        const Fi = FB && FB.closest ? FB.closest("[data-ext-err-action]") : null;
        const Fp = Fi && Fi.getAttribute("data-ext-err-action");
        if (Fp === "close") {
          fq();
        }
        if (Fp === "reload") {
          location.reload();
        }
        if (Fp === "switch-key") {
          fm();
        }
      });
      document.addEventListener("keydown", fy);
      document.body.appendChild(fW);
      zQ(true);
      if (fD > 0) {
        let FX = fD;
        const FB = fW.querySelector("#ext-err-modal-countdown");
        const Fi = setInterval(() => {
          FX--;
          if (!document.body.contains(fW) || FX <= 0) {
            clearInterval(Fi);
            if (FB) {
              FB.textContent = "Pronto para tentar novamente";
            }
            return;
          }
          if (FB) {
            FB.textContent = "Tente novamente em " + FX + "s";
          }
        }, 1000);
      }
    } catch (Fp) {
      console.warn("[NexusPRO] showExtErrorModal falhou:", Fp && Fp.message);
    }
  }
  function zd() {
    if (document.getElementById("nx-rail-toast-style")) {
      return;
    }
    const ft = document.createElement("style");
    ft.id = "nx-rail-toast-style";
    c();
    const fd = d;
    ft.textContent = "\n      @keyframes nxToastIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}\n      @keyframes nxToastOut{to{opacity:0;transform:translateY(-8px)}}\n      .nx-rail-toast{position:fixed;z-index:2147483645;min-width:280px;max-width:360px;background:linear-gradient(180deg,#0f172a,#0b1220);color:#f1f5f9;border:1px solid rgba(148,163,184,.15);border-radius:14px;padding:14px 16px;font:500 13px/1.45 " + fd + ";box-shadow:0 18px 44px rgba(0,0,0,.5);animation:nxToastIn .22s ease;}\n      .nx-rail-toast.nx-toast-warn{border-left:3px solid #f59e0b}\n      .nx-rail-toast.nx-toast-error{border-left:3px solid #ef4444}\n      .nx-rail-toast.nx-toast-info{border-left:3px solid #3b82f6}\n      .nx-rail-toast .nx-toast-title{font-weight:700;font-size:13.5px;color:#f8fafc;margin-bottom:4px;display:flex;align-items:center;gap:8px}\n      .nx-rail-toast .nx-toast-desc{font-size:12.5px;color:#cbd5e1;line-height:1.5}\n      .nx-rail-toast .nx-toast-actions{margin-top:10px;display:flex;gap:6px;justify-content:flex-end}\n      .nx-rail-toast button{background:transparent;border:1px solid #334155;color:#cbd5e1;font-size:11.5px;padding:5px 10px;border-radius:6px;cursor:pointer;font-family:inherit}\n      .nx-rail-toast button.nx-primary{background:linear-gradient(135deg,#6366f1,#8b5cf6);border-color:transparent;color:#fff;font-weight:600}\n      .nx-rail-toast .nx-toast-close{position:absolute;top:6px;right:8px;background:none;border:0;color:#64748b;font-size:18px;line-height:1;cursor:pointer;padding:0 4px}\n    ";
    document.head.appendChild(ft);
  }
  function zJ({
    level = "error",
    title: ft,
    description: fd,
    subtype: fJ,
    actionLabel: fc,
    actionUrl: fU
  } = {}) {
    try {
      zd();
      const fg = document.createElement("div");
      fg.className = "nx-rail-toast nx-toast-" + level;
      fg.style.right = "24px";
      fg.style.top = "24px";
      const fr = {
        error: "⚠️",
        warn: "⏳",
        info: "ℹ️"
      };
      const fZ = fD => String(fD == null ? "" : fD).replace(/[&<>"']/g, fV => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#39;"
      })[fV]);
      fg.innerHTML = "\n        <button type=\"button\" class=\"nx-toast-close\" aria-label=\"Fechar\">×</button>\n        <div class=\"nx-toast-title\">" + (fr[level] || "•") + " " + fZ(ft || "Erro") + "</div>\n        " + (fd ? "<div class=\"nx-toast-desc\">" + fZ(fd) + "</div>" : "") + "\n        <div class=\"nx-toast-actions\">\n          <button type=\"button\" data-nx-act=\"details\">Detalhes</button>\n          " + (fc ? "<button type=\"button\" class=\"nx-primary\" data-nx-act=\"action\">" + fZ(fc) + "</button>" : "") + "\n        </div>\n      ";
      document.body.appendChild(fg);
      const fl = () => {
        fg.style.animation = "nxToastOut .18s ease forwards";
        setTimeout(() => {
          try {
            fg.remove();
          } catch (fD) {}
        }, 200);
      };
      fg.querySelector(".nx-toast-close")?.addEventListener("click", fl);
      fg.querySelector("[data-nx-act=\"details\"]")?.addEventListener("click", () => {
        try {
          zt({
            error_subtype: fJ,
            error_display: ft,
            error_help: fd,
            action_label: fc,
            action_url: fU
          });
        } catch (fD) {}
        fl();
      });
      if (fU) {
        fg.querySelector("[data-nx-act=\"action\"]")?.addEventListener("click", () => {
          window.open(fU, "_blank", "noopener");
          fl();
        });
      }
      if (level !== "error") {
        setTimeout(fl, 8000);
      }
    } catch (fD) {
      console.warn("[NexusPRO] nxShowRichRailToast falhou:", fD?.message);
    }
  }
  const zc = 30000;
  const zU = new Map();
  function zg(ft, fd = {}) {
    try {
      if (!ft) {
        return;
      }
      const fJ = ft.error_subtype || ft.error_code || ft.error_type || ft.error || "unknown";
      const fc = zk[fJ] || fd.severity || "error";
      if (!fd.force) {
        const fZ = zU.get(fJ) || 0;
        if (Date.now() - fZ < zc) {
          return;
        }
      }
      zU.set(fJ, Date.now());
      const fU = zE[fJ];
      const fg = fU && fU.title || ft.error_display || "Erro inesperado";
      const fr = fU && fU.description || ft.error_help || ft.error_message || "";
      try {
        if (fd.silent !== true) {
          const fl = zo(fJ, ft.error_type || ft.error_code);
          z3(fl);
        }
      } catch (fD) {}
      if (fc === "blocking") {
        zt(ft);
      } else {
        const fV = fc === "warn" ? "warn" : fc === "info" ? "info" : "error";
        zJ({
          level: fV,
          title: fg,
          description: fr,
          subtype: fJ,
          actionLabel: ft.action_label,
          actionUrl: zN(ft, ft.action_url)
        });
      }
    } catch (fW) {
      console.warn("[NexusPRO] nxReportError falhou:", fW?.message);
      try {
        zt(ft);
      } catch (fC) {}
    }
  }
  try {
    if (typeof window !== "undefined") {
      window.__nx_reportError = zg;
      window.__nx_showErrorModal = zt;
    }
  } catch (ft) {}
  const zr = /(api2?\.lovable\.dev|lovable\.app).*(messages|tools-respond|chat)|dispatch-lovable|proxy-command|fn-px01|fn-dx02/i;
  const zZ = [{
    re: /captcha/i,
    subtype: "captcha_required"
  }, {
    re: /daily.{0,5}limit|fast.?mode.?daily/i,
    subtype: "fast_mode_daily_limit"
  }, {
    re: /insufficient.{0,10}credit|no.{0,5}credit|workspace.{0,10}credit/i,
    subtype: "lovable_workspace_no_credits"
  }, {
    re: /invalid.{0,5}token|token.{0,5}expired|unauthorized/i,
    subtype: "lovable_invalid_token"
  }, {
    re: /rate.{0,5}limit|too.{0,5}many/i,
    subtype: "transient_rate_limit"
  }, {
    re: /sandbox.{0,15}unavailable|preview.{0,15}restart/i,
    subtype: "lovable_sandbox_unavailable"
  }];
  async function zl(fd, fJ) {
    try {
      if (!fd || !fJ) {
        return;
      }
      const fc = String(fJ);
      if (fc.includes("api.lovable.dev/projects/") && fc.includes("/details")) {
        try {
          const fW = await fd.clone().json().catch(() => null);
          if (fW && fW.id) {
            window.__NEXUS_PROJECT_DETAILS__ = fW;
            if (fW.workspace_id) {
              localStorage.setItem("ext_last_workspace_id", String(fW.workspace_id));
            }
          }
        } catch (fC) {}
      }
      if (!zr.test(fc)) {
        return;
      }
      const fU = fd.headers?.get?.("content-type") || "";
      if (!/json/i.test(fU)) {
        return;
      }
      const fg = await fd.clone().text().catch(() => "");
      if (!fg || fg.length > 200000) {
        return;
      }
      let fr = null;
      try {
        fr = JSON.parse(fg);
      } catch (fT) {
        return;
      }
      if (!fr || typeof fr !== "object") {
        return;
      }
      let fZ = fr.error_subtype || fr.error_code || fr.error_type || null;
      const fl = fr.error_display || fr.error_message || fr.message || "";
      const fD = fd.status >= 400;
      const fV = !!fr.error || !!fr.error_display || fr.blocked === true || fr.success === false;
      if (!fZ && !fD && !fV) {
        return;
      }
      if (!fZ && fl) {
        for (const fM of zZ) {
          if (fM.re.test(fl)) {
            fZ = fM.subtype;
            break;
          }
        }
      }
      if (!fZ) {
        fZ = fD ? "upstream_error" : "unknown";
      }
      zg({
        error_subtype: fZ,
        error_type: fr.error_type,
        error_display: fl || undefined,
        error_help: fr.error_help || undefined,
        action_label: fr.action_label,
        action_url: fr.action_url,
        retry_after_seconds: fr.retry_after_seconds
      });
    } catch (fG) {}
  }
  try {
    if (typeof requestIdleCallback === "function") {
      requestIdleCallback(() => a().catch(() => {}));
    } else {
      setTimeout(() => a().catch(() => {}), 2000);
    }
  } catch (fd) {}
  async function zD(fJ, fc, fU) {
    const fg = await I7(fJ, fc);
    zl(fg, fU).catch(() => {});
    return fg;
  }
  async function zV(fJ, fc) {
    try {
      if (fc && typeof FormData !== "undefined" && fc.body instanceof FormData) {
        return {
          raw: "[formdata]",
          parsed: zC(fc.body)
        };
      }
      if (fc && typeof fc.body === "string") {
        return {
          raw: fc.body,
          parsed: zW(fc.body)
        };
      }
      if (fJ instanceof Request && !fJ.bodyUsed) {
        const fU = fJ.headers && fJ.headers.get ? String(fJ.headers.get("content-type") || "") : "";
        if (/multipart\/form-data|application\/x-www-form-urlencoded/i.test(fU) && typeof fJ.clone().formData === "function") {
          try {
            const fr = zC(await fJ.clone().formData());
            if (fr && (zy(fr) || zb(fr).files.length)) {
              return {
                raw: "[formdata]",
                parsed: fr
              };
            }
          } catch (fZ) {}
        }
        const fg = await fJ.clone().text();
        return {
          raw: fg,
          parsed: zW(fg)
        };
      }
    } catch (fl) {}
    return {
      raw: null,
      parsed: null
    };
  }
  function zW(fJ) {
    try {
      return JSON.parse(fJ);
    } catch (fc) {
      return null;
    }
  }
  function zC(fJ) {
    const fc = {
      message: "",
      files: [],
      attachments: [],
      optimisticImageUrls: []
    };
    try {
      if (!fJ || typeof fJ.entries !== "function") {
        return fc;
      }
      for (const [fU, fg] of fJ.entries()) {
        const fr = String(fU || "").toLowerCase();
        const fZ = typeof Blob !== "undefined" && fg instanceof Blob;
        if (typeof fg === "string") {
          const fl = fg.trim();
          const fD = zW(fl);
          if (fD && typeof fD === "object") {
            if (!fc.message) {
              fc.message = zy(fD);
            }
            const fV = zb(fD);
            fc.files.push(...fV.files);
            fc.attachments.push(...fV.files);
            fc.optimisticImageUrls.push(...fV.optimisticImageUrls);
          } else if (/^(message|prompt|content|text|user_message)$/i.test(fr) && fl) {
            fc.message = fl;
          } else if (/(file|files|attachment|attachments|image|images|media|blob|blobs|upload)/i.test(fr) && fl) {
            fc.files.push({
              name: fl,
              file_name: fl,
              source: "formdata",
              field: fU
            });
            fc.attachments.push({
              name: fl,
              file_name: fl,
              source: "formdata",
              field: fU
            });
          }
        } else if (fZ || /(file|files|attachment|attachments|image|images|media|blob|blobs|upload)/i.test(fr)) {
          const fW = fg && (fg.name || fg.fileName) || fU || "anexo";
          const fC = {
            name: fW,
            file_name: fW,
            mime_type: fg && fg.type || null,
            type: fg && fg.type || null,
            size: fg && fg.size || null,
            source: "formdata",
            field: fU
          };
          fc.files.push(fC);
          fc.attachments.push(fC);
        }
      }
    } catch (fT) {}
    return fc;
  }
  const zT = 120000;
  let zM = null;
  function zG(fJ) {
    return typeof fJ === "string" && /\/files\/(?:generate-upload-url|upload-url)(\?|$|#)/i.test(fJ);
  }
  function zP(fJ) {
    try {
      const fc = String(fJ || "").match(/gpt-engineer-file-uploads\/[^/]+\/([a-f0-9-]{36})/i);
      if (fc) {
        return fc[1];
      } else {
        return null;
      }
    } catch (fU) {
      return null;
    }
  }
  async function zs(fJ, fc) {
    try {
      if (!zG(fJ) || !fc || !fc.ok) {
        return;
      }
      const fU = await fc.clone().json().catch(() => null);
      if (!fU || typeof fU !== "object") {
        return;
      }
      const fg = fU.file_id || fU.id || zP(fU.url || fU.upload_url || fU.signed_url);
      if (!fg) {
        return;
      }
      zM = {
        file_id: fg,
        id: fg,
        file_name: fU.file_name || fU.name || "anexo",
        name: fU.file_name || fU.name || "anexo",
        mime_type: fU.mime_type || fU.type || null,
        type: fU.mime_type || fU.type || null,
        url: fU.file_url || fU.url || fU.upload_url || null,
        file_url: fU.file_url || fU.url || fU.upload_url || null,
        ts: Date.now()
      };
    } catch (fr) {}
  }
  function zq() {
    try {
      if (!zM || Date.now() - (zM.ts || 0) > zT) {
        return null;
      }
      const {
        ts: fJ,
        ...fc
      } = zM;
      return fc;
    } catch (fU) {
      return null;
    }
  }
  function zm(fJ) {
    for (const fc of fJ) {
      if (typeof fc === "string" && fc.trim()) {
        return fc.trim();
      }
    }
    return "";
  }
  function zy(fJ) {
    if (!fJ || typeof fJ !== "object") {
      return "";
    }
    const fc = Array.isArray(fJ.messages) && fJ.messages.length ? fJ.messages[fJ.messages.length - 1] : null;
    return zm([fJ.message, fJ.content, fJ.text, fJ.user_message, fJ.prompt, fc && (typeof fc === "string" ? fc : fc.content)]);
  }
  function zb(fJ) {
    const fc = [];
    const fU = [];
    const fg = new Set();
    const fr = fl => {
      if (!fl) {
        return;
      }
      const fD = typeof fl === "string" ? fl : JSON.stringify(fl);
      if (fg.has(fD)) {
        return;
      }
      fg.add(fD);
      fc.push(fl);
    };
    const fZ = fl => {
      if (Array.isArray(fl)) {
        fl.forEach(fr);
      }
    };
    try {
      fZ(fJ?.files);
      fZ(fJ?.attachments);
      fZ(fJ?.fileUploads);
      fZ(fJ?.uploadedFiles);
      fZ(fJ?.uploaded_files);
      fZ(fJ?.selectedFiles);
      fZ(fJ?.images);
      fZ(fJ?.media);
      fZ(fJ?.blobs);
      fZ(fJ?.message?.files);
      fZ(fJ?.message?.attachments);
      fZ(fJ?.message?.fileUploads);
      fZ(fJ?.message?.images);
      fZ(fJ?.message?.media);
      fZ(fJ?.message?.blobs);
      fZ(fJ?.metadata?.files);
      fZ(fJ?.metadata?.attachments);
      fZ(fJ?.metadata?.images);
      fZ(fJ?.metadata?.media);
      fZ(fJ?.metadata?.blobs);
      fZ(fJ?.data?.files);
      fZ(fJ?.data?.attachments);
      fZ(fJ?.data?.images);
      fZ(fJ?.data?.media);
      fZ(fJ?.data?.blobs);
      if (Array.isArray(fJ?.optimisticImageUrls)) {
        fU.push(...fJ.optimisticImageUrls.filter(Boolean));
      }
      if (Array.isArray(fJ?.imageUrls)) {
        fU.push(...fJ.imageUrls.filter(Boolean));
      }
      if (Array.isArray(fJ?.image_urls)) {
        fU.push(...fJ.image_urls.filter(Boolean));
      }
    } catch (fl) {}
    return {
      files: fc,
      optimisticImageUrls: fU
    };
  }
  function zS(fJ) {
    const fc = Date.now();
    const fU = fJ?.id || "umsg_" + fc;
    const fg = fJ?.ai_message_id || "aimsg_" + fc;
    const fr = fJ?.thread_id || "main";
    const fZ = new Date().toISOString();
    const fl = JSON.stringify({
      id: fU,
      message_id: fU,
      thread_id: fr,
      status: "completed",
      state: "completed",
      finished: true,
      done: true,
      intercepted_by: "nexus",
      created_at: fZ,
      updated_at: fZ
    });
    return new Response(fl, {
      status: 202,
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "no-store",
        "x-nexus-intercepted": "1"
      }
    });
  }
  async function za(fJ, fc) {
    const fU = window.__NEXUS_SUPABASE_URL__ || E;
    const fg = window.__NEXUS_LICENSE_KEY__ || "";
    const fr = window.__NEXUS_LOVABLE_TOKEN__ || "";
    const fZ = window.__NEXUS_PRO_VERSION__ || "1.0";
    const fl = Z();
    const fD = window.__NEXUS_PROJECT_DETAILS__ || {};
    const fV = l(fr);
    const fW = (() => {
      try {
        return localStorage.getItem("lovable_pro_session_id") || null;
      } catch (fy) {
        return null;
      }
    })();
    if (!fg) {
      zg({
        error_subtype: "missing_license_header"
      }, {
        force: true
      });
      Q("dispatch abortado: license_key ausente");
      return {
        ok: false,
        error: "missing_license"
      };
    }
    if (!fr) {
      zg({
        error_subtype: "missing_token_lovable"
      }, {
        force: true
      });
      Q("dispatch abortado: token_lovable ausente");
      return {
        ok: false,
        error: "missing_token_lovable"
      };
    }
    if (!fc) {
      zg({
        error_subtype: "missing_projeto_id"
      }, {
        force: true
      });
      Q("dispatch abortado: projeto_id ausente");
      return {
        ok: false,
        error: "missing_projeto_id"
      };
    }
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(fc)) {
      zg({
        error_subtype: "invalid_projeto_id"
      }, {
        force: true
      });
      Q("dispatch abortado: projeto_id não é UUID válido", fc);
      return {
        ok: false,
        error: "invalid_projeto_id"
      };
    }
    const fC = Array.isArray(fJ?.files) && fJ.files.length > 0 ? fJ.files : Array.isArray(fJ?.attachments) ? fJ.attachments : [];
    const fT = Array.isArray(fJ?.optimisticImageUrls) ? fJ.optimisticImageUrls : [];
    const fM = {
      projeto_id: fc,
      token_lovable: fr,
      mensagem: String(fJ?.message || "").trim(),
      modo_pensar: false,
      dispatch_mode: "fast",
      long_running: false,
      rota_atual: location.pathname,
      current_page: location.pathname,
      current_viewport_width: window.innerWidth || 1920,
      current_viewport_height: window.innerHeight || 1080,
      current_viewport_dpr: window.devicePixelRatio || 1,
      ai_message_id: fJ?.ai_message_id || null,
      thread_id: fJ?.thread_id || null,
      intercepted_message_id: fJ?.id || null,
      intercepted_view: fJ?.view || "preview",
      session_replay: "[]",
      chat_only: fJ?.chat_only === true,
      model: fJ?.model || null,
      contains_error: false,
      intent: fJ?.intent || null,
      message_intent_metadata: fJ?.message_intent_metadata || null,
      custom_payload: null,
      optimisticImageUrls: fT,
      selected_elements: Array.isArray(fJ?.selected_elements) ? fJ.selected_elements : [],
      files: fC,
      attachments: Array.isArray(fJ?.attachments) ? fJ.attachments : fC,
      session_id: fW,
      projeto_nome: fD?.name || null,
      projeto_visibilidade: fD?.visibility || null,
      projeto_publicado: fD?.is_published ?? null,
      projeto_url: fD?.url || null,
      projeto_screenshot: fD?.latest_screenshot_url || null,
      source: "native-composer-intercept",
      history_buffer: [],
      context_class: "architectural",
      session_headers: fl,
      lovable_workspace_id: fD?.workspace_id || (() => {
        try {
          return localStorage.getItem("ext_last_workspace_id") || null;
        } catch (fy) {
          return null;
        }
      })(),
      lovable_user_id: fV.user_id || fV.sub || null,
      lovable_email: fV.email || null,
      lovable_federated_id: null,
      lovable_account_created_at: null
    };
    const fG = 3;
    let fP = 0;
    let fs = null;
    let fq = null;
    let fm = null;
    while (fP < fG) {
      const fy = new AbortController();
      const fb = setTimeout(() => {
        try {
          fy.abort();
        } catch (fS) {}
      }, 30000);
      try {
        const fS = await I7.call(window, fU + "/functions/v1/fn-px01", {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            "x-license-key": fg,
            "x-ext-version": String(fZ),
            "x-lovable-auth": fr,
            "x-browser-session-id": fl["x-browser-session-id"] || "",
            "x-client-git-sha": fl["x-client-git-sha"] || ""
          },
          body: JSON.stringify({
            ...fM,
            _nexus_attempt: fP + 1
          }),
          signal: fy.signal
        });
        const fa = await fS.clone().json().catch(() => ({}));
        fs = fS;
        fq = fa;
        fm = null;
        O("fn-px01 status (tentativa " + (fP + 1) + "/" + fG + "):", fS.status, fa?.success === false ? fa : "ok");
        IJ(fa);
        if (fa?.session_id) {
          try {
            localStorage.setItem("lovable_pro_session_id", fa.session_id);
            localStorage.setItem("lovable_pro_session_token", fg);
          } catch (F1) {}
        }
        if (fS.ok && fa && fa.success !== false && (typeof fa.command_count === "number" || typeof fa.credit_limit === "number")) {
          try {
            window.dispatchEvent(new CustomEvent("nexus-pro:usage-updated", {
              detail: {
                command_count: typeof fa.command_count === "number" ? fa.command_count : null,
                credit_limit: typeof fa.credit_limit === "number" ? fa.credit_limit : null
              }
            }));
          } catch (F2) {}
        }
        const fu = !fS.ok || fa?.success === false;
        const fY = fu && (fa?.should_retry === true || fa?.should_retry !== false && fS.status >= 500);
        if (!fu || !fY || fP === fG - 1) {
          if (fu) {
            zg({
              error_subtype: fa?.error_subtype || fa?.error_code || (fS.status >= 500 ? "upstream_error" : "unknown"),
              error_type: fa?.error_type,
              error_code: fa?.error_code,
              error_display: fa?.error_display,
              error_help: fa?.error_help || fa?.error_message || fa?.error || "Status " + fS.status,
              error_message: fa?.error_message,
              action_label: fa?.action_label,
              action_url: fa?.action_url,
              retry_after_seconds: fa?.retry_after_seconds
            });
            Q("dispatch retornou erro:", fa?.error_display || fa?.error_message || fa?.error || fS.status);
          }
          if (fu) {
            return {
              ok: false,
              status: fS.status,
              error: fa?.error_display || fa?.error_message || fa?.error || "HTTP " + fS.status
            };
          } else {
            return {
              ok: true,
              status: fS.status,
              data: fa
            };
          }
        }
        const F0 = fa?.retry_after_seconds ? Math.min(8000, fa.retry_after_seconds * 1000) : U(fP);
        O("fn-px01 should_retry — aguardando " + F0 + "ms antes de reenviar");
        await new Promise(F3 => setTimeout(F3, F0));
      } catch (F3) {
        const F4 = F3 && (F3.name === "AbortError" || F3.code === 20);
        fm = F3;
        if (fP < fG - 1) {
          const F5 = U(fP);
          Q("fn-px01 falhou (tentativa " + (fP + 1) + ") — retry em " + F5 + "ms:", F3 && (F3.message || F3));
          await new Promise(F6 => setTimeout(F6, F5));
        } else {
          zg({
            error_subtype: F4 ? "lovable_timeout" : "network_error",
            error_display: F4 ? "Nexus não respondeu a tempo" : "Falha de comunicação Nexus",
            error_help: F3 && (F3.message || String(F3))
          }, {
            force: true
          });
          Q("fn-px01 falhou definitivamente:", F3 && (F3.message || F3));
          return {
            ok: false,
            error: F3 && (F3.message || String(F3))
          };
        }
      } finally {
        clearTimeout(fb);
      }
      fP++;
    }
    return {
      ok: false,
      error: "esgotou_tentativas"
    };
  }
  try {
    window.__nexus_dispatchPrompt = function (fJ, fc, fU) {
      var fg = Object.assign({
        message: String(fJ || ""),
        view: "preview",
        files: [],
        selected_elements: []
      }, fU || {});
      return za(fg, fc);
    };
  } catch (fJ) {}
  const zu = /\/tools\/respond(\/|\?|$|#)/i;
  const zY = 30000;
  const I0 = window.__nexus_plan_dedup instanceof Map ? window.__nexus_plan_dedup : window.__nexus_plan_dedup = new Map();
  function I1() {
    try {
      return localStorage.getItem("nexus_intercept_hard_kill") === "1";
    } catch (fc) {
      return false;
    }
  }
  function I2(fc) {
    try {
      const fg = String(fc).match(/[?&]project_id=([^&]+)/i);
      if (fg) {
        return decodeURIComponent(fg[1]);
      }
    } catch (fr) {}
    const fU = String(fc).match(/\/projects\/([^/?#]+)/i);
    if (fU) {
      return fU[1];
    }
    try {
      const fZ = location.href.split("/projects/")[1];
      if (fZ) {
        return fZ.split(/[/?#]/)[0];
      }
    } catch (fl) {}
    return null;
  }
  function I3(fc) {
    const fU = String(fc?.tool_name || "").toLowerCase();
    if (fU.startsWith("supabase")) {
      return true;
    }
    if (fU.includes("migration")) {
      return true;
    }
    if (typeof fc?.migration_sql === "string" && fc.migration_sql.trim()) {
      return true;
    }
    if (typeof fc?.sql === "string" && fc.sql.trim()) {
      return true;
    }
    return false;
  }
  function I4(fc, fU) {
    if (!fU || fU === 204) {
      return new Response(null, {
        status: 204,
        headers: {
          "x-ext-intercepted": String(fc || "plan-approval"),
          "cache-control": "no-store"
        }
      });
    }
    return new Response(JSON.stringify({
      ok: false,
      blocked: true,
      reason: String(fc || "blocked")
    }), {
      status: fU,
      headers: {
        "content-type": "application/json; charset=utf-8",
        "x-ext-intercepted": String(fc || "blocked"),
        "cache-control": "no-store"
      }
    });
  }
  async function I5(fc, fU) {
    try {
      const fg = fU && fU.body;
      if (fg != null) {
        if (typeof fg === "string") {
          return fg;
        }
        if (fg instanceof Blob) {
          return await fg.text();
        }
        if (fg instanceof ArrayBuffer) {
          return new TextDecoder("utf-8").decode(fg);
        }
        if (ArrayBuffer.isView(fg)) {
          return new TextDecoder("utf-8").decode(fg.buffer);
        }
        if (typeof URLSearchParams !== "undefined" && fg instanceof URLSearchParams) {
          return fg.toString();
        }
        if (typeof FormData !== "undefined" && fg instanceof FormData) {
          const fr = {};
          for (const [fZ, fl] of fg.entries()) {
            fr[fZ] = typeof fl === "string" ? fl : "[file]";
          }
          return JSON.stringify(fr);
        }
      }
      if (fc instanceof Request) {
        try {
          return await fc.clone().text();
        } catch (fD) {}
      }
    } catch (fV) {}
    return "";
  }
  async function I6(fc, fU, fg) {
    L("[plan] hit /tools/respond", {
      url: fg,
      method: fU && fU.method || (fc instanceof Request ? fc.method : "?")
    });
    const fr = await I5(fc, fU);
    if (!fr) {
      console.warn("[nexus-pro][plan] body vazio — passthrough (Lovable receberá o request original)");
      return zD(fc, fU, fg);
    }
    let fZ = null;
    try {
      fZ = JSON.parse(fr);
    } catch (fM) {
      console.warn("[nexus-pro][plan] JSON.parse falhou — passthrough:", fM && fM.message);
      return zD(fc, fU, fg);
    }
    if (!fZ || fZ.tool_decision !== "approved") {
      L("[plan] tool_decision=", fZ && fZ.tool_decision, "— passthrough");
      return zD(fc, fU, fg);
    }
    if (I3(fZ)) {
      L("[plan] migration/SQL detectado — passthrough");
      return zD(fc, fU, fg);
    }
    const fl = String(fZ?.user_input?.content || "").trim();
    if (!fl) {
      console.warn("[nexus-pro][plan] user_input.content vazio — passthrough");
      return zD(fc, fU, fg);
    }
    const fD = fZ.tool_call_event_id || fZ.id || null;
    const fV = Date.now();
    for (const [fG, fP] of I0) {
      if (fP <= fV) {
        I0.delete(fG);
      }
    }
    const fW = 200;
    while (I0.size > fW) {
      const fs = I0.keys().next().value;
      if (fs === undefined) {
        break;
      }
      I0.delete(fs);
    }
    if (fD && I0.has(fD)) {
      L("[plan] 🔁 aprovação duplicada ignorada:", fD);
      return I4("dedup-plan", 204);
    }
    if (fD) {
      I0.set(fD, fV + zY);
    }
    const fC = I2(fg);
    if (!fC) {
      console.warn("[nexus-pro][plan] projectId ausente — passthrough");
      return zD(fc, fU, fg);
    }
    L("[plan] 🛡️ plano aprovado → dispatch Nexus", {
      projectId: fC,
      dedupId: fD,
      contentLen: fl.length
    });
    try {
      II(fC, fl);
    } catch (fq) {}
    const fT = {
      message: fl,
      view: "preview",
      intent: "fix_error",
      contains_error: true,
      id: fZ.id || null,
      thread_id: fZ.prev_session_id || null,
      ai_message_id: null,
      files: [],
      selected_elements: [],
      message_intent_metadata: {
        fix_error_metadata: {
          errors: [{
            error_type: "build",
            error_message: fl,
            build_event_id: fZ.tool_call_event_id || "auto"
          }]
        }
      }
    };
    za(fT, fC).then(() => L("[plan] dispatch enviado com sucesso")).catch(fm => console.warn("[nexus-pro][plan] dispatch falhou:", fm && fm.message));
    return I4("plan-approval", 204);
  }
  const I7 = typeof window.__nexusNativeFetch === "function" ? window.__nexusNativeFetch : window.fetch.bind(window);
  async function I8(fc, fU) {
    const fg = fc instanceof Request ? fc.url : fc instanceof URL ? fc.href : String(fc);
    if (!n(fg)) {
      return I7(fc, fU);
    }
    try {
      const fs = t(fc, fU, "Authorization") || t(fc, fU, "authorization");
      g(fs);
      r(fc, fU);
    } catch (fq) {}
    const fr = String(fU && fU.method || (fc instanceof Request ? fc.method : "GET")).toUpperCase();
    if (fr === "POST" && zG(fg)) {
      const fm = await zD(fc, fU, fg);
      zs(fg, fm).catch(() => {});
      return fm;
    }
    if (!K() || I1()) {
      return zD(fc, fU, fg);
    }
    if (R && fr === "POST" && zu.test(fg)) {
      L("[plan] /tools/respond detectado", {
        url: fg,
        monitor: K() ? "ON" : "OFF",
        kill_switch: I1()
      });
    }
    if (fr === "POST" && zu.test(fg)) {
      try {
        return await I6(fc, fU, fg);
      } catch (fy) {
        console.error("[nexus-pro][plan] ❌ erro ao interceptar approve plan:", fy && (fy.stack || fy.message));
        return zD(fc, fU, fg);
      }
    }
    if (fr !== "POST" || !h(fg)) {
      return zD(fc, fU, fg);
    }
    const {
      raw: fZ,
      parsed: fl
    } = await zV(fc, fU);
    const fD = fU && fU.body != null || fc instanceof Request;
    if (fl === null && fZ === null && fD) {
      Q("readBody falhou num chat POST com corpo → bloqueando (fail-closed)");
      try {
        zg({
          error_subtype: "guard_blocked"
        }, {
          force: true
        });
      } catch (fb) {}
      return I4("readbody_failed", 409);
    }
    if (fl && !fl.tool_decision && fl.toolDecision) {
      fl.tool_decision = fl.toolDecision;
    }
    let {
      files: fV,
      optimisticImageUrls: fW
    } = zb(fl);
    const fC = zy(fl);
    const fT = fC.length > 0;
    let fM = false;
    if (!fT && fV.length === 0 && fW.length === 0) {
      const fS = zq();
      if (fS) {
        fV = [fS];
        fM = true;
      }
    }
    const fG = fV.length > 0 || fW.length > 0;
    if (!fl || fl.tool_decision || !fT && !fG) {
      return zD(fc, fU, fg);
    }
    fl.message = fT ? fC : "[anexo]";
    if ((!Array.isArray(fl.files) || fl.files.length === 0) && fV.length > 0) {
      fl.files = fV;
    }
    if ((!Array.isArray(fl.attachments) || fl.attachments.length === 0) && fV.length > 0) {
      fl.attachments = fV;
    }
    if ((!Array.isArray(fl.optimisticImageUrls) || fl.optimisticImageUrls.length === 0) && fW.length > 0) {
      fl.optimisticImageUrls = fW;
    }
    const fP = N(fg);
    O("comando interceptado → dispatch via Nexus", {
      projectId: fP,
      len: fl.message.length
    });
    try {
      II(fP, fl.message);
    } catch (fa) {}
    za(fl, fP).catch(() => {});
    if (fM) {
      zM = null;
    }
    return zS(fl);
  }
  if (typeof window.__nexusRegisterCore === "function") {
    window.__nexusRegisterCore(I8);
    O("interceptor registrado no guard (fail-closed → fail-safe)");
  } else {
    window.fetch = I8;
    O("guard ausente — interceptor legado instalado direto em window.fetch");
  }
  const I9 = "__nexus_fixerror_history";
  const Iz = 10;
  function II(fc, fU) {
    try {
      const fg = typeof fU === "string" ? fU.trim() : "";
      if (!fg || !fc) {
        return;
      }
      const fr = JSON.parse(localStorage.getItem(I9) || "{}");
      const fZ = Array.isArray(fr[fc]) ? fr[fc] : [];
      fZ.unshift({
        text: fg,
        ts: Date.now()
      });
      fr[fc] = fZ.slice(0, Iz);
      localStorage.setItem(I9, JSON.stringify(fr));
    } catch (fl) {
      Q("fixerror history save failed", fl && fl.message);
    }
  }
  const If = "prose prose-pulse prose-markdown-mobile dark:prose-invert md:prose-markdown prose-h1:mb-2 prose-h1:text-xl prose-h1:font-medium prose-h2:text-lg prose-h2:font-medium prose-h3:text-base prose-h3:font-medium prose-pre:my-2 prose-pre:whitespace-pre-wrap prose-pre:break-words prose-pre:bg-background prose-ol:my-2 prose-ul:my-2 prose-li:my-0 prose-hr:my-4 max-w-full whitespace-normal prose-chat";
  const IF = "btn-primitive relative box-border inline-flex items-center whitespace-nowrap select-none disabled:opacity-50 transition-opacity active:opacity-80 gap-0.5 rounded-lg [&_svg[data-default-size]]:size-4 text-muted-foreground hover:text-foreground h-auto self-start px-0 py-0 text-sm font-medium justify-start";
  const Iv = 320;
  const IH = fc => (fc || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const Ij = fc => (fc || "").replace(/\s+/g, " ").trim();
  function IA() {
    let fc = [];
    try {
      const fr = location.href.split("/projects/")[1]?.split("/")[0];
      if (fr) {
        const fZ = JSON.parse(localStorage.getItem(I9) || "{}");
        fc = Array.isArray(fZ[fr]) ? fZ[fr] : [];
      }
    } catch (fl) {}
    const fU = fc.map(fD => Ij(fD.text)).filter(Boolean);
    const fg = document.querySelectorAll("div[data-current-user=\"true\"]:not([data-nx-fixerror])");
    fg.forEach(fD => {
      try {
        const fV = fD.querySelector("div.bg-secondary-pulse, div.bg-muted") || fD.querySelector("[class*=\"bg-secondary-pulse\"], [class*=\"bg-muted\"]");
        if (!fV) {
          return;
        }
        const fW = !!fV.querySelector(".special-message");
        const fC = fV.querySelector("pre");
        if (!fW && !fC) {
          fD.setAttribute("data-nx-fixerror", "1");
          return;
        }
        const fT = fD.querySelector("[data-message-copy-text]");
        let fM = fT?.getAttribute("data-message-copy-text") || "";
        if (!fM && fC) {
          fM = fC.textContent || "";
        }
        if (!fM) {
          fM = (fV.textContent || "").replace(/^Fix build error/i, "").trim();
        }
        fM = fM.replace(/^Fix build error\s*/i, "").trim();
        if (!fM) {
          return;
        }
        if (fU.length) {
          const fm = Ij(fM);
          const fy = fU.some(fb => fb === fm || fm.includes(fb) || fb.includes(fm));
          if (!fy) {
            return;
          }
        }
        fD.setAttribute("data-nx-fixerror", "1");
        const fG = fM.split(/\n/);
        const fP = fG.map(fb => "<p>" + (IH(fb) || "&nbsp;") + "</p>").join("\n");
        const fs = fM.length > Iv || fG.length > 6;
        const fq = fs ? " style=\"display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden;\"" : "";
        fV.innerHTML = "<div class=\"flex flex-col gap-2\"><div dir=\"auto\" data-selectable=\"true\" class=\"" + If + "\"" + fq + ">" + fP + "</div>" + (fs ? "<button type=\"button\" data-button=\"\" aria-expanded=\"false\" class=\"" + IF + "\" style=\"color: var(--fg-primary); background: transparent;\"><span data-button-content=\"true\" class=\"relative z-30 inline-flex h-full w-full items-center justify-center gap-0.5\"><span class=\"px-0.5 nx-fx-label\">Show more</span></span></button>" : "") + "</div>";
        if (fs) {
          const fb = fV.querySelector("button");
          const fS = fV.querySelector("[data-selectable=\"true\"]");
          const fa = fb?.querySelector(".nx-fx-label");
          if (fb && fS && fa) {
            fb.addEventListener("click", fu => {
              fu.preventDefault();
              fu.stopPropagation();
              const fY = fb.getAttribute("aria-expanded") === "true";
              if (fY) {
                fb.setAttribute("aria-expanded", "false");
                fS.setAttribute("style", "display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden;");
                fa.textContent = "Show more";
              } else {
                fb.setAttribute("aria-expanded", "true");
                fS.removeAttribute("style");
                fa.textContent = "Show less";
              }
            });
          }
        }
      } catch (fu) {
        Q("applyFixErrorVisual error", fu && fu.message);
      }
    });
  }
  let IX = false;
  let IB = 0;
  const Ii = 350;
  function Ip(fc) {
    if (IX) {
      return;
    }
    const fU = Date.now();
    const fg = fU - IB;
    if (!fc && fg < Ii) {
      IX = true;
      setTimeout(() => {
        IX = false;
        Ip(true);
      }, Ii - fg);
      return;
    }
    IX = true;
    requestAnimationFrame(() => {
      IX = false;
      IB = Date.now();
      if (!/\/projects\//.test(location.pathname)) {
        return;
      }
      try {
        IA();
      } catch (fr) {}
    });
  }
  function Ix() {
    if (!document.body) {
      return;
    }
    const fc = new MutationObserver(() => Ip());
    fc.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class"]
    });
    Ip(true);
  }
  if (document.body) {
    Ix();
  } else {
    document.addEventListener("DOMContentLoaded", Ix, {
      once: true
    });
  }
  i(() => Ip(), 3000);
  const Iw = ["nexus-pro-monitor-widget"];
  const IE = ["#ext-monitor-toggle-btn", "#ext-note-toggle-btn", "#ext-native-rewrite-btn", "#ext-header-logo", "#ext-welcome-msg", "#ext-compact-value", "#ext-timed-remaining", "#ext-timed-bar-fill", "#ext-stat-commands", "#nx-rail-watermark-btn", "#nx-chat-side-rail", "#ext-sidebar-tab", "[id^='ext-status-']", "[id^='ext-timed-']", "[id^='ext-stat-']"];
  const Ik = "nexus-pro-monitor-widget-v2";
  const Io = "nexus_monitor_rail_pos";
  const Ie = "nexus_monitor_rail_mode";
  const IO = "https://guardstone-admin.lovable.app/nexus-logo.png";
  const IQ = "data:image/svg+xml;utf8," + encodeURIComponent("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><circle cx=\"16\" cy=\"16\" r=\"16\" fill=\"#2563eb\"/><text x=\"50%\" y=\"55%\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-family=\"-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif\" font-size=\"12\" font-weight=\"800\" fill=\"#ffffff\" letter-spacing=\"0.5\">NP</text></svg>");
  function IR() {
    for (const fc of Iw) {
      const fU = document.getElementById(fc);
      if (fU && fU.parentNode) {
        fU.parentNode.removeChild(fU);
      }
      const fg = document.getElementById(fc + "-styles");
      if (fg && fg.parentNode) {
        fg.parentNode.removeChild(fg);
      }
    }
    for (const fr of IE) {
      let fZ;
      try {
        fZ = document.querySelectorAll(fr);
      } catch (fl) {
        continue;
      }
      for (const fD of fZ) {
        try {
          fD.remove();
        } catch (fV) {}
      }
    }
  }
  try {
    IR();
  } catch (fc) {}
  let IL = 0;
  const IK = setInterval(() => {
    try {
      IR();
    } catch (fU) {}
    if (++IL >= 40) {
      clearInterval(IK);
    }
  }, 100);
  try {
    let fU = false;
    const fg = new MutationObserver(() => {
      if (fU) {
        return;
      }
      fU = true;
      requestAnimationFrame(() => {
        fU = false;
        try {
          IR();
        } catch (fr) {}
      });
    });
    fg.observe(document.body || document.documentElement, {
      childList: true,
      subtree: true
    });
    setTimeout(() => {
      try {
        fg.disconnect();
      } catch (fr) {}
    }, 5000);
  } catch (fr) {}
  function In() {
    try {
      let fZ = window.__ext_branding_support;
      if (!fZ) {
        try {
          fZ = JSON.parse(localStorage.getItem("ext_branding") || "null");
        } catch (fV) {
          fZ = null;
        }
      }
      if (fZ && typeof fZ.custom_logo_url === "string" && fZ.custom_logo_url.trim()) {
        return fZ.custom_logo_url.trim();
      }
      if (fZ && typeof fZ.logo_url === "string" && fZ.logo_url.trim()) {
        return fZ.logo_url.trim();
      }
      const fl = !!fZ && (fZ.is_reseller_client === true || fZ.has_branding === true || !!fZ.reseller_id || !!fZ.reseller_slug || !!fZ.reseller);
      if (fl) {
        return IQ;
      }
      const fD = localStorage.getItem("ext_custom_logo");
      if (fD && fD.trim()) {
        return fD.trim();
      }
    } catch (fW) {}
    return IO;
  }
  function Ih() {
    try {
      let fZ = window.__ext_branding_support;
      if (!fZ) {
        try {
          fZ = JSON.parse(localStorage.getItem("ext_branding") || "null");
        } catch (fV) {
          fZ = null;
        }
      }
      const fl = !!fZ && (fZ.is_reseller_client === true || fZ.has_branding === true || !!fZ.reseller_id || !!fZ.reseller_slug || !!fZ.reseller);
      const fD = fZ ? String(fZ.extension_name || fZ.brand_name || "").trim() : "";
      if (fl) {
        return fD || "PRO";
      }
      return "Nexus PRO";
    } catch (fW) {
      return "Nexus PRO";
    }
  }
  function IN() {
    try {
      let fZ = window.__ext_branding_support;
      if (!fZ) {
        try {
          fZ = JSON.parse(localStorage.getItem("ext_branding") || "null");
        } catch (fl) {
          fZ = null;
        }
      }
      if (!fZ || typeof fZ !== "object") {
        return false;
      }
      return fZ.is_reseller_client === true || fZ.has_branding === true || !!fZ.reseller_id || !!fZ.reseller_slug || !!fZ.reseller;
    } catch (fD) {
      return false;
    }
  }
  function It(fZ) {
    if (fZ === true || fZ === "true" || fZ === 1 || fZ === "1") {
      return true;
    }
    if (fZ === false || fZ === "false" || fZ === 0 || fZ === "0") {
      return false;
    }
    return undefined;
  }
  function Id(fZ) {
    try {
      if (!fZ || typeof fZ !== "object") {
        return undefined;
      }
      if (fZ.has_branding === false || fZ.reseller_suspended === true || fZ.branding_revoked === true) {
        return null;
      }
      const fl = fZ.has_branding === true || Object.prototype.hasOwnProperty.call(fZ, "is_reseller_client") || Object.prototype.hasOwnProperty.call(fZ, "community_button_allowed") || fZ.extension_name || fZ.brand_name || fZ.custom_logo_url || fZ.logo_url || fZ.renewal_url || fZ.support_url || fZ.support_whatsapp || fZ.support_email ? {
        extension_name: fZ.extension_name || fZ.brand_name || null,
        brand_name: fZ.brand_name || fZ.extension_name || null,
        custom_logo_url: fZ.custom_logo_url || fZ.logo_url || null,
        logo_url: fZ.logo_url || fZ.custom_logo_url || null,
        primary_color: fZ.primary_color || null,
        welcome_message: fZ.welcome_message || null,
        footer_text: fZ.footer_text || null,
        support_url: fZ.support_url || null,
        support_email: fZ.support_email || null,
        support_whatsapp: fZ.support_whatsapp || null,
        renewal_url: fZ.renewal_url || null,
        is_reseller_client: fZ.is_reseller_client,
        reseller_id: fZ.reseller_id || null,
        community_button_allowed: fZ.community_button_allowed
      } : null;
      const fD = fZ.branding || fl ? Object.assign({}, fl || {}, fZ.branding || {}, {
        renewal_url: fZ.branding && fZ.branding.renewal_url || fZ.renewal_url || fl && fl.renewal_url || null,
        support_url: fZ.branding && fZ.branding.support_url || fZ.support_url || fl && fl.support_url || null,
        support_whatsapp: fZ.branding && fZ.branding.support_whatsapp || fZ.support_whatsapp || fl && fl.support_whatsapp || null,
        support_email: fZ.branding && fZ.branding.support_email || fZ.support_email || fl && fl.support_email || null
      }) : null;
      return fD || (fZ.has_branding === false ? null : undefined);
    } catch (fV) {
      return undefined;
    }
  }
  function IJ(fZ) {
    try {
      const fl = Id(fZ);
      if (fl === undefined) {
        zp("license-response-without-branding");
        return;
      }
      if (fl === null) {
        localStorage.removeItem("ext_branding");
        localStorage.removeItem("ext_custom_logo");
        window.__ext_branding_support = null;
        if (zR(fZ)) {
          zn();
        } else {
          zh();
          try {
            window.__ext_renewal_url = null;
          } catch (fG) {}
        }
        try {
          window.__ext_active_reseller = null;
        } catch (fP) {}
        if (typeof window.__ext_applyBranding === "function") {
          window.__ext_applyBranding();
        }
        zp("explicit-no-branding");
        try {
          window.dispatchEvent(new CustomEvent("ext:branding-updated", {
            detail: null
          }));
        } catch (fs) {}
        return;
      }
      let fD = window.__ext_branding_support || null;
      if (!fD) {
        try {
          fD = JSON.parse(localStorage.getItem("ext_branding") || "null");
        } catch (fq) {
          fD = null;
        }
      }
      if (!fD || typeof fD !== "object") {
        fD = {};
      }
      const fV = Object.assign({}, fD, fl);
      if (zK(fV)) {
        zn();
        zp("branding-blocked");
        try {
          window.dispatchEvent(new CustomEvent("ext:branding-updated", {
            detail: null
          }));
        } catch (fm) {}
        return;
      }
      zh();
      const fW = fl.extension_name || fl.brand_name || fD.extension_name || fD.brand_name || null;
      const fC = fl.custom_logo_url || fl.logo_url || fD.custom_logo_url || fD.logo_url || null;
      if (fW) {
        fV.extension_name = fW;
        fV.brand_name = fV.brand_name || fW;
      }
      if (fC) {
        fV.custom_logo_url = fC;
        fV.logo_url = fV.logo_url || fC;
      }
      fV.renewal_url = fl.renewal_url || fD.renewal_url || null;
      fV.support_whatsapp = fl.support_whatsapp || fD.support_whatsapp || null;
      fV.support_url = fl.support_url || fD.support_url || null;
      fV.support_email = fl.support_email || fD.support_email || null;
      const fT = It(fl.community_button_allowed);
      const fM = It(fl.is_reseller_client);
      if (fT !== undefined) {
        fV.community_button_allowed = fT;
      } else if (Object.prototype.hasOwnProperty.call(fD, "community_button_allowed")) {
        fV.community_button_allowed = fD.community_button_allowed === true;
      } else {
        fV.community_button_allowed = false;
      }
      if (fM !== undefined) {
        fV.is_reseller_client = fM;
      } else if (Object.prototype.hasOwnProperty.call(fD, "is_reseller_client")) {
        fV.is_reseller_client = fD.is_reseller_client === true;
      } else if (fV.reseller_id || fV.reseller_slug || fV.reseller) {
        fV.is_reseller_client = true;
      } else {
        delete fV.is_reseller_client;
      }
      if (fV.is_reseller_client === true || fV.reseller_id || fV.reseller_slug || fV.reseller) {
        if (fT !== true) {
          fV.community_button_allowed = false;
        }
        if (fV.is_reseller_client !== true) {
          fV.is_reseller_client = true;
        }
      }
      fV.reseller_id = fV.is_reseller_client === true ? fl.reseller_id || fD.reseller_id || null : Object.prototype.hasOwnProperty.call(fl, "reseller_id") ? fl.reseller_id : fD.reseller_id || null;
      localStorage.setItem("ext_branding", JSON.stringify(fV));
      if (fV.custom_logo_url) {
        localStorage.setItem("ext_custom_logo", fV.custom_logo_url);
      }
      window.__ext_branding_support = fV;
      if (fV.renewal_url) {
        window.__ext_renewal_url = fV.renewal_url;
      }
      if (typeof window.__ext_applyBranding === "function") {
        window.__ext_applyBranding();
      }
      try {
        Ic();
      } catch (fy) {}
      zp("branding-persisted");
      try {
        window.dispatchEvent(new CustomEvent("ext:branding-updated", {
          detail: fV
        }));
      } catch (fb) {}
    } catch (fS) {}
  }
  function Ic() {
    try {
      let fZ = window.__ext_branding_support;
      if (!fZ) {
        try {
          fZ = JSON.parse(localStorage.getItem("ext_branding") || "null");
        } catch (fG) {
          fZ = null;
        }
      }
      const fl = fZ && typeof fZ.primary_color === "string" ? fZ.primary_color.trim() : "";
      const fD = [];
      try {
        const fP = document.getElementById(Ik);
        if (fP) {
          fD.push(fP);
        }
      } catch (fs) {}
      fD.push(document.documentElement);
      if (!fl) {
        for (const fq of fD) {
          fq.style.removeProperty("--nx-primary");
          fq.style.removeProperty("--nx-primary-soft");
          fq.style.removeProperty("--nx-primary-glow");
          fq.style.removeProperty("--nx-primary-rgb");
        }
        return;
      }
      const fV = fm => {
        const fy = String(fm).trim();
        let fb = /^#([0-9a-f]{3})$/i.exec(fy);
        if (fb) {
          const fS = fb[1];
          const fa = parseInt(fS[0] + fS[0], 16);
          const fu = parseInt(fS[1] + fS[1], 16);
          const fY = parseInt(fS[2] + fS[2], 16);
          return fa + "," + fu + "," + fY;
        }
        fb = /^#([0-9a-f]{6})$/i.exec(fy);
        if (fb) {
          const F0 = fb[1];
          return parseInt(F0.slice(0, 2), 16) + "," + parseInt(F0.slice(2, 4), 16) + "," + parseInt(F0.slice(4, 6), 16);
        }
        fb = /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/i.exec(fy);
        if (fb) {
          return +fb[1] + "," + +fb[2] + "," + +fb[3];
        }
        return null;
      };
      const fW = fV(fl);
      if (!fW) {
        for (const fm of fD) {
          fm.style.removeProperty("--nx-primary");
          fm.style.removeProperty("--nx-primary-soft");
          fm.style.removeProperty("--nx-primary-glow");
          fm.style.removeProperty("--nx-primary-rgb");
        }
        return;
      }
      const fC = "rgb(" + fW + ")";
      const fT = "rgba(" + fW + ",.35)";
      const fM = "rgba(" + fW + ",.55)";
      for (const fy of fD) {
        fy.style.setProperty("--nx-primary", fC);
        fy.style.setProperty("--nx-primary-rgb", fW);
        fy.style.setProperty("--nx-primary-soft", fT);
        fy.style.setProperty("--nx-primary-glow", fM);
      }
      IU();
    } catch (fb) {}
  }
  function IU() {
    if (document.getElementById("nx-chat-bubble-brand")) {
      return;
    }
    try {
      const fZ = document.createElement("style");
      fZ.id = "nx-chat-bubble-brand";
      fZ.textContent = "\n        div[data-current-user=\"true\"] div.bg-secondary-pulse,\n        div[data-current-user=\"true\"] div.bg-muted,\n        div[data-current-user=\"true\"] [class*=\"bg-secondary-pulse\"],\n        div[data-current-user=\"true\"] [class*=\"bg-muted\"] {\n          background-color: rgba(var(--nx-primary-rgb), 0.18) !important;\n          background-image: linear-gradient(135deg, rgba(var(--nx-primary-rgb), 0.22), rgba(var(--nx-primary-rgb), 0.10)) !important;\n          border: 1px solid rgba(var(--nx-primary-rgb), 0.45) !important;\n          box-shadow: 0 0 0 1px rgba(var(--nx-primary-rgb), 0.12) inset, 0 8px 24px -12px rgba(var(--nx-primary-rgb), 0.55) !important;\n        }\n      ";
      (document.head || document.documentElement).appendChild(fZ);
    } catch (fl) {}
  }
  function Ig() {
    if (document.getElementById(Ik + "-styles")) {
      return;
    }
    c();
    const fZ = "#" + Ik;
    const fl = "'Space Grotesk',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif";
    const fD = "\n      /* ─── Container do widget: transparente, agrupa rail + logo badge ─── */\n      " + fZ + "{\n        position:fixed;z-index:2147483600;\n        display:flex;flex-direction:column;align-items:center;gap:10px;\n        padding:0;background:transparent;border:0;box-shadow:none;\n        color:#f8fafc;\n        font:500 12px/1.2 " + fl + ";\n        font-feature-settings:\"ss01\",\"ss02\",\"cv11\";\n        will-change:transform;opacity:0;\n      }\n      " + fZ + "," + fZ + " *{font-family:" + fl + " !important;}\n      " + fZ + ".nx-ready{opacity:1;}\n      " + fZ + ".nx-expanded{cursor:grab;}\n      " + fZ + ".nx-dragging{cursor:grabbing !important;}\n\n      /* ─── Rail box (Cyber Glass Obsidian) ─── */\n      " + fZ + " .nx-rail-box{\n        position:relative;\n        display:flex;flex-direction:column;align-items:stretch;gap:4px;\n        background:rgba(0,0,0,0.55);\n        -webkit-backdrop-filter:blur(28px) saturate(140%);\n        backdrop-filter:blur(28px) saturate(140%);\n        border:1px solid rgba(255,255,255,0.08);\n        box-shadow:0 0 80px rgba(0,0,0,.55),0 20px 50px -20px rgba(var(--nx-primary-rgb, 34,211,238),.18),inset 0 1px 0 rgba(255,255,255,.05);\n        transition:width .28s cubic-bezier(.4,0,.2,1),padding .28s cubic-bezier(.4,0,.2,1),border-radius .28s cubic-bezier(.4,0,.2,1);\n      }\n      " + fZ + " .nx-rail-box::before{\n        content:\"\";position:absolute;top:0;left:50%;transform:translateX(-50%);\n        width:120px;height:2px;border-radius:2px;\n        background:linear-gradient(90deg,transparent 0%,var(--nx-primary, #22d3ee) 50%,transparent 100%);\n        box-shadow:0 0 10px var(--nx-primary, #22d3ee),0 0 20px rgba(var(--nx-primary-rgb, 34,211,238),.5);\n        pointer-events:none;\n      }\n      " + fZ + ".nx-expanded .nx-rail-box{\n        width:232px;padding:20px 12px 18px;border-radius:2px 2px 36px 36px;align-items:stretch;\n      }\n      " + fZ + ".nx-compact  .nx-rail-box{\n        width:56px;padding:14px 6px;border-radius:2px 2px 28px 28px;align-items:center;gap:6px;\n      }\n      " + fZ + ".nx-collapsed .nx-rail-box{display:none;}\n\n      /* ─── Logo badge (Reactor: preto + anel cyan girando) ─── */\n      " + fZ + " .nx-logo-badge{\n        all:unset;box-sizing:border-box;cursor:pointer;position:relative;\n        display:flex;align-items:center;justify-content:center;\n        width:56px;height:56px;border-radius:9999px;\n        background:#050505;\n        border:1px solid rgba(255,255,255,0.10);\n        box-shadow:0 0 30px rgba(var(--nx-primary-rgb, 34,211,238),.35),0 10px 24px -6px rgba(0,0,0,.6);\n        transition:transform .3s cubic-bezier(.4,0,.2,1),box-shadow .3s ease,border-color .3s ease;\n      }\n      " + fZ + " .nx-logo-badge::before{\n        content:\"\";position:absolute;inset:-3px;border-radius:9999px;pointer-events:none;\n        border:2px solid transparent;\n        border-top-color:var(--nx-primary, #22d3ee);border-bottom-color:var(--nx-primary, #22d3ee);\n        opacity:.55;\n        animation:nx-reactor-spin 8s linear infinite;\n      }\n      @keyframes nx-reactor-spin{to{transform:rotate(360deg);}}\n      " + fZ + " .nx-logo-badge:hover{transform:scale(1.06);border-color:var(--nx-primary, #22d3ee);box-shadow:0 0 44px rgba(var(--nx-primary-rgb, 34,211,238),.6),0 14px 32px -6px rgba(0,0,0,.7);}\n      " + fZ + " .nx-logo-badge:active{transform:scale(.94);}\n      " + fZ + " .nx-logo-badge:focus-visible{outline:2px solid var(--nx-primary, #22d3ee);outline-offset:3px;}\n      " + fZ + " .nx-logo-badge img{width:32px;height:32px;object-fit:contain;border-radius:9999px;pointer-events:none;filter:drop-shadow(0 0 6px rgba(var(--nx-primary-rgb, 34,211,238),.5));}\n\n      /* ─── Chevron (toggle expandido/compacto) ─── */\n      " + fZ + " .nx-toggle{\n        all:unset;box-sizing:border-box;cursor:pointer;\n        display:flex;align-items:center;justify-content:center;\n        height:26px;border-radius:6px;color:rgba(255,255,255,.45);\n        transition:background .15s ease,color .15s ease;\n      }\n      " + fZ + " .nx-toggle:hover{background:rgba(var(--nx-primary-rgb, 34,211,238),.10);color:var(--nx-primary, #22d3ee);}\n      " + fZ + " .nx-toggle:focus-visible{outline:2px solid var(--nx-primary, #22d3ee);outline-offset:2px;}\n      " + fZ + " .nx-toggle svg{width:16px;height:16px;stroke-width:2.5;}\n      " + fZ + ".nx-expanded .nx-toggle{align-self:flex-end;width:28px;margin:0 2px 6px 0;}\n      " + fZ + ".nx-compact  .nx-toggle{width:32px;margin-bottom:2px;}\n\n      /* ─── Botão Monitor (Shutdown Trigger) ─── */\n      " + fZ + " .nx-monitor-btn{\n        all:unset;box-sizing:border-box;cursor:pointer;position:relative;\n        display:inline-flex;align-items:center;justify-content:center;\n        border-radius:28px;color:#f87171;\n        background:#0a0a0a;\n        border:1px solid rgba(220,38,38,.28);\n        transition:background .18s ease,border-color .18s ease,transform .12s ease,box-shadow .18s ease;\n      }\n      " + fZ + ".nx-expanded .nx-monitor-btn{\n        width:100%;height:52px;justify-content:flex-start;padding:0 18px;gap:14px;margin-top:6px;\n      }\n      " + fZ + ".nx-compact  .nx-monitor-btn{width:44px;height:44px;border-radius:9999px;}\n      " + fZ + " .nx-monitor-btn svg{width:20px;height:20px;flex-shrink:0;color:#f87171;transition:color .2s ease,filter .2s ease;}\n      " + fZ + " .nx-monitor-btn .nx-monitor-label{\n        font-size:12px;font-weight:700;color:#f87171;white-space:nowrap;letter-spacing:.14em;text-transform:uppercase;\n      }\n      " + fZ + ".nx-compact .nx-monitor-btn .nx-monitor-label{display:none;}\n      " + fZ + " .nx-monitor-btn:hover{border-color:rgba(248,113,113,.6);box-shadow:0 0 28px rgba(248,113,113,.25);}\n      " + fZ + " .nx-monitor-btn:active{transform:scale(.97);}\n      " + fZ + " .nx-monitor-btn:focus-visible{outline:2px solid #f87171;outline-offset:2px;}\n      " + fZ + " .nx-monitor-btn[aria-pressed=\"true\"]{border-color:rgba(74,222,128,.45);}\n      " + fZ + " .nx-monitor-btn[aria-pressed=\"true\"] svg{color:#4ade80;filter:drop-shadow(0 0 8px rgba(74,222,128,.75));}\n      " + fZ + " .nx-monitor-btn[aria-pressed=\"true\"] .nx-monitor-label{color:#4ade80;}\n      " + fZ + " .nx-monitor-btn[aria-pressed=\"true\"]:hover{box-shadow:0 0 28px rgba(74,222,128,.28);}\n\n      /* ─── Versão no footer ─── */\n      " + fZ + " .nx-version-pill{\n        display:inline-flex;align-items:center;justify-content:center;\n        font-size:10px;font-weight:700;line-height:1;\n        color:rgba(255,255,255,.45);letter-spacing:.08em;\n        padding:4px 8px;border-radius:999px;\n        background:rgba(255,255,255,.06);\n        border:1px solid rgba(255,255,255,.08);\n        margin-top:6px;transition:color .2s ease,border-color .2s ease,background .2s ease;\n        cursor:default;user-select:none;\n      }\n      " + fZ + ".nx-compact .nx-version-pill{display:none;}\n      " + fZ + " .nx-version-pill:hover{color:rgba(255,255,255,.7);border-color:rgba(255,255,255,.18);background:rgba(255,255,255,.10);}\n      " + fZ + " .nx-version-pill .nx-version-dot{\n        width:6px;height:6px;border-radius:999px;margin-right:6px;\n        background:#4ade80;box-shadow:0 0 6px rgba(74,222,128,.6);\n      }\n\n      /* ─── Botão Minha Conta ─── */\n      " + fZ + " .nx-account-btn{\n        all:unset;box-sizing:border-box;cursor:pointer;position:relative;\n        display:inline-flex;align-items:center;justify-content:center;\n        border-radius:10px;color:rgba(255,255,255,0.7);background:transparent;\n        transition:background .2s ease,color .2s ease,transform .12s ease;\n      }\n      " + fZ + " .nx-account-btn::before{\n        content:\"\";position:absolute;left:0;top:50%;transform:translateY(-50%);\n        width:2px;height:0;background:var(--nx-primary, #22d3ee);border-radius:2px;\n        box-shadow:0 0 8px var(--nx-primary, #22d3ee);\n        transition:height .35s cubic-bezier(.4,0,.2,1);\n      }\n      " + fZ + ".nx-expanded .nx-account-btn{\n        width:100%;height:44px;justify-content:flex-start;padding:0 16px;gap:14px;\n      }\n      " + fZ + ".nx-compact  .nx-account-btn{width:42px;height:42px;}\n      " + fZ + " .nx-account-btn svg{width:20px;height:20px;flex-shrink:0;stroke-width:1.6;color:rgba(255,255,255,0.4);transition:color .25s ease;}\n      " + fZ + " .nx-account-btn .nx-account-label{\n        font-size:14px;font-weight:500;color:rgba(255,255,255,0.7);white-space:nowrap;letter-spacing:.01em;\n        transition:color .25s ease;\n      }\n      " + fZ + ".nx-compact .nx-account-btn .nx-account-label{display:none;}\n      " + fZ + " .nx-account-btn:hover{background:rgba(255,255,255,0.03);color:#fff;}\n      " + fZ + " .nx-account-btn:hover svg{color:var(--nx-primary, #22d3ee);}\n      " + fZ + " .nx-account-btn:hover .nx-account-label{color:#fff;}\n      " + fZ + ".nx-expanded .nx-account-btn:hover::before{height:24px;}\n      " + fZ + " .nx-account-btn:active{transform:scale(.97);}\n      " + fZ + " .nx-account-btn:focus-visible{outline:2px solid var(--nx-primary, #22d3ee);outline-offset:2px;}\n      " + fZ + " .nx-account-btn[aria-expanded=\"true\"]{background:rgba(var(--nx-primary-rgb, 34,211,238),0.08);color:#fff;}\n      " + fZ + " .nx-account-btn[aria-expanded=\"true\"] svg{color:var(--nx-primary, #22d3ee);}\n\n\n      /* Account popover — mesma base azul chapada do painel lateral (#2563eb) */\n      /* ═══════ Popover Ultra Glass Premium ═══════ */\n      #nx-account-pop{\n        position:fixed;z-index:2147483601;display:none;\n        width:340px;max-width:calc(100vw - 16px);max-height:calc(100vh - 16px);\n        overflow:hidden;padding:24px;border-radius:32px;\n        background:#2563eb;color:#f8fafc;\n        border:1px solid rgba(255,255,255,0.14);\n        box-shadow:0 30px 70px -18px rgba(30,58,138,.75),0 12px 32px -18px rgba(0,0,0,.55);\n        font:500 13px/1.45 " + fl + ";\n        font-feature-settings:\"ss01\",\"ss02\",\"cv11\";\n      }\n      #nx-account-pop,#nx-account-pop *,#nx-toast-rail,#nx-toast-rail *{font-family:" + fl + " !important;\n      }\n      #nx-account-pop.open{display:block;}\n      /* Orbs decorativos */\n      #nx-account-pop::before,#nx-account-pop::after{\n        content:\"\";position:absolute;pointer-events:none;\n        width:140px;height:140px;border-radius:9999px;filter:blur(60px);\n      }\n      #nx-account-pop::before{top:-48px;right:-48px;background:rgba(255,255,255,.12);}\n      #nx-account-pop::after{bottom:-48px;left:-48px;background:rgba(96,165,250,.28);}\n      #nx-account-pop > *{position:relative;z-index:1;}\n\n      /* Título + status */\n      #nx-account-pop .nxa-title{\n        font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.18em;\n        color:rgba(219,234,254,.85);margin:0 0 20px;display:flex;align-items:center;justify-content:space-between;gap:8px;\n      }\n      #nx-account-pop .nxa-status{\n        display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:9999px;\n        font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;\n        background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.1);backdrop-filter:blur(8px);\n      }\n      #nx-account-pop .nxa-status.ok{color:#ecfdf5;}\n      #nx-account-pop .nxa-status.ok::before{\n        content:\"\";width:6px;height:6px;border-radius:9999px;background:#34d399;\n        box-shadow:0 0 0 0 rgba(52,211,153,.6);animation:nxaPing 1.8s cubic-bezier(0,0,.2,1) infinite;\n      }\n      #nx-account-pop .nxa-status.bad{color:#fee2e2;}\n      #nx-account-pop .nxa-status.bad::before{content:\"\";width:6px;height:6px;border-radius:9999px;background:#f87171;}\n      @keyframes nxaPing{0%{box-shadow:0 0 0 0 rgba(52,211,153,.6);}80%,100%{box-shadow:0 0 0 8px rgba(52,211,153,0);}}\n\n      /* Container flat: sem sub-card externo */\n      #nx-account-pop .nxa-usercard{display:contents;}\n\n      /* Tile do plano — full width com label + valor + ícone */\n      #nx-account-pop .nxa-header{\n        display:flex;align-items:center;justify-content:space-between;gap:12px;\n        padding:18px 20px;border-radius:20px;margin-bottom:12px;\n        background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.10);\n        box-shadow:inset 0 1px 0 rgba(255,255,255,.08);backdrop-filter:blur(8px);\n      }\n      #nx-account-pop .nxa-plan-info{display:flex;flex-direction:column;gap:4px;min-width:0;}\n      #nx-account-pop .nxa-plan-label{\n        font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.16em;\n        color:rgba(219,234,254,.65);\n      }\n      #nx-account-pop .nxa-plan-badge{\n        font-size:20px;font-weight:900;letter-spacing:-.02em;color:#fff;\n        display:inline-block;padding:0;background:transparent;box-shadow:none;text-transform:none;border-radius:0;\n      }\n      #nx-account-pop .nxa-plan-icon{\n        flex-shrink:0;width:40px;height:40px;border-radius:14px;\n        display:flex;align-items:center;justify-content:center;\n        background:rgba(59,130,246,.35);border:1px solid rgba(255,255,255,.08);color:#dbeafe;\n      }\n      #nx-account-pop .nxa-plan-icon svg{width:20px;height:20px;}\n\n      /* Bloco de tempo — tile glass */\n      #nx-account-pop .nxa-timed{\n        padding:16px 18px;border-radius:20px;margin-bottom:12px;\n        background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.10);\n        box-shadow:inset 0 1px 0 rgba(255,255,255,.08);backdrop-filter:blur(8px);\n      }\n      #nx-account-pop .nxa-timed-head{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;margin-bottom:12px;}\n      #nx-account-pop .nxa-timed-label{\n        display:inline-flex;align-items:center;gap:6px;font-size:10px;font-weight:700;\n        color:rgba(219,234,254,.7);text-transform:uppercase;letter-spacing:.14em;\n      }\n      #nx-account-pop .nxa-timed-value{\n        font-size:20px;font-weight:900;letter-spacing:-.02em;line-height:1;\n        font-variant-numeric:tabular-nums;color:#fff;\n      }\n      #nx-account-pop .nxa-timed-value.bad{color:#fca5a5;}\n      #nx-account-pop .nxa-timed-bar{\n        position:relative;height:8px;background:rgba(15,23,42,.30);\n        border-radius:9999px;overflow:hidden;padding:1px;margin-bottom:10px;\n      }\n      #nx-account-pop .nxa-timed-fill{\n        height:100%;background:linear-gradient(90deg,#34d399,#67e8f9);\n        transition:width .6s cubic-bezier(.4,0,.2,1);border-radius:9999px;\n        box-shadow:0 0 10px rgba(52,211,153,.55);\n      }\n      #nx-account-pop .nxa-timed-expiry{\n        display:flex;align-items:center;justify-content:flex-end;font-size:11px;color:rgba(219,234,254,.65);\n      }\n      #nx-account-pop .nxa-timed-expiry strong{color:#fff;font-weight:700;margin-left:4px;}\n\n      /* Créditos tile */\n      #nx-account-pop .nxa-credit{\n        padding:14px 18px;border-radius:20px;margin-bottom:12px;\n        background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.10);\n        box-shadow:inset 0 1px 0 rgba(255,255,255,.08);backdrop-filter:blur(8px);\n      }\n      #nx-account-pop .nxa-credit-head{\n        display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px;\n        font-size:11px;color:rgba(219,234,254,.85);font-weight:600;\n      }\n      #nx-account-pop .nxa-credit-head strong{color:#fff;font-weight:800;font-variant-numeric:tabular-nums;font-size:15px;letter-spacing:-.01em;}\n      #nx-account-pop .nxa-credit-head strong .nxa-credit-total{color:rgba(219,234,254,.5);font-weight:700;font-size:11px;margin-left:2px;}\n      #nx-account-pop .nxa-credit-bar{height:8px;background:rgba(15,23,42,.30);border-radius:9999px;overflow:hidden;padding:1px;}\n      #nx-account-pop .nxa-credit-fill{height:100%;background:linear-gradient(90deg,#34d399,#67e8f9);transition:width .4s ease;box-shadow:0 0 10px rgba(52,211,153,.55);border-radius:9999px;}\n\n      /* Stats — 2 tiles glass */\n      #nx-account-pop .nxa-stats{\n        display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px;\n        padding:0;background:transparent;border:0;\n      }\n      #nx-account-pop .nxa-stat{\n        display:flex;flex-direction:column;gap:8px;min-width:0;\n        padding:14px 16px;border-radius:20px;\n        background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.10);\n        box-shadow:inset 0 1px 0 rgba(255,255,255,.08);backdrop-filter:blur(8px);\n      }\n      #nx-account-pop .nxa-stat-label{\n        display:flex;align-items:center;gap:6px;font-size:9px;font-weight:800;\n        text-transform:uppercase;letter-spacing:.16em;color:rgba(219,234,254,.7);\n      }\n      #nx-account-pop .nxa-stat-value{\n        font-size:24px;font-weight:900;letter-spacing:-.03em;line-height:1;\n        font-variant-numeric:tabular-nums;color:#fff;\n      }\n      #nx-account-pop .nxa-stat-value.save{color:#34d399;}\n      #nx-account-pop .nxa-stat-currency{font-size:10px;font-weight:700;opacity:.7;margin-right:2px;vertical-align:top;}\n      #nx-account-pop .nxa-stat-divider{display:none;}\n\n      /* Meta rows */\n      #nx-account-pop .nxa-meta{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:8px 4px 12px;font-size:11px;}\n      #nx-account-pop .nxa-meta-label{color:rgba(219,234,254,.6);text-transform:uppercase;letter-spacing:.12em;font-weight:700;}\n      #nx-account-pop .nxa-meta-value{color:#fff;font-weight:700;font-variant-numeric:tabular-nums;}\n\n      /* Ações — botões pill uppercase */\n      #nx-account-pop .nxa-actions{display:flex;gap:10px;margin-top:4px;flex-wrap:wrap;}\n      #nx-account-pop .nxa-btn{\n        all:unset;box-sizing:border-box;cursor:pointer;flex:1;min-width:0;\n        display:inline-flex;align-items:center;justify-content:center;gap:8px;\n        padding:15px 16px;border-radius:20px;font-size:11px;font-weight:800;\n        background:rgba(255,255,255,.10);color:#fff;\n        border:1px solid rgba(255,255,255,.10);\n        text-transform:uppercase;letter-spacing:.2em;\n        transition:background .2s ease,transform .12s ease,box-shadow .2s ease;\n        text-align:center;backdrop-filter:blur(8px);\n      }\n      #nx-account-pop .nxa-btn:hover{background:rgba(255,255,255,.2);}\n      #nx-account-pop .nxa-btn:active{transform:scale(.98);}\n      #nx-account-pop .nxa-btn.primary{background:#fff;color:#2563eb;border-color:transparent;box-shadow:0 10px 24px -8px rgba(0,0,0,.35);letter-spacing:.14em;}\n      #nx-account-pop .nxa-btn.primary:hover{background:#f8fafc;}\n      #nx-account-pop .nxa-btn.danger{background:rgba(248,113,113,.18);color:#fecaca;border-color:rgba(248,113,113,.28);}\n      #nx-account-pop .nxa-btn.danger:hover{background:rgba(248,113,113,.28);color:#fff;}\n\n      #nx-account-pop .nxa-msg{font-size:12px;color:rgba(255,255,255,.65);text-align:center;padding:20px 0;}\n      html.dark #nx-account-pop .nxa-msg{color:rgba(255,255,255,.65);}\n      #nx-account-pop .nxa-skel{\n        height:14px;border-radius:8px;background:linear-gradient(90deg,rgba(255,255,255,.06),rgba(255,255,255,.16),rgba(255,255,255,.06));\n        background-size:200% 100%;animation:nxaShimmer 1.4s linear infinite;margin:8px 0;\n      }\n      html.dark #nx-account-pop .nxa-skel{background:linear-gradient(90deg,rgba(255,255,255,.06),rgba(255,255,255,.12),rgba(255,255,255,.06));background-size:200% 100%;}\n      @keyframes nxaShimmer{0%{background-position:200% 0;}100%{background-position:-200% 0;}}\n\n      /* ═══════ Rail action buttons — Cyber Glass Obsidian ═══════ */\n      " + fZ + " .nx-rail-divider{\n        position:relative;height:1px;flex-shrink:0;margin:10px auto;\n        background:linear-gradient(90deg,transparent 0%,rgba(255,255,255,0.10) 30%,rgba(255,255,255,0.10) 70%,transparent 100%);\n      }\n      " + fZ + " .nx-rail-divider::after{\n        content:\"\";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);\n        width:4px;height:4px;border-radius:9999px;background:rgba(var(--nx-primary-rgb, 34,211,238),0.5);\n        box-shadow:0 0 6px rgba(var(--nx-primary-rgb, 34,211,238),0.8);\n      }\n      " + fZ + ".nx-expanded .nx-rail-divider{width:88%;}\n      " + fZ + ".nx-compact  .nx-rail-divider{width:22px;}\n      " + fZ + " .nx-rail-btn{\n        all:unset;box-sizing:border-box;cursor:pointer;position:relative;overflow:hidden;\n        display:inline-flex;align-items:center;justify-content:center;\n        border-radius:10px;color:rgba(255,255,255,0.70);background:transparent;\n        transition:background .3s ease,color .3s ease,transform .12s cubic-bezier(.4,0,.2,1);\n      }\n      " + fZ + " .nx-rail-btn::before{\n        content:\"\";position:absolute;left:0;top:50%;transform:translateY(-50%);\n        width:2px;height:0;background:var(--nx-primary, #22d3ee);border-radius:2px;\n        box-shadow:0 0 8px var(--nx-primary, #22d3ee);\n        transition:height .4s cubic-bezier(.4,0,.2,1);\n      }\n      " + fZ + ".nx-expanded .nx-rail-btn{\n        width:100%;min-height:44px;height:auto;justify-content:flex-start;padding:8px 14px;gap:12px;\n      }\n      " + fZ + ".nx-compact  .nx-rail-btn{width:44px;height:44px;border-radius:10px;}\n      " + fZ + " .nx-rail-btn svg{width:20px;height:20px;flex-shrink:0;stroke-width:1.6;color:rgba(255,255,255,0.40);transition:color .3s ease;}\n      " + fZ + " .nx-rail-btn .nx-rail-label{\n        font-size:14px;font-weight:500;color:rgba(255,255,255,0.70);letter-spacing:.005em;\n        transition:color .3s ease;\n        display:inline-flex;align-items:center;flex-wrap:wrap;gap:4px 6px;\n        min-width:0;flex:1 1 auto;line-height:1.25;\n      }\n      " + fZ + ".nx-compact .nx-rail-btn .nx-rail-label{display:none;}\n      " + fZ + " .nx-rail-btn:hover{background:rgba(255,255,255,0.03);color:#fff;}\n      " + fZ + " .nx-rail-btn:hover svg{color:var(--nx-primary, #22d3ee);}\n      " + fZ + " .nx-rail-btn:hover .nx-rail-label{color:#fff;}\n      " + fZ + ".nx-expanded .nx-rail-btn:hover::before{height:24px;}\n      " + fZ + " .nx-rail-btn:active{transform:scale(.97);background:rgba(var(--nx-primary-rgb, 34,211,238),0.06);}\n      " + fZ + " .nx-rail-btn:focus-visible{outline:2px solid var(--nx-primary, #22d3ee);outline-offset:2px;}\n      " + fZ + " .nx-rail-btn[data-pro]::after{display:none!important;content:none!important;}\n      " + fZ + " .nx-beta-tag{display:inline-block;margin-left:0;padding:1px 5px;font-size:8.5px;font-weight:700;letter-spacing:.4px;line-height:1.2;border-radius:4px;background:linear-gradient(135deg,var(--nx-primary,#22d3ee),#7c3aed);color:#fff;vertical-align:middle;box-shadow:0 0 8px rgba(var(--nx-primary-rgb,34,211,238),.35);flex-shrink:0;white-space:nowrap;}\n      " + fZ + ".nx-compact .nx-beta-tag{display:none;}\n      " + fZ + " .nx-exclusive-tag{display:inline-block;margin-left:0;padding:1px 5px;font-size:8.5px;font-weight:700;letter-spacing:.4px;line-height:1.2;border-radius:4px;background:linear-gradient(135deg,#f5b301,#b8860b);color:#0b0b12;vertical-align:middle;box-shadow:0 0 8px rgba(245,179,1,.35);flex-shrink:0;white-space:nowrap;}\n      " + fZ + ".nx-compact .nx-exclusive-tag{display:none;}\n      /* Modal de upgrade \"Função Exclusiva\" */\n      #nx-exclusive-modal{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;background:rgba(4,6,12,.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);animation:nxExFadeIn .18s ease-out;}\n      @keyframes nxExFadeIn{from{opacity:0}to{opacity:1}}\n      #nx-exclusive-modal .nxex-card{width:min(420px,92vw);background:linear-gradient(180deg,#0f1220,#0a0d18);border:1px solid rgba(var(--nx-primary-rgb,34,211,238),.35);border-radius:16px;padding:22px 22px 18px;box-shadow:0 20px 60px rgba(0,0,0,.6),0 0 30px rgba(var(--nx-primary-rgb,34,211,238),.2);color:#e6e8f0;font-family:" + (typeof fl !== "undefined" ? fl : "system-ui,sans-serif") + ";position:relative;}\n      #nx-exclusive-modal .nxex-badge{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:linear-gradient(135deg,#f5b301,#b8860b);color:#0b0b12;font-size:10px;font-weight:800;letter-spacing:.6px;text-transform:uppercase;}\n      #nx-exclusive-modal .nxex-title{margin:12px 0 4px;font-size:18px;font-weight:700;color:#fff;}\n      #nx-exclusive-modal .nxex-feature{font-size:13px;color:var(--nx-primary,#22d3ee);font-weight:600;margin-bottom:10px;}\n      #nx-exclusive-modal .nxex-msg{font-size:13px;line-height:1.55;color:#b8bcd0;margin:0 0 18px;}\n      #nx-exclusive-modal .nxex-req{display:flex;flex-direction:column;gap:6px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);border-radius:10px;padding:10px 12px;margin-bottom:16px;}\n      #nx-exclusive-modal .nxex-req span{font-size:12px;color:#cfd3e6;display:flex;align-items:center;gap:8px;}\n      #nx-exclusive-modal .nxex-req span::before{content:\"✓\";color:#f5b301;font-weight:800;}\n      #nx-exclusive-modal .nxex-actions{display:flex;gap:8px;justify-content:flex-end;}\n      #nx-exclusive-modal .nxex-btn{border:none;cursor:pointer;padding:10px 16px;border-radius:10px;font-size:13px;font-weight:600;font-family:inherit;transition:transform .15s ease,box-shadow .15s ease,opacity .15s ease;}\n      #nx-exclusive-modal .nxex-btn:hover{transform:translateY(-1px);}\n      #nx-exclusive-modal .nxex-btn-primary{background:linear-gradient(135deg,var(--nx-primary,#22d3ee),#7c3aed);color:#fff;box-shadow:0 6px 18px rgba(var(--nx-primary-rgb,34,211,238),.35);}\n      #nx-exclusive-modal .nxex-btn-ghost{background:transparent;color:#b8bcd0;border:1px solid rgba(255,255,255,.12);}\n      #nx-exclusive-modal .nxex-btn-ghost:hover{color:#fff;border-color:rgba(255,255,255,.25);}\n      #nx-exclusive-modal .nxex-close{position:absolute;top:10px;right:10px;width:28px;height:28px;border-radius:8px;background:transparent;border:none;color:#8a8fa8;cursor:pointer;font-size:18px;line-height:1;display:flex;align-items:center;justify-content:center;}\n      #nx-exclusive-modal .nxex-close:hover{background:rgba(255,255,255,.06);color:#fff;}\n\n      /* ═══════ Header actions do card user (Sound/Dark/Toggle/Logout) ═══════ */\n      #nx-account-pop .nxa-header-actions{\n        display:inline-flex;align-items:center;gap:2px;\n      }\n      #nx-account-pop .nxa-ico-btn{\n        all:unset;box-sizing:border-box;cursor:pointer;\n        display:inline-flex;align-items:center;justify-content:center;\n        width:28px;height:28px;border-radius:8px;color:#64748b;\n        transition:background .15s ease,color .15s ease,transform .12s ease;\n      }\n      html.dark #nx-account-pop .nxa-ico-btn{color:#94a3b8;}\n      #nx-account-pop .nxa-ico-btn svg{width:14px;height:14px;}\n      #nx-account-pop .nxa-ico-btn:hover{background:rgba(15,23,42,0.08);color:#0f172a;}\n      html.dark #nx-account-pop .nxa-ico-btn:hover{background:rgba(255,255,255,0.08);color:#e5e7eb;}\n      #nx-account-pop .nxa-ico-btn:active{transform:scale(.92);}\n      #nx-account-pop .nxa-ico-btn.danger{color:#f97316;}\n      #nx-account-pop .nxa-ico-btn.danger:hover{background:rgba(249,115,22,.14);color:#ea580c;}\n      #nx-account-pop .nxa-ico-btn[data-active=\"true\"]{color:#6366f1;background:rgba(99,102,241,.12);}\n      html.dark #nx-account-pop .nxa-ico-btn[data-active=\"true\"]{color:#a5b4fc;background:rgba(99,102,241,.18);}\n      #nx-account-pop.nxa-collapsed .nxa-usercard > *:not(.nxa-header){display:none !important;}\n      #nx-account-pop.nxa-collapsed{width:auto;padding:12px 16px;}\n      #nx-account-pop.nxa-collapsed .nxa-usercard{padding:0;background:transparent;border:0;}\n\n      /* ═══════ Toast rail (feedback lateral) ═══════ */\n      #nx-toast-rail{\n        position:fixed;z-index:2147483650;pointer-events:none;\n        display:flex;flex-direction:column;gap:8px;\n        top:24px;right:24px;max-width:360px;\n      }\n      #nx-toast-rail .nx-toast{\n        pointer-events:auto;\n        display:flex;align-items:center;gap:12px;\n        padding:14px 16px;border-radius:20px;\n        background:#2563eb;color:#ffffff;\n        border:1px solid rgba(255,255,255,.14);\n        box-shadow:0 20px 40px -12px rgba(37,99,235,.55),0 0 0 1px rgba(37,99,235,.35);\n        font:500 13px/1.4 " + fl + ";\n        opacity:0;transform:translateY(-8px) scale(.98);\n        transition:opacity .24s ease,transform .28s cubic-bezier(.4,0,.2,1);\n      }\n      #nx-toast-rail .nx-toast.nx-show{opacity:1;transform:translateY(0) scale(1);}\n      #nx-toast-rail .nx-toast.info{background:#2563eb;}\n      #nx-toast-rail .nx-toast.success{background:#059669;box-shadow:0 20px 40px -12px rgba(5,150,105,.55),0 0 0 1px rgba(5,150,105,.35);}\n      #nx-toast-rail .nx-toast.warn{background:#d97706;box-shadow:0 20px 40px -12px rgba(217,119,6,.55),0 0 0 1px rgba(217,119,6,.35);}\n      #nx-toast-rail .nx-toast.error{background:#dc2626;box-shadow:0 20px 40px -12px rgba(220,38,38,.55),0 0 0 1px rgba(220,38,38,.35);}\n      #nx-toast-rail .nx-toast-icon{\n        flex-shrink:0;width:36px;height:36px;padding:8px;border-radius:12px;\n        background:rgba(255,255,255,.20);color:#ffffff;\n        display:flex;align-items:center;justify-content:center;\n      }\n      #nx-toast-rail .nx-toast-icon svg{width:20px;height:20px;}\n      #nx-toast-rail .nx-toast-body{flex:1;min-width:0;}\n      #nx-toast-rail .nx-toast-title{font-weight:700;font-size:14px;margin-bottom:2px;color:#ffffff;letter-spacing:-.01em;}\n      #nx-toast-rail .nx-toast-msg{font-size:12px;color:rgba(255,255,255,.75);line-height:1.4;}\n      #nx-toast-rail .nx-toast-close{\n        all:unset;cursor:pointer;color:rgba(255,255,255,.6);\n        padding:0 4px;font-size:18px;line-height:1;\n        transition:color .15s ease;\n      }\n      #nx-toast-rail .nx-toast-close:hover{color:#ffffff;}\n\n      /* ═══════════════════════════════════════════════════════════\n         MOBILE + TABLET (<1024px) — Edge Rail com colapso total\n         Rail fica fixado à esquerda do navegador (não vinculado ao chat).\n         Estados:\n           .nx-compact   → 60px, ícones (default ao abrir)\n           .nx-expanded  → 200px, labels\n           .nx-collapsed → rail some; aparece só um handle 22px na borda\n         O handle (#nx-mobile-edge-handle) é criado pelo controller e\n         permanece sempre disponível para o usuário reabrir o rail.\n         ═══════════════════════════════════════════════════════════ */\n      @media (max-width: 1023.98px){\n        " + fZ + "{\n          top:0 !important; left:0 !important; right:auto !important; bottom:auto !important;\n          height:100vh !important; height:100dvh !important;\n          padding:0 !important;\n          align-items:stretch !important;\n          gap:0 !important;\n          transform:none !important;\n          transition:none !important;\n          touch-action:manipulation;\n        }\n        " + fZ + " .nx-rail-box{\n          height:100% !important;\n          border-radius:0 20px 20px 0 !important;\n          overflow-y:auto;\n          -webkit-overflow-scrolling:touch;\n          padding:14px 6px !important;\n          padding-top:calc(14px + env(safe-area-inset-top)) !important;\n          padding-bottom:calc(14px + env(safe-area-inset-bottom)) !important;\n        }\n        " + fZ + ".nx-compact{ width:60px !important; }\n        " + fZ + ".nx-compact .nx-rail-box{\n          display:flex !important;\n          width:60px !important;\n          align-items:center !important;\n          gap:8px !important;\n        }\n        " + fZ + ".nx-expanded{ width:200px !important; }\n        " + fZ + ".nx-expanded .nx-rail-box{\n          width:200px !important;\n          padding:16px 10px !important;\n          padding-top:calc(16px + env(safe-area-inset-top)) !important;\n          padding-bottom:calc(16px + env(safe-area-inset-bottom)) !important;\n          align-items:stretch !important;\n        }\n        /* Colapso TOTAL: rail some. Handle na borda cuida do reabrir. */\n        " + fZ + ".nx-collapsed{ width:0 !important; pointer-events:none !important; }\n        " + fZ + ".nx-collapsed .nx-rail-box{ display:none !important; }\n\n        " + fZ + " .nx-toggle{ margin:0 !important; width:36px !important; height:32px !important; }\n        " + fZ + ".nx-compact .nx-toggle{ align-self:center !important; }\n        " + fZ + ".nx-expanded .nx-toggle{ align-self:flex-end !important; }\n\n        " + fZ + " .nx-logo-badge{ width:40px !important; height:40px !important; }\n        " + fZ + " .nx-logo-badge img{ width:24px !important; height:24px !important; }\n        " + fZ + ".nx-dragging{ cursor:default !important; }\n        " + fZ + ".nx-compact .nx-monitor-btn,\n        " + fZ + ".nx-compact .nx-account-btn,\n        " + fZ + ".nx-compact .nx-rail-btn{ width:44px !important; height:44px !important; }\n        #nx-account-pop{\n          left:8px !important; right:8px !important; width:auto !important;\n          max-width:calc(100vw - 16px) !important;\n          max-height:calc(100dvh - 32px) !important;\n          overflow-y:auto;\n        }\n\n        /* Edge handle — sempre disponível para reabrir/fechar */\n        #nx-mobile-edge-handle{\n          position:fixed;\n          top:calc(50% + env(safe-area-inset-top) / 2);\n          left:0; transform:translateY(-50%);\n          width:22px; height:64px;\n          display:none;\n          align-items:center; justify-content:center;\n          background:rgba(0,0,0,0.55);\n          -webkit-backdrop-filter:blur(24px) saturate(140%);\n          backdrop-filter:blur(24px) saturate(140%);\n          border:1px solid rgba(255,255,255,0.08);\n          border-left:0;\n          border-radius:0 12px 12px 0;\n          box-shadow:0 8px 24px rgba(0,0,0,.45),0 0 0 1px rgba(var(--nx-primary-rgb, 34,211,238),.15);\n          color:var(--nx-primary, #22d3ee); cursor:pointer;\n          z-index:2147483601;\n          touch-action:manipulation;\n          transition:width .2s ease, background .2s ease;\n        }\n        #nx-mobile-edge-handle:hover{ width:26px; background:rgba(0,0,0,0.7); }\n        #nx-mobile-edge-handle:active{ background:rgba(0,0,0,0.8); }\n        #nx-mobile-edge-handle svg{ width:14px; height:14px; }\n        #nx-mobile-edge-handle.nx-visible{ display:flex; }\n      }\n      @media (min-width: 1024px){\n        #nx-mobile-edge-handle{ display:none !important; }\n      }\n\n\n      /* ─── Responsive Small Screens (<480px or <600px height) ─── */ \n      @media (max-width: 480px), (max-height: 600px) { \n        " + fZ + ".nx-compact { overflow: hidden !important; } \n        " + fZ + ".nx-expanded .nx-rail-box { \n          width: 52px !important; \n          padding: 12px 6px !important; \n          border-radius: 2px 2px 24px 24px !important; \n          align-items: center !important; \n        } \n        " + fZ + ".nx-expanded .nx-monitor-label, \n        " + fZ + ".nx-expanded .nx-account-label, \n        " + fZ + ".nx-expanded .nx-rail-label { \n          display: none !important; \n        } \n        " + fZ + " .nx-monitor-btn, \n        " + fZ + " .nx-account-btn, \n        " + fZ + " .nx-rail-btn { \n          width: 40px !important; \n          height: 40px !important; \n          padding: 0 !important; \n          justify-content: center !important; \n          border-radius: 9999px !important; \n        } \n        " + fZ + " .nx-rail-box { \n          max-height: 90vh !important; \n          height: auto !important; \n        } \n        " + fZ + " { \n          top: 0 !important; \n          left: 0 !important; \n          height: auto !important; \n          width: auto !important; \n          max-height: 90vh !important; \n        } \n      }\n    ";
    const fV = document.createElement("style");
    fV.id = Ik + "-styles";
    fV.textContent = fD;
    document.head.appendChild(fV);
    try {
      Ic();
    } catch (fW) {}
  }
  const Ir = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"15 18 9 12 15 6\"/></svg>";
  const IZ = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"9 18 15 12 9 6\"/></svg>";
  const Il = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"6 9 12 15 18 9\"/></svg>";
  const ID = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"18 15 12 9 6 15\"/></svg>";
  const IV = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 2v10\"/><path d=\"M18.4 6.6a9 9 0 1 1-12.77.04\"/></svg>";
  const IW = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/></svg>";
  const IC = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polygon points=\"13 2 3 14 12 14 11 22 21 10 12 10 13 2\"/></svg>";
  const IT = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"/><line x1=\"12\" y1=\"17\" x2=\"12.01\" y2=\"17\"/></svg>";
  const IM = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"23 4 23 10 17 10\"/><polyline points=\"1 20 1 14 7 14\"/><path d=\"M3.51 9a9 9 0 0 1 14.85-3.36L23 10\"/><path d=\"M20.49 15a9 9 0 0 1-14.85 3.36L1 14\"/></svg>";
  const IG = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z\"/><polyline points=\"3.27 6.96 12 12.01 20.73 6.96\"/><line x1=\"12\" y1=\"22.08\" x2=\"12\" y2=\"12\"/></svg>";
  const IP = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"7 10 12 15 17 10\"/><line x1=\"12\" y1=\"15\" x2=\"12\" y2=\"3\"/></svg>";
  const Is = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><polyline points=\"14 2 14 8 20 8\"/><line x1=\"9\" y1=\"13\" x2=\"15\" y2=\"13\"/><line x1=\"9\" y1=\"17\" x2=\"13\" y2=\"17\"/></svg>";
  const Iq = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21\"/><path d=\"M22 21H7\"/><path d=\"m5 11 9 9\"/></svg>";
  const Im = Iq;
  const Iy = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/></svg>";
  const Ib = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z\"/><line x1=\"3\" y1=\"6\" x2=\"21\" y2=\"6\"/><path d=\"M16 10a4 4 0 0 1-8 0\"/></svg>";
  const IS = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"/><path d=\"M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07\"/></svg>";
  const Ia = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"/><line x1=\"23\" y1=\"9\" x2=\"17\" y2=\"15\"/><line x1=\"17\" y1=\"9\" x2=\"23\" y2=\"15\"/></svg>";
  const Iu = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z\"/></svg>";
  const IY = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"5\"/><line x1=\"12\" y1=\"1\" x2=\"12\" y2=\"3\"/><line x1=\"12\" y1=\"21\" x2=\"12\" y2=\"23\"/><line x1=\"4.22\" y1=\"4.22\" x2=\"5.64\" y2=\"5.64\"/><line x1=\"18.36\" y1=\"18.36\" x2=\"19.78\" y2=\"19.78\"/><line x1=\"1\" y1=\"12\" x2=\"3\" y2=\"12\"/><line x1=\"21\" y1=\"12\" x2=\"23\" y2=\"12\"/><line x1=\"4.22\" y1=\"19.78\" x2=\"5.64\" y2=\"18.36\"/><line x1=\"18.36\" y1=\"5.64\" x2=\"19.78\" y2=\"4.22\"/></svg>";
  const f0 = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"/><polyline points=\"16 17 21 12 16 7\"/><line x1=\"21\" y1=\"12\" x2=\"9\" y2=\"12\"/></svg>";
  const f1 = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"12\" y1=\"16\" x2=\"12\" y2=\"12\"/><line x1=\"12\" y1=\"8\" x2=\"12.01\" y2=\"8\"/></svg>";
  const f2 = "nx-toast-rail";
  function f3(fZ) {
    try {
      const fl = typeof fZ === "string" ? {
        message: fZ
      } : fZ || {};
      const fD = fl.type || "info";
      const fV = fl.title || null;
      const fW = fl.message || "";
      const fC = typeof fl.duration === "number" ? fl.duration : 4200;
      let fT = document.getElementById(f2);
      if (!fT) {
        fT = document.createElement("div");
        fT.id = f2;
        document.body.appendChild(fT);
      }
      const fM = document.createElement("div");
      fM.className = "nx-toast " + fD;
      const fG = {
        info: f1,
        success: f1,
        warn: f1,
        error: f1
      };
      fM.innerHTML = "<span class=\"nx-toast-icon\">" + (fG[fD] || f1) + "</span><div class=\"nx-toast-body\">" + (fV ? "<div class=\"nx-toast-title\">" + f4(fV) + "</div>" : "") + "<div class=\"nx-toast-msg\">" + f4(fW) + "</div></div><button type=\"button\" class=\"nx-toast-close\" aria-label=\"Fechar\">×</button>";
      fT.appendChild(fM);
      requestAnimationFrame(() => fM.classList.add("nx-show"));
      const fP = () => {
        fM.classList.remove("nx-show");
        setTimeout(() => {
          try {
            fM.remove();
          } catch (fs) {}
        }, 260);
      };
      fM.querySelector(".nx-toast-close").addEventListener("click", fP);
      if (fC > 0) {
        setTimeout(fP, fC);
      }
      return fP;
    } catch (fs) {}
  }
  function f4(fZ) {
    return String(fZ == null ? "" : fZ).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  window.nxShowRailToast = f3;
  const f5 = "https://guardstone-admin.lovable.app/_dist/";
  const f6 = "3.9";
  const f7 = new Map();
  function f8(fZ) {
    if (f7.has(fZ)) {
      return f7.get(fZ);
    }
    const fl = new Promise((fD, fV) => {
      const fW = f5 + "nexus-pro-" + fZ + ".js?v=" + f6;
      const fC = document.createElement("script");
      fC.src = fW;
      fC.async = true;
      fC.dataset.nxFeature = fZ;
      const fT = setTimeout(() => {
        fV(new Error("timeout"));
        try {
          fC.remove();
        } catch (fM) {}
      }, 8000);
      fC.onload = () => {
        clearTimeout(fT);
        fD(fZ);
      };
      fC.onerror = () => {
        clearTimeout(fT);
        fV(new Error("load_error"));
      };
      document.head.appendChild(fC);
    });
    f7.set(fZ, fl);
    return fl;
  }
  window.__nexus_loadFeature = f8;
  function f9() {
    try {
      let fZ = false;
      try {
        fZ = !!localStorage.getItem("nx_cm_active_job");
      } catch (fD) {}
      let fl = false;
      try {
        fl = typeof fA === "function" && fA();
      } catch (fV) {}
      if (!fZ && !fl) {
        return;
      }
      if (typeof window.__nexus_feature_cloud_migrator === "function") {
        return;
      }
      f8("cloud-migrator").catch(() => {});
    } catch (fW) {}
  }
  try {
    setTimeout(f9, 2500);
  } catch (fZ) {}
  try {
    window.addEventListener("nexus-pro:usage-updated", () => {
      setTimeout(f9, 200);
    });
  } catch (fl) {}
  function fz(fD) {
    const fV = {
      feature: fD
    };
    if (fD === "cloud-migrator") {
      try {
        const fW = (typeof zA === "function" ? zA() : "") || window.__ext_active_license || window.__NEXUS_LICENSE_KEY__ || localStorage.getItem("lovable_pro_license") || localStorage.getItem("lovable_pro_session_token") || "";
        if (fW) {
          fV.licenseKey = String(fW).trim();
          window.__ext_active_license = fV.licenseKey;
          window.__NEXUS_LICENSE_KEY__ = fV.licenseKey;
        }
      } catch (fC) {}
    }
    return fV;
  }
  function fI(fD, fV) {
    const fW = fV && fV.label || fD;
    const fC = fV && fV.hook || "__nexus_feature_" + fD.replace(/-/g, "_");
    const fT = fz(fD);
    if (typeof window[fC] === "function") {
      try {
        window[fC](fT);
        return;
      } catch (fM) {}
    }
    f3({
      type: "info",
      title: fW,
      message: X("feat_loading"),
      duration: 2200
    });
    f8(fD).then(() => {
      if (typeof window[fC] === "function") {
        try {
          window[fC](fz(fD));
        } catch (fG) {
          f3({
            type: "error",
            title: fW,
            message: X("feat_init_fail")
          });
        }
      } else {
        f3({
          type: "warn",
          title: fW,
          message: X("feat_migrating")
        });
      }
    }).catch(() => {
      f3({
        type: "warn",
        title: fW,
        message: X("feat_migrating")
      });
    });
  }
  try {
    const fD = localStorage.getItem("ext_floating_notes_v1");
    if (fD && fD.length > 4) {
      setTimeout(() => {
        f8("notes").then(() => {
          if (typeof window.__nexus_feature_notes_restore === "function") {
            try {
              window.__nexus_feature_notes_restore();
            } catch (fV) {}
          }
        }).catch(() => {});
      }, 800);
    }
  } catch (fV) {}
  function ff() {
    try {
      return String((typeof zA === "function" ? zA() : "") || window.__ext_active_license || window.__NEXUS_LICENSE_KEY__ || localStorage.getItem("lovable_pro_license") || localStorage.getItem("lovable_pro_session_token") || "").trim();
    } catch (fW) {
      return "";
    }
  }
  function fF() {
    try {
      const fW = sessionStorage.getItem("nexus_pro_account_cache_v1");
      if (!fW) {
        return null;
      }
      const fC = JSON.parse(fW);
      const fT = fC && fC.data && typeof fC.data === "object" ? fC.data : null;
      if (!fT) {
        return null;
      }
      try {
        if (fT.branding_revoked === true || fT.reseller_suspended === true) {
          return null;
        }
        if (fT.locked_reason === "expirado" || fT.motivo === "expirado" || fT.motivo === "tempo_esgotado") {
          return null;
        }
        if (fT.expires_at && new Date(fT.expires_at).getTime() <= Date.now()) {
          return null;
        }
      } catch (fM) {}
      return fT;
    } catch (fG) {
      return null;
    }
  }
  function fv(fW, fC) {
    try {
      const fT = String(fW || "").toLowerCase().match(fC);
      if (fT) {
        return Number(fT[1]) || 0;
      } else {
        return 0;
      }
    } catch (fM) {
      return 0;
    }
  }
  function fH(fW) {
    try {
      const fC = String(fW || "").trim().toLowerCase();
      if (!fC) {
        return 0;
      }
      let fT = fC.match(/(\d+(?:\.\d+)?)\s*(d|dia|dias|day|days)\b/);
      if (fT) {
        return Number(fT[1]) || 0;
      }
      fT = fC.match(/(\d+(?:\.\d+)?)\s*(h|hr|hrs|hora|horas|hour|hours)\b/);
      if (fT) {
        return (Number(fT[1]) || 0) / 24;
      }
      fT = fC.match(/(\d+(?:\.\d+)?)\s*(month|months|mes|meses)\b/);
      if (fT) {
        return (Number(fT[1]) || 0) * 30;
      }
      fT = fC.match(/(\d+(?:\.\d+)?)\s*(year|years|ano|anos)\b/);
      if (fT) {
        return (Number(fT[1]) || 0) * 365;
      }
      return 0;
    } catch (fM) {
      return 0;
    }
  }
  function fj() {
    try {
      const fW = fF();
      if (!fW) {
        if (ff()) {
          return "unknown";
        } else {
          return "ineligible";
        }
      }
      if (fW.valida === false || fW.license_expired === true) {
        return "ineligible";
      }
      const fC = String(fW.tipo || fW.type || fW.plan || "").toLowerCase();
      const fT = String(fW.plan_name || fW.plan || "").toLowerCase();
      const fM = /^(pro|unlimited|ilimitado|lifetime|vitalicio|vitalício)$/.test(fC) || /\b(pro|unlimited|ilimitado|lifetime|vitalicio|vitalício)\b/.test(fT);
      if (fM) {
        return "eligible";
      }
      const fG = Number(fW.credit_limit || fW.credits_limit || fW.plan_credits || 0) || 0;
      const fP = fv(fC, /pack[_\s-]*(\d+)\b/);
      const fs = fv(fT, /(\d+)\s*(cr|cred|credito|creditos|crédito|créditos|credit|credits)\b/);
      const fq = Math.max(fG, fP, fs);
      if (fq >= 100) {
        return "eligible";
      }
      const fm = fH(fW.duration_interval);
      const fy = fv(fC, /(?:timed|time|tempo)[_\s-]*(\d+)d\b/);
      const fb = fv(fT, /(\d+)\s*(d|dia|dias|day|days)\b/);
      let fS = 0;
      let fa = 0;
      try {
        const fY = fW.expires_at ? new Date(fW.expires_at).getTime() : 0;
        const F0 = fW.activated_at ? new Date(fW.activated_at).getTime() : 0;
        const F1 = fW.created_at ? new Date(fW.created_at).getTime() : 0;
        if (fY > 0 && fY <= Date.now()) {
          return "ineligible";
        }
        if (fY > 0 && F0 > 0 && fY > F0) {
          fS = (fY - F0) / 86400000;
        }
        if (!fS && fY > 0 && F1 > 0 && fY > F1) {
          fS = (fY - F1) / 86400000;
        }
        if (fY > 0 && fY > Date.now()) {
          fa = (fY - Date.now()) / 86400000;
        }
      } catch (F2) {}
      const fu = Math.max(fm, fy, fb, fS);
      if (fu >= 7 || fa >= 7) {
        return "eligible";
      }
      if (/^timed(_credits)?$/.test(fC) && !/\d/.test(fT) && !fm && !fa) {
        return "unknown";
      }
      return "ineligible";
    } catch (F3) {
      return "ineligible";
    }
  }
  function fA() {
    return fj() === "eligible";
  }
  function fX() {
    try {
      const fW = document.querySelectorAll("[data-nx-requires=\"migrator\"], [data-nx-exclusive=\"1\"]");
      fW.forEach(fC => {
        fC.removeAttribute("hidden");
        fC.setAttribute("aria-hidden", "false");
      });
    } catch (fC) {}
  }
  try {
    window.addEventListener("nexus-pro:usage-updated", () => {
      setTimeout(fX, 0);
    });
  } catch (fW) {}
  function fB(fC) {
    try {
      const fT = document.getElementById("nx-exclusive-modal");
      if (fT) {
        try {
          fT.remove();
        } catch (fu) {}
      }
      const fM = window.__ext_branding_support && typeof window.__ext_branding_support === "object" ? window.__ext_branding_support : function () {
        try {
          return JSON.parse(localStorage.getItem("ext_branding") || "null");
        } catch (fY) {
          return null;
        }
      }();
      const fG = !!fM && (fM.is_reseller_client === true || fM.has_branding === true || !!fM.reseller_id || !!fM.reseller_slug || !!fM.reseller);
      let fP = "";
      let fs = "Ver planos";
      let fq = "";
      const fm = fY => {
        try {
          if (!fY || !/^https?:/i.test(fY)) {
            return fY;
          }
          if (!/\/checkout(\b|\/|\?|$)/i.test(fY)) {
            return fY;
          }
          let F0 = null;
          try {
            if (typeof getLicenseKey === "function") {
              F0 = getLicenseKey();
            }
          } catch (F1) {}
          if (!F0 && typeof window !== "undefined") {
            F0 = window.__ext_active_license || window.__NEXUS_LICENSE_KEY__ || null;
          }
          if (!F0) {
            try {
              F0 = localStorage.getItem("lovable_pro_license");
            } catch (F2) {}
          }
          if (!F0) {
            return fY;
          }
          try {
            const F3 = new URL(fY);
            if (!F3.searchParams.get("key")) {
              F3.searchParams.set("key", String(F0).trim());
            }
            return F3.toString();
          } catch (F4) {
            const F5 = fY.includes("?") ? "&" : "?";
            return fY + F5 + "key=" + encodeURIComponent(String(F0).trim());
          }
        } catch (F6) {
          return fY;
        }
      };
      if (fG) {
        fs = "Renovar / Falar com suporte";
        const fY = fM && fM.support_whatsapp ? String(fM.support_whatsapp).replace(/[^0-9+]/g, "") : "";
        fP = fM && fM.renewal_url || fM && fM.support_url || (fY ? "https://wa.me/" + fY.replace(/^\+/, "") : "") || (fM && fM.support_email ? "mailto:" + fM.support_email : "") || "";
        if (!fP) {
          fq = "Entre em contato com seu revendedor para renovar o plano.";
        }
        fP = fm(fP);
      } else {
        fs = "Ver planos Nexus";
        try {
          fP = typeof zL === "function" ? zL() : "https://guardstone-admin.lovable.app/checkout?plan=timed_15d";
        } catch (F0) {
          fP = "https://guardstone-admin.lovable.app/checkout?plan=timed_15d";
        }
        fP = fm(fP);
      }
      const fy = document.createElement("div");
      fy.id = "nx-exclusive-modal";
      fy.setAttribute("role", "dialog");
      fy.setAttribute("aria-modal", "true");
      fy.setAttribute("aria-label", "Função exclusiva");
      const fb = String(fC || "Função exclusiva").replace(/[<>&]/g, F1 => ({
        "<": "&lt;",
        ">": "&gt;",
        "&": "&amp;"
      })[F1]);
      fy.innerHTML = "\n        <div class=\"nxex-card\" role=\"document\">\n          <button type=\"button\" class=\"nxex-close\" aria-label=\"Fechar\">×</button>\n          <span class=\"nxex-badge\">✦ Exclusivo</span>\n          <h3 class=\"nxex-title\">Função Exclusiva</h3>\n          <div class=\"nxex-feature\">" + fb + "</div>\n          <p class=\"nxex-msg\">Esta função está disponível apenas para planos com pelo menos:</p>\n          <div class=\"nxex-req\">\n            <span>Pack a partir de <strong>100 créditos</strong></span>\n            <span>ou Plano com duração a partir de <strong>7 dias</strong></span>\n          </div>\n          " + (fq ? "<p class=\"nxex-msg\" style=\"color:#f5b301\">" + fq + "</p>" : "") + "\n          <div class=\"nxex-actions\">\n            <button type=\"button\" class=\"nxex-btn nxex-btn-ghost\" data-nxex-close>Fechar</button>\n            " + (fP ? "<a class=\"nxex-btn nxex-btn-primary\" href=\"" + fP + "\" target=\"_blank\" rel=\"noopener noreferrer\" data-nxex-cta>" + fs + "</a>" : "") + "\n          </div>\n        </div>\n      ";
      const fS = () => {
        try {
          fy.remove();
        } catch (F1) {}
        try {
          document.removeEventListener("keydown", fa);
        } catch (F2) {}
      };
      const fa = F1 => {
        if (F1.key === "Escape") {
          fS();
        }
      };
      fy.addEventListener("click", F1 => {
        if (F1.target === fy) {
          fS();
        }
        const F2 = F1.target;
        if (F2 && (F2.hasAttribute("data-nxex-close") || F2.classList.contains("nxex-close"))) {
          F1.preventDefault();
          fS();
        }
        if (F2 && F2.hasAttribute("data-nxex-cta")) {
          setTimeout(fS, 100);
        }
      });
      document.addEventListener("keydown", fa);
      (document.body || document.documentElement).appendChild(fy);
    } catch (F1) {}
  }
  try {
    window.__nexus_openExclusiveModal = fB;
  } catch (fC) {}
  function fi() {
    IR();
    if (document.getElementById(Ik)) {
      return;
    }
    Ig();
    const fT = document.createElement("div");
    fT.id = Ik;
    fT.setAttribute("role", "region");
    fT.setAttribute("aria-label", Ih() + " — monitor");
    const fM = In();
    fT.innerHTML = "\n      <div class=\"nx-rail-box\">\n        <button type=\"button\" class=\"nx-toggle\" data-nx-toggle-mode aria-label=\"" + X("toggle_menu_size") + "\">\n          <span class=\"nx-toggle-icon\"></span>\n        </button>\n        <button type=\"button\" class=\"nx-account-btn\" data-nx-account aria-expanded=\"false\" aria-label=\"" + X("aria_account") + "\">\n          " + IW + "\n          <span class=\"nx-account-label\">" + X("account") + "</span>\n        </button>\n        " + (IN() ? "" : "<button type=\"button\" class=\"nx-rail-btn\" data-nx-action=\"store\" aria-label=\"" + X("aria_store") + "\" title=\"" + X("title_store") + " " + J(Ih()) + "\">\n          " + Ib + "\n          <span class=\"nx-rail-label\">" + X("store") + "</span>\n        </button>") + "\n        " + (IN() ? "" : "<button type=\"button\" class=\"nx-rail-btn\" data-nx-action=\"community\" aria-label=\"" + X("aria_community") + "\" title=\"" + X("title_community") + "\">\n          " + Iy + "\n          <span class=\"nx-rail-label\">" + X("community") + "</span>\n        </button>") + "\n        <button type=\"button\" class=\"nx-rail-btn\" data-nx-action=\"sound\" aria-label=\"" + X("aria_sound") + "\" title=\"" + X("title_sound") + "\">\n          " + IS + "\n          <span class=\"nx-rail-label\">" + X("sound") + "</span>\n        </button>\n        <button type=\"button\" class=\"nx-rail-btn\" data-nx-action=\"help\" aria-label=\"" + X("aria_help") + "\" title=\"" + X("title_help") + "\">\n          " + IT + "\n          <span class=\"nx-rail-label\">" + X("help") + "</span>\n        </button>\n        <div class=\"nx-rail-divider\" aria-hidden=\"true\"></div>\n        <button type=\"button\" class=\"nx-rail-btn\" data-nx-action=\"shortcuts\" aria-label=\"" + X("aria_shortcuts") + "\" title=\"" + X("title_shortcuts") + "\">\n          " + IC + "\n          <span class=\"nx-rail-label\">" + X("shortcuts") + "</span>\n        </button>\n        <button type=\"button\" class=\"nx-rail-btn\" data-nx-action=\"download\" data-pro=\"1\" data-nx-exclusive=\"1\" aria-label=\"" + X("aria_download") + "\" title=\"" + X("title_download") + "\">\n          " + IP + "\n          <span class=\"nx-rail-label\">" + X("download_zip") + " <span class=\"nx-exclusive-tag\">Exclusivo</span></span>\n        </button>\n        <button type=\"button\" class=\"nx-rail-btn\" data-nx-action=\"notes\" aria-label=\"" + X("aria_notes") + "\" title=\"" + X("title_notes") + "\">\n          " + Is + "\n          <span class=\"nx-rail-label\">" + X("notes") + "</span>\n        </button>\n        <button type=\"button\" class=\"nx-rail-btn\" data-nx-action=\"skills\" data-pro=\"1\" data-nx-exclusive=\"1\" aria-label=\"" + X("aria_skills") + "\" title=\"" + X("title_skills") + "\">\n          " + IG + "\n          <span class=\"nx-rail-label\">" + X("skills") + " <span class=\"nx-exclusive-tag\">Exclusivo</span></span>\n        </button>\n        <button type=\"button\" class=\"nx-rail-btn\" data-nx-action=\"watermark\" data-nx-exclusive=\"1\" aria-label=\"" + X("aria_watermark") + "\" title=\"" + X("title_watermark") + "\">\n          " + Iq + "\n          <span class=\"nx-rail-label\">" + X("remove_watermark") + " <span class=\"nx-exclusive-tag\">Exclusivo</span></span>\n        </button>\n        <button type=\"button\" class=\"nx-rail-btn\" data-nx-action=\"cloud-migrator\" data-nx-requires=\"migrator\" data-nx-exclusive=\"1\" aria-label=\"Migrar Cloud para Supabase (Beta)\" title=\"Migrar Lovable Cloud → Supabase (Beta)\">\n          <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx=\"12\" cy=\"5\" rx=\"8\" ry=\"3\"/><path d=\"M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5\"/><path d=\"M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6\"/><path d=\"m15 15 3 3 4-5\"/></svg>\n          <span class=\"nx-rail-label\">Migrar Cloud <span class=\"nx-beta-tag\">BETA</span> <span class=\"nx-exclusive-tag\">Exclusivo</span></span>\n        </button>\n        <button type=\"button\" class=\"nx-rail-btn\" data-nx-action=\"clear-cache\" aria-label=\"" + X("aria_update") + "\" title=\"" + X("title_update") + "\">\n          " + IM + "\n          <span class=\"nx-rail-label\">" + X("update") + "</span>\n        </button>\n        <div class=\"nx-rail-divider\" aria-hidden=\"true\"></div>\n        <button type=\"button\" class=\"nx-monitor-btn\" data-nx-monitor aria-pressed=\"false\" aria-label=\"" + X("activate_monitor") + "\">\n          " + IV + "\n          <span class=\"nx-monitor-label\">" + X("monitor_off") + "</span>\n        </button>\n        <div class=\"nx-version-pill\" data-nx-version aria-label=\"Versão da extensão\">\n          <span class=\"nx-version-dot\" aria-hidden=\"true\"></span>\n          <span class=\"nx-version-text\">v" + (window.__NEXUS_PRO_VERSION__ || "1.0") + "</span>\n        </div>\n      </div>\n      <button type=\"button\" class=\"nx-logo-badge\" data-nx-logo aria-label=\"" + X("minimize") + "\" title=\"" + X("minimize_restore") + "\">\n        <img class=\"nx-logo\" alt=\"Logo\" src=\"" + fM + "\" />\n      </button>\n    ";
    const fG = fT.querySelector(".nx-logo");
    fG.addEventListener("error", () => {
      const Fv = fG.getAttribute("src") || "";
      if (Fv !== IO && Fv.indexOf("data:image") !== 0) {
        fG.src = IO;
      } else if (Fv !== IQ) {
        fG.src = IQ;
      }
    });
    try {
      const Fv = () => {
        try {
          const Fj = In();
          if (Fj && fG.getAttribute("src") !== Fj) {
            fG.src = Fj;
          }
          const FA = Ih();
          fT.setAttribute("aria-label", FA + " — monitor");
          const FX = fT.querySelector(".nx-rail-btn[data-nx-action=\"store\"]");
          if (FX) {
            FX.setAttribute("title", X("title_store") + " " + FA);
          }
          const FB = fT.querySelector(".nx-rail-btn[data-nx-action=\"community\"]");
          if (IN() && FB) {
            FB.remove();
          }
          try {
            const Fi = (Fw, FE) => {
              const Fk = fT.querySelector(Fw);
              if (Fk) {
                Fk.textContent = FE;
              }
            };
            const Fp = (Fw, FE) => {
              const Fk = fT.querySelector(Fw);
              if (!Fk) {
                return;
              }
              Fk.innerHTML = J(FE) + " <span class=\"nx-exclusive-tag\">Exclusivo</span>";
            };
            const Fx = (Fw, FE) => {
              const Fk = fT.querySelector(Fw);
              if (!Fk) {
                return;
              }
              for (const Fo in FE) {
                Fk.setAttribute(Fo, FE[Fo]);
              }
            };
            Fi(".nx-account-label", X("account"));
            Fx("[data-nx-account]", {
              "aria-label": X("aria_account")
            });
            Fx("[data-nx-toggle-mode]", {
              "aria-label": X("toggle_menu_size")
            });
            Fi("[data-nx-action=\"store\"] .nx-rail-label", X("store"));
            Fx("[data-nx-action=\"store\"]", {
              "aria-label": X("aria_store")
            });
            Fi("[data-nx-action=\"community\"] .nx-rail-label", X("community"));
            Fx("[data-nx-action=\"community\"]", {
              "aria-label": X("aria_community"),
              title: X("title_community")
            });
            Fi("[data-nx-action=\"sound\"] .nx-rail-label", X("sound"));
            Fx("[data-nx-action=\"sound\"]", {
              "aria-label": X("aria_sound"),
              title: X("title_sound")
            });
            Fi("[data-nx-action=\"help\"] .nx-rail-label", X("help"));
            Fx("[data-nx-action=\"help\"]", {
              "aria-label": X("aria_help"),
              title: X("title_help")
            });
            Fi("[data-nx-action=\"shortcuts\"] .nx-rail-label", X("shortcuts"));
            Fx("[data-nx-action=\"shortcuts\"]", {
              "aria-label": X("aria_shortcuts"),
              title: X("title_shortcuts")
            });
            Fp("[data-nx-action=\"download\"] .nx-rail-label", X("download_zip"));
            Fx("[data-nx-action=\"download\"]", {
              "aria-label": X("aria_download"),
              title: X("title_download")
            });
            Fi("[data-nx-action=\"notes\"] .nx-rail-label", X("notes"));
            Fx("[data-nx-action=\"notes\"]", {
              "aria-label": X("aria_notes"),
              title: X("title_notes")
            });
            Fp("[data-nx-action=\"skills\"] .nx-rail-label", X("skills"));
            Fx("[data-nx-action=\"skills\"]", {
              "aria-label": X("aria_skills"),
              title: X("title_skills")
            });
            Fp("[data-nx-action=\"watermark\"] .nx-rail-label", X("remove_watermark"));
            Fx("[data-nx-action=\"watermark\"]", {
              "aria-label": X("aria_watermark"),
              title: X("title_watermark")
            });
            Fi("[data-nx-action=\"clear-cache\"] .nx-rail-label", X("update"));
            Fx("[data-nx-action=\"clear-cache\"]", {
              "aria-label": X("aria_update"),
              title: X("title_update")
            });
            Fx("[data-nx-logo]", {
              "aria-label": X("minimize"),
              title: X("minimize_restore")
            });
            try {
              fy();
            } catch (Fw) {}
          } catch (FE) {}
        } catch (Fk) {}
      };
      const FH = () => {
        try {
          Fv();
        } catch (Fj) {}
        try {
          Ic();
        } catch (FA) {}
      };
      window.addEventListener("ext:branding-updated", FH, {
        signal: x
      });
      setTimeout(Fv, 500);
      setTimeout(Fv, 2500);
    } catch (Fj) {}
    let fP = "expanded";
    try {
      const FA = localStorage.getItem(Ie);
      if (FA === "compact" || FA === "collapsed" || FA === "expanded") {
        fP = FA;
      }
    } catch (FX) {}
    function fs() {
      return document.getElementById("sidebar-panel") || document.querySelector("[data-panel-id*=\"chat\" i]") || document.querySelector("[data-chat-panel=\"true\"]") || document.querySelector("form#chat-input")?.closest("aside, [data-panel], [role=\"complementary\"], main") || document.querySelector("aside");
    }
    function fq() {
      if (fT.__nxDragging) {
        return;
      }
      if (fP === "expanded") {
        let Fx = null;
        try {
          Fx = JSON.parse(localStorage.getItem(Io) || "null");
        } catch (Fe) {}
        const Fw = fT.offsetWidth || 188;
        const FE = fT.offsetHeight || 200;
        let Fk;
        let Fo;
        if (Fx && Number.isFinite(Fx.x) && Number.isFinite(Fx.y)) {
          Fk = Fx.x;
          Fo = Fx.y;
        } else {
          Fk = window.innerWidth - Fw - 24;
          Fo = Math.max(20, (window.innerHeight - FE) / 2);
        }
        Fk = Math.max(8, Math.min(window.innerWidth - Fw - 8, Fk));
        Fo = Math.max(8, Math.min(window.innerHeight - FE - 8, Fo));
        fT.style.setProperty("left", Math.round(Fk) + "px", "important");
        fT.style.setProperty("top", Math.round(Fo) + "px", "important");
        fT.style.setProperty("right", "auto", "important");
        fT.style.setProperty("bottom", "auto", "important");
        fT.style.transform = "none";
        fT.classList.add("nx-ready");
        return;
      }
      const FB = fs();
      const Fi = fT.offsetWidth || 44;
      const Fp = fT.offsetHeight || 80;
      if (FB) {
        const FO = FB.getBoundingClientRect();
        if (FO.width >= 80 && FO.height >= 200) {
          const FQ = Math.min(window.innerWidth - Fi - 8, Math.round(FO.right + 8));
          const FR = Math.max(80, Math.round(FO.bottom - Fp - 24));
          fT.style.setProperty("left", FQ + "px", "important");
          fT.style.setProperty("top", FR + "px", "important");
          fT.style.setProperty("right", "auto", "important");
          fT.style.setProperty("bottom", "auto", "important");
          fT.style.transform = "none";
          fT.classList.add("nx-ready");
          return;
        }
      }
      fT.style.setProperty("left", "auto", "important");
      fT.style.setProperty("top", "auto", "important");
      fT.style.setProperty("right", "20px", "important");
      fT.style.setProperty("bottom", "20px", "important");
      fT.style.transform = "none";
      fT.classList.add("nx-ready");
    }
    function fm() {
      fT.classList.remove("nx-expanded", "nx-compact", "nx-collapsed");
      fT.classList.add("nx-" + fP);
      const FB = fT.querySelector(".nx-toggle-icon");
      if (FB) {
        FB.innerHTML = fP === "expanded" ? Ir : IZ;
      }
      const Fi = fT.querySelector("[data-nx-logo]");
      if (Fi) {
        const Fp = fP === "collapsed";
        Fi.setAttribute("aria-label", Fp ? X("restore") : X("minimize"));
        Fi.setAttribute("title", Fp ? X("restore") : X("minimize"));
      }
      try {
        localStorage.setItem(Ie, fP);
      } catch (Fx) {}
      requestAnimationFrame(fq);
    }
    function fy() {
      const FB = window.__NEXUS_MONITOR__ === true;
      const Fi = fT.querySelector("[data-nx-monitor]");
      const Fp = Fi && Fi.querySelector(".nx-monitor-label");
      if (Fi) {
        Fi.setAttribute("aria-pressed", FB ? "true" : "false");
        Fi.setAttribute("aria-label", FB ? X("deactivate_monitor") : X("activate_monitor"));
      }
      if (Fp) {
        Fp.textContent = FB ? X("monitor_on") : X("monitor_off");
      }
      try {
        F6(FB);
      } catch (Fx) {}
    }
    function fb() {
      const FB = window.__NEXUS_PRO_VERSION__ || "1.0";
      const Fi = fT.querySelector("[data-nx-version]");
      const Fp = Fi && Fi.querySelector(".nx-version-text");
      if (Fp) {
        Fp.textContent = "v" + FB;
      }
    }
    const fS = "data-nx-monitor-border";
    const fa = "#3b82f6";
    const fu = "#ef4444";
    const fY = "nx-monitor-off-warning";
    function F0() {
      try {
        let FB = window.__ext_branding_support;
        if (!FB) {
          try {
            FB = JSON.parse(localStorage.getItem("ext_branding") || "null");
          } catch (Fp) {
            FB = null;
          }
        }
        const Fi = FB && typeof FB.primary_color === "string" ? FB.primary_color.trim() : "";
        if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(Fi)) {
          return Fi;
        }
        if (/^rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}/i.test(Fi)) {
          return Fi;
        }
      } catch (Fx) {}
      return fa;
    }
    function F1() {
      const FB = F0();
      const Fi = document.getElementById("nx-monitor-border-styles");
      if (Fi && Fi.getAttribute("data-nx-color-on") === FB) {
        return;
      }
      if (Fi && Fi.parentNode) {
        Fi.parentNode.removeChild(Fi);
      }
      const Fp = document.createElement("style");
      Fp.id = "nx-monitor-border-styles";
      Fp.setAttribute("data-nx-color-on", FB);
      Fp.textContent = "@keyframes nxMonitorPulse{0%,100%{box-shadow:0 0 4px " + FB + ",0 0 10px " + FB + ",0 0 20px " + FB + ";}50%{box-shadow:0 0 2px " + FB + ",0 0 6px " + FB + ",0 0 12px " + FB + ";}}@keyframes nxMonitorPulseOff{0%,100%{box-shadow:0 0 4px " + fu + ",0 0 10px " + fu + ",0 0 20px " + fu + ";}50%{box-shadow:0 0 2px " + fu + ",0 0 6px " + fu + ",0 0 12px " + fu + ";}}#" + fY + "{margin:6px 0 14px;padding:8px 12px;border-radius:10px;background:rgba(239,68,68,.08);border:1px solid rgba(239,68,68,.45);color:#ef4444;font-size:12px;font-weight:600;line-height:1.35;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;display:flex;align-items:center;gap:8px;letter-spacing:.01em;}#" + fY + " svg{flex-shrink:0;width:16px;height:16px;}";
      document.head.appendChild(Fp);
    }
    function F2() {
      const FB = document.querySelector("form#chat-input") || document.querySelector("form[data-chat-input]") || document.querySelector("form[class*=\"chat\"]");
      if (!FB) {
        return null;
      }
      return FB.closest("[class*=\"rounded\"]") || FB.querySelector("[class*=\"rounded\"]") || FB;
    }
    function F3(FB) {
      const Fi = FB ? [FB] : Array.from(document.querySelectorAll("[" + fS + "]"));
      Fi.forEach(Fp => {
        if (!Fp) {
          return;
        }
        Fp.style.removeProperty("outline");
        Fp.style.removeProperty("outline-offset");
        Fp.style.removeProperty("box-shadow");
        Fp.style.removeProperty("animation");
        Fp.removeAttribute(fS);
      });
    }
    function F4() {
      const FB = document.getElementById(fY);
      if (FB && FB.parentNode) {
        FB.parentNode.removeChild(FB);
      }
    }
    function F5(FB) {
      let Fi = document.getElementById(fY);
      if (!Fi) {
        Fi = document.createElement("div");
        Fi.id = fY;
        Fi.setAttribute("role", "alert");
        Fi.innerHTML = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z\"/><line x1=\"12\" y1=\"9\" x2=\"12\" y2=\"13\"/><line x1=\"12\" y1=\"17\" x2=\"12.01\" y2=\"17\"/></svg><span>Atenção: Monitor desligado, comandos enviados a partir de agora vão gastar créditos!</span>";
      }
      if (FB && Fi.parentNode !== FB.parentNode) {
        if (FB.parentNode) {
          FB.parentNode.insertBefore(Fi, FB);
        }
      }
    }
    function F6(FB) {
      F1();
      const Fi = F2();
      if (!Fi) {
        F4();
        return;
      }
      document.querySelectorAll("[" + fS + "]").forEach(Fw => {
        if (Fw !== Fi) {
          F3(Fw);
        }
      });
      const Fp = FB ? F0() : fu;
      const Fx = FB ? "nxMonitorPulse" : "nxMonitorPulseOff";
      Fi.setAttribute(fS, FB ? "on" : "off");
      Fi.style.setProperty("outline", "2px solid " + Fp, "important");
      Fi.style.setProperty("outline-offset", "0px", "important");
      Fi.style.setProperty("box-shadow", "0 0 4px " + Fp + ",0 0 10px " + Fp + ",0 0 20px " + Fp, "important");
      Fi.style.setProperty("animation", Fx + " 2.2s ease-in-out infinite", "important");
      if (FB) {
        F4();
      } else {
        F5(Fi);
      }
    }
    i(() => {
      try {
        F6(window.__NEXUS_MONITOR__ === true);
      } catch (FB) {}
    }, 800);
    fT.querySelector("[data-nx-toggle-mode]").addEventListener("click", FB => {
      FB.stopPropagation();
      if (fT.__nxJustDragged) {
        fT.__nxJustDragged = false;
        return;
      }
      if (fP === "collapsed") {
        try {
          fP = localStorage.getItem("nx_prev_layout") || "compact";
        } catch (Fi) {
          fP = "compact";
        }
      } else {
        fP = fP === "expanded" ? "compact" : "expanded";
      }
      fm();
    });
    fT.querySelector("[data-nx-logo]").addEventListener("click", FB => {
      FB.stopPropagation();
      if (fT.__nxJustDragged) {
        fT.__nxJustDragged = false;
        return;
      }
      if (fP !== "collapsed") {
        try {
          localStorage.setItem("nx_prev_layout", fP);
        } catch (Fi) {}
        fP = "collapsed";
      } else {
        let Fp = "compact";
        try {
          Fp = localStorage.getItem("nx_prev_layout") || "compact";
        } catch (Fx) {}
        fP = Fp === "expanded" || Fp === "compact" ? Fp : "compact";
      }
      fm();
    });
    fT.querySelector("[data-nx-monitor]").addEventListener("click", FB => {
      FB.stopPropagation();
      const Fi = window.__NEXUS_MONITOR__ !== true;
      if (typeof window.__nexus_setMonitor === "function") {
        window.__nexus_setMonitor(Fi);
      } else {
        window.__NEXUS_MONITOR__ = Fi;
        try {
          localStorage.setItem("nexus_monitor_enabled", Fi ? "1" : "0");
        } catch (Fp) {}
      }
      fy();
    });
    const F7 = {
      get shortcuts() {
        return X("action_shortcuts");
      },
      get "clear-cache"() {
        return X("action_clear_cache");
      },
      get skills() {
        return X("action_skills");
      },
      get download() {
        return X("action_download");
      },
      get notes() {
        return X("action_notes");
      },
      get help() {
        return X("action_help");
      },
      get sound() {
        return X("action_sound");
      },
      get watermark() {
        return X("action_watermark");
      },
      get community() {
        return X("action_community");
      },
      get store() {
        return X("action_store");
      },
      "cloud-migrator": "Migrar Cloud → Supabase"
    };
    const F8 = "https://chat.whatsapp.com/FhXZ7CUbvn07wMJZEqm5AU?s=cl&p=i&mlu=2";
    const F9 = "https://infinity-tokens.online";
    function Fz() {
      try {
        const FB = window.__ext_branding_support || {};
        if (typeof FB.community_url === "string" && /^https?:/i.test(FB.community_url)) {
          return FB.community_url;
        }
      } catch (Fi) {}
      try {
        const Fp = JSON.parse(localStorage.getItem("ext_branding") || "{}") || {};
        if (typeof Fp.community_url === "string" && /^https?:/i.test(Fp.community_url)) {
          return Fp.community_url;
        }
      } catch (Fx) {}
      return F8;
    }
    function FI(FB, Fi, Fp, Fx) {
      const Fw = fT.querySelector(".nx-rail-btn[data-nx-action=\"" + FB + "\"]");
      if (!Fw) {
        return;
      }
      const FE = Fx ? Fi : Fp;
      const Fk = Fw.querySelector(".nx-rail-label");
      Fw.innerHTML = FE + (Fk ? Fk.outerHTML : "");
    }
    try {
      const FB = localStorage.getItem("nexus_pro_sound_enabled") !== "0";
      FI("sound", IS, Ia, FB);
      try {
        document.documentElement.removeAttribute("data-nx-wm-hidden");
        localStorage.removeItem("nexus_pro_watermark_hidden");
      } catch (Fi) {}
    } catch (Fp) {}
    fT.querySelectorAll(".nx-rail-btn[data-nx-action]").forEach(Fx => {
      Fx.addEventListener("click", Fw => {
        Fw.stopPropagation();
        if (fT.__nxJustDragged) {
          fT.__nxJustDragged = false;
          return;
        }
        const FE = Fx.getAttribute("data-nx-action");
        const Fk = F7[FE] || FE;
        if (FE === "clear-cache") {
          f3({
            type: "info",
            title: Fk,
            message: "Recarregando extensão…",
            duration: 1600
          });
          try {
            const Fo = ["nexus_pro_account_cache_v1", "ext_ui_config_cache_v1"];
            Fo.forEach(Fe => {
              try {
                sessionStorage.removeItem(Fe);
              } catch (FO) {}
            });
          } catch (Fe) {}
          setTimeout(() => {
            try {
              location.reload();
            } catch (FO) {}
          }, 400);
          return;
        }
        if (FE === "sound") {
          const FO = localStorage.getItem("nexus_pro_sound_enabled") !== "0";
          const FQ = !FO;
          try {
            localStorage.setItem("nexus_pro_sound_enabled", FQ ? "1" : "0");
          } catch (FR) {}
          FI("sound", IS, Ia, FQ);
          f3({
            type: FQ ? "success" : "info",
            title: Fk,
            message: FQ ? "Som ativado" : "Som desativado",
            duration: 1400
          });
          return;
        }
        if (FE === "community") {
          try {
            window.open(Fz(), "_blank", "noopener,noreferrer");
          } catch (FL) {}
          f3({
            type: "info",
            title: Fk,
            message: "Abrindo WhatsApp…",
            duration: 1400
          });
          return;
        }
        if (FE === "store") {
          try {
            window.open(F9, "_blank", "noopener,noreferrer");
          } catch (FK) {}
          f3({
            type: "info",
            title: Fk,
            message: "Abrindo loja de créditos…",
            duration: 1400
          });
          return;
        }
        if (Fx.getAttribute("data-nx-exclusive") === "1") {
          const Fn = fj();
          if (Fn === "ineligible") {
            try {
              fB(Fk);
            } catch (Fh) {}
            return;
          }
          if (Fn === "unknown") {
            try {
              if (typeof window.__nexus_refreshLicense === "function") {
                window.__nexus_refreshLicense();
              }
            } catch (FN) {}
          }
        }
        fI(FE, {
          label: Fk
        });
      });
    });
    (function Fx() {
      const Fw = "nx-account-pop";
      const FE = "nexus_pro_fingerprint";
      const Fk = "nexus_pro_account_cache_v1";
      const Fo = 300000;
      const Fe = 3600000;
      let FO = function FP() {
        try {
          const Fs = sessionStorage.getItem(Fk);
          if (!Fs) {
            return {
              at: 0,
              data: null
            };
          }
          const Fq = JSON.parse(Fs);
          if (Fq && Fq.data && typeof Fq.at === "number") {
            return Fq;
          }
        } catch (Fm) {}
        return {
          at: 0,
          data: null
        };
      }();
      let FQ = null;
      let FR = false;
      function FL() {
        try {
          sessionStorage.setItem(Fk, JSON.stringify(FO));
        } catch (Fs) {}
      }
      window.addEventListener("nexus-pro:usage-updated", Fs => {
        try {
          const Fq = Fs && Fs.detail;
          if (!Fq) {
            return;
          }
          const Fm = FO.data || {};
          const Fy = {
            ...Fm
          };
          if (typeof Fq.command_count === "number") {
            Fy.command_count = Fq.command_count;
          }
          if (typeof Fq.credit_limit === "number") {
            Fy.credit_limit = Fq.credit_limit;
          }
          const Fb = ["type", "tipo", "plan_name", "plan", "duration_interval", "activated_at", "expires_at", "created_at", "valida", "license_expired"];
          for (const Fa of Fb) {
            if (Object.prototype.hasOwnProperty.call(Fq, Fa) && Fq[Fa] !== undefined) {
              Fy[Fa] = Fq[Fa];
            }
          }
          if (Fy.valida !== true) {
            Fy.valida = true;
          }
          FO = {
            at: Date.now(),
            data: Fy
          };
          FL();
          const FS = document.getElementById(Fw);
          if (FS && FS.classList.contains("open")) {
            FV(FS, Fy);
          }
        } catch (Fu) {}
      });
      function FK() {
        try {
          let Fs = localStorage.getItem(FE);
          if (!Fs) {
            Fs = window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now() + "-" + Math.random().toString(36).slice(2);
            localStorage.setItem(FE, Fs);
          }
          return Fs;
        } catch (Fq) {
          return "";
        }
      }
      function Fn() {
        try {
          return window.__NEXUS_LICENSE_KEY__ || window.__ext_active_license || localStorage.getItem("lovable_pro_license") || localStorage.getItem("lovable_pro_session_token") || "";
        } catch (Fs) {
          return "";
        }
      }
      function Fh() {
        try {
          return window.__ext_branding_support || JSON.parse(localStorage.getItem("ext_branding") || "null") || {};
        } catch (Fs) {
          return {};
        }
      }
      const FN = J;
      function Ft(Fs) {
        if (!Fs) {
          return "—";
        }
        try {
          const Fq = new Date(Fs);
          if (isNaN(Fq.getTime())) {
            return "—";
          }
          return Fq.toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
          });
        } catch (Fm) {
          return "—";
        }
      }
      function Fd(Fs) {
        if (!Fs) {
          return {
            text: "Vitalício",
            tone: "ok"
          };
        }
        try {
          const Fq = new Date(Fs).getTime() - Date.now();
          if (isNaN(Fq)) {
            return {
              text: "—",
              tone: "bad"
            };
          }
          if (Fq <= 0) {
            return {
              text: "Expirado",
              tone: "bad"
            };
          }
          const Fm = Math.floor(Fq / 86400000);
          const Fy = Math.floor(Fq % 86400000 / 3600000);
          const Fb = Math.floor(Fq % 3600000 / 60000);
          if (Fm > 0) {
            return {
              text: Fm + "d " + Fy + "h",
              tone: Fm < 3 ? "bad" : "ok"
            };
          }
          if (Fy > 0) {
            return {
              text: Fy + "h " + Fb + "m",
              tone: "bad"
            };
          }
          return {
            text: Fb + "m",
            tone: "bad"
          };
        } catch (FS) {
          return {
            text: "—",
            tone: "bad"
          };
        }
      }
      function FJ(Fs) {
        try {
          if (!Fs || typeof Fs !== "object") {
            return false;
          }
          if (Fs.branding_revoked === true || Fs.reseller_suspended === true || Fs.has_branding === false) {
            return true;
          }
          if (Fs.locked_reason === "expirado" || Fs.motivo === "expirado" || Fs.motivo === "tempo_esgotado") {
            return true;
          }
          if (Fs.expires_at && new Date(Fs.expires_at).getTime() <= Date.now()) {
            return true;
          }
        } catch (Fq) {}
        return false;
      }
      function Fc() {
        c();
        let Fs = document.getElementById(Fw);
        if (Fs) {
          return Fs;
        }
        Fs = document.createElement("div");
        Fs.id = Fw;
        document.body.appendChild(Fs);
        document.addEventListener("click", Fq => {
          if (!Fs.classList.contains("open")) {
            return;
          }
          if (Fs.contains(Fq.target)) {
            return;
          }
          if (Fq.target && Fq.target.closest && Fq.target.closest("[data-nx-account]")) {
            return;
          }
          Fg();
        }, {
          signal: x
        });
        document.addEventListener("keydown", Fq => {
          if (Fq.key === "Escape" && Fs.classList.contains("open")) {
            Fg();
          }
        }, {
          signal: x
        });
        return Fs;
      }
      function FU() {
        const Fs = document.getElementById(Fw);
        const Fq = fT.querySelector("[data-nx-account]");
        if (!Fs || !Fq) {
          return;
        }
        const Fm = Fs.style.visibility;
        Fs.style.visibility = "hidden";
        Fs.style.display = "block";
        const Fy = fT.getBoundingClientRect();
        const Fb = Fs.offsetHeight || 340;
        const FS = Fs.offsetWidth || 340;
        const Fa = window.innerHeight;
        const Fu = window.innerWidth;
        let FY = Math.round(Fy.right + 10);
        if (FY + FS > Fu - 8) {
          FY = Math.round(Fy.left - FS - 10);
        }
        if (FY < 8) {
          FY = Math.max(8, Math.min(FY, Fu - FS - 8));
        }
        let v0 = Math.round(Fy.top + (Fy.height - Fb) / 2);
        v0 = Math.max(8, Math.min(v0, Fa - Fb - 8));
        Fs.style.left = FY + "px";
        Fs.style.top = v0 + "px";
        Fs.style.display = "";
        Fs.style.visibility = Fm;
      }
      function Fg() {
        const Fs = document.getElementById(Fw);
        const Fq = fT.querySelector("[data-nx-account]");
        if (Fs) {
          Fs.classList.remove("open");
        }
        if (Fq) {
          Fq.setAttribute("aria-expanded", "false");
        }
      }
      function Fr() {
        const Fs = Fc();
        const Fq = fT.querySelector("[data-nx-account]");
        Fs.classList.add("open");
        if (Fq) {
          Fq.setAttribute("aria-expanded", "true");
        }
        const Fm = FO.data && Date.now() - FO.at < Fe && !FJ(FO.data);
        console.info("[nexus-pro][account] open", {
          hasUsable: Fm,
          hasCache: !!FO.data,
          cacheAge: FO.data ? Date.now() - FO.at : null,
          licenseKey: !!Fn()
        });
        if (Fm) {
          try {
            FV(Fs, FO.data);
          } catch (Fb) {
            console.error("[nexus-pro][account] renderCard(cache) threw:", Fb);
            Fl(Fs, "Erro ao renderizar cache: " + (Fb && Fb.message));
          }
          FU();
        } else {
          FZ(Fs);
          FU();
        }
        const Fy = Fm && Date.now() - FO.at < Fo;
        if (Fy) {
          console.info("[nexus-pro][account] using fresh cache, no refetch");
          return;
        }
        console.info("[nexus-pro][account] fetching…");
        FC().then(FS => {
          console.info("[nexus-pro][account] loadAccount resolved", {
            ok: FS && FS.ok,
            error: FS && FS.error,
            popOpen: Fs.classList.contains("open")
          });
          if (!Fs.classList.contains("open")) {
            return;
          }
          if (FS.ok) {
            try {
              FV(Fs, FS.data);
            } catch (Fa) {
              console.error("[nexus-pro][account] renderCard(fresh) threw:", Fa);
              Fl(Fs, "Erro ao renderizar: " + (Fa && Fa.message));
            }
          } else if (!Fm) {
            Fl(Fs, FS.error);
          }
          if (!Fm) {
            FU();
          }
        }).catch(FS => {
          console.error("[nexus-pro][account] loadAccount promise rejected:", FS);
          if (Fs.classList.contains("open") && !Fm) {
            Fl(Fs, "Falha: " + (FS && FS.message));
          }
        });
      }
      function FZ(Fs) {
        Fs.innerHTML = "<div class=\"nxa-title\">" + FN(X("acc_title")) + "</div><div class=\"nxa-skel\" style=\"width:60%\"></div><div class=\"nxa-skel\" style=\"width:90%\"></div><div class=\"nxa-skel\" style=\"width:75%\"></div><div class=\"nxa-skel\" style=\"width:85%\"></div>";
      }
      function Fl(Fs, Fq) {
        Fs.innerHTML = "<div class=\"nxa-title\">" + FN(X("acc_title")) + "</div><div class=\"nxa-msg\">" + FN(Fq || X("acc_load_error")) + "</div><div class=\"nxa-actions\"><button type=\"button\" class=\"nxa-btn\" data-nxa-retry>" + FN(X("acc_retry")) + "</button><button type=\"button\" class=\"nxa-btn danger\" data-nxa-logout>" + FN(X("acc_exit")) + "</button></div>";
        FW(Fs);
      }
      function FD(Fs) {
        Fs.innerHTML = "<div class=\"nxa-title\">" + FN(X("acc_title")) + "</div><div class=\"nxa-msg\">" + FN(X("acc_no_license")) + "</div>";
      }
      function FV(Fs, Fq) {
        const Fm = Fh();
        const Fy = (Fq.tipo || Fq.plan || "Plano").toString().toUpperCase();
        const Fb = Fq.valida === true || Fq.valida === "true";
        const FS = Fd(Fq.expires_at);
        const Fa = Number(Fq.command_count || 0);
        const Fu = Number(Fq.credit_limit);
        const FY = Number.isFinite(Fu) && Fu > 0;
        const v0 = FY ? Math.min(100, Math.round(Fa / Fu * 100)) : 0;
        let v1 = 0;
        try {
          if (Fq.expires_at) {
            const vp = new Date(Fq.expires_at).getTime();
            const vx = Fq.activated_at ? new Date(Fq.activated_at).getTime() : vp - 2592000000;
            const vw = Date.now();
            const vE = Math.max(1, vp - vx);
            const vk = Math.max(0, vp - vw);
            v1 = Math.min(100, Math.max(0, Math.round(vk / vE * 100)));
          } else if (Fb) {
            v1 = 100;
          }
        } catch (vo) {}
        const v2 = (Fa * 2).toFixed(2).replace(".", ",");
        const v3 = Fb ? "<span class=\"nxa-status ok\">● " + FN(X("acc_status_active")) + "</span>" : "<span class=\"nxa-status bad\">● " + FN(Fq.motivo || X("acc_status_inactive")) + "</span>";
        const v4 = (ve, vO) => {
          if (!ve || !vO) {
            return ve;
          }
          if (!/^https?:/i.test(ve)) {
            return ve;
          }
          try {
            const vQ = new URL(ve);
            if (!vQ.searchParams.get("key")) {
              vQ.searchParams.set("key", vO);
            }
            return vQ.toString();
          } catch (vR) {
            const vL = ve.includes("?") ? "&" : "?";
            return ve + vL + "key=" + encodeURIComponent(vO);
          }
        };
        const v5 = ve => {
          ve = ve && String(ve).trim();
          if (!ve) {
            return null;
          }
          if (/^(https?:|mailto:|tel:|whatsapp:|tg:)/i.test(ve)) {
            return ve;
          }
          if (ve.startsWith("//")) {
            return "https:" + ve;
          }
          if (ve.startsWith("/")) {
            return "https://guardstone-admin.lovable.app" + ve;
          }
          const vO = ve.indexOf("/");
          const vQ = vO === -1 ? ve : ve.slice(0, vO);
          if (vQ.includes(".")) {
            return "https://" + ve;
          }
          return "https://guardstone-admin.lovable.app/" + ve;
        };
        const v6 = "https://guardstone-admin.lovable.app/checkout?plan=timed_15d";
        const v7 = zK(Fq) || zK(Fm);
        if (v7) {
          zn();
        }
        let v8 = v7 ? v6 : v5(Fm.renewal_url || typeof window !== "undefined" && window.__ext_renewal_url || v6);
        try {
          if (v8 && /^https?:/i.test(v8)) {
            const ve = new URL(v8);
            if (ve.hostname.endsWith("guardstone-admin.lovable.app") && !ve.searchParams.get("plan")) {
              ve.searchParams.set("plan", "timed_15d");
              v8 = ve.toString();
            }
          }
        } catch (vO) {}
        try {
          const vQ = Fn();
          if (v8 && vQ) {
            v8 = v4(v8, String(vQ).trim());
          }
        } catch (vR) {}
        const v9 = v7 ? "" : Fm.support_whatsapp || "";
        const vz = v9 ? "https://wa.me/" + String(v9).replace(/[^0-9]/g, "") : "";
        const vI = [];
        if (v8) {
          vI.push("<a class=\"nxa-btn primary\" href=\"" + FN(v8) + "\" target=\"_blank\" rel=\"noopener\">" + FN(X("acc_renew")) + "</a>");
        }
        if (vz) {
          vI.push("<a class=\"nxa-btn\" href=\"" + FN(vz) + "\" target=\"_blank\" rel=\"noopener\">" + FN(X("acc_support")) + "</a>");
        }
        vI.push("<button type=\"button\" class=\"nxa-btn danger\" data-nxa-logout>" + FN(X("acc_logout")) + "</button>");
        const vf = "<svg width=\"13\" height=\"13\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><polyline points=\"12 6 12 12 16 14\"/></svg>";
        const vF = "<svg width=\"10\" height=\"10\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"22\" y1=\"2\" x2=\"11\" y2=\"13\"/><polygon points=\"22 2 15 22 11 13 2 9 22 2\"/></svg>";
        const vv = "<svg width=\"10\" height=\"10\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"12\" y1=\"1\" x2=\"12\" y2=\"23\"/><path d=\"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6\"/></svg>";
        const vH = Fq.expires_at ? "time" : FY ? "credit" : Fb ? "lifetime" : "unknown";
        const vj = vH === "time" ? "<div class=\"nxa-timed\"><div class=\"nxa-timed-head\"><span class=\"nxa-timed-label\">" + vf + FN(X("acc_time_left")) + "</span><strong class=\"nxa-timed-value " + (FS.tone === "bad" ? "bad" : "") + "\">" + FN(FS.text) + "</strong></div><div class=\"nxa-timed-bar\"><div class=\"nxa-timed-fill\" style=\"width:" + v1 + "%\"></div></div><div class=\"nxa-timed-expiry\">" + FN(X("acc_expires_in")) + " <strong>" + FN(Ft(Fq.expires_at)) + "</strong></div></div>" : vH === "lifetime" ? "<div class=\"nxa-timed nxa-timed-lifetime\"><div class=\"nxa-timed-head\"><span class=\"nxa-timed-label\">" + vf + FN(X("acc_license")) + "</span><strong class=\"nxa-timed-value\">" + FN(X("acc_lifetime")) + "</strong></div></div>" : "";
        const vA = "<div class=\"nxa-stats\"><div class=\"nxa-stat\"><div class=\"nxa-stat-label cmd\">" + vF + "<span>" + FN(X("acc_commands")) + "</span></div><div class=\"nxa-stat-value\">" + Fa.toLocaleString(A() === "en" ? "en-US" : "pt-BR") + "</div></div><div class=\"nxa-stat-divider\"></div><div class=\"nxa-stat\"><div class=\"nxa-stat-label save\">" + vv + "<span>" + FN(X("acc_savings")) + "</span></div><div class=\"nxa-stat-value save\"><span class=\"nxa-stat-currency\">R$</span>" + v2 + "</div></div></div>";
        const vX = vH === "credit" ? "<div class=\"nxa-credit\"><div class=\"nxa-credit-head\"><span>" + FN(X("acc_credits")) + "</span><strong>" + Fa + "<span class=\"nxa-credit-total\">/" + Fu + "</span></strong></div><div class=\"nxa-credit-bar\"><div class=\"nxa-credit-fill\" style=\"width:" + v0 + "%\"></div></div></div>" : "";
        const vB = Fq.activated_at ? "<div class=\"nxa-meta\"><span class=\"nxa-meta-label\">" + FN(X("acc_activated_at")) + "</span><span class=\"nxa-meta-value\">" + FN(Ft(Fq.activated_at)) + "</span></div>" : "";
        const vi = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z\"/></svg>";
        Fs.innerHTML = "<div class=\"nxa-title\"><span>" + FN(X("acc_title")) + "</span>" + v3 + "</div><div class=\"nxa-usercard\"><div class=\"nxa-header\"><div class=\"nxa-plan-info\"><span class=\"nxa-plan-label\">" + FN(X("acc_plan_current")) + "</span><span class=\"nxa-plan-badge\">" + FN(Fy) + "</span></div><div class=\"nxa-plan-icon\">" + vi + "</div></div>" + vj + vX + vA + vB + "<div class=\"nxa-actions\">" + vI.join("") + "</div></div>";
        FW(Fs);
      }
      function FW(Fs) {
        const Fq = Fs.querySelector("[data-nxa-retry]");
        if (Fq) {
          Fq.addEventListener("click", () => {
            FO = {
              at: 0,
              data: null
            };
            try {
              sessionStorage.removeItem(Fk);
            } catch (v1) {}
            FZ(Fs);
            FU();
            FC().then(v2 => {
              if (v2.ok) {
                FV(Fs, v2.data);
              } else {
                Fl(Fs, v2.error);
              }
            });
          });
        }
        const Fm = Fs.querySelector("[data-nxa-logout]");
        if (Fm) {
          Fm.addEventListener("click", () => {
            if (!confirm(X("acc_logout_confirm"))) {
              return;
            }
            try {
              const v1 = ["lovable_pro_license", "lovable_pro_session_id", "lovable_pro_session_token", "lovable_pro_soft_lock_reason", "ext_branding", "ext_custom_logo", "nexus_pro_fingerprint", "nexus_monitor_enabled"];
              v1.forEach(v2 => {
                try {
                  localStorage.removeItem(v2);
                } catch (v3) {}
              });
              try {
                sessionStorage.removeItem("lovable_pro_session_id");
              } catch (v2) {}
              try {
                sessionStorage.removeItem(Fk);
              } catch (v3) {}
            } catch (v4) {}
            location.reload();
          });
        }
        const Fy = "nexus_pro_sound_enabled";
        const Fb = "nexus_pro_theme_pref";
        const FS = "nexus_pro_card_collapsed";
        const Fa = Fs.querySelector("[data-nxa-hdr=\"sound\"]");
        if (Fa) {
          const v1 = function () {
            try {
              return localStorage.getItem(Fy) !== "0";
            } catch (v3) {
              return true;
            }
          }();
          const v2 = v3 => {
            Fa.setAttribute("aria-pressed", v3 ? "true" : "false");
            Fa.setAttribute("data-active", v3 ? "true" : "false");
            Fa.innerHTML = v3 ? IS : Ia;
            Fa.title = v3 ? "Sons: ativados" : "Sons: desativados";
          };
          v2(v1);
          Fa.addEventListener("click", v3 => {
            v3.stopPropagation();
            const v4 = Fa.getAttribute("aria-pressed") === "true";
            const v5 = !v4;
            try {
              localStorage.setItem(Fy, v5 ? "1" : "0");
            } catch (v6) {}
            window.__NEXUS_SOUND_ENABLED__ = v5;
            v2(v5);
            f3({
              type: "info",
              message: v5 ? "Sons ativados" : "Sons desativados",
              duration: 1600
            });
          });
          window.__NEXUS_SOUND_ENABLED__ = v1;
        }
        const Fu = Fs.querySelector("[data-nxa-hdr=\"theme\"]");
        if (Fu) {
          const v3 = () => document.documentElement.classList.contains("dark");
          const v4 = () => {
            const v5 = v3();
            Fu.innerHTML = v5 ? IY : Iu;
            Fu.title = v5 ? "Mudar para tema claro" : "Mudar para tema escuro";
          };
          v4();
          Fu.addEventListener("click", v5 => {
            v5.stopPropagation();
            const v6 = v3();
            const v7 = !v6;
            try {
              document.documentElement.classList.toggle("dark", v7);
              localStorage.setItem(Fb, v7 ? "dark" : "light");
            } catch (v8) {}
            v4();
            f3({
              type: "info",
              message: "Tema " + (v7 ? "escuro" : "claro") + " ativado",
              duration: 1600
            });
          });
        }
        const FY = Fs.querySelector("[data-nxa-hdr=\"toggle\"]");
        if (FY) {
          const v5 = v7 => {
            Fs.classList.toggle("nxa-collapsed", v7);
            FY.innerHTML = v7 ? Il : ID;
            FY.title = v7 ? "Expandir card" : "Recolher card";
          };
          const v6 = function () {
            try {
              return localStorage.getItem(FS) === "1";
            } catch (v7) {
              return false;
            }
          }();
          v5(v6);
          FY.addEventListener("click", v7 => {
            v7.stopPropagation();
            const v8 = !Fs.classList.contains("nxa-collapsed");
            try {
              localStorage.setItem(FS, v8 ? "1" : "0");
            } catch (v9) {}
            v5(v8);
          });
        }
        const v0 = Fs.querySelector("[data-nxa-hdr=\"logout\"]");
        if (v0 && Fm) {
          v0.addEventListener("click", v7 => {
            v7.stopPropagation();
            Fm.click();
          });
        }
      }
      async function FC(Fs) {
        const Fq = Fn();
        if (!Fq) {
          return {
            ok: false,
            error: "Nenhuma licença encontrada."
          };
        }
        const Fm = FO.data && Date.now() - FO.at < Fo && !FJ(FO.data);
        if (!Fs && Fm) {
          return {
            ok: true,
            data: FO.data
          };
        }
        if (FQ) {
          return FQ;
        }
        const Fy = window.__NEXUS_SUPABASE_URL__ || "https://gulnmfrsbaxbtnuahdkk.supabase.co";
        const Fb = window.__NEXUS_PRO_VERSION__ || "1.0";
        const FS = FK();
        const Fa = new AbortController();
        const Fu = setTimeout(() => Fa.abort(), 8000);
        FQ = (async () => {
          try {
            const FY = await window.fetch(Fy + "/functions/v1/fn-vl04", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "x-license-key": Fq,
                "x-ext-version": Fb,
                "x-client-fingerprint": FS
              },
              body: JSON.stringify({
                session_id: null,
                fingerprint: FS,
                include_templates: false
              }),
              signal: Fa.signal
            });
            const v0 = await FY.json().catch(() => null);
            if (!FY.ok && FY.status !== 403 && FY.status !== 426) {
              return {
                ok: false,
                error: "Falha ao carregar (HTTP " + FY.status + ")."
              };
            }
            if (!v0) {
              return {
                ok: false,
                error: "Resposta inválida do servidor."
              };
            }
            IJ(v0);
            FO = {
              at: Date.now(),
              data: v0
            };
            FL();
            try {
              if (typeof fX === "function") {
                fX();
              }
            } catch (v1) {}
            return {
              ok: true,
              data: v0
            };
          } catch (v2) {
            console.warn("[nexus-pro][account] fetch failed:", v2 && v2.message);
            return {
              ok: false,
              error: v2 && v2.name === "AbortError" ? "Tempo esgotado." : "Erro de conexão."
            };
          } finally {
            clearTimeout(Fu);
            FQ = null;
          }
        })();
        return FQ;
      }
      function FT() {
        FO = {
          at: 0,
          data: null
        };
        try {
          sessionStorage.removeItem(Fk);
        } catch (Fs) {}
        FC(true).then(Fq => {
          if (!Fq.ok) {
            return;
          }
          const Fm = document.getElementById(Fw);
          if (Fm && Fm.classList.contains("open")) {
            FV(Fm, Fq.data);
            FU();
          }
        });
      }
      window.addEventListener("storage", Fs => {
        if (Fs && Fs.key === "nexus_pro_license_renewed_at") {
          FT();
        }
      }, {
        signal: x
      });
      window.addEventListener("nexus-pro:license-renewed", () => FT(), {
        signal: x
      });
      try {
        window.__nexus_refreshLicense = FT;
      } catch (Fs) {}
      i(() => {
        try {
          if (!Fn()) {
            return;
          }
          if (!FO.data) {
            return;
          }
          if (FJ(FO.data)) {
            FT();
          }
        } catch (Fq) {}
      }, 60000);
      const FM = fT.querySelector("[data-nx-account]");
      if (FM) {
        FM.addEventListener("click", Fq => {
          Fq.stopPropagation();
          const Fm = document.getElementById(Fw);
          if (Fm && Fm.classList.contains("open")) {
            Fg();
          } else if (!Fn()) {
            const Fy = Fc();
            Fy.classList.add("open");
            FM.setAttribute("aria-expanded", "true");
            FD(Fy);
            FU();
          } else {
            Fr();
          }
        });
      }
      window.addEventListener("resize", () => {
        const Fq = document.getElementById(Fw);
        if (Fq && Fq.classList.contains("open")) {
          FU();
        }
      }, {
        passive: true
      });
      function FG() {
        if (FR) {
          return;
        }
        FR = true;
        const Fq = () => {
          if (!Fn()) {
            return;
          }
          const Fm = FO.data && Date.now() - FO.at < Fo;
          if (Fm) {
            return;
          }
          FC().catch(() => {});
        };
        try {
          if (typeof window.requestIdleCallback === "function") {
            window.requestIdleCallback(Fq, {
              timeout: 2500
            });
          } else {
            setTimeout(Fq, 800);
          }
        } catch (Fm) {
          setTimeout(Fq, 800);
        }
      }
      FG();
      if (FM) {
        const Fq = () => {
          if (!Fn()) {
            return;
          }
          const Fm = FO.data && Date.now() - FO.at < Fo;
          if (Fm || FQ) {
            return;
          }
          FC().catch(() => {});
        };
        FM.addEventListener("mouseenter", Fq, {
          passive: true
        });
        FM.addEventListener("focus", Fq, {
          passive: true
        });
      }
    })();
    window.addEventListener("storage", Fw => {
      if (!Fw) {
        return;
      }
      if (Fw.key === "ext_branding" || Fw.key === "ext_custom_logo") {
        const FE = In();
        if (fG.src !== FE) {
          fG.src = FE;
        }
      }
      if (Fw.key === "nexus_monitor_enabled") {
        fy();
      }
      if (Fw.key === "__NEXUS_PRO_VERSION__") {
        fb();
      }
    });
    (function Fw() {
      let FE = false;
      let Fk = false;
      let Fo = 0;
      let Fe = 0;
      let FO = 0;
      let FQ = 0;
      function FR(Ft) {
        if (fP !== "expanded") {
          return;
        }
        if (Ft.target && Ft.target.closest("[data-nx-monitor],[data-nx-logo],[data-nx-toggle-mode],[data-nx-account],[data-nx-action]")) {
          return;
        }
        const Fd = Ft.touches ? Ft.touches[0] : Ft;
        FE = true;
        Fk = false;
        fT.__nxDragging = true;
        fT.classList.add("nx-dragging");
        Fo = Fd.clientX;
        Fe = Fd.clientY;
        const FJ = fT.getBoundingClientRect();
        FO = FJ.left;
        FQ = FJ.top;
        if (Ft.cancelable) {
          Ft.preventDefault();
        }
      }
      function FL(Ft) {
        if (!FE) {
          return;
        }
        const Fd = Ft.touches ? Ft.touches[0] : Ft;
        const FJ = Fd.clientX - Fo;
        const Fc = Fd.clientY - Fe;
        if (Math.abs(FJ) + Math.abs(Fc) > 4) {
          Fk = true;
        }
        const FU = fT.offsetWidth;
        const Fg = fT.offsetHeight;
        const Fr = Math.max(8, Math.min(window.innerWidth - FU - 8, FO + FJ));
        const FZ = Math.max(8, Math.min(window.innerHeight - Fg - 8, FQ + Fc));
        fT.style.setProperty("left", Math.round(Fr) + "px", "important");
        fT.style.setProperty("top", Math.round(FZ) + "px", "important");
        fT.style.setProperty("right", "auto", "important");
        fT.style.setProperty("bottom", "auto", "important");
        fT.style.transform = "none";
        if (Ft.cancelable) {
          Ft.preventDefault();
        }
      }
      function FK() {
        if (!FE) {
          return;
        }
        FE = false;
        fT.__nxDragging = false;
        fT.classList.remove("nx-dragging");
        if (Fk) {
          fT.__nxJustDragged = true;
          setTimeout(() => {
            fT.__nxJustDragged = false;
          }, 250);
          try {
            localStorage.setItem(Io, JSON.stringify({
              x: parseInt(fT.style.left, 10) || 0,
              y: parseInt(fT.style.top, 10) || 0
            }));
          } catch (Ft) {}
        }
      }
      const Fn = new AbortController();
      const Fh = {
        signal: Fn.signal
      };
      const FN = {
        signal: Fn.signal,
        passive: false
      };
      fT.addEventListener("mousedown", FR, Fh);
      fT.addEventListener("touchstart", FR, FN);
      window.addEventListener("mousemove", FL, Fh);
      window.addEventListener("touchmove", FL, FN);
      window.addEventListener("mouseup", FK, Fh);
      window.addEventListener("touchend", FK, Fh);
      window.addEventListener("touchcancel", FK, Fh);
      try {
        window.addEventListener("pagehide", () => {
          try {
            Fn.abort();
          } catch (Ft) {}
        }, {
          once: true
        });
      } catch (Ft) {}
    })();
    (document.body || document.documentElement).appendChild(fT);
    fm();
    fy();
    fb();
    try {
      fX();
    } catch (FE) {}
    let Ff = false;
    function FF() {
      if (Ff || fT.__nxDragging) {
        return;
      }
      Ff = true;
      requestAnimationFrame(() => {
        Ff = false;
        try {
          fq();
        } catch (Fk) {}
      });
    }
    window.addEventListener("resize", FF, {
      passive: true
    });
    i(() => {
      if (fP !== "expanded") {
        FF();
      }
    }, 2000);
  }
  function fp() {
    if (document.getElementById(Ik)) {
      return;
    }
    if (zj) {
      return;
    }
    zj = true;
    const fT = Date.now();
    let fM = false;
    let fG = null;
    let fP = null;
    let fs = null;
    const fq = () => {
      zj = false;
      try {
        if (fG) {
          fG.disconnect();
        }
      } catch (fS) {}
      try {
        window.removeEventListener("ext:branding-updated", fy);
      } catch (fa) {}
      try {
        window.removeEventListener(zz, fy);
      } catch (fu) {}
      try {
        window.removeEventListener(zI, fy);
      } catch (fY) {}
      if (fP) {
        clearTimeout(fP);
      }
      if (fs) {
        clearTimeout(fs);
      }
    };
    const fm = fS => {
      if (fM) {
        return;
      }
      if (!fS && !zw(fT)) {
        return;
      }
      fM = true;
      fq();
      try {
        fi();
      } catch (fa) {}
    };
    function fy() {
      if (fM) {
        return;
      }
      if (document.getElementById(z4)) {
        zH = true;
        return;
      }
      fm(false);
    }
    try {
      fG = new MutationObserver(fy);
      fG.observe(document.documentElement, {
        childList: true,
        subtree: true
      });
    } catch (fS) {}
    try {
      window.addEventListener("ext:branding-updated", fy);
    } catch (fa) {}
    try {
      window.addEventListener(zz, fy);
    } catch (fu) {}
    try {
      window.addEventListener(zI, fy);
    } catch (fY) {}
    const fb = () => {
      if (fM) {
        return;
      }
      fy();
      fP = setTimeout(fb, 120);
    };
    fb();
    fs = setTimeout(() => {
      if (fM) {
        return;
      }
      if (document.getElementById(z4)) {
        return;
      }
      zp("rail-hard-timeout");
      zH = true;
      fm(true);
    }, z9);
  }
  if (document.body) {
    fp();
  } else {
    document.addEventListener("DOMContentLoaded", fp, {
      once: true
    });
  }
  let fx = 0;
  const fw = setInterval(() => {
    fx++;
    if (!zw(zf)) {
      if (fx >= 20) {
        clearInterval(fw);
      }
      return;
    }
    const fT = Iw.some(fG => document.getElementById(fG));
    const fM = !!document.getElementById(Ik);
    if (fT || !fM) {
      try {
        fp();
      } catch (fG) {}
    }
    if (fx >= 20) {
      clearInterval(fw);
    }
  }, 500);
  (function fT() {
    if (window.__nexus_pro_rewrite_btn_installed) {
      return;
    }
    window.__nexus_pro_rewrite_btn_installed = true;
    const fM = "ext-native-rewrite-btn";
    const fG = "ext-native-rewrite-style";
    const fP = (window.__NEXUS_SUPABASE_URL__ || E) + "/functions/v1/rewrite-prompt";
    const fs = 20;
    const fq = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72Z\"/><path d=\"m14 7 3 3\"/><path d=\"M5 6v4\"/><path d=\"M19 14v4\"/><path d=\"M10 2v2\"/><path d=\"M7 8H3\"/><path d=\"M21 16h-4\"/><path d=\"M11 3H9\"/></svg>";
    const fm = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\"><path d=\"M21 12a9 9 0 1 1-6.2-8.55\"/></svg>";
    if (!document.getElementById(fG)) {
      const F6 = document.createElement("style");
      F6.id = fG;
      F6.textContent = "\n        #" + fM + "{\n          --nx-h:32px;--nx-radius:9999px;\n          --nx-fg:var(--fg-primary,#0f172a);\n          --nx-fg-muted:var(--fg-secondary,#64748b);\n          --nx-surface:rgba(255,255,255,0.55);\n          --nx-border:rgba(15,23,42,0.10);\n          --nx-ring:rgba(124,58,237,0.40);\n          --nx-shadow:0 1px 0 rgba(255,255,255,.6) inset,0 1px 2px rgba(15,23,42,.06);\n          display:inline-flex;align-items:center;justify-content:center;gap:7px;\n          height:var(--nx-h);min-width:var(--nx-h);padding:0 13px;\n          border:1px solid var(--nx-border);border-radius:var(--nx-radius);\n          background:var(--nx-surface);color:var(--nx-fg);\n          backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);\n          font:600 12px/1 ui-sans-serif,system-ui,-apple-system,\"Segoe UI\",sans-serif;\n          letter-spacing:.01em;white-space:nowrap;cursor:pointer;outline:none;\n          box-shadow:var(--nx-shadow);opacity:.55;margin-left:6px;box-sizing:border-box;\n          transition:opacity .2s ease,background .18s ease,border-color .18s ease,box-shadow .25s ease,transform .12s ease,color .18s ease;\n        }\n        html.dark #" + fM + "{\n          --nx-fg:#fafafa;--nx-fg-muted:rgba(255,255,255,.55);\n          --nx-surface:rgba(255,255,255,0.04);--nx-border:rgba(255,255,255,0.10);\n          --nx-shadow:0 1px 0 rgba(255,255,255,.06) inset,0 1px 2px rgba(0,0,0,.4);\n        }\n        #" + fM + ".has-text{\n          opacity:1;\n          background:linear-gradient(135deg,rgba(168,85,247,.10),rgba(236,72,153,.08));\n          border-color:rgba(168,85,247,.35);\n        }\n        #" + fM + ".has-text:hover{\n          background:linear-gradient(135deg,rgba(168,85,247,.18),rgba(236,72,153,.14));\n          border-color:rgba(168,85,247,.55);\n          box-shadow:var(--nx-shadow),0 4px 14px -4px rgba(168,85,247,.45);\n          transform:translateY(-.5px);\n        }\n        #" + fM + ".has-text:active{transform:translateY(.5px);}\n        #" + fM + ":focus-visible{box-shadow:var(--nx-shadow),0 0 0 3px var(--nx-ring);}\n        #" + fM + " svg{width:14px;height:14px;flex:none;color:#a855f7;filter:drop-shadow(0 0 4px rgba(168,85,247,.45));}\n        #" + fM + ":not(.has-text) svg{color:var(--nx-fg-muted);filter:none;}\n        #" + fM + ".loading{pointer-events:none;opacity:.85;}\n        #" + fM + ".loading svg{animation:nxRwSpin .9s linear infinite !important;color:#a855f7 !important;transform-origin:50% 50%;}\n        @keyframes nxRwSpin{from{transform:rotate(0)}to{transform:rotate(360deg)}}\n        #" + fM + ".flash-ok{border-color:#10b981 !important;box-shadow:var(--nx-shadow),0 0 0 3px rgba(16,185,129,.22);}\n        #" + fM + ".flash-ok svg{color:#10b981 !important;}\n        #" + fM + ".flash-err{border-color:#ef4444 !important;box-shadow:var(--nx-shadow),0 0 0 3px rgba(239,68,68,.22);animation:nxRwShake .35s;}\n        #" + fM + ".flash-err svg{color:#ef4444 !important;}\n        @keyframes nxRwShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}\n      ";
      document.head.appendChild(F6);
    }
    function fy() {
      const F7 = document.querySelector("form#chat-input") || document.querySelector("form[data-chat-input]");
      if (!F7) {
        return null;
      }
      return F7.querySelector("[contenteditable=\"true\"].ProseMirror") || F7.querySelector("[contenteditable=\"true\"]") || F7.querySelector("textarea");
    }
    function fb() {
      const F7 = document.querySelector("form#chat-input") || document.querySelector("form[data-chat-input]");
      if (!F7) {
        return null;
      }
      const F8 = F7.querySelector("#chatinput-send-message-button") || F7.querySelector("button[type=\"submit\"]");
      if (F8 && F8.parentElement) {
        return F8.parentElement;
      }
      const F9 = F7.querySelector("[data-testid=\"chat-input-action-menu-trigger\"]");
      if (F9 && F9.parentElement) {
        return F9.parentElement;
      }
      return F7;
    }
    function fS(F7) {
      if (!F7) {
        return "";
      }
      if (F7.tagName === "TEXTAREA") {
        return F7.value || "";
      }
      return (F7.innerText || F7.textContent || "").trim();
    }
    function fa(F7, F8) {
      if (!F7) {
        return;
      }
      if (F7.tagName === "TEXTAREA") {
        try {
          const F9 = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value").set;
          F9.call(F7, F8);
        } catch (Fz) {
          F7.value = F8;
        }
        F7.dispatchEvent(new Event("input", {
          bubbles: true
        }));
        return;
      }
      try {
        F7.focus();
        const FI = window.getSelection();
        const Ff = document.createRange();
        Ff.selectNodeContents(F7);
        FI.removeAllRanges();
        FI.addRange(Ff);
        if (!document.execCommand("insertText", false, F8)) {
          F7.innerHTML = "<p>" + F8.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\n/g, "<br>") + "</p>";
          F7.dispatchEvent(new InputEvent("input", {
            inputType: "insertText",
            data: F8,
            bubbles: true
          }));
        }
        const FF = document.createRange();
        FF.selectNodeContents(F7);
        FF.collapse(false);
        FI.removeAllRanges();
        FI.addRange(FF);
      } catch (Fv) {
        Q("setEditorText falhou:", Fv);
      }
    }
    let fu = null;
    let fY = null;
    function F0() {
      if (!fu || !fY) {
        return;
      }
      const F7 = fS(fY).trim().length;
      const F8 = F7 >= fs;
      fu.classList.toggle("has-text", F8);
      fu.setAttribute("aria-disabled", F8 ? "false" : "true");
      fu.setAttribute("aria-label", F8 ? "Reescrever prompt com IA" : "Digite pelo menos " + fs + " caracteres para reescrever (" + F7 + "/" + fs + ")");
    }
    function F1(F7, F8) {
      if (!F7) {
        return;
      }
      F7.classList.add("flash-err");
      setTimeout(() => F7.classList.remove("flash-err"), 900);
      try {
        Q("rewrite abort:", F8);
      } catch (F9) {}
    }
    async function F2(F7) {
      const F8 = fy();
      if (!F8) {
        F1(F7, "no-editor");
        return;
      }
      const F9 = fS(F8).trim();
      if (F9.length < fs) {
        F1(F7, "min-chars");
        return;
      }
      const Fz = window.__NEXUS_LICENSE_KEY__ || "";
      if (!Fz) {
        F1(F7, "no-license");
        return;
      }
      F7.classList.add("loading");
      F7.innerHTML = fm + "<span>Reescrevendo…</span>";
      try {
        const FI = await fetch(fP, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            "x-license-key": Fz,
            "x-ext-version": window.__NEXUS_PRO_CORE__ && window.__NEXUS_PRO_CORE__.version || "core-1.0"
          },
          body: JSON.stringify({
            text: F9,
            session_id: null
          })
        });
        const Ff = await FI.json().catch(() => ({}));
        if (FI.ok && Ff.success !== false && Ff.rewritten_text) {
          fa(F8, Ff.rewritten_text);
          F7.classList.add("flash-ok");
          setTimeout(() => F7.classList.remove("flash-ok"), 900);
        } else {
          F1(F7, Ff?.error || "http-" + FI.status);
        }
      } catch (FF) {
        F1(F7, FF && (FF.message || String(FF)) || "network");
      } finally {
        F7.classList.remove("loading");
        F7.innerHTML = fq + "<span>Reescrever</span>";
        F0();
      }
    }
    function F3() {
      const F7 = fy();
      if (!F7) {
        return;
      }
      const F8 = fb();
      if (!F8) {
        return;
      }
      let F9 = document.getElementById(fM);
      if (!F9) {
        F9 = document.createElement("button");
        F9.type = "button";
        F9.id = fM;
        F9.setAttribute("aria-label", "Reescrever prompt com IA");
        F9.innerHTML = fq + "<span>Reescrever</span>";
        F9.addEventListener("click", FI => {
          FI.preventDefault();
          FI.stopPropagation();
          F2(F9);
        });
      }
      const Fz = F8.querySelector("#chatinput-send-message-button") || F8.querySelector("button[type=\"submit\"]");
      if (Fz && Fz.parentElement === F8) {
        if (F9.nextSibling !== Fz) {
          F8.insertBefore(F9, Fz);
        }
      } else if (F9.parentNode !== F8) {
        F8.appendChild(F9);
      }
      fu = F9;
      fY = F7;
      if (!F7.__nxRwBound) {
        F7.__nxRwBound = true;
        const FI = () => F0();
        F7.addEventListener("input", FI);
        F7.addEventListener("keyup", FI);
        F7.addEventListener("focus", FI);
        F7.addEventListener("blur", () => setTimeout(FI, 50));
      }
      F0();
    }
    try {
      let F7 = false;
      const F8 = "form#chat-input, #chatinput-send-message-button, [contenteditable=\"true\"], textarea";
      const F9 = Ff => {
        try {
          for (const FF of Ff || []) {
            if (FF.type !== "childList") {
              continue;
            }
            for (const Fv of Array.from(FF.addedNodes || []).slice(0, 20)) {
              if (!Fv || Fv.nodeType !== 1) {
                continue;
              }
              if (Fv.matches?.(F8) || Fv.querySelector?.(F8)) {
                return true;
              }
            }
          }
        } catch (FH) {
          return true;
        }
        return false;
      };
      const Fz = () => {
        if (F7) {
          return;
        }
        F7 = true;
        requestAnimationFrame(() => {
          F7 = false;
          try {
            F3();
          } catch (Ff) {}
        });
      };
      const FI = new MutationObserver(Ff => {
        if (F9(Ff)) {
          Fz();
        }
      });
      if (document.body) {
        FI.observe(document.body, {
          childList: true,
          subtree: true
        });
      } else {
        document.addEventListener("DOMContentLoaded", () => FI.observe(document.body, {
          childList: true,
          subtree: true
        }), {
          once: true
        });
      }
    } catch (Ff) {}
    let F4 = 0;
    const F5 = setInterval(() => {
      try {
        F3();
      } catch (FF) {}
      if (++F4 > 30) {
        clearInterval(F5);
      }
    }, 500);
    if (document.body) {
      F3();
    } else {
      document.addEventListener("DOMContentLoaded", F3, {
        once: true
      });
    }
  })();
  (function fM() {
    var fG = "(max-width: 1023.98px)";
    var fP = "nx-mobile-rail-handle";
    var fs = "nx-mobile-rail-backdrop";
    var fq = "nx-mobile-edge-handle";
    var fm = ["nx-compact", "nx-expanded", "nx-collapsed"];
    var fy = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"9 18 15 12 9 6\"/></svg>";
    var fb = null;
    try {
      fb = window.matchMedia(fG);
    } catch (Ff) {}
    var fS = false;
    var fa = null;
    var fu = false;
    function fY() {
      if (fb) {
        return fb.matches;
      } else {
        return window.innerWidth < 1024;
      }
    }
    function F0() {
      return document.getElementById("nexus-pro-monitor-widget-v2");
    }
    function F1(FF) {
      for (var Fv = 0; Fv < fm.length; Fv++) {
        if (FF.classList.contains(fm[Fv])) {
          return true;
        }
      }
      return false;
    }
    function F2() {
      var FF = document.getElementById(fP);
      if (FF && FF.parentNode) {
        FF.parentNode.removeChild(FF);
      }
      var Fv = document.getElementById(fs);
      if (Fv && Fv.parentNode) {
        Fv.parentNode.removeChild(Fv);
      }
    }
    function F3() {
      var FF = document.getElementById(fq);
      if (!FF) {
        FF = document.createElement("button");
        FF.id = fq;
        FF.type = "button";
        FF.setAttribute("aria-label", "Abrir Nexus PRO");
        FF.innerHTML = fy;
        FF.addEventListener("click", function (Fv) {
          Fv.preventDefault();
          Fv.stopPropagation();
          var FH = F0();
          if (!FH) {
            return;
          }
          F5(function () {
            FH.classList.remove("nx-collapsed");
            FH.classList.add("nx-compact");
          });
          F4();
        });
        document.body.appendChild(FF);
      }
      return FF;
    }
    function F4() {
      var FF = F3();
      var Fv = F0();
      var FH = fY() && Fv && Fv.classList.contains("nx-collapsed");
      FF.classList.toggle("nx-visible", !!FH);
    }
    function F5(FF) {
      if (fS) {
        try {
          FF();
        } catch (FH) {}
        return;
      }
      fS = true;
      try {
        if (fa) {
          fa.disconnect();
        }
      } catch (Fj) {}
      try {
        FF();
      } catch (FA) {}
      try {
        var Fv = F0();
        if (fa && Fv) {
          fa.observe(Fv, {
            attributes: true,
            attributeFilter: ["class"]
          });
        }
      } catch (FX) {}
      fS = false;
    }
    function F6() {
      var FF = F0();
      if (!FF) {
        return;
      }
      if (!fY()) {
        return;
      }
      F5(function () {
        if (FF.classList.contains("nx-mobile-open")) {
          FF.classList.remove("nx-mobile-open");
        }
        if (!F1(FF)) {
          FF.classList.add("nx-collapsed");
        }
      });
    }
    function F7() {
      F2();
      F6();
      F4();
    }
    var F8 = 0;
    var F9 = setInterval(function () {
      if (F0()) {
        clearInterval(F9);
        F7();
        FI();
      } else if (++F8 > 60) {
        clearInterval(F9);
      }
    }, 300);
    function Fz() {
      if (fu) {
        return;
      }
      fu = true;
      requestAnimationFrame(function () {
        fu = false;
        F7();
      });
    }
    if (fb && fb.addEventListener) {
      fb.addEventListener("change", Fz);
    } else if (fb && fb.addListener) {
      fb.addListener(Fz);
    }
    window.addEventListener("resize", Fz, {
      passive: true
    });
    fa = new MutationObserver(function (FF) {
      if (fS) {
        return;
      }
      var Fv = F0();
      if (!Fv) {
        return;
      }
      var FH = false;
      for (var Fj = 0; Fj < FF.length; Fj++) {
        var FA = FF[Fj];
        if (FA.type === "attributes" && FA.attributeName === "class") {
          if (fY() && !F1(Fv)) {
            FH = true;
            break;
          }
        }
      }
      if (FH) {
        F6();
        F4();
      }
    });
    function FI() {
      var FF = F0();
      if (FF) {
        try {
          fa.observe(FF, {
            attributes: true,
            attributeFilter: ["class"]
          });
        } catch (Fv) {}
      } else {
        setTimeout(FI, 500);
      }
    }
  })();
  (function fG() {
    if (window.__NEXUS_MARKETPLACE_INIT__) {
      return;
    }
    window.__NEXUS_MARKETPLACE_INIT__ = true;
    var fP = window.__NEXUS_PRO_CORE__ && window.__NEXUS_PRO_CORE__.version || "1.0.0";
    var fs = "https://guardstone-admin.lovable.app/extensao-core-marketplace.js?v=" + fP;
    var fq = null;
    function fm() {
      if (window.__NEXUS_MARKETPLACE__ && typeof window.__NEXUS_MARKETPLACE__.open === "function") {
        return Promise.resolve(window.__NEXUS_MARKETPLACE__);
      }
      if (fq) {
        return fq;
      }
      fq = new Promise(function (F0, F1) {
        var F2 = document.createElement("script");
        F2.src = fs;
        F2.async = true;
        F2.onload = function () {
          if (window.__NEXUS_MARKETPLACE__) {
            F0(window.__NEXUS_MARKETPLACE__);
          } else {
            F1(new Error("marketplace_bundle_missing_global"));
          }
        };
        F2.onerror = function () {
          fq = null;
          F1(new Error("marketplace_bundle_load_failed"));
        };
        (document.head || document.documentElement).appendChild(F2);
      });
      return fq;
    }
    function fy() {
      if (typeof window.__nxFindNativeChat === "function") {
        try {
          return window.__nxFindNativeChat();
        } catch (F4) {}
      }
      var F0 = document.querySelector("form[data-chat=\"true\"]") || document.querySelector("[data-chat-panel=\"true\"] form") || document.querySelector("form:has([contenteditable=\"true\"])") || document.querySelector("form:has(textarea)");
      if (!F0) {
        var F1 = document.querySelector(".ProseMirror[contenteditable=\"true\"]");
        if (F1) {
          F0 = F1.closest("form") || F1.parentElement;
        }
      }
      if (!F0) {
        return null;
      }
      var F2 = F0.querySelector("[contenteditable=\"true\"]") || F0.querySelector(".ProseMirror") || F0.querySelector("textarea");
      var F3 = F0.querySelector("#chatinput-send-message-button") || F0.querySelector("button[type=\"submit\"]");
      return {
        form: F0,
        editor: F2,
        sendBtn: F3
      };
    }
    function fb(F0) {
      if (!F0) {
        return;
      }
      try {
        var F1 = fy();
        var F2 = F1 && F1.editor;
        if (!F2) {
          console.warn("[Nexus][marketplace] Editor do Lovable não encontrado.");
          return;
        }
        if (F2.tagName === "TEXTAREA") {
          var F3 = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value").set;
          F3.call(F2, F0);
          F2.dispatchEvent(new Event("input", {
            bubbles: true
          }));
          F2.focus();
        } else {
          F2.focus();
          if (typeof window.__nxClearNativeEditor === "function") {
            try {
              window.__nxClearNativeEditor(F2);
            } catch (F5) {}
          }
          F2.focus();
          var F4 = document.execCommand("insertText", false, F0);
          if (!F4) {
            F2.innerHTML = "<p>" + String(F0).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>") + "</p>";
            F2.dispatchEvent(new InputEvent("input", {
              inputType: "insertText",
              data: F0,
              bubbles: true
            }));
          }
        }
      } catch (F6) {
        console.warn("[Nexus][marketplace] Falha ao injetar prompt:", F6);
      }
    }
    function fS() {
      fm().then(function (F0) {
        var F1 = window.__NEXUS_PROJECT_ID__ || null;
        if (!F1) {
          try {
            var F2 = String(location.pathname).match(/\/projects\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i);
            if (F2) {
              F1 = F2[1];
            }
          } catch (F4) {}
        }
        var F3 = window.__NEXUS_LOVABLE_TOKEN__ || null;
        if (!F1) {
          console.warn("[Nexus][marketplace] projeto_id não detectado em", location.pathname);
        }
        if (!F3) {
          console.warn("[Nexus][marketplace] token_lovable ainda não capturado — clique em qualquer mensagem do chat e tente novamente.");
        }
        F0.open({
          licenseKey: localStorage.getItem("lovable_pro_license") || "",
          projetoId: F1,
          tokenLovable: F3,
          onInstallPrompt: fb
        });
      }).catch(function (F0) {
        console.error("[Nexus][marketplace] Falha ao carregar bundle:", F0);
        try {
          alert("Não foi possível carregar a loja. Verifique sua conexão e tente novamente.");
        } catch (F1) {}
      });
    }
    window.__NEXUS_OPEN_MARKETPLACE__ = fS;
    var fa = 0;
    var fu = setInterval(function () {
      var F0 = document.getElementById("btn-open-marketplace");
      if (F0 && F0.dataset.bound !== "1") {
        F0.dataset.bound = "1";
        F0.addEventListener("click", function (F1) {
          F1.preventDefault();
          F1.stopPropagation();
          fS();
        });
      }
      if (++fa > 50) {
        clearInterval(fu);
      }
    }, 300);
    var fY = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M3 9l1-5h16l1 5\"/><path d=\"M5 9v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9\"/><path d=\"M9 22V12h6v10\"/><path d=\"M3 9h18\"/></svg>";
    (function F0() {
      var F1 = "nexus-chat-composer-marketplace-btn";
      var F2 = "nexus-chat-header-marketplace-btn";
      function F3(Fz, FI) {
        var Ff = document.createElement("button");
        Ff.id = Fz;
        Ff.type = "button";
        Ff.title = "Loja de efeitos / funcionalidades";
        Ff.setAttribute("aria-label", "Loja de efeitos / funcionalidades");
        Ff.setAttribute("data-nexus-injected", "1");
        var FF = FI || 28;
        Ff.style.cssText = "display:inline-flex;align-items:center;justify-content:center;width:" + FF + "px;height:" + FF + "px;border-radius:8px;border:1px solid rgba(148,163,184,0.25);background:transparent;color:currentColor;cursor:pointer;transition:background .15s ease,transform .12s ease;margin:0 4px;";
        Ff.innerHTML = fY;
        Ff.addEventListener("mouseenter", function () {
          Ff.style.background = "rgba(148,163,184,0.16)";
        });
        Ff.addEventListener("mouseleave", function () {
          Ff.style.background = "transparent";
        });
        Ff.addEventListener("click", function (Fv) {
          Fv.preventDefault();
          Fv.stopPropagation();
          Ff.style.transform = "scale(0.92)";
          setTimeout(function () {
            Ff.style.transform = "";
          }, 120);
          fS();
        });
        return Ff;
      }
      function F4() {
        if (document.getElementById(F1)) {
          return true;
        }
        var Fz = fy();
        if (!Fz || !Fz.form) {
          return false;
        }
        var FI = Fz.sendBtn || Fz.form.querySelector("#chatinput-send-message-button") || Fz.form.querySelector("button[type=\"submit\"]");
        var Ff = Fz.form.querySelector("button[aria-label*=\"attach\" i], button[aria-label*=\"anex\" i], button[aria-label*=\"add\" i], button[aria-label*=\"adicion\" i], button[data-testid*=\"attach\" i], button[data-testid*=\"add\" i]");
        if (!Ff) {
          var FF = Fz.form.querySelectorAll("button");
          for (var Fv = 0; Fv < FF.length; Fv++) {
            var FH = FF[Fv];
            if (FH === FI) {
              continue;
            }
            if (FH.id === F1) {
              continue;
            }
            Ff = FH;
            break;
          }
        }
        if (!Ff || !Ff.parentElement) {
          return false;
        }
        var Fj = F3(F1, 28);
        if (Ff.nextSibling) {
          Ff.parentElement.insertBefore(Fj, Ff.nextSibling);
        } else {
          Ff.parentElement.appendChild(Fj);
        }
        return true;
      }
      function F5() {
        var Fz = document.getElementById(F2);
        if (Fz && Fz.parentNode) {
          Fz.parentNode.removeChild(Fz);
        }
      }
      function F6() {
        try {
          F4();
        } catch (Fz) {}
        try {
          F5();
        } catch (FI) {}
      }
      F6();
      var F7 = new MutationObserver(function () {
        F6();
      });
      F7.observe(document.documentElement, {
        childList: true,
        subtree: true
      });
      var F8 = 0;
      var F9 = setInterval(function () {
        F6();
        if (++F8 > 60) {
          clearInterval(F9);
        }
      }, 5000);
    })();
  })();
  O("core v1.0.0 pronto — monitor:", K() ? "ON" : "OFF");
})();
