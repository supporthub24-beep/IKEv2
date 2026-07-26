(function () {
  "use strict";
  if (window.__NEXUS_PRO_CORE__) {
    return;
  }
  window.__NEXUS_PRO_CORE__ = {
    version: "1.0.1",
    loadedAt: Date.now()
  };
  const G = {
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
  function y() {
    try {
      let PC = null;
      const PU = window.__ext_branding_support;
      if (PU && PU.default_language) {
        PC = String(PU.default_language);
      }
      if (!PC) {
        const Pd = localStorage.getItem("ext_branding");
        if (Pd) {
          const PZ = JSON.parse(Pd);
          if (PZ && PZ.default_language) {
            PC = String(PZ.default_language);
          }
        }
      }
      if (!PC) {
        return "pt-BR";
      }
      if (PC === "en") {
        return "en";
      }
      if (PC === "hybrid") {
        const Pq = typeof navigator !== "undefined" && navigator.language ? String(navigator.language).toLowerCase() : "pt-br";
        if (Pq.startsWith("en")) {
          return "en";
        } else {
          return "pt-BR";
        }
      }
      return "pt-BR";
    } catch (Pk) {
      return "pt-BR";
    }
  }
  function v(PC) {
    const PU = G[y()] || G["pt-BR"];
    return PU && PU[PC] || G["pt-BR"][PC] || PC;
  }
  try {
    window.__nxT = v;
    window.__nxResolveLang = y;
  } catch (PC) {}
  const L = new Set();
  const F = (PU, Pd) => {
    const PZ = setInterval(PU, Pd);
    L.add(PZ);
    return PZ;
  };
  const B = new AbortController();
  const X = B.signal;
  const l = () => {
    for (const PU of L) {
      try {
        clearInterval(PU);
      } catch (Pd) {}
    }
    L.clear();
    try {
      B.abort();
    } catch (PZ) {}
  };
  try {
    window.addEventListener("pagehide", l, {
      once: true
    });
    window.addEventListener("beforeunload", l, {
      once: true
    });
  } catch (PU) {}
  const I = "https://gulnmfrsbaxbtnuahdkk.supabase.co";
  const t = /(?:https?:\/\/api\.lovable\.dev)?\/(?:v\d+\/)?projects\/[^/]+\/(?:chat|messages)(\/|\?|$|#)/i;
  const E = /(^|\.)(lovable\.dev|lovable\.app|lovableproject\.com)$/i;
  const m = "ext_session_headers";
  const p = (...Pd) => {
    try {
      console.log("%c[NexusPRO]", "color:#7c3aed;font-weight:bold", ...Pd);
    } catch (PZ) {}
  };
  const j = (...Pd) => {
    try {
      console.warn("%c[NexusPRO]", "color:#f59e0b;font-weight:bold", ...Pd);
    } catch (PZ) {}
  };
  const V = (() => {
    try {
      return localStorage.getItem("nexus_debug") === "1";
    } catch (Pd) {
      return false;
    }
  })();
  const Y = (...Pd) => {
    if (!V) {
      return;
    }
    try {
      console.info("%c[NexusPRO]", "color:#7c3aed", ...Pd);
    } catch (PZ) {}
  };
  if (window.__NEXUS_MONITOR__ === undefined || window.__NEXUS_MONITOR__ === null) {
    try {
      const Pd = localStorage.getItem("nexus_monitor_enabled");
      if (Pd === null || Pd === undefined) {
        window.__NEXUS_MONITOR__ = true;
        localStorage.setItem("nexus_monitor_enabled", "1");
      } else {
        window.__NEXUS_MONITOR__ = Pd === "1";
      }
    } catch (PZ) {
      window.__NEXUS_MONITOR__ = true;
    }
  }
  function O() {
    return window.__NEXUS_MONITOR__ === true;
  }
  function n(Pq) {
    try {
      const Pk = new URL(Pq, location.href);
      return E.test(Pk.hostname);
    } catch (PN) {
      return false;
    }
  }
  function S(Pq) {
    if (typeof Pq !== "string") {
      return false;
    }
    if (!t.test(Pq)) {
      return false;
    }
    try {
      return E.test(new URL(Pq, location.href).hostname);
    } catch (Pk) {
      return true;
    }
  }
  function e(Pq) {
    const Pk = String(Pq).match(/\/projects\/([^/]+)\/(?:chat|messages|details)/i);
    if (Pk) {
      return Pk[1];
    } else {
      return null;
    }
  }
  function K(Pq, Pk, PN) {
    const PT = String(PN).toLowerCase();
    try {
      if (Pk && Pk.headers) {
        if (Pk.headers instanceof Headers) {
          return Pk.headers.get(PN);
        }
        if (Array.isArray(Pk.headers)) {
          for (const [PA, Px] of Pk.headers) {
            if (String(PA).toLowerCase() === PT) {
              return Px;
            }
          }
        } else if (typeof Pk.headers === "object") {
          for (const Pf of Object.keys(Pk.headers)) {
            if (Pf.toLowerCase() === PT) {
              return Pk.headers[Pf];
            }
          }
        }
      }
      if (Pq instanceof Request) {
        return Pq.headers.get(PN);
      }
    } catch (Pz) {}
    return null;
  }
  const s = "'Space Grotesk',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif";
  function w(Pq) {
    return String(Pq == null ? "" : Pq).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function i() {
    if (typeof document === "undefined") {
      return;
    }
    if (document.getElementById("nxa-font-link")) {
      return;
    }
    try {
      const Pq = document.createElement("link");
      Pq.rel = "preconnect";
      Pq.href = "https://fonts.googleapis.com";
      const Pk = document.createElement("link");
      Pk.rel = "preconnect";
      Pk.href = "https://fonts.gstatic.com";
      Pk.crossOrigin = "";
      const PN = document.createElement("link");
      PN.id = "nxa-font-link";
      PN.rel = "stylesheet";
      PN.href = "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap";
      (document.head || document.documentElement).appendChild(Pq);
      (document.head || document.documentElement).appendChild(Pk);
      (document.head || document.documentElement).appendChild(PN);
    } catch (PT) {}
  }
  function C(Pq, Pk) {
    const PN = Pk || 800;
    const PT = Math.floor(Math.random() * 300);
    return Math.min(8000, PN * Math.pow(2, Pq)) + PT;
  }
  function U(Pq) {
    if (!Pq || typeof Pq !== "string") {
      return;
    }
    const Pk = Pq.replace(/^Bearer\s+/i, "").trim();
    if (Pk && Pk.split(".").length === 3) {
      window.__NEXUS_LOVABLE_TOKEN__ = Pk;
    }
  }
  function d(Pq, Pk) {
    try {
      const PN = ["x-browser-session-id", "x-client-git-sha", "sec-ch-ua", "sec-ch-ua-platform", "sec-ch-ua-mobile", "accept-language", "accept-encoding", "referer", "origin", "priority", "sec-fetch-dest", "sec-fetch-mode", "sec-fetch-site"];
      const PT = window.__NEXUS_SESSION_HEADERS__ || uT(localStorage.getItem(m) || "{}") || {};
      let PA = false;
      for (const Px of PN) {
        const Pf = K(Pq, Pk, Px);
        if (Pf && typeof Pf === "string" && Pf.length <= 8000 && PT[Px] !== Pf) {
          PT[Px] = Pf;
          PA = true;
        }
      }
      if (PT.cookie) {
        delete PT.cookie;
        PA = true;
      }
      window.__NEXUS_SESSION_HEADERS__ = PT;
      if (PA) {
        localStorage.setItem(m, JSON.stringify(PT));
      }
    } catch (Pz) {}
  }
  function Z() {
    try {
      const Pq = window.__NEXUS_SESSION_HEADERS__ || uT(localStorage.getItem(m) || "{}") || {};
      if (Pq && typeof Pq === "object") {
        return {
          ...Pq
        };
      } else {
        return {};
      }
    } catch (Pk) {
      return {};
    }
  }
  function q(Pq) {
    try {
      const Pk = String(Pq || "").replace(/^Bearer\s+/i, "").split(".")[1];
      if (!Pk) {
        return {};
      }
      const PN = Pk.replace(/-/g, "+").replace(/_/g, "/");
      const PT = PN + "=".repeat((4 - PN.length % 4) % 4);
      return JSON.parse(decodeURIComponent(escape(atob(PT)))) || {};
    } catch (PA) {
      return {};
    }
  }
  const k = 60000;
  const N = "nexus_pro_audio_config_v1";
  function T() {
    try {
      const Pq = localStorage.getItem(N);
      if (!Pq) {
        return {
          at: 0,
          data: {}
        };
      }
      const Pk = JSON.parse(Pq);
      if (Pk && Pk.data && typeof Pk.data === "object") {
        return {
          at: Number(Pk.at) || 0,
          data: a(Pk.data)
        };
      }
    } catch (PN) {}
    return {
      at: 0,
      data: {}
    };
  }
  const A = T();
  let x = A.data || {};
  let f = A.at || 0;
  let z = null;
  let b = null;
  let r = false;
  const g = {};
  const o = {};
  const c = new Set();
  function R(Pq) {
    try {
      const Pk = typeof Pq === "string" ? Pq.trim() : "";
      if (!Pk) {
        return null;
      }
      if (/^https?:\/\//i.test(Pk)) {
        return Pk;
      }
      const PN = window.__NEXUS_SUPABASE_URL__ || I;
      return PN.replace(/\/$/, "") + "/storage/v1/object/public/extension-audios/" + Pk.replace(/^\/+/, "");
    } catch (PT) {
      return null;
    }
  }
  function a(Pq) {
    const Pk = {};
    try {
      if (!Pq || typeof Pq !== "object") {
        return Pk;
      }
      Object.keys(Pq).forEach(PN => {
        const PT = Pq[PN];
        if (!Array.isArray(PT)) {
          return;
        }
        const PA = [];
        PT.forEach(Px => {
          const Pf = typeof Px === "string" ? {
            url: Px,
            weight: 1,
            enabled: true
          } : Px;
          const Pz = R(Pf && Pf.url);
          if (!Pz) {
            return;
          }
          PA.push({
            ...Pf,
            url: Pz
          });
        });
        if (PA.length) {
          Pk[PN] = PA;
        }
      });
    } catch (PN) {}
    return Pk;
  }
  async function h(Pq = false) {
    const Pk = Date.now();
    if (!Pq && f && Pk - f < k) {
      return x;
    }
    if (z) {
      return z;
    }
    const PN = (async () => {
      try {
        const PT = window.__NEXUS_SUPABASE_URL__ || I;
        const PA = window.__NEXUS_SUPABASE_ANON__ || "";
        if (!PA) {
          return x;
        }
        const Px = window.fetch && window.fetch.bind(window);
        if (!Px) {
          return x;
        }
        const Pf = await Px(PT + "/rest/v1/extension_audio_variants?select=function_key,audio_url,weight,enabled,sort_order&enabled=eq.true&order=sort_order.asc", {
          headers: {
            apikey: PA,
            Authorization: "Bearer " + PA
          },
          cache: "no-store",
          credentials: "omit",
          mode: "cors"
        });
        if (!Pf.ok) {
          return x;
        }
        const Pz = await Pf.json();
        const Pb = {};
        if (Array.isArray(Pz)) {
          Pz.forEach(Pr => {
            const Pg = R(Pr.audio_url);
            if (!Pg || !Pr.function_key) {
              return;
            }
            (Pb[Pr.function_key] ||= []).push({
              url: Pg,
              weight: Pr.weight,
              enabled: Pr.enabled,
              sort_order: Pr.sort_order
            });
          });
        }
        x = Pb;
        f = Date.now();
        try {
          localStorage.setItem(N, JSON.stringify({
            at: f,
            data: Pb
          }));
        } catch (Pr) {}
        u0(Pb);
        return x;
      } catch (Pg) {
        return x;
      }
    })();
    z = PN;
    try {
      return await PN;
    } finally {
      if (z === PN) {
        z = null;
      }
    }
  }
  function W(Pq, Pk) {
    if (!Pk || !Pk.length) {
      return null;
    }
    const PN = Pk.filter(Pf => Pf && Pf.enabled !== false && Pf.url);
    if (!PN.length) {
      return null;
    }
    if (PN.length === 1) {
      g[Pq] = PN[0].url;
      return PN[0].url;
    }
    const PT = () => {
      const Pf = PN.reduce((Pb, Pr) => Pb + (Pr.weight > 0 ? Pr.weight : 1), 0);
      let Pz = Math.random() * Pf;
      for (const Pb of PN) {
        const Pr = Pb.weight > 0 ? Pb.weight : 1;
        if (Pz < Pr) {
          return Pb.url;
        }
        Pz -= Pr;
      }
      return PN[0].url;
    };
    let PA = PT();
    let Px = 0;
    while (PA === g[Pq] && Px < 8) {
      PA = PT();
      Px++;
    }
    g[Pq] = PA;
    return PA;
  }
  function Q(Pq = 2500) {
    try {
      if (!u2()) {
        return Promise.resolve(x);
      }
      x = a(x);
      if (x && Array.isArray(x.welcome) && x.welcome.length) {
        u0(x);
        return Promise.resolve(x);
      }
      if (!b) {
        b = h(true).finally(() => {
          b = null;
        });
      }
      return new Promise(Pk => {
        let PN = false;
        const PT = Px => {
          if (PN) {
            return;
          }
          PN = true;
          Pk(Px || x);
        };
        const PA = setTimeout(() => PT(x), Math.max(500, Pq || 2500));
        b.then(Px => {
          clearTimeout(PA);
          PT(Px);
        }).catch(() => {
          clearTimeout(PA);
          PT(x);
        });
      });
    } catch (Pk) {
      return Promise.resolve(x);
    }
  }
  function u0(Pq) {
    try {
      if (!Pq || typeof document === "undefined") {
        return;
      }
      const Pk = document.head || document.documentElement;
      if (!Pk) {
        return;
      }
      Object.keys(Pq).forEach(PN => {
        const PT = Pq[PN];
        if (!Array.isArray(PT)) {
          return;
        }
        PT.forEach(PA => {
          const Px = PA && PA.url;
          if (!Px || document.querySelector("link[data-nx-audio-prefetch=\"" + Px.replace(/"/g, "&quot;") + "\"]")) {
            return;
          }
          const Pf = document.createElement("link");
          Pf.rel = "prefetch";
          Pf.href = Px;
          Pf.crossOrigin = "anonymous";
          Pf.setAttribute("data-nx-audio-prefetch", Px);
          Pk.appendChild(Pf);
        });
      });
    } catch (PN) {}
  }
  function u1(Pq) {
    try {
      let Pk = true;
      try {
        Pk = u2();
      } catch (Pf) {}
      if (!Pk) {
        return false;
      }
      x = a(x);
      const PN = W(Pq, x[Pq]);
      if (!PN) {
        if (Pq === "welcome") {
          r = true;
          Q(3000).then(() => {
            try {
              if (window.__nxpAudioUnlocked) {
                u1("welcome");
              }
            } catch (Pz) {}
          }).catch(() => {});
        }
        return false;
      }
      const PT = new Audio(PN);
      PT.preload = "auto";
      PT.volume = 0.5;
      c.add(PT);
      const PA = () => {
        try {
          c.delete(PT);
        } catch (Pz) {}
      };
      try {
        PT.addEventListener("ended", PA, {
          once: true
        });
        PT.addEventListener("error", PA, {
          once: true
        });
      } catch (Pz) {}
      const Px = PT.play();
      if (Px && typeof Px.catch === "function") {
        Px.catch(Pb => {
          PA();
          if (Pq === "welcome" && Pb && (Pb.name === "NotAllowedError" || Pb.name === "AbortError")) {
            r = true;
          }
        });
      }
      return true;
    } catch (Pb) {
      return false;
    }
  }
  function u2() {
    try {
      const Pq = localStorage.getItem("nexus_pro_sound_enabled");
      if (Pq !== null) {
        return Pq !== "0" && Pq !== "false";
      }
      const Pk = localStorage.getItem("ext_sound_enabled");
      if (Pk !== null) {
        return Pk !== "false" && Pk !== "0";
      }
      return localStorage.getItem("ext_notifications") !== "false";
    } catch (PN) {
      return true;
    }
  }
  try {
    if (typeof window !== "undefined" && !window.__nxpAudioUnlockBound) {
      window.__nxpAudioUnlockBound = true;
      const Pq = () => {
        try {
          window.__nxpAudioUnlocked = true;
        } catch (Pk) {}
        if (r) {
          r = false;
          try {
            if (!u1("welcome")) {
              u3("welcome");
            }
          } catch (PN) {}
        }
        document.removeEventListener("pointerdown", Pq, true);
        document.removeEventListener("mousedown", Pq, true);
        document.removeEventListener("touchstart", Pq, true);
        document.removeEventListener("keydown", Pq, true);
      };
      document.addEventListener("pointerdown", Pq, true);
      document.addEventListener("mousedown", Pq, true);
      document.addEventListener("touchstart", Pq, true);
      document.addEventListener("keydown", Pq, true);
    }
  } catch (Pk) {}
  async function u3(PN) {
    try {
      const PT = Date.now();
      if (o[PN] && PT - o[PN] < 400) {
        return;
      }
      o[PN] = PT;
      let PA = true;
      try {
        PA = u2();
      } catch (Pb) {}
      if (!PA) {
        return;
      }
      if (PN === "welcome" && typeof window !== "undefined" && !window.__nxpAudioUnlocked) {
        r = true;
        Q(3000).catch(() => {});
        return;
      }
      if (PN === "welcome" && x[PN] && u1(PN)) {
        return;
      }
      if (!x[PN] || Date.now() - f > k) {
        try {
          await h(!x[PN]);
        } catch (Pr) {}
      }
      const Px = W(PN, x[PN]);
      if (!Px) {
        return;
      }
      const Pf = new Audio(Px);
      Pf.volume = 0.5;
      c.add(Pf);
      const Pz = () => {
        try {
          c.delete(Pf);
        } catch (Pg) {}
      };
      try {
        Pf.addEventListener("ended", Pz, {
          once: true
        });
        Pf.addEventListener("error", Pz, {
          once: true
        });
      } catch (Pg) {}
      Pf.play().catch(Po => {
        Pz();
        if (PN === "welcome" && Po && (Po.name === "NotAllowedError" || Po.name === "AbortError")) {
          r = true;
        }
      });
    } catch (Po) {}
  }
  try {
    if (typeof window !== "undefined" && !window.playAlexaAudio) {
      window.playAlexaAudio = u3;
    }
  } catch (PN) {}
  try {
    if (typeof window !== "undefined") {
      window.__nexusPlayAudioImmediate = u1;
    }
  } catch (PT) {}
  try {
    if (typeof window !== "undefined") {
      window.__nexusPrimeAudioForSplash = Q;
    }
  } catch (PA) {}
  try {
    setTimeout(() => {
      h(false).catch(() => {});
    }, 0);
  } catch (Px) {}
  const u4 = "nexus-pro-splash-host";
  const u5 = "nexus_pro_splash_last_ts";
  const u6 = 28800000;
  const u7 = 10000;
  const u8 = 11500;
  const u9 = 16000;
  const uu = "nexus-pro:branding-decision-ready";
  const uD = "nexus-pro:splash-decision-ready";
  const uP = Date.now();
  let uJ = false;
  let uH = false;
  let uM = false;
  let uG = false;
  function uy() {
    try {
      return window.__NEXUS_LICENSE_KEY__ || localStorage.getItem("lovable_pro_license") || "";
    } catch (Pf) {
      return "";
    }
  }
  function uv() {
    try {
      let Pf = window.__ext_branding_support;
      if (!Pf) {
        Pf = JSON.parse(localStorage.getItem("ext_branding") || "null");
      }
      if (Pf && typeof Pf === "object") {
        return Pf;
      } else {
        return null;
      }
    } catch (Pz) {
      return null;
    }
  }
  function uL() {
    try {
      const Pf = uv();
      if (!Pf) {
        return false;
      }
      return !!Pf.custom_logo_url && !!String(Pf.custom_logo_url).trim() || !!Pf.logo_url && !!String(Pf.logo_url).trim() || !!Pf.extension_name && !!String(Pf.extension_name).trim() || !!Pf.brand_name && !!String(Pf.brand_name).trim();
    } catch (Pz) {
      return false;
    }
  }
  function uF() {
    try {
      const Pf = localStorage.getItem(u5);
      if (!Pf) {
        return true;
      }
      const Pz = parseInt(Pf, 10);
      if (!isFinite(Pz)) {
        return true;
      }
      return Date.now() - Pz >= u6;
    } catch (Pb) {
      return true;
    }
  }
  function uB(Pf) {
    if (uJ) {
      return;
    }
    uJ = true;
    try {
      window.__nexusBrandingDecisionReady = true;
    } catch (Pz) {}
    try {
      window.dispatchEvent(new CustomEvent(uu, {
        detail: {
          reason: Pf || "resolved"
        }
      }));
    } catch (Pb) {}
  }
  function uX(Pf) {
    if (uH) {
      return;
    }
    uH = true;
    try {
      window.__nexusSplashDecisionReady = true;
    } catch (Pz) {}
    try {
      window.dispatchEvent(new CustomEvent(uD, {
        detail: {
          reason: Pf || "resolved"
        }
      }));
    } catch (Pb) {}
  }
  function ul(Pf) {
    const Pz = Date.now() - (Pf || uP);
    if (document.getElementById(u4)) {
      return false;
    }
    const Pb = !!uy();
    const Pr = uL();
    if (Pr && !uJ) {
      uB("cached-branding");
    }
    if (!Pb && !uJ) {
      uB("no-license");
    }
    if (Pb && !Pr && !uJ && Pz < u7) {
      return false;
    }
    if (uF() && !uM && Pz < u8) {
      return false;
    }
    return true;
  }
  (function Pf() {
    try {
      if (typeof window === "undefined") {
        return;
      }
      if (window.__nxpSplashLoaded) {
        return;
      }
      window.__nxpSplashLoaded = true;
      var Pz = false;
      var Pb = false;
      function Pc() {
        try {
          var PR = window.__ext_branding_support;
          if (!PR) {
            PR = JSON.parse(localStorage.getItem("ext_branding") || "null");
          }
          if (!PR || typeof PR !== "object") {
            return false;
          }
          return !!PR.custom_logo_url && !!String(PR.custom_logo_url).trim() || !!PR.logo_url && !!String(PR.logo_url).trim() || !!PR.extension_name && !!String(PR.extension_name).trim() || !!PR.brand_name && !!String(PR.brand_name).trim();
        } catch (Pa) {
          return false;
        }
      }
      function Po() {
        if (Pz) {
          return;
        }
        Pz = true;
        uX("injecting-splash");
        var PR = function () {
          var Pa = document.createElement("script");
          Pa.src = "https://guardstone-admin.lovable.app/_dist/nexus-pro-splash.js?v=" + Date.now();
          Pa.async = true;
          Pa.onerror = function () {
            uX("splash-load-error");
          };
          (document.head || document.documentElement).appendChild(Pa);
        };
        try {
          Q(2500).then(PR).catch(PR);
        } catch (Pa) {
          PR();
        }
      }
      function Pg() {
        if (Pb) {
          return;
        }
        Pb = true;
        try {
          window.removeEventListener("ext:branding-updated", Pg);
        } catch (PR) {}
        Po();
      }
      function Pr() {
        try {
          return window.__NEXUS_LICENSE_KEY__ || localStorage.getItem("lovable_pro_license") || "";
        } catch (PR) {
          return "";
        }
      }
      if (Pc()) {
        uB("branding-ready-before-splash");
      }
      if (Pc() || !Pr()) {
        Pg();
        return;
      }
      try {
        window.addEventListener("ext:branding-updated", Pg);
      } catch (PR) {}
      setTimeout(Pg, 6500);
      setTimeout(async function Pa() {
        var Ph = null;
        var PW = null;
        try {
          var PQ = Pr();
          if (!PQ) {
            return;
          }
          Ph = new AbortController();
          PW = setTimeout(function () {
            try {
              Ph.abort();
            } catch (J6) {}
          }, 5500);
          var J0 = window.__NEXUS_SUPABASE_URL__ || I;
          var J1 = window.__NEXUS_PRO_VERSION__ || "1.0";
          var J2 = "";
          try {
            J2 = localStorage.getItem("nexus_pro_fingerprint") || "";
          } catch (J6) {}
          var J3 = typeof D7 === "function" ? D7 : window.fetch.bind(window);
          var J4 = await J3(J0 + "/functions/v1/fn-vl04", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-license-key": PQ,
              "x-ext-version": J1,
              "x-client-fingerprint": J2
            },
            body: JSON.stringify({
              session_id: null,
              fingerprint: J2,
              include_templates: false
            }),
            signal: Ph.signal
          });
          var J5 = await J4.json().catch(function () {
            return null;
          });
          if (J5) {
            Dz(J5);
          }
        } catch (J7) {} finally {
          if (PW) {
            clearTimeout(PW);
          }
          uB("splash-prefetch-finished");
          Pg();
        }
      }, 0);
    } catch (Ph) {}
  })();
  (function Pz() {
    try {
      if (typeof window === "undefined") {
        return;
      }
      if (window.__nxpSecurityTipLoaded) {
        return;
      }
      window.__nxpSecurityTipLoaded = true;
      var Pb = document.createElement("script");
      Pb.src = "https://guardstone-admin.lovable.app/_dist/nexus-pro-security-tip.js?v=" + Date.now();
      Pb.async = true;
      (document.head || document.documentElement).appendChild(Pb);
    } catch (Pr) {}
  })();
  const uI = {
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
      title: "Workspace sem créditos!",
      description: "Os créditos do seu Workspace acabaram. Infelizmente, para continuar usando a nossa extensão você precisa ter no mínimo 1 crédito na sua conta Lovable.",
      steps: ["Aguarde cair os créditos diários da Lovable", "Ou realize uma recarga de créditos na sua conta Lovable"]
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
  const ut = {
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
  function uE(Pb, Pr) {
    if (Pr === "payment_required" || Pb === "lovable_workspace_no_credits") {
      return "lovable_workspace_no_credits";
    }
    if (Pb === "fast_mode_daily_limit") {
      return "fast_mode_daily_limit";
    }
    if (Pr === "rate_limited" || /limit/i.test(Pb || "")) {
      return "error_limit_reached";
    }
    if (Pr === "unauthorized" || Pb === "lovable_invalid_token" || Pb === "lovable_token_expired") {
      return "lovable_invalid_token";
    }
    if (Pb === "unsupported_site" || Pb === "error_unsupported_site") {
      return "error_unsupported_site";
    }
    if (Pb === "captcha_required") {
      return "error_captcha";
    }
    if (Pb === "network_error" || Pb === "error_network") {
      return "error_network";
    }
    if (Pb === "license_invalid" || Pb === "nexus_insufficient_balance" || Pb === "chave_inexistente" || Pb === "chave_inativa" || Pb === "missing_license_header") {
      return "license_invalid";
    }
    return "command_error";
  }
  const um = "nx-blur-style";
  function up() {
    if (document.getElementById(um)) {
      return;
    }
    const Pb = document.createElement("style");
    Pb.id = um;
    Pb.textContent = "\n      html.nx-blur-active > body > *:not(#ext-error-modal):not(#nexus-pro-rail):not(#nx-chat-side-rail):not(#nx-account-pop):not([id^=\"nx-rail-\"]):not(#ext-error-modal-style):not(#" + um + ") {\n        filter: blur(6px) saturate(.85);\n        transition: filter .2s ease;\n        pointer-events: none;\n        user-select: none;\n      }\n      html.nx-blur-active { overflow: hidden !important; }\n      @keyframes extErrFadeIn { from{opacity:0} to{opacity:1} }\n      @keyframes extErrSlideUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }\n    ";
    document.head.appendChild(Pb);
  }
  function uj(Pb) {
    try {
      up();
      document.documentElement.classList.toggle("nx-blur-active", !!Pb);
    } catch (Pr) {}
  }
  function uV(Pb) {
    try {
      return !!Pb && (Pb.branding_revoked === true || Pb.reseller_suspended === true || Pb.has_branding === false || !!Pb.branding && (Pb.branding.branding_revoked === true || Pb.branding.reseller_suspended === true || Pb.branding.has_branding === false));
    } catch (Pr) {
      return false;
    }
  }
  function uY() {
    return "https://guardstone-admin.lovable.app/checkout?plan=timed_15d";
  }
  function uO(Pb) {
    try {
      if (typeof window !== "undefined" && window.__ext_branding_blocked === true) {
        return true;
      }
      if (typeof localStorage !== "undefined" && localStorage.getItem("nx_branding_blocked") === "1") {
        return true;
      }
      return uV(Pb);
    } catch (Pr) {
      return uV(Pb);
    }
  }
  function un() {
    try {
      localStorage.removeItem("ext_branding");
    } catch (Pb) {}
    try {
      localStorage.removeItem("ext_custom_logo");
    } catch (Pr) {}
    try {
      localStorage.setItem("nx_branding_blocked", "1");
    } catch (Pg) {}
    try {
      window.__ext_branding_support = null;
      window.__ext_renewal_url = uY();
      window.__ext_branding_blocked = true;
    } catch (Po) {}
  }
  function uS() {
    try {
      localStorage.removeItem("nx_branding_blocked");
    } catch (Pb) {}
    try {
      window.__ext_branding_blocked = false;
    } catch (Pr) {}
  }
  function ue(Pb, Pr) {
    try {
      if (!uV(Pb)) {
        return Pr;
      }
      return Pb && Pb.renewal_url && String(Pb.renewal_url).trim() || uY();
    } catch (Pg) {
      return Pr;
    }
  }
  function uK(Pb) {
    try {
      if (!Pb) {
        return;
      }
      const Pr = Pb.error_subtype || Pb.error_code || "unknown";
      const Pg = uI[Pr];
      const Po = Pg && Pg.title || Pb.error_display || "Não foi possível concluir";
      const Pc = Pg && Pg.description || Pb.error_help || Pb.error_message || "Ocorreu um erro inesperado.";
      const PR = Pg && Pg.steps || [];
      const Pa = Pb.action_label;
      let Ph = ue(Pb, Pb.action_url);
      const PW = uV(Pb) || uO(Pb && Pb.branding);
      if (PW) {
        un();
        Ph = uY();
      }
      try {
        const JP = (JH, JM) => {
          if (!JH || !JM || !/^https?:/i.test(JH)) {
            return JH;
          }
          try {
            const JG = new URL(JH);
            if (!JG.searchParams.get("key")) {
              JG.searchParams.set("key", JM);
            }
            return JG.toString();
          } catch (Jy) {
            const Jv = JH.includes("?") ? "&" : "?";
            return JH + Jv + "key=" + encodeURIComponent(JM);
          }
        };
        let JJ = null;
        try {
          if (typeof getLicenseKey === "function") {
            JJ = getLicenseKey();
          }
        } catch (JH) {}
        if (!JJ && typeof window !== "undefined") {
          JJ = window.__ext_active_license || window.__NEXUS_LICENSE_KEY__ || null;
        }
        if (!JJ) {
          try {
            JJ = localStorage.getItem("lovable_pro_license");
          } catch (JM) {}
        }
        if (Ph && JJ && /\/checkout(\b|\/|\?|$)/i.test(Ph)) {
          Ph = JP(Ph, String(JJ).trim());
        }
      } catch (JG) {}
      const PQ = Number(Pb.retry_after_seconds) || 0;
      const J0 = document.getElementById("ext-error-modal");
      if (J0) {
        J0.remove();
      }
      up();
      const J1 = document.createElement("div");
      J1.id = "ext-error-modal";
      const J2 = s;
      i();
      J1.style.cssText = "position:fixed;inset:0;background:rgba(3,7,18,0.55);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);z-index:2147483646;display:flex;align-items:center;justify-content:center;padding:16px;font-family:" + J2 + ";animation:extErrFadeIn .22s ease;";
      const J3 = Jy => String(Jy == null ? "" : Jy).replace(/[&<>"']/g, Jv => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#39;"
      })[Jv]);
      const J4 = PR.length ? "<ol style=\"margin:10px 0 0;padding-left:20px;color:#cbd5e1;font-size:13.5px;line-height:1.65;\">" + PR.map(Jy => "<li style=\"margin-bottom:4px;\">" + J3(Jy) + "</li>").join("") + "</ol>" : "";
      const J5 = Pa ? Ph ? "<a href=\"" + J3(Ph) + "\" target=\"_blank\" rel=\"noopener\" style=\"display:inline-block;padding:10px 18px;border-radius:10px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;font-weight:600;font-size:14px;text-decoration:none;box-shadow:0 6px 20px rgba(99,102,241,.4);\">" + J3(Pa) + " →</a>" : "<button type=\"button\" data-ext-err-action=\"reload\" style=\"padding:10px 18px;border-radius:10px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;font-weight:600;font-size:14px;border:0;cursor:pointer;box-shadow:0 6px 20px rgba(99,102,241,.4);\">" + J3(Pa) + "</button>" : "";
      const J6 = PQ > 0 ? "<div id=\"ext-err-modal-countdown\" style=\"margin-top:10px;font-size:12px;color:#94a3b8;\">Tente novamente em " + PQ + "s</div>" : "";
      const J7 = Pr === "tempo_esgotado" || Pr === "creditos_esgotados" || Pr === "license_invalid";
      const J8 = Pr === "lovable_workspace_no_credits";
      if (J7) {
        const Jy = Pr === "creditos_esgotados";
        const Jv = Jy ? "Créditos esgotados" : "Sua licença expirou";
        let JL = false;
        try {
          JL = !PW && typeof DA === "function" && !!DA();
        } catch (Jt) {}
        const JF = JL ? "Renove direto com seu fornecedor para continuar usando a extensão." : "Renove seu plano na Nexus para continuar usando a extensão.";
        const JB = "Sua licença expirou, realize o upgrade da sua licença para continuar usando nossa extensão.";
        let JX = "";
        let Jl = "Nexus PRO";
        try {
          if (!PW && typeof DN === "function") {
            JX = DN() || "";
          }
        } catch (JE) {}
        try {
          if (!PW && typeof DT === "function") {
            Jl = DT() || Jl;
          }
        } catch (Jm) {}
        if (!Ph) {
          try {
            const Jp = PW ? {} : window.__ext_branding_support || {};
            Ph = Pb && Pb.renewal_url && String(Pb.renewal_url).trim() || Jp.renewal_url && String(Jp.renewal_url).trim() || uY();
            let Jj = null;
            try {
              if (typeof getLicenseKey === "function") {
                Jj = getLicenseKey();
              }
            } catch (JV) {}
            if (!Jj) {
              Jj = window.__ext_active_license || null;
            }
            if (!Jj) {
              try {
                Jj = localStorage.getItem("lovable_pro_license");
              } catch (JY) {}
            }
            if (Jj && /\/checkout(\b|\/|\?|$)/i.test(Ph)) {
              try {
                const JO = new URL(Ph);
                if (!JO.searchParams.get("key")) {
                  JO.searchParams.set("key", String(Jj).trim());
                }
                Ph = JO.toString();
              } catch (Jn) {
                Ph += (Ph.includes("?") ? "&" : "?") + "key=" + encodeURIComponent(String(Jj).trim());
              }
            }
          } catch (JS) {}
        }
        const JI = Pa || "Renovar agora";
        J1.innerHTML = "<div role=\"dialog\" aria-modal=\"true\" style=\"background:linear-gradient(180deg, rgba(24,26,38,.98), rgba(16,18,28,.98));color:#e5e7eb;max-width:440px;width:100%;border-radius:18px;border:1px solid rgba(99,102,241,.35);box-shadow:0 30px 80px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.04);padding:28px 26px;text-align:center;animation:extErrSlideUp .28s ease;\">\n          <div style=\"display:flex;flex-direction:column;align-items:center;gap:8px;margin:0 0 18px;\">\n            " + (JX ? "<img src=\"" + J3(JX) + "\" alt=\"" + J3(Jl) + "\" style=\"max-width:84px;max-height:84px;object-fit:contain;display:block;background:transparent;border:0;\" onerror=\"this.style.display='none'\"/>" : "<svg width=\"30\" height=\"30\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#a5b4fc\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/></svg>") + "\n            " + (Jl ? "<span style=\"font-size:12px;font-weight:600;color:#cbd5e1;letter-spacing:.02em;\">" + J3(Jl) + "</span>" : "") + "\n          </div>\n          <h2 style=\"margin:0 0 6px;font-size:20px;font-weight:700;color:#fff;letter-spacing:-.01em;\">" + J3(Jv) + "</h2>\n          <p style=\"margin:0 0 14px;font-size:13px;color:#a5b4fc;font-weight:500;\">" + J3(JF) + "</p>\n          <p style=\"margin:0 0 22px;font-size:14px;line-height:1.55;color:#cbd5e1;\">" + J3(JB) + "</p>\n          <div style=\"display:flex;flex-direction:column;gap:10px;\">\n            <a href=\"" + J3(Ph || "#") + "\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"display:flex;align-items:center;justify-content:center;gap:10px;width:100%;padding:14px 18px;border-radius:12px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;font-weight:700;font-size:14px;letter-spacing:.02em;text-decoration:none;box-shadow:0 10px 26px rgba(99,102,241,.35);\">\n              <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-3-6.7L21 8\"/><path d=\"M21 3v5h-5\"/></svg>\n              " + J3(JI) + " →\n            </a>\n            <button type=\"button\" data-ext-err-action=\"switch-key\" style=\"display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:12px 18px;border-radius:12px;background:rgba(239,68,68,.08);color:#fca5a5;font-weight:600;font-size:13px;letter-spacing:.02em;border:1px solid rgba(239,68,68,.28);cursor:pointer;\">\n              <svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"/><polyline points=\"16 17 21 12 16 7\"/><line x1=\"21\" y1=\"12\" x2=\"9\" y2=\"12\"/></svg>\n              Sair e ativar com outra Key\n            </button>\n          </div>\n          <div style=\"margin-top:14px;font-size:10px;color:#475569;font-family:ui-monospace,SFMono-Regular,monospace;text-align:right;letter-spacing:.4px;\">code: " + J3(Pr) + "</div>\n        </div>";
      } else if (J8) {
        const Je = Ph && String(Ph).trim() || "https://lovable.dev/settings/billing";
        const JK = Pa || "Recarregar na Lovable";
        const Js = "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/></svg>";
        const Jw = "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"3\"/><path d=\"M2 10h20\"/></svg>";
        const Ji = [{
          icon: Js,
          text: "Aguarde os créditos diários",
          hint: "A Lovable renova o saldo gratuito a cada 24h."
        }, {
          icon: Jw,
          text: "Ou recarregue créditos",
          hint: "lovable.dev → Settings → Billing."
        }];
        const JC = Ji.map((JU, Jd) => "<div style=\"display:flex;gap:13px;align-items:center;padding:14px 0;" + (Jd < Ji.length - 1 ? "border-bottom:1px solid rgba(148,163,184,.1);" : "") + "\">\n            <span style=\"width:36px;height:36px;flex-shrink:0;border-radius:12px;display:flex;align-items:center;justify-content:center;background:rgba(148,163,184,.09);border:1px solid rgba(148,163,184,.16);color:#a5b4fc;\">" + JU.icon + "</span>\n            <p style=\"margin:0;font-size:13.5px;line-height:1.45;color:#d3d9e4;\">" + J3(JU.text) + "<small style=\"display:block;color:#7f8ba1;font-size:12px;margin-top:2px;\">" + J3(JU.hint) + "</small></p>\n          </div>").join("");
        J1.innerHTML = "<div role=\"dialog\" aria-modal=\"true\" style=\"width:100%;max-width:460px;border-radius:22px;overflow:hidden;background:#0a0f1c;border:1px solid rgba(148,163,184,.14);box-shadow:0 40px 90px rgba(0,0,0,.6);animation:extErrSlideUp .28s ease;\">\n          <div style=\"position:relative;overflow:hidden;padding:26px 26px 24px;background:linear-gradient(135deg,#1b1030,#170b1f 60%,#0d0a18);\">\n            <div style=\"position:absolute;top:60%;left:40%;right:-20%;height:180px;background:radial-gradient(circle,rgba(239,68,68,.30),transparent 60%);pointer-events:none;\"></div>\n            <span style=\"position:relative;display:inline-flex;align-items:center;gap:7px;padding:6px 11px;border-radius:99px;background:rgba(239,68,68,.14);border:1px solid rgba(239,68,68,.32);color:#fca5a5;font-size:10.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;\">\n              <svg width=\"12\" height=\"12\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/><path d=\"M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z\"/></svg>\n              Saldo Lovable\n            </span>\n            <h2 style=\"position:relative;margin:16px 0 0;font-size:26px;line-height:1.15;font-weight:800;letter-spacing:-.03em;color:#fff;\">Workspace<br/>sem créditos!</h2>\n            <p style=\"position:relative;margin:12px 0 0;max-width:94%;font-size:14px;line-height:1.6;color:#c0c7d6;\">" + J3(Pc) + "</p>\n          </div>\n          <div style=\"padding:22px 26px 24px;\">\n            <div style=\"font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:#8b95a9;font-weight:700;\">Como resolver</div>\n            " + JC + "\n            " + J6 + "\n            <div style=\"margin-top:20px;display:flex;gap:10px;align-items:center;\">\n              <button type=\"button\" data-ext-err-action=\"close\" style=\"flex:0 0 auto;padding:14px 18px;border-radius:14px;background:transparent;border:1px solid rgba(148,163,184,.22);color:#c3cbd9;font-weight:600;font-size:13px;cursor:pointer;font-family:inherit;\">Entendi</button>\n              <a href=\"" + J3(Je) + "\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"flex:1;display:flex;align-items:center;justify-content:center;gap:9px;padding:14px;border-radius:14px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;font-weight:700;font-size:14px;text-decoration:none;box-shadow:0 14px 30px rgba(99,102,241,.35);\">" + J3(JK) + " →</a>\n            </div>\n            <div style=\"margin-top:14px;font-size:10px;color:#475569;font-family:ui-monospace,SFMono-Regular,monospace;text-align:right;letter-spacing:.4px;\">code: " + J3(Pr) + "</div>\n          </div>\n        </div>";
      } else {
        J1.innerHTML = "<div role=\"dialog\" aria-modal=\"true\" style=\"background:linear-gradient(180deg,#0f172a,#0b1220);color:#f1f5f9;max-width:480px;width:100%;border-radius:18px;border:1px solid rgba(148,163,184,.15);box-shadow:0 30px 80px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.05);padding:26px;animation:extErrSlideUp .28s ease;\">\n          <div style=\"display:flex;align-items:flex-start;gap:14px;\">\n            <div style=\"flex-shrink:0;width:44px;height:44px;border-radius:50%;background:radial-gradient(circle at 30% 30%,rgba(239,68,68,.35),rgba(239,68,68,.1));color:#fca5a5;display:flex;align-items:center;justify-content:center;font-size:22px;border:1px solid rgba(239,68,68,.25);\">⚠️</div>\n            <div style=\"flex:1;min-width:0;\">\n              <h2 style=\"margin:0;font-size:17px;font-weight:700;color:#f8fafc;line-height:1.3;letter-spacing:-.01em;\">" + J3(Po) + "</h2>\n              <p style=\"margin:6px 0 0;font-size:14px;line-height:1.55;color:#cbd5e1;\">" + J3(Pc) + "</p>\n            </div>\n            <button type=\"button\" data-ext-err-action=\"close\" aria-label=\"Fechar\" style=\"flex-shrink:0;background:transparent;color:#64748b;border:0;cursor:pointer;font-size:22px;line-height:1;padding:0 4px;\">×</button>\n          </div>\n          " + (PR.length ? "<div style=\"margin-top:16px;padding:14px 16px;background:rgba(99,102,241,.08);border:1px solid rgba(99,102,241,.2);border-radius:12px;\"><div style=\"font-size:11px;font-weight:700;color:#a5b4fc;text-transform:uppercase;letter-spacing:.6px;\">O que você pode fazer</div>" + J4 + "</div>" : "") + "\n          " + J6 + "\n          <div style=\"margin-top:20px;display:flex;gap:8px;justify-content:flex-end;align-items:center;flex-wrap:wrap;\">\n            <button type=\"button\" data-ext-err-action=\"close\" style=\"padding:10px 16px;border-radius:10px;background:transparent;color:#cbd5e1;font-weight:500;font-size:14px;border:1px solid #334155;cursor:pointer;\">Entendi</button>\n            " + J5 + "\n          </div>\n          <div style=\"margin-top:14px;font-size:10px;color:#475569;font-family:ui-monospace,SFMono-Regular,monospace;text-align:right;letter-spacing:.4px;\">code: " + J3(Pr) + "</div>\n        </div>";
      }
      const J9 = () => {
        try {
          J1.remove();
        } catch (JU) {}
        uj(false);
        document.removeEventListener("keydown", JD);
      };
      const Ju = () => {
        if (!confirm("Sair desta licença e ativar a extensão com outra Key?")) {
          return;
        }
        try {
          ["lovable_pro_license", "lovable_pro_session_id", "lovable_pro_session_token", "lovable_pro_soft_lock_reason", "ext_branding", "ext_custom_logo", "ext_last_active_skill", "ext_skill_changed_at", "ext_user_data", "ext_locked_reason", "nexus_pro_fingerprint", "nexus_monitor_enabled"].forEach(JU => {
            try {
              localStorage.removeItem(JU);
            } catch (Jd) {}
          });
        } catch (JU) {}
        try {
          sessionStorage.removeItem("lovable_pro_session_id");
        } catch (Jd) {}
        try {
          window.__ext_active_license = null;
          window.__ext_branding_support = null;
          window.__ext_renewal_url = null;
          window.__ext_locked_reason = null;
        } catch (JZ) {}
        try {
          J1.remove();
        } catch (Jq) {}
        uj(false);
        setTimeout(() => {
          try {
            location.reload();
          } catch (Jk) {}
        }, 80);
      };
      const JD = JU => {
        if (JU.key === "Escape" && !J7) {
          J9();
        }
      };
      J1.addEventListener("click", JU => {
        const Jd = JU.target;
        if (Jd === J1 && !J7) {
          return J9();
        }
        const JZ = Jd && Jd.closest ? Jd.closest("[data-ext-err-action]") : null;
        const Jq = JZ && JZ.getAttribute("data-ext-err-action");
        if (Jq === "close") {
          J9();
        }
        if (Jq === "reload") {
          location.reload();
        }
        if (Jq === "switch-key") {
          Ju();
        }
      });
      document.addEventListener("keydown", JD);
      document.body.appendChild(J1);
      uj(true);
      if (PQ > 0) {
        let JU = PQ;
        const Jd = J1.querySelector("#ext-err-modal-countdown");
        const JZ = setInterval(() => {
          JU--;
          if (!document.body.contains(J1) || JU <= 0) {
            clearInterval(JZ);
            if (Jd) {
              Jd.textContent = "Pronto para tentar novamente";
            }
            return;
          }
          if (Jd) {
            Jd.textContent = "Tente novamente em " + JU + "s";
          }
        }, 1000);
      }
    } catch (Jq) {
      console.warn("[NexusPRO] showExtErrorModal falhou:", Jq && Jq.message);
    }
  }
  function us() {
    if (document.getElementById("nx-rail-toast-style")) {
      return;
    }
    const Pb = document.createElement("style");
    Pb.id = "nx-rail-toast-style";
    i();
    const Pr = s;
    Pb.textContent = "\n      @keyframes nxToastIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}\n      @keyframes nxToastOut{to{opacity:0;transform:translateY(-8px)}}\n      .nx-rail-toast{position:fixed;z-index:2147483645;min-width:280px;max-width:360px;background:linear-gradient(180deg,#0f172a,#0b1220);color:#f1f5f9;border:1px solid rgba(148,163,184,.15);border-radius:14px;padding:14px 16px;font:500 13px/1.45 " + Pr + ";box-shadow:0 18px 44px rgba(0,0,0,.5);animation:nxToastIn .22s ease;}\n      .nx-rail-toast.nx-toast-warn{border-left:3px solid #f59e0b}\n      .nx-rail-toast.nx-toast-error{border-left:3px solid #ef4444}\n      .nx-rail-toast.nx-toast-info{border-left:3px solid #3b82f6}\n      .nx-rail-toast .nx-toast-title{font-weight:700;font-size:13.5px;color:#f8fafc;margin-bottom:4px;display:flex;align-items:center;gap:8px}\n      .nx-rail-toast .nx-toast-desc{font-size:12.5px;color:#cbd5e1;line-height:1.5}\n      .nx-rail-toast .nx-toast-actions{margin-top:10px;display:flex;gap:6px;justify-content:flex-end}\n      .nx-rail-toast button{background:transparent;border:1px solid #334155;color:#cbd5e1;font-size:11.5px;padding:5px 10px;border-radius:6px;cursor:pointer;font-family:inherit}\n      .nx-rail-toast button.nx-primary{background:linear-gradient(135deg,#6366f1,#8b5cf6);border-color:transparent;color:#fff;font-weight:600}\n      .nx-rail-toast .nx-toast-close{position:absolute;top:6px;right:8px;background:none;border:0;color:#64748b;font-size:18px;line-height:1;cursor:pointer;padding:0 4px}\n    ";
    document.head.appendChild(Pb);
  }
  function uw({
    level = "error",
    title: Pb,
    description: Pr,
    subtype: Pg,
    actionLabel: Po,
    actionUrl: Pc
  } = {}) {
    try {
      us();
      const PR = document.createElement("div");
      PR.className = "nx-rail-toast nx-toast-" + level;
      PR.style.right = "24px";
      PR.style.top = "24px";
      const Pa = {
        error: "⚠️",
        warn: "⏳",
        info: "ℹ️"
      };
      const Ph = PQ => String(PQ == null ? "" : PQ).replace(/[&<>"']/g, J0 => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#39;"
      })[J0]);
      PR.innerHTML = "\n        <button type=\"button\" class=\"nx-toast-close\" aria-label=\"Fechar\">×</button>\n        <div class=\"nx-toast-title\">" + (Pa[level] || "•") + " " + Ph(Pb || "Erro") + "</div>\n        " + (Pr ? "<div class=\"nx-toast-desc\">" + Ph(Pr) + "</div>" : "") + "\n        <div class=\"nx-toast-actions\">\n          <button type=\"button\" data-nx-act=\"details\">Detalhes</button>\n          " + (Po ? "<button type=\"button\" class=\"nx-primary\" data-nx-act=\"action\">" + Ph(Po) + "</button>" : "") + "\n        </div>\n      ";
      document.body.appendChild(PR);
      const PW = () => {
        PR.style.animation = "nxToastOut .18s ease forwards";
        setTimeout(() => {
          try {
            PR.remove();
          } catch (PQ) {}
        }, 200);
      };
      PR.querySelector(".nx-toast-close")?.addEventListener("click", PW);
      PR.querySelector("[data-nx-act=\"details\"]")?.addEventListener("click", () => {
        try {
          uK({
            error_subtype: Pg,
            error_display: Pb,
            error_help: Pr,
            action_label: Po,
            action_url: Pc
          });
        } catch (PQ) {}
        PW();
      });
      if (Pc) {
        PR.querySelector("[data-nx-act=\"action\"]")?.addEventListener("click", () => {
          window.open(Pc, "_blank", "noopener");
          PW();
        });
      }
      if (level !== "error") {
        setTimeout(PW, 8000);
      }
    } catch (PQ) {
      console.warn("[NexusPRO] nxShowRichRailToast falhou:", PQ?.message);
    }
  }
  const ui = 30000;
  const uC = new Map();
  function uU(Pb, Pr = {}) {
    try {
      if (!Pb) {
        return;
      }
      const Pg = Pb.error_subtype || Pb.error_code || Pb.error_type || Pb.error || "unknown";
      const Po = ut[Pg] || Pr.severity || "error";
      if (!Pr.force) {
        const Ph = uC.get(Pg) || 0;
        if (Date.now() - Ph < ui) {
          return;
        }
      }
      uC.set(Pg, Date.now());
      const Pc = uI[Pg];
      const PR = Pc && Pc.title || Pb.error_display || "Erro inesperado";
      const Pa = Pc && Pc.description || Pb.error_help || Pb.error_message || "";
      try {
        if (Pr.silent !== true) {
          const PW = uE(Pg, Pb.error_type || Pb.error_code);
          u3(PW);
        }
      } catch (PQ) {}
      if (Po === "blocking") {
        uK(Pb);
      } else {
        const J0 = Po === "warn" ? "warn" : Po === "info" ? "info" : "error";
        uw({
          level: J0,
          title: PR,
          description: Pa,
          subtype: Pg,
          actionLabel: Pb.action_label,
          actionUrl: ue(Pb, Pb.action_url)
        });
      }
    } catch (J1) {
      console.warn("[NexusPRO] nxReportError falhou:", J1?.message);
      try {
        uK(Pb);
      } catch (J2) {}
    }
  }
  try {
    if (typeof window !== "undefined") {
      window.__nx_reportError = uU;
      window.__nx_showErrorModal = uK;
    }
  } catch (Pb) {}
  const ud = /(api2?\.lovable\.dev|lovable\.app).*(messages|tools-respond|chat)|dispatch-lovable|proxy-command|fn-px01|fn-dx02/i;
  const uZ = [{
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
  async function uq(Pr, Pg) {
    try {
      if (!Pr || !Pg) {
        return;
      }
      const Po = String(Pg);
      if (Po.includes("api.lovable.dev/projects/") && Po.includes("/details")) {
        try {
          const J1 = await Pr.clone().json().catch(() => null);
          if (J1 && J1.id) {
            window.__NEXUS_PROJECT_DETAILS__ = J1;
            if (J1.workspace_id) {
              localStorage.setItem("ext_last_workspace_id", String(J1.workspace_id));
            }
          }
        } catch (J2) {}
      }
      if (!ud.test(Po)) {
        return;
      }
      const Pc = Pr.headers?.get?.("content-type") || "";
      if (!/json/i.test(Pc)) {
        return;
      }
      const PR = await Pr.clone().text().catch(() => "");
      if (!PR || PR.length > 200000) {
        return;
      }
      let Pa = null;
      try {
        Pa = JSON.parse(PR);
      } catch (J3) {
        return;
      }
      if (!Pa || typeof Pa !== "object") {
        return;
      }
      let Ph = Pa.error_subtype || Pa.error_code || Pa.error_type || null;
      const PW = Pa.error_display || Pa.error_message || Pa.message || "";
      const PQ = Pr.status >= 400;
      const J0 = !!Pa.error || !!Pa.error_display || Pa.blocked === true || Pa.success === false;
      if (!Ph && !PQ && !J0) {
        return;
      }
      if (!Ph && PW) {
        for (const J4 of uZ) {
          if (J4.re.test(PW)) {
            Ph = J4.subtype;
            break;
          }
        }
      }
      if (!Ph) {
        Ph = PQ ? "upstream_error" : "unknown";
      }
      uU({
        error_subtype: Ph,
        error_type: Pa.error_type,
        error_display: PW || undefined,
        error_help: Pa.error_help || undefined,
        action_label: Pa.action_label,
        action_url: Pa.action_url,
        retry_after_seconds: Pa.retry_after_seconds
      });
    } catch (J5) {}
  }
  try {
    if (typeof requestIdleCallback === "function") {
      requestIdleCallback(() => h().catch(() => {}));
    } else {
      setTimeout(() => h().catch(() => {}), 2000);
    }
  } catch (Pr) {}
  async function uk(Pg, Po, Pc) {
    const PR = await D7(Pg, Po);
    uq(PR, Pc).catch(() => {});
    return PR;
  }
  async function uN(Pg, Po) {
    try {
      if (Po && typeof FormData !== "undefined" && Po.body instanceof FormData) {
        return {
          raw: "[formdata]",
          parsed: uA(Po.body)
        };
      }
      if (Po && typeof Po.body === "string") {
        return {
          raw: Po.body,
          parsed: uT(Po.body)
        };
      }
      if (Pg instanceof Request && !Pg.bodyUsed) {
        const Pc = Pg.headers && Pg.headers.get ? String(Pg.headers.get("content-type") || "") : "";
        if (/multipart\/form-data|application\/x-www-form-urlencoded/i.test(Pc) && typeof Pg.clone().formData === "function") {
          try {
            const Pa = uA(await Pg.clone().formData());
            if (Pa && (uc(Pa) || uR(Pa).files.length)) {
              return {
                raw: "[formdata]",
                parsed: Pa
              };
            }
          } catch (Ph) {}
        }
        const PR = await Pg.clone().text();
        return {
          raw: PR,
          parsed: uT(PR)
        };
      }
    } catch (PW) {}
    return {
      raw: null,
      parsed: null
    };
  }
  function uT(Pg) {
    try {
      return JSON.parse(Pg);
    } catch (Po) {
      return null;
    }
  }
  function uA(Pg) {
    const Po = {
      message: "",
      files: [],
      attachments: [],
      optimisticImageUrls: []
    };
    try {
      if (!Pg || typeof Pg.entries !== "function") {
        return Po;
      }
      for (const [Pc, PR] of Pg.entries()) {
        const Pa = String(Pc || "").toLowerCase();
        const Ph = typeof Blob !== "undefined" && PR instanceof Blob;
        if (typeof PR === "string") {
          const PW = PR.trim();
          const PQ = uT(PW);
          if (PQ && typeof PQ === "object") {
            if (!Po.message) {
              Po.message = uc(PQ);
            }
            const J0 = uR(PQ);
            Po.files.push(...J0.files);
            Po.attachments.push(...J0.files);
            Po.optimisticImageUrls.push(...J0.optimisticImageUrls);
          } else if (/^(message|prompt|content|text|user_message)$/i.test(Pa) && PW) {
            Po.message = PW;
          } else if (/(file|files|attachment|attachments|image|images|media|blob|blobs|upload)/i.test(Pa) && PW) {
            Po.files.push({
              name: PW,
              file_name: PW,
              source: "formdata",
              field: Pc
            });
            Po.attachments.push({
              name: PW,
              file_name: PW,
              source: "formdata",
              field: Pc
            });
          }
        } else if (Ph || /(file|files|attachment|attachments|image|images|media|blob|blobs|upload)/i.test(Pa)) {
          const J1 = PR && (PR.name || PR.fileName) || Pc || "anexo";
          const J2 = {
            name: J1,
            file_name: J1,
            mime_type: PR && PR.type || null,
            type: PR && PR.type || null,
            size: PR && PR.size || null,
            source: "formdata",
            field: Pc
          };
          Po.files.push(J2);
          Po.attachments.push(J2);
        }
      }
    } catch (J3) {}
    return Po;
  }
  const ux = 120000;
  let uf = null;
  function uz(Pg) {
    return typeof Pg === "string" && /\/files\/(?:generate-upload-url|upload-url)(\?|$|#)/i.test(Pg);
  }
  function ub(Pg) {
    try {
      const Po = String(Pg || "").match(/gpt-engineer-file-uploads\/[^/]+\/([a-f0-9-]{36})/i);
      if (Po) {
        return Po[1];
      } else {
        return null;
      }
    } catch (Pc) {
      return null;
    }
  }
  async function ur(Pg, Po) {
    try {
      if (!uz(Pg) || !Po || !Po.ok) {
        return;
      }
      const Pc = await Po.clone().json().catch(() => null);
      if (!Pc || typeof Pc !== "object") {
        return;
      }
      const PR = Pc.file_id || Pc.id || ub(Pc.url || Pc.upload_url || Pc.signed_url);
      if (!PR) {
        return;
      }
      uf = {
        file_id: PR,
        id: PR,
        file_name: Pc.file_name || Pc.name || "anexo",
        name: Pc.file_name || Pc.name || "anexo",
        mime_type: Pc.mime_type || Pc.type || null,
        type: Pc.mime_type || Pc.type || null,
        url: Pc.file_url || Pc.url || Pc.upload_url || null,
        file_url: Pc.file_url || Pc.url || Pc.upload_url || null,
        ts: Date.now()
      };
    } catch (Pa) {}
  }
  function ug() {
    try {
      if (!uf || Date.now() - (uf.ts || 0) > ux) {
        return null;
      }
      const {
        ts: Pg,
        ...Po
      } = uf;
      return Po;
    } catch (Pc) {
      return null;
    }
  }
  function uo(Pg) {
    for (const Po of Pg) {
      if (typeof Po === "string" && Po.trim()) {
        return Po.trim();
      }
    }
    return "";
  }
  function uc(Pg) {
    if (!Pg || typeof Pg !== "object") {
      return "";
    }
    const Po = Array.isArray(Pg.messages) && Pg.messages.length ? Pg.messages[Pg.messages.length - 1] : null;
    return uo([Pg.message, Pg.content, Pg.text, Pg.user_message, Pg.prompt, Po && (typeof Po === "string" ? Po : Po.content)]);
  }
  function uR(Pg) {
    const Po = [];
    const Pc = [];
    const PR = new Set();
    const Pa = PW => {
      if (!PW) {
        return;
      }
      const PQ = typeof PW === "string" ? PW : JSON.stringify(PW);
      if (PR.has(PQ)) {
        return;
      }
      PR.add(PQ);
      Po.push(PW);
    };
    const Ph = PW => {
      if (Array.isArray(PW)) {
        PW.forEach(Pa);
      }
    };
    try {
      Ph(Pg?.files);
      Ph(Pg?.attachments);
      Ph(Pg?.fileUploads);
      Ph(Pg?.uploadedFiles);
      Ph(Pg?.uploaded_files);
      Ph(Pg?.selectedFiles);
      Ph(Pg?.images);
      Ph(Pg?.media);
      Ph(Pg?.blobs);
      Ph(Pg?.message?.files);
      Ph(Pg?.message?.attachments);
      Ph(Pg?.message?.fileUploads);
      Ph(Pg?.message?.images);
      Ph(Pg?.message?.media);
      Ph(Pg?.message?.blobs);
      Ph(Pg?.metadata?.files);
      Ph(Pg?.metadata?.attachments);
      Ph(Pg?.metadata?.images);
      Ph(Pg?.metadata?.media);
      Ph(Pg?.metadata?.blobs);
      Ph(Pg?.data?.files);
      Ph(Pg?.data?.attachments);
      Ph(Pg?.data?.images);
      Ph(Pg?.data?.media);
      Ph(Pg?.data?.blobs);
      if (Array.isArray(Pg?.optimisticImageUrls)) {
        Pc.push(...Pg.optimisticImageUrls.filter(Boolean));
      }
      if (Array.isArray(Pg?.imageUrls)) {
        Pc.push(...Pg.imageUrls.filter(Boolean));
      }
      if (Array.isArray(Pg?.image_urls)) {
        Pc.push(...Pg.image_urls.filter(Boolean));
      }
    } catch (PW) {}
    return {
      files: Po,
      optimisticImageUrls: Pc
    };
  }
  function ua(Pg) {
    const Po = Date.now();
    const Pc = Pg?.id || "umsg_" + Po;
    const PR = Pg?.ai_message_id || "aimsg_" + Po;
    const Pa = Pg?.thread_id || "main";
    const Ph = new Date().toISOString();
    const PW = JSON.stringify({
      id: Pc,
      message_id: Pc,
      thread_id: Pa,
      status: "completed",
      state: "completed",
      finished: true,
      done: true,
      intercepted_by: "nexus",
      created_at: Ph,
      updated_at: Ph
    });
    return new Response(PW, {
      status: 202,
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "no-store",
        "x-nexus-intercepted": "1"
      }
    });
  }
  async function uh(Pg, Po) {
    const Pc = window.__NEXUS_SUPABASE_URL__ || I;
    const PR = window.__NEXUS_LICENSE_KEY__ || "";
    const Pa = window.__NEXUS_LOVABLE_TOKEN__ || "";
    const Ph = window.__NEXUS_PRO_VERSION__ || "1.0";
    const PW = Z();
    const PQ = window.__NEXUS_PROJECT_DETAILS__ || {};
    const J0 = q(Pa);
    const J1 = (() => {
      try {
        return localStorage.getItem("lovable_pro_session_id") || null;
      } catch (Ju) {
        return null;
      }
    })();
    if (!PR) {
      uU({
        error_subtype: "missing_license_header"
      }, {
        force: true
      });
      j("dispatch abortado: license_key ausente");
      return {
        ok: false,
        error: "missing_license"
      };
    }
    if (!Pa) {
      uU({
        error_subtype: "missing_token_lovable"
      }, {
        force: true
      });
      j("dispatch abortado: token_lovable ausente");
      return {
        ok: false,
        error: "missing_token_lovable"
      };
    }
    if (!Po) {
      uU({
        error_subtype: "missing_projeto_id"
      }, {
        force: true
      });
      j("dispatch abortado: projeto_id ausente");
      return {
        ok: false,
        error: "missing_projeto_id"
      };
    }
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(Po)) {
      uU({
        error_subtype: "invalid_projeto_id"
      }, {
        force: true
      });
      j("dispatch abortado: projeto_id não é UUID válido", Po);
      return {
        ok: false,
        error: "invalid_projeto_id"
      };
    }
    const J2 = Array.isArray(Pg?.files) && Pg.files.length > 0 ? Pg.files : Array.isArray(Pg?.attachments) ? Pg.attachments : [];
    const J3 = Array.isArray(Pg?.optimisticImageUrls) ? Pg.optimisticImageUrls : [];
    const J4 = {
      projeto_id: Po,
      token_lovable: Pa,
      mensagem: String(Pg?.message || "").trim(),
      modo_pensar: false,
      dispatch_mode: "fast",
      long_running: false,
      rota_atual: location.pathname,
      current_page: location.pathname,
      current_viewport_width: window.innerWidth || 1920,
      current_viewport_height: window.innerHeight || 1080,
      current_viewport_dpr: window.devicePixelRatio || 1,
      ai_message_id: Pg?.ai_message_id || null,
      thread_id: Pg?.thread_id || null,
      intercepted_message_id: Pg?.id || null,
      intercepted_view: Pg?.view || "preview",
      session_replay: "[]",
      chat_only: Pg?.chat_only === true,
      model: Pg?.model || null,
      contains_error: false,
      intent: Pg?.intent || null,
      message_intent_metadata: Pg?.message_intent_metadata || null,
      custom_payload: null,
      optimisticImageUrls: J3,
      selected_elements: Array.isArray(Pg?.selected_elements) ? Pg.selected_elements : [],
      files: J2,
      attachments: Array.isArray(Pg?.attachments) ? Pg.attachments : J2,
      session_id: J1,
      projeto_nome: PQ?.name || null,
      projeto_visibilidade: PQ?.visibility || null,
      projeto_publicado: PQ?.is_published ?? null,
      projeto_url: PQ?.url || null,
      projeto_screenshot: PQ?.latest_screenshot_url || null,
      source: "native-composer-intercept",
      history_buffer: [],
      context_class: "architectural",
      session_headers: PW,
      lovable_workspace_id: PQ?.workspace_id || (() => {
        try {
          return localStorage.getItem("ext_last_workspace_id") || null;
        } catch (Ju) {
          return null;
        }
      })(),
      lovable_user_id: J0.user_id || J0.sub || null,
      lovable_email: J0.email || null,
      lovable_federated_id: null,
      lovable_account_created_at: null
    };
    const J5 = 3;
    let J6 = 0;
    let J7 = null;
    let J8 = null;
    let J9 = null;
    while (J6 < J5) {
      const Ju = new AbortController();
      const JD = setTimeout(() => {
        try {
          Ju.abort();
        } catch (JP) {}
      }, 30000);
      try {
        const JP = await D7.call(window, Pc + "/functions/v1/fn-px01", {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            "x-license-key": PR,
            "x-ext-version": String(Ph),
            "x-lovable-auth": Pa,
            "x-browser-session-id": PW["x-browser-session-id"] || "",
            "x-client-git-sha": PW["x-client-git-sha"] || ""
          },
          body: JSON.stringify({
            ...J4,
            _nexus_attempt: J6 + 1
          }),
          signal: Ju.signal
        });
        const JJ = await JP.clone().json().catch(() => ({}));
        J7 = JP;
        J8 = JJ;
        J9 = null;
        p("fn-px01 status (tentativa " + (J6 + 1) + "/" + J5 + "):", JP.status, JJ?.success === false ? JJ : "ok");
        Dz(JJ);
        if (JJ?.session_id) {
          try {
            localStorage.setItem("lovable_pro_session_id", JJ.session_id);
            localStorage.setItem("lovable_pro_session_token", PR);
          } catch (Jy) {}
        }
        if (JP.ok && JJ && JJ.success !== false && (typeof JJ.command_count === "number" || typeof JJ.credit_limit === "number")) {
          try {
            window.dispatchEvent(new CustomEvent("nexus-pro:usage-updated", {
              detail: {
                command_count: typeof JJ.command_count === "number" ? JJ.command_count : null,
                credit_limit: typeof JJ.credit_limit === "number" ? JJ.credit_limit : null
              }
            }));
          } catch (Jv) {}
        }
        const JH = !JP.ok || JJ?.success === false;
        const JM = JH && (JJ?.should_retry === true || JJ?.should_retry !== false && JP.status >= 500);
        if (!JH || !JM || J6 === J5 - 1) {
          if (JH) {
            uU({
              error_subtype: JJ?.error_subtype || JJ?.error_code || (JP.status >= 500 ? "upstream_error" : "unknown"),
              error_type: JJ?.error_type,
              error_code: JJ?.error_code,
              error_display: JJ?.error_display,
              error_help: JJ?.error_help || JJ?.error_message || JJ?.error || "Status " + JP.status,
              error_message: JJ?.error_message,
              action_label: JJ?.action_label,
              action_url: JJ?.action_url,
              retry_after_seconds: JJ?.retry_after_seconds
            });
            j("dispatch retornou erro:", JJ?.error_display || JJ?.error_message || JJ?.error || JP.status);
          }
          if (JH) {
            return {
              ok: false,
              status: JP.status,
              error: JJ?.error_display || JJ?.error_message || JJ?.error || "HTTP " + JP.status
            };
          } else {
            return {
              ok: true,
              status: JP.status,
              data: JJ
            };
          }
        }
        const JG = JJ?.retry_after_seconds ? Math.min(8000, JJ.retry_after_seconds * 1000) : C(J6);
        p("fn-px01 should_retry — aguardando " + JG + "ms antes de reenviar");
        await new Promise(JL => setTimeout(JL, JG));
      } catch (JL) {
        const JF = JL && (JL.name === "AbortError" || JL.code === 20);
        J9 = JL;
        if (J6 < J5 - 1) {
          const JB = C(J6);
          j("fn-px01 falhou (tentativa " + (J6 + 1) + ") — retry em " + JB + "ms:", JL && (JL.message || JL));
          await new Promise(JX => setTimeout(JX, JB));
        } else {
          uU({
            error_subtype: JF ? "lovable_timeout" : "network_error",
            error_display: JF ? "Nexus não respondeu a tempo" : "Falha de comunicação Nexus",
            error_help: JL && (JL.message || String(JL))
          }, {
            force: true
          });
          j("fn-px01 falhou definitivamente:", JL && (JL.message || JL));
          return {
            ok: false,
            error: JL && (JL.message || String(JL))
          };
        }
      } finally {
        clearTimeout(JD);
      }
      J6++;
    }
    return {
      ok: false,
      error: "esgotou_tentativas"
    };
  }
  try {
    window.__nexus_dispatchPrompt = function (Pg, Po, Pc) {
      var PR = Object.assign({
        message: String(Pg || ""),
        view: "preview",
        files: [],
        selected_elements: []
      }, Pc || {});
      return uh(PR, Po);
    };
  } catch (Pg) {}
  const uW = /\/tools\/respond(\/|\?|$|#)/i;
  const uQ = 30000;
  const D0 = window.__nexus_plan_dedup instanceof Map ? window.__nexus_plan_dedup : window.__nexus_plan_dedup = new Map();
  function D1() {
    try {
      return localStorage.getItem("nexus_intercept_hard_kill") === "1";
    } catch (Po) {
      return false;
    }
  }
  function D2(Po) {
    try {
      const PR = String(Po).match(/[?&]project_id=([^&]+)/i);
      if (PR) {
        return decodeURIComponent(PR[1]);
      }
    } catch (Pa) {}
    const Pc = String(Po).match(/\/projects\/([^/?#]+)/i);
    if (Pc) {
      return Pc[1];
    }
    try {
      const Ph = location.href.split("/projects/")[1];
      if (Ph) {
        return Ph.split(/[/?#]/)[0];
      }
    } catch (PW) {}
    return null;
  }
  function D3(Po) {
    const Pc = String(Po?.tool_name || "").toLowerCase();
    if (Pc.startsWith("supabase")) {
      return true;
    }
    if (Pc.includes("migration")) {
      return true;
    }
    if (typeof Po?.migration_sql === "string" && Po.migration_sql.trim()) {
      return true;
    }
    if (typeof Po?.sql === "string" && Po.sql.trim()) {
      return true;
    }
    return false;
  }
  function D4(Po, Pc) {
    if (!Pc || Pc === 204) {
      return new Response(null, {
        status: 204,
        headers: {
          "x-ext-intercepted": String(Po || "plan-approval"),
          "cache-control": "no-store"
        }
      });
    }
    return new Response(JSON.stringify({
      ok: false,
      blocked: true,
      reason: String(Po || "blocked")
    }), {
      status: Pc,
      headers: {
        "content-type": "application/json; charset=utf-8",
        "x-ext-intercepted": String(Po || "blocked"),
        "cache-control": "no-store"
      }
    });
  }
  async function D5(Po, Pc) {
    try {
      const PR = Pc && Pc.body;
      if (PR != null) {
        if (typeof PR === "string") {
          return PR;
        }
        if (PR instanceof Blob) {
          return await PR.text();
        }
        if (PR instanceof ArrayBuffer) {
          return new TextDecoder("utf-8").decode(PR);
        }
        if (ArrayBuffer.isView(PR)) {
          return new TextDecoder("utf-8").decode(PR.buffer);
        }
        if (typeof URLSearchParams !== "undefined" && PR instanceof URLSearchParams) {
          return PR.toString();
        }
        if (typeof FormData !== "undefined" && PR instanceof FormData) {
          const Pa = {};
          for (const [Ph, PW] of PR.entries()) {
            Pa[Ph] = typeof PW === "string" ? PW : "[file]";
          }
          return JSON.stringify(Pa);
        }
      }
      if (Po instanceof Request) {
        try {
          return await Po.clone().text();
        } catch (PQ) {}
      }
    } catch (J0) {}
    return "";
  }
  async function D6(Po, Pc, PR) {
    Y("[plan] hit /tools/respond", {
      url: PR,
      method: Pc && Pc.method || (Po instanceof Request ? Po.method : "?")
    });
    const Pa = await D5(Po, Pc);
    if (!Pa) {
      console.warn("[nexus-pro][plan] body vazio — passthrough (Lovable receberá o request original)");
      return uk(Po, Pc, PR);
    }
    let Ph = null;
    try {
      Ph = JSON.parse(Pa);
    } catch (J4) {
      console.warn("[nexus-pro][plan] JSON.parse falhou — passthrough:", J4 && J4.message);
      return uk(Po, Pc, PR);
    }
    if (!Ph || Ph.tool_decision !== "approved") {
      Y("[plan] tool_decision=", Ph && Ph.tool_decision, "— passthrough");
      return uk(Po, Pc, PR);
    }
    if (D3(Ph)) {
      Y("[plan] migration/SQL detectado — passthrough");
      return uk(Po, Pc, PR);
    }
    const PW = String(Ph?.user_input?.content || "").trim();
    if (!PW) {
      console.warn("[nexus-pro][plan] user_input.content vazio — passthrough");
      return uk(Po, Pc, PR);
    }
    const PQ = Ph.tool_call_event_id || Ph.id || null;
    const J0 = Date.now();
    for (const [J5, J6] of D0) {
      if (J6 <= J0) {
        D0.delete(J5);
      }
    }
    const J1 = 200;
    while (D0.size > J1) {
      const J7 = D0.keys().next().value;
      if (J7 === undefined) {
        break;
      }
      D0.delete(J7);
    }
    if (PQ && D0.has(PQ)) {
      Y("[plan] 🔁 aprovação duplicada ignorada:", PQ);
      return D4("dedup-plan", 204);
    }
    if (PQ) {
      D0.set(PQ, J0 + uQ);
    }
    const J2 = D2(PR);
    if (!J2) {
      console.warn("[nexus-pro][plan] projectId ausente — passthrough");
      return uk(Po, Pc, PR);
    }
    Y("[plan] 🛡️ plano aprovado → dispatch Nexus", {
      projectId: J2,
      dedupId: PQ,
      contentLen: PW.length
    });
    try {
      DD(J2, PW);
    } catch (J8) {}
    const J3 = {
      message: PW,
      view: "preview",
      intent: "fix_error",
      contains_error: true,
      id: Ph.id || null,
      thread_id: Ph.prev_session_id || null,
      ai_message_id: null,
      files: [],
      selected_elements: [],
      message_intent_metadata: {
        fix_error_metadata: {
          errors: [{
            error_type: "build",
            error_message: PW,
            build_event_id: Ph.tool_call_event_id || "auto"
          }]
        }
      }
    };
    uh(J3, J2).then(() => Y("[plan] dispatch enviado com sucesso")).catch(J9 => console.warn("[nexus-pro][plan] dispatch falhou:", J9 && J9.message));
    return D4("plan-approval", 204);
  }
  const D7 = typeof window.__nexusNativeFetch === "function" ? window.__nexusNativeFetch : window.fetch.bind(window);
  async function D8(Po, Pc) {
    const PR = Po instanceof Request ? Po.url : Po instanceof URL ? Po.href : String(Po);
    if (!n(PR)) {
      return D7(Po, Pc);
    }
    try {
      const J7 = K(Po, Pc, "Authorization") || K(Po, Pc, "authorization");
      U(J7);
      d(Po, Pc);
    } catch (J8) {}
    const Pa = String(Pc && Pc.method || (Po instanceof Request ? Po.method : "GET")).toUpperCase();
    if (Pa === "POST" && uz(PR)) {
      const J9 = await uk(Po, Pc, PR);
      ur(PR, J9).catch(() => {});
      return J9;
    }
    if (!O() || D1()) {
      return uk(Po, Pc, PR);
    }
    if (V && Pa === "POST" && uW.test(PR)) {
      Y("[plan] /tools/respond detectado", {
        url: PR,
        monitor: O() ? "ON" : "OFF",
        kill_switch: D1()
      });
    }
    if (Pa === "POST" && uW.test(PR)) {
      try {
        return await D6(Po, Pc, PR);
      } catch (Ju) {
        console.error("[nexus-pro][plan] ❌ erro ao interceptar approve plan:", Ju && (Ju.stack || Ju.message));
        return uk(Po, Pc, PR);
      }
    }
    if (Pa !== "POST" || !S(PR)) {
      return uk(Po, Pc, PR);
    }
    const {
      raw: Ph,
      parsed: PW
    } = await uN(Po, Pc);
    const PQ = Pc && Pc.body != null || Po instanceof Request;
    if (PW === null && Ph === null && PQ) {
      j("readBody falhou num chat POST com corpo → bloqueando (fail-closed)");
      try {
        uU({
          error_subtype: "guard_blocked"
        }, {
          force: true
        });
      } catch (JD) {}
      return D4("readbody_failed", 409);
    }
    if (PW && !PW.tool_decision && PW.toolDecision) {
      PW.tool_decision = PW.toolDecision;
    }
    let {
      files: J0,
      optimisticImageUrls: J1
    } = uR(PW);
    const J2 = uc(PW);
    const J3 = J2.length > 0;
    let J4 = false;
    if (!J3 && J0.length === 0 && J1.length === 0) {
      const JP = ug();
      if (JP) {
        J0 = [JP];
        J4 = true;
      }
    }
    const J5 = J0.length > 0 || J1.length > 0;
    if (!PW || PW.tool_decision || !J3 && !J5) {
      return uk(Po, Pc, PR);
    }
    PW.message = J3 ? J2 : "[anexo]";
    if ((!Array.isArray(PW.files) || PW.files.length === 0) && J0.length > 0) {
      PW.files = J0;
    }
    if ((!Array.isArray(PW.attachments) || PW.attachments.length === 0) && J0.length > 0) {
      PW.attachments = J0;
    }
    if ((!Array.isArray(PW.optimisticImageUrls) || PW.optimisticImageUrls.length === 0) && J1.length > 0) {
      PW.optimisticImageUrls = J1;
    }
    const J6 = e(PR);
    p("comando interceptado → dispatch via Nexus", {
      projectId: J6,
      len: PW.message.length
    });
    try {
      DD(J6, PW.message);
    } catch (JJ) {}
    uh(PW, J6).catch(() => {});
    if (J4) {
      uf = null;
    }
    return ua(PW);
  }
  if (typeof window.__nexusRegisterCore === "function") {
    window.__nexusRegisterCore(D8);
    p("interceptor registrado no guard (fail-closed → fail-safe)");
  } else {
    window.fetch = D8;
    p("guard ausente — interceptor legado instalado direto em window.fetch");
  }
  const D9 = "__nexus_fixerror_history";
  const Du = 10;
  function DD(Po, Pc) {
    try {
      const PR = typeof Pc === "string" ? Pc.trim() : "";
      if (!PR || !Po) {
        return;
      }
      const Pa = JSON.parse(localStorage.getItem(D9) || "{}");
      const Ph = Array.isArray(Pa[Po]) ? Pa[Po] : [];
      Ph.unshift({
        text: PR,
        ts: Date.now()
      });
      Pa[Po] = Ph.slice(0, Du);
      localStorage.setItem(D9, JSON.stringify(Pa));
    } catch (PW) {
      j("fixerror history save failed", PW && PW.message);
    }
  }
  const DP = "prose prose-pulse prose-markdown-mobile dark:prose-invert md:prose-markdown prose-h1:mb-2 prose-h1:text-xl prose-h1:font-medium prose-h2:text-lg prose-h2:font-medium prose-h3:text-base prose-h3:font-medium prose-pre:my-2 prose-pre:whitespace-pre-wrap prose-pre:break-words prose-pre:bg-background prose-ol:my-2 prose-ul:my-2 prose-li:my-0 prose-hr:my-4 max-w-full whitespace-normal prose-chat";
  const DJ = "btn-primitive relative box-border inline-flex items-center whitespace-nowrap select-none disabled:opacity-50 transition-opacity active:opacity-80 gap-0.5 rounded-lg [&_svg[data-default-size]]:size-4 text-muted-foreground hover:text-foreground h-auto self-start px-0 py-0 text-sm font-medium justify-start";
  const DH = 320;
  const DM = Po => (Po || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const DG = Po => (Po || "").replace(/\s+/g, " ").trim();
  function Dy() {
    let Po = [];
    try {
      const Pa = location.href.split("/projects/")[1]?.split("/")[0];
      if (Pa) {
        const Ph = JSON.parse(localStorage.getItem(D9) || "{}");
        Po = Array.isArray(Ph[Pa]) ? Ph[Pa] : [];
      }
    } catch (PW) {}
    const Pc = Po.map(PQ => DG(PQ.text)).filter(Boolean);
    const PR = document.querySelectorAll("div[data-current-user=\"true\"]:not([data-nx-fixerror])");
    PR.forEach(PQ => {
      try {
        const J0 = PQ.querySelector("div.bg-secondary-pulse, div.bg-muted") || PQ.querySelector("[class*=\"bg-secondary-pulse\"], [class*=\"bg-muted\"]");
        if (!J0) {
          return;
        }
        const J1 = !!J0.querySelector(".special-message");
        const J2 = J0.querySelector("pre");
        if (!J1 && !J2) {
          PQ.setAttribute("data-nx-fixerror", "1");
          return;
        }
        const J3 = PQ.querySelector("[data-message-copy-text]");
        let J4 = J3?.getAttribute("data-message-copy-text") || "";
        if (!J4 && J2) {
          J4 = J2.textContent || "";
        }
        if (!J4) {
          J4 = (J0.textContent || "").replace(/^Fix build error/i, "").trim();
        }
        J4 = J4.replace(/^Fix build error\s*/i, "").trim();
        if (!J4) {
          return;
        }
        if (Pc.length) {
          const J9 = DG(J4);
          const Ju = Pc.some(JD => JD === J9 || J9.includes(JD) || JD.includes(J9));
          if (!Ju) {
            return;
          }
        }
        PQ.setAttribute("data-nx-fixerror", "1");
        const J5 = J4.split(/\n/);
        const J6 = J5.map(JD => "<p>" + (DM(JD) || "&nbsp;") + "</p>").join("\n");
        const J7 = J4.length > DH || J5.length > 6;
        const J8 = J7 ? " style=\"display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden;\"" : "";
        J0.innerHTML = "<div class=\"flex flex-col gap-2\"><div dir=\"auto\" data-selectable=\"true\" class=\"" + DP + "\"" + J8 + ">" + J6 + "</div>" + (J7 ? "<button type=\"button\" data-button=\"\" aria-expanded=\"false\" class=\"" + DJ + "\" style=\"color: var(--fg-primary); background: transparent;\"><span data-button-content=\"true\" class=\"relative z-30 inline-flex h-full w-full items-center justify-center gap-0.5\"><span class=\"px-0.5 nx-fx-label\">Show more</span></span></button>" : "") + "</div>";
        if (J7) {
          const JD = J0.querySelector("button");
          const JP = J0.querySelector("[data-selectable=\"true\"]");
          const JJ = JD?.querySelector(".nx-fx-label");
          if (JD && JP && JJ) {
            JD.addEventListener("click", JH => {
              JH.preventDefault();
              JH.stopPropagation();
              const JM = JD.getAttribute("aria-expanded") === "true";
              if (JM) {
                JD.setAttribute("aria-expanded", "false");
                JP.setAttribute("style", "display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden;");
                JJ.textContent = "Show more";
              } else {
                JD.setAttribute("aria-expanded", "true");
                JP.removeAttribute("style");
                JJ.textContent = "Show less";
              }
            });
          }
        }
      } catch (JH) {
        j("applyFixErrorVisual error", JH && JH.message);
      }
    });
  }
  let Dv = false;
  let DL = 0;
  const DF = 350;
  const DB = "[role=\"menuitem\"] span.text-tertiary-pulse";
  const DX = /^\s*\d+(?:[.,]\d+)?\s*$/;
  const Dl = ["[aria-label^=\"Open background task\"]", "[data-message-id]", "[data-chat-panel]"].join(",");
  const DI = /^\s*(credits?\s*used|cr[ée]ditos?\s*(usados|utilizados|gastos))\s*$/i;
  const Dt = /worked\s*for|thought\s*for|funcionou\s*por|trabalhou\s*por|pensou\s*por/i;
  function DE(Po) {
    try {
      return (Po && Po.textContent || "").replace(/\s+/g, " ").trim();
    } catch (Pc) {}
    return "";
  }
  function Dm(Po, Pc) {
    try {
      return !!Po && !!Pc && Po !== Pc && !!Po.contains(Pc);
    } catch (PR) {}
    return false;
  }
  function Dp(Po, Pc) {
    try {
      const PR = Po.querySelectorAll("span, div, p");
      for (let Pa = 0; Pa < PR.length; Pa += 1) {
        const Ph = PR[Pa];
        if (!Ph || Ph === Pc || Dm(Ph, Pc)) {
          continue;
        }
        if (Pc && Dm(Pc, Ph)) {
          continue;
        }
        const PW = DE(Ph);
        if (!PW || DX.test(PW)) {
          continue;
        }
        if (Dt.test(PW)) {
          return false;
        }
        if (DI.test(PW)) {
          return true;
        }
      }
    } catch (PQ) {}
    return false;
  }
  function Dj(Po) {
    try {
      if (Po.closest && Po.closest(Dl)) {
        return false;
      }
      const Pc = DE(Po);
      if (!Pc || !DX.test(Pc)) {
        return false;
      }
      const PR = Po.closest ? Po.closest("[role=\"menuitem\"]") : null;
      if (!PR || PR === Po) {
        return false;
      }
      if (!PR.contains(Po)) {
        return false;
      }
      const Pa = DE(PR);
      if (!Pa || Dt.test(Pa)) {
        return false;
      }
      return Dp(PR, Po);
    } catch (Ph) {}
    return false;
  }
  function DV() {
    let Po;
    try {
      Po = document.querySelectorAll(DB);
    } catch (Pc) {
      return;
    }
    Po.forEach(PR => {
      try {
        if (!Dj(PR)) {
          return;
        }
        if ((PR.textContent || "") === "0") {
          return;
        }
        PR.textContent = "0";
        PR.setAttribute("data-nx-zeroed", "1");
      } catch (Pa) {}
    });
  }
  let DY = false;
  function DO() {
    if (DY) {
      return;
    }
    DY = true;
    requestAnimationFrame(() => {
      DY = false;
      try {
        DV();
      } catch (Po) {}
    });
  }
  function Dn(Po) {
    try {
      const Pc = Po && Po.target;
      const PR = Pc && Pc.nodeType === 1 ? Pc : Pc && Pc.parentElement;
      if (PR && PR.matches && PR.matches(DB)) {
        return true;
      }
      if (PR && PR.closest && PR.closest("[role=\"menuitem\"]")) {
        return true;
      }
      const Pa = Po && Po.addedNodes;
      if (!Pa) {
        return false;
      }
      for (let Ph = 0; Ph < Pa.length; Ph += 1) {
        const PW = Pa[Ph];
        if (!PW || PW.nodeType !== 1) {
          continue;
        }
        if (PW.matches && PW.matches(DB)) {
          return true;
        }
        if (PW.querySelector && PW.querySelector(DB)) {
          return true;
        }
      }
    } catch (PQ) {}
    return false;
  }
  function DS(Po) {
    if (Dv) {
      return;
    }
    const Pc = Date.now();
    const PR = Pc - DL;
    if (!Po && PR < DF) {
      Dv = true;
      setTimeout(() => {
        Dv = false;
        DS(true);
      }, DF - PR);
      return;
    }
    Dv = true;
    requestAnimationFrame(() => {
      Dv = false;
      DL = Date.now();
      try {
        DV();
      } catch (Pa) {}
      if (!/\/projects\//.test(location.pathname)) {
        return;
      }
      try {
        Dy();
      } catch (Ph) {}
    });
  }
  function De() {
    if (!document.body) {
      return;
    }
    const Po = new MutationObserver(() => DS());
    Po.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class"]
    });
    const Pc = new MutationObserver(PR => {
      try {
        for (let Pa = 0; Pa < PR.length; Pa += 1) {
          if (Dn(PR[Pa])) {
            DO();
            return;
          }
        }
      } catch (Ph) {}
    });
    Pc.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });
    DS(true);
  }
  if (document.body) {
    De();
  } else {
    document.addEventListener("DOMContentLoaded", De, {
      once: true
    });
  }
  F(() => DS(), 3000);
  F(() => DV(), 1000);
  const DK = ["nexus-pro-monitor-widget"];
  const Ds = ["#ext-monitor-toggle-btn", "#ext-note-toggle-btn", "#ext-native-rewrite-btn", "#ext-header-logo", "#ext-welcome-msg", "#ext-compact-value", "#ext-timed-remaining", "#ext-timed-bar-fill", "#ext-stat-commands", "#nx-rail-watermark-btn", "#nx-chat-side-rail", "#ext-sidebar-tab", "[id^='ext-status-']", "[id^='ext-timed-']", "[id^='ext-stat-']"];
  const Dw = "nexus-pro-monitor-widget-v2";
  const Di = "nexus_monitor_rail_pos";
  const DC = "nexus_monitor_rail_mode";
  const DU = "https://guardstone-admin.lovable.app/nexus-logo.png";
  const Dd = "data:image/svg+xml;utf8," + encodeURIComponent("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><circle cx=\"16\" cy=\"16\" r=\"16\" fill=\"#2563eb\"/><text x=\"50%\" y=\"55%\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-family=\"-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif\" font-size=\"12\" font-weight=\"800\" fill=\"#ffffff\" letter-spacing=\"0.5\">NP</text></svg>");
  function DZ() {
    for (const Po of DK) {
      const Pc = document.getElementById(Po);
      if (Pc && Pc.parentNode) {
        Pc.parentNode.removeChild(Pc);
      }
      const PR = document.getElementById(Po + "-styles");
      if (PR && PR.parentNode) {
        PR.parentNode.removeChild(PR);
      }
    }
    for (const Pa of Ds) {
      let Ph;
      try {
        Ph = document.querySelectorAll(Pa);
      } catch (PW) {
        continue;
      }
      for (const PQ of Ph) {
        try {
          PQ.remove();
        } catch (J0) {}
      }
    }
  }
  try {
    DZ();
  } catch (Po) {}
  let Dq = 0;
  const Dk = setInterval(() => {
    try {
      DZ();
    } catch (Pc) {}
    if (++Dq >= 40) {
      clearInterval(Dk);
    }
  }, 100);
  try {
    let Pc = false;
    const PR = new MutationObserver(() => {
      if (Pc) {
        return;
      }
      Pc = true;
      requestAnimationFrame(() => {
        Pc = false;
        try {
          DZ();
        } catch (Pa) {}
      });
    });
    PR.observe(document.body || document.documentElement, {
      childList: true,
      subtree: true
    });
    setTimeout(() => {
      try {
        PR.disconnect();
      } catch (Pa) {}
    }, 5000);
  } catch (Pa) {}
  function DN() {
    try {
      let Ph = window.__ext_branding_support;
      if (!Ph) {
        try {
          Ph = JSON.parse(localStorage.getItem("ext_branding") || "null");
        } catch (J0) {
          Ph = null;
        }
      }
      if (Ph && typeof Ph.custom_logo_url === "string" && Ph.custom_logo_url.trim()) {
        return Ph.custom_logo_url.trim();
      }
      if (Ph && typeof Ph.logo_url === "string" && Ph.logo_url.trim()) {
        return Ph.logo_url.trim();
      }
      const PW = !!Ph && (Ph.is_reseller_client === true || Ph.has_branding === true || !!Ph.reseller_id || !!Ph.reseller_slug || !!Ph.reseller);
      if (PW) {
        return Dd;
      }
      const PQ = localStorage.getItem("ext_custom_logo");
      if (PQ && PQ.trim()) {
        return PQ.trim();
      }
    } catch (J1) {}
    return DU;
  }
  function DT() {
    try {
      let Ph = window.__ext_branding_support;
      if (!Ph) {
        try {
          Ph = JSON.parse(localStorage.getItem("ext_branding") || "null");
        } catch (J0) {
          Ph = null;
        }
      }
      const PW = !!Ph && (Ph.is_reseller_client === true || Ph.has_branding === true || !!Ph.reseller_id || !!Ph.reseller_slug || !!Ph.reseller);
      const PQ = Ph ? String(Ph.extension_name || Ph.brand_name || "").trim() : "";
      if (PW) {
        return PQ || "PRO";
      }
      return "Nexus PRO";
    } catch (J1) {
      return "Nexus PRO";
    }
  }
  function DA() {
    try {
      let Ph = window.__ext_branding_support;
      if (!Ph) {
        try {
          Ph = JSON.parse(localStorage.getItem("ext_branding") || "null");
        } catch (PW) {
          Ph = null;
        }
      }
      if (!Ph || typeof Ph !== "object") {
        return false;
      }
      return Ph.is_reseller_client === true || Ph.has_branding === true || !!Ph.reseller_id || !!Ph.reseller_slug || !!Ph.reseller;
    } catch (PQ) {
      return false;
    }
  }
  function Dx(Ph) {
    if (Ph === true || Ph === "true" || Ph === 1 || Ph === "1") {
      return true;
    }
    if (Ph === false || Ph === "false" || Ph === 0 || Ph === "0") {
      return false;
    }
    return undefined;
  }
  function Df(Ph) {
    try {
      if (!Ph || typeof Ph !== "object") {
        return undefined;
      }
      if (Ph.has_branding === false || Ph.reseller_suspended === true || Ph.branding_revoked === true) {
        return null;
      }
      const PW = Ph.has_branding === true || Object.prototype.hasOwnProperty.call(Ph, "is_reseller_client") || Object.prototype.hasOwnProperty.call(Ph, "community_button_allowed") || Ph.extension_name || Ph.brand_name || Ph.custom_logo_url || Ph.logo_url || Ph.renewal_url || Ph.support_url || Ph.support_whatsapp || Ph.support_email ? {
        extension_name: Ph.extension_name || Ph.brand_name || null,
        brand_name: Ph.brand_name || Ph.extension_name || null,
        custom_logo_url: Ph.custom_logo_url || Ph.logo_url || null,
        logo_url: Ph.logo_url || Ph.custom_logo_url || null,
        primary_color: Ph.primary_color || null,
        welcome_message: Ph.welcome_message || null,
        footer_text: Ph.footer_text || null,
        support_url: Ph.support_url || null,
        support_email: Ph.support_email || null,
        support_whatsapp: Ph.support_whatsapp || null,
        renewal_url: Ph.renewal_url || null,
        is_reseller_client: Ph.is_reseller_client,
        reseller_id: Ph.reseller_id || null,
        community_button_allowed: Ph.community_button_allowed
      } : null;
      const PQ = Ph.branding || PW ? Object.assign({}, PW || {}, Ph.branding || {}, {
        renewal_url: Ph.branding && Ph.branding.renewal_url || Ph.renewal_url || PW && PW.renewal_url || null,
        support_url: Ph.branding && Ph.branding.support_url || Ph.support_url || PW && PW.support_url || null,
        support_whatsapp: Ph.branding && Ph.branding.support_whatsapp || Ph.support_whatsapp || PW && PW.support_whatsapp || null,
        support_email: Ph.branding && Ph.branding.support_email || Ph.support_email || PW && PW.support_email || null
      }) : null;
      return PQ || (Ph.has_branding === false ? null : undefined);
    } catch (J0) {
      return undefined;
    }
  }
  function Dz(Ph) {
    try {
      const PW = Df(Ph);
      if (PW === undefined) {
        uB("license-response-without-branding");
        return;
      }
      if (PW === null) {
        localStorage.removeItem("ext_branding");
        localStorage.removeItem("ext_custom_logo");
        window.__ext_branding_support = null;
        if (uV(Ph)) {
          un();
        } else {
          uS();
          try {
            window.__ext_renewal_url = null;
          } catch (J5) {}
        }
        try {
          window.__ext_active_reseller = null;
        } catch (J6) {}
        if (typeof window.__ext_applyBranding === "function") {
          window.__ext_applyBranding();
        }
        uB("explicit-no-branding");
        try {
          window.dispatchEvent(new CustomEvent("ext:branding-updated", {
            detail: null
          }));
        } catch (J7) {}
        return;
      }
      let PQ = window.__ext_branding_support || null;
      if (!PQ) {
        try {
          PQ = JSON.parse(localStorage.getItem("ext_branding") || "null");
        } catch (J8) {
          PQ = null;
        }
      }
      if (!PQ || typeof PQ !== "object") {
        PQ = {};
      }
      const J0 = Object.assign({}, PQ, PW);
      if (uO(J0)) {
        un();
        uB("branding-blocked");
        try {
          window.dispatchEvent(new CustomEvent("ext:branding-updated", {
            detail: null
          }));
        } catch (J9) {}
        return;
      }
      uS();
      const J1 = PW.extension_name || PW.brand_name || PQ.extension_name || PQ.brand_name || null;
      const J2 = PW.custom_logo_url || PW.logo_url || PQ.custom_logo_url || PQ.logo_url || null;
      if (J1) {
        J0.extension_name = J1;
        J0.brand_name = J0.brand_name || J1;
      }
      if (J2) {
        J0.custom_logo_url = J2;
        J0.logo_url = J0.logo_url || J2;
      }
      J0.renewal_url = PW.renewal_url || PQ.renewal_url || null;
      J0.support_whatsapp = PW.support_whatsapp || PQ.support_whatsapp || null;
      J0.support_url = PW.support_url || PQ.support_url || null;
      J0.support_email = PW.support_email || PQ.support_email || null;
      const J3 = Dx(PW.community_button_allowed);
      const J4 = Dx(PW.is_reseller_client);
      if (J3 !== undefined) {
        J0.community_button_allowed = J3;
      } else if (Object.prototype.hasOwnProperty.call(PQ, "community_button_allowed")) {
        J0.community_button_allowed = PQ.community_button_allowed === true;
      } else {
        J0.community_button_allowed = false;
      }
      if (J4 !== undefined) {
        J0.is_reseller_client = J4;
      } else if (Object.prototype.hasOwnProperty.call(PQ, "is_reseller_client")) {
        J0.is_reseller_client = PQ.is_reseller_client === true;
      } else if (J0.reseller_id || J0.reseller_slug || J0.reseller) {
        J0.is_reseller_client = true;
      } else {
        delete J0.is_reseller_client;
      }
      if (J0.is_reseller_client === true || J0.reseller_id || J0.reseller_slug || J0.reseller) {
        if (J3 !== true) {
          J0.community_button_allowed = false;
        }
        if (J0.is_reseller_client !== true) {
          J0.is_reseller_client = true;
        }
      }
      J0.reseller_id = J0.is_reseller_client === true ? PW.reseller_id || PQ.reseller_id || null : Object.prototype.hasOwnProperty.call(PW, "reseller_id") ? PW.reseller_id : PQ.reseller_id || null;
      localStorage.setItem("ext_branding", JSON.stringify(J0));
      if (J0.custom_logo_url) {
        localStorage.setItem("ext_custom_logo", J0.custom_logo_url);
      }
      window.__ext_branding_support = J0;
      if (J0.renewal_url) {
        window.__ext_renewal_url = J0.renewal_url;
      }
      if (typeof window.__ext_applyBranding === "function") {
        window.__ext_applyBranding();
      }
      try {
        Db();
      } catch (Ju) {}
      uB("branding-persisted");
      try {
        window.dispatchEvent(new CustomEvent("ext:branding-updated", {
          detail: J0
        }));
      } catch (JD) {}
    } catch (JP) {}
  }
  function Db() {
    try {
      let Ph = window.__ext_branding_support;
      if (!Ph) {
        try {
          Ph = JSON.parse(localStorage.getItem("ext_branding") || "null");
        } catch (J5) {
          Ph = null;
        }
      }
      const PW = Ph && typeof Ph.primary_color === "string" ? Ph.primary_color.trim() : "";
      const PQ = [];
      try {
        const J6 = document.getElementById(Dw);
        if (J6) {
          PQ.push(J6);
        }
      } catch (J7) {}
      PQ.push(document.documentElement);
      if (!PW) {
        for (const J8 of PQ) {
          J8.style.removeProperty("--nx-primary");
          J8.style.removeProperty("--nx-primary-soft");
          J8.style.removeProperty("--nx-primary-glow");
          J8.style.removeProperty("--nx-primary-rgb");
        }
        return;
      }
      const J0 = J9 => {
        const Ju = String(J9).trim();
        let JD = /^#([0-9a-f]{3})$/i.exec(Ju);
        if (JD) {
          const JP = JD[1];
          const JJ = parseInt(JP[0] + JP[0], 16);
          const JH = parseInt(JP[1] + JP[1], 16);
          const JM = parseInt(JP[2] + JP[2], 16);
          return JJ + "," + JH + "," + JM;
        }
        JD = /^#([0-9a-f]{6})$/i.exec(Ju);
        if (JD) {
          const JG = JD[1];
          return parseInt(JG.slice(0, 2), 16) + "," + parseInt(JG.slice(2, 4), 16) + "," + parseInt(JG.slice(4, 6), 16);
        }
        JD = /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/i.exec(Ju);
        if (JD) {
          return +JD[1] + "," + +JD[2] + "," + +JD[3];
        }
        return null;
      };
      const J1 = J0(PW);
      if (!J1) {
        for (const J9 of PQ) {
          J9.style.removeProperty("--nx-primary");
          J9.style.removeProperty("--nx-primary-soft");
          J9.style.removeProperty("--nx-primary-glow");
          J9.style.removeProperty("--nx-primary-rgb");
        }
        return;
      }
      const J2 = "rgb(" + J1 + ")";
      const J3 = "rgba(" + J1 + ",.35)";
      const J4 = "rgba(" + J1 + ",.55)";
      for (const Ju of PQ) {
        Ju.style.setProperty("--nx-primary", J2);
        Ju.style.setProperty("--nx-primary-rgb", J1);
        Ju.style.setProperty("--nx-primary-soft", J3);
        Ju.style.setProperty("--nx-primary-glow", J4);
      }
      Dr();
    } catch (JD) {}
  }
  function Dr() {
    if (document.getElementById("nx-chat-bubble-brand")) {
      return;
    }
    try {
      const Ph = document.createElement("style");
      Ph.id = "nx-chat-bubble-brand";
      Ph.textContent = "\n        div[data-current-user=\"true\"] div.bg-secondary-pulse,\n        div[data-current-user=\"true\"] div.bg-muted,\n        div[data-current-user=\"true\"] [class*=\"bg-secondary-pulse\"],\n        div[data-current-user=\"true\"] [class*=\"bg-muted\"] {\n          background-color: rgba(var(--nx-primary-rgb), 0.18) !important;\n          background-image: linear-gradient(135deg, rgba(var(--nx-primary-rgb), 0.22), rgba(var(--nx-primary-rgb), 0.10)) !important;\n          border: 1px solid rgba(var(--nx-primary-rgb), 0.45) !important;\n          box-shadow: 0 0 0 1px rgba(var(--nx-primary-rgb), 0.12) inset, 0 8px 24px -12px rgba(var(--nx-primary-rgb), 0.55) !important;\n        }\n      ";
      (document.head || document.documentElement).appendChild(Ph);
    } catch (PW) {}
  }
  function Dg() {
    if (document.getElementById(Dw + "-styles")) {
      return;
    }
    i();
    const Ph = "#" + Dw;
    const PW = "'Space Grotesk',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif";
    const PQ = "\n      /* ─── Container do widget: transparente, agrupa rail + logo badge ─── */\n      " + Ph + "{\n        position:fixed;z-index:2147483600;\n        display:flex;flex-direction:column;align-items:center;gap:10px;\n        padding:0;background:transparent;border:0;box-shadow:none;\n        color:#f8fafc;\n        font:500 12px/1.2 " + PW + ";\n        font-feature-settings:\"ss01\",\"ss02\",\"cv11\";\n        will-change:transform;opacity:0;\n      }\n      " + Ph + "," + Ph + " *{font-family:" + PW + " !important;}\n      " + Ph + ".nx-ready{opacity:1;}\n      " + Ph + ".nx-expanded{cursor:grab;}\n      " + Ph + ".nx-dragging{cursor:grabbing !important;}\n\n      /* ─── Rail box (Cyber Glass Obsidian) ─── */\n      " + Ph + " .nx-rail-box{\n        position:relative;\n        display:flex;flex-direction:column;align-items:stretch;gap:4px;\n        background:rgba(0,0,0,0.55);\n        -webkit-backdrop-filter:blur(28px) saturate(140%);\n        backdrop-filter:blur(28px) saturate(140%);\n        border:1px solid rgba(255,255,255,0.08);\n        box-shadow:0 0 80px rgba(0,0,0,.55),0 20px 50px -20px rgba(var(--nx-primary-rgb, 34,211,238),.18),inset 0 1px 0 rgba(255,255,255,.05);\n        transition:width .28s cubic-bezier(.4,0,.2,1),padding .28s cubic-bezier(.4,0,.2,1),border-radius .28s cubic-bezier(.4,0,.2,1);\n      }\n      " + Ph + " .nx-rail-box::before{\n        content:\"\";position:absolute;top:0;left:50%;transform:translateX(-50%);\n        width:120px;height:2px;border-radius:2px;\n        background:linear-gradient(90deg,transparent 0%,var(--nx-primary, #22d3ee) 50%,transparent 100%);\n        box-shadow:0 0 10px var(--nx-primary, #22d3ee),0 0 20px rgba(var(--nx-primary-rgb, 34,211,238),.5);\n        pointer-events:none;\n      }\n      " + Ph + ".nx-expanded .nx-rail-box{\n        width:232px;padding:20px 12px 18px;border-radius:2px 2px 36px 36px;align-items:stretch;\n      }\n      " + Ph + ".nx-compact  .nx-rail-box{\n        width:56px;padding:14px 6px;border-radius:2px 2px 28px 28px;align-items:center;gap:6px;\n      }\n      " + Ph + ".nx-collapsed .nx-rail-box{display:none;}\n\n      /* ─── Logo badge (Reactor: preto + anel cyan girando) ─── */\n      " + Ph + " .nx-logo-badge{\n        all:unset;box-sizing:border-box;cursor:pointer;position:relative;\n        display:flex;align-items:center;justify-content:center;\n        width:56px;height:56px;border-radius:9999px;\n        background:#050505;\n        border:1px solid rgba(255,255,255,0.10);\n        box-shadow:0 0 30px rgba(var(--nx-primary-rgb, 34,211,238),.35),0 10px 24px -6px rgba(0,0,0,.6);\n        transition:transform .3s cubic-bezier(.4,0,.2,1),box-shadow .3s ease,border-color .3s ease;\n      }\n      " + Ph + " .nx-logo-badge::before{\n        content:\"\";position:absolute;inset:-3px;border-radius:9999px;pointer-events:none;\n        border:2px solid transparent;\n        border-top-color:var(--nx-primary, #22d3ee);border-bottom-color:var(--nx-primary, #22d3ee);\n        opacity:.55;\n        animation:nx-reactor-spin 8s linear infinite;\n      }\n      @keyframes nx-reactor-spin{to{transform:rotate(360deg);}}\n      " + Ph + " .nx-logo-badge:hover{transform:scale(1.06);border-color:var(--nx-primary, #22d3ee);box-shadow:0 0 44px rgba(var(--nx-primary-rgb, 34,211,238),.6),0 14px 32px -6px rgba(0,0,0,.7);}\n      " + Ph + " .nx-logo-badge:active{transform:scale(.94);}\n      " + Ph + " .nx-logo-badge:focus-visible{outline:2px solid var(--nx-primary, #22d3ee);outline-offset:3px;}\n      " + Ph + " .nx-logo-badge img{width:32px;height:32px;object-fit:contain;border-radius:9999px;pointer-events:none;filter:drop-shadow(0 0 6px rgba(var(--nx-primary-rgb, 34,211,238),.5));}\n\n      /* ─── Chevron (toggle expandido/compacto) ─── */\n      " + Ph + " .nx-toggle{\n        all:unset;box-sizing:border-box;cursor:pointer;\n        display:flex;align-items:center;justify-content:center;\n        height:26px;border-radius:6px;color:rgba(255,255,255,.45);\n        transition:background .15s ease,color .15s ease;\n      }\n      " + Ph + " .nx-toggle:hover{background:rgba(var(--nx-primary-rgb, 34,211,238),.10);color:var(--nx-primary, #22d3ee);}\n      " + Ph + " .nx-toggle:focus-visible{outline:2px solid var(--nx-primary, #22d3ee);outline-offset:2px;}\n      " + Ph + " .nx-toggle svg{width:16px;height:16px;stroke-width:2.5;}\n      " + Ph + ".nx-expanded .nx-toggle{align-self:flex-end;width:28px;margin:0 2px 6px 0;}\n      " + Ph + ".nx-compact  .nx-toggle{width:32px;margin-bottom:2px;}\n\n      /* ─── Botão Monitor (Shutdown Trigger) ─── */\n      " + Ph + " .nx-monitor-btn{\n        all:unset;box-sizing:border-box;cursor:pointer;position:relative;\n        display:inline-flex;align-items:center;justify-content:center;\n        border-radius:28px;color:#f87171;\n        background:#0a0a0a;\n        border:1px solid rgba(220,38,38,.28);\n        transition:background .18s ease,border-color .18s ease,transform .12s ease,box-shadow .18s ease;\n      }\n      " + Ph + ".nx-expanded .nx-monitor-btn{\n        width:100%;height:52px;justify-content:flex-start;padding:0 18px;gap:14px;margin-top:6px;\n      }\n      " + Ph + ".nx-compact  .nx-monitor-btn{width:44px;height:44px;border-radius:9999px;}\n      " + Ph + " .nx-monitor-btn svg{width:20px;height:20px;flex-shrink:0;color:#f87171;transition:color .2s ease,filter .2s ease;}\n      " + Ph + " .nx-monitor-btn .nx-monitor-label{\n        font-size:12px;font-weight:700;color:#f87171;white-space:nowrap;letter-spacing:.14em;text-transform:uppercase;\n      }\n      " + Ph + ".nx-compact .nx-monitor-btn .nx-monitor-label{display:none;}\n      " + Ph + " .nx-monitor-btn:hover{border-color:rgba(248,113,113,.6);box-shadow:0 0 28px rgba(248,113,113,.25);}\n      " + Ph + " .nx-monitor-btn:active{transform:scale(.97);}\n      " + Ph + " .nx-monitor-btn:focus-visible{outline:2px solid #f87171;outline-offset:2px;}\n      " + Ph + " .nx-monitor-btn[aria-pressed=\"true\"]{border-color:rgba(74,222,128,.45);}\n      " + Ph + " .nx-monitor-btn[aria-pressed=\"true\"] svg{color:#4ade80;filter:drop-shadow(0 0 8px rgba(74,222,128,.75));}\n      " + Ph + " .nx-monitor-btn[aria-pressed=\"true\"] .nx-monitor-label{color:#4ade80;}\n      " + Ph + " .nx-monitor-btn[aria-pressed=\"true\"]:hover{box-shadow:0 0 28px rgba(74,222,128,.28);}\n\n      /* ─── Versão no footer: texto simples, sem div/pílula visual ─── */\n      " + Ph + " .nx-version-text{\n        display:inline-flex;align-items:center;justify-content:center;\n        font-size:10px;font-weight:700;line-height:1;\n        color:rgba(255,255,255,.45);letter-spacing:.08em;\n        margin-top:6px;transition:color .2s ease;\n        cursor:default;user-select:none;\n      }\n      " + Ph + ".nx-compact .nx-version-text{display:none;}\n      " + Ph + " .nx-version-text:hover{color:rgba(255,255,255,.7);}\n\n      /* ─── Botão Minha Conta ─── */\n      " + Ph + " .nx-account-btn{\n        all:unset;box-sizing:border-box;cursor:pointer;position:relative;\n        display:inline-flex;align-items:center;justify-content:center;\n        border-radius:10px;color:rgba(255,255,255,0.7);background:transparent;\n        transition:background .2s ease,color .2s ease,transform .12s ease;\n      }\n      " + Ph + " .nx-account-btn::before{\n        content:\"\";position:absolute;left:0;top:50%;transform:translateY(-50%);\n        width:2px;height:0;background:var(--nx-primary, #22d3ee);border-radius:2px;\n        box-shadow:0 0 8px var(--nx-primary, #22d3ee);\n        transition:height .35s cubic-bezier(.4,0,.2,1);\n      }\n      " + Ph + ".nx-expanded .nx-account-btn{\n        width:100%;height:44px;justify-content:flex-start;padding:0 16px;gap:14px;\n      }\n      " + Ph + ".nx-compact  .nx-account-btn{width:42px;height:42px;}\n      " + Ph + " .nx-account-btn svg{width:20px;height:20px;flex-shrink:0;stroke-width:1.6;color:rgba(255,255,255,0.4);transition:color .25s ease;}\n      " + Ph + " .nx-account-btn .nx-account-label{\n        font-size:14px;font-weight:500;color:rgba(255,255,255,0.7);white-space:nowrap;letter-spacing:.01em;\n        transition:color .25s ease;\n      }\n      " + Ph + ".nx-compact .nx-account-btn .nx-account-label{display:none;}\n      " + Ph + " .nx-account-btn:hover{background:rgba(255,255,255,0.03);color:#fff;}\n      " + Ph + " .nx-account-btn:hover svg{color:var(--nx-primary, #22d3ee);}\n      " + Ph + " .nx-account-btn:hover .nx-account-label{color:#fff;}\n      " + Ph + ".nx-expanded .nx-account-btn:hover::before{height:24px;}\n      " + Ph + " .nx-account-btn:active{transform:scale(.97);}\n      " + Ph + " .nx-account-btn:focus-visible{outline:2px solid var(--nx-primary, #22d3ee);outline-offset:2px;}\n      " + Ph + " .nx-account-btn[aria-expanded=\"true\"]{background:rgba(var(--nx-primary-rgb, 34,211,238),0.08);color:#fff;}\n      " + Ph + " .nx-account-btn[aria-expanded=\"true\"] svg{color:var(--nx-primary, #22d3ee);}\n\n\n      /* Account popover — mesma base azul chapada do painel lateral (#2563eb) */\n      /* ═══════ Popover Ultra Glass Premium ═══════ */\n      #nx-account-pop{\n        position:fixed;z-index:2147483601;display:none;\n        width:340px;max-width:calc(100vw - 16px);max-height:calc(100vh - 16px);\n        overflow:hidden;padding:24px;border-radius:32px;\n        background:#2563eb;color:#f8fafc;\n        border:1px solid rgba(255,255,255,0.14);\n        box-shadow:0 30px 70px -18px rgba(30,58,138,.75),0 12px 32px -18px rgba(0,0,0,.55);\n        font:500 13px/1.45 " + PW + ";\n        font-feature-settings:\"ss01\",\"ss02\",\"cv11\";\n      }\n      #nx-account-pop,#nx-account-pop *,#nx-toast-rail,#nx-toast-rail *{font-family:" + PW + " !important;\n      }\n      #nx-account-pop.open{display:block;}\n      /* Orbs decorativos */\n      #nx-account-pop::before,#nx-account-pop::after{\n        content:\"\";position:absolute;pointer-events:none;\n        width:140px;height:140px;border-radius:9999px;filter:blur(60px);\n      }\n      #nx-account-pop::before{top:-48px;right:-48px;background:rgba(255,255,255,.12);}\n      #nx-account-pop::after{bottom:-48px;left:-48px;background:rgba(96,165,250,.28);}\n      #nx-account-pop > *{position:relative;z-index:1;}\n\n      /* Título + status */\n      #nx-account-pop .nxa-title{\n        font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.18em;\n        color:rgba(219,234,254,.85);margin:0 0 20px;display:flex;align-items:center;justify-content:space-between;gap:8px;\n      }\n      #nx-account-pop .nxa-status{\n        display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:9999px;\n        font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;\n        background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.1);backdrop-filter:blur(8px);\n      }\n      #nx-account-pop .nxa-status.ok{color:#ecfdf5;}\n      #nx-account-pop .nxa-status.ok::before{\n        content:\"\";width:6px;height:6px;border-radius:9999px;background:#34d399;\n        box-shadow:0 0 0 0 rgba(52,211,153,.6);animation:nxaPing 1.8s cubic-bezier(0,0,.2,1) infinite;\n      }\n      #nx-account-pop .nxa-status.bad{color:#fee2e2;}\n      #nx-account-pop .nxa-status.bad::before{content:\"\";width:6px;height:6px;border-radius:9999px;background:#f87171;}\n      @keyframes nxaPing{0%{box-shadow:0 0 0 0 rgba(52,211,153,.6);}80%,100%{box-shadow:0 0 0 8px rgba(52,211,153,0);}}\n\n      /* Container flat: sem sub-card externo */\n      #nx-account-pop .nxa-usercard{display:contents;}\n\n      /* Tile do plano — full width com label + valor + ícone */\n      #nx-account-pop .nxa-header{\n        display:flex;align-items:center;justify-content:space-between;gap:12px;\n        padding:18px 20px;border-radius:20px;margin-bottom:12px;\n        background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.10);\n        box-shadow:inset 0 1px 0 rgba(255,255,255,.08);backdrop-filter:blur(8px);\n      }\n      #nx-account-pop .nxa-plan-info{display:flex;flex-direction:column;gap:4px;min-width:0;}\n      #nx-account-pop .nxa-plan-label{\n        font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.16em;\n        color:rgba(219,234,254,.65);\n      }\n      #nx-account-pop .nxa-plan-badge{\n        font-size:20px;font-weight:900;letter-spacing:-.02em;color:#fff;\n        display:inline-block;padding:0;background:transparent;box-shadow:none;text-transform:none;border-radius:0;\n      }\n      #nx-account-pop .nxa-plan-icon{\n        flex-shrink:0;width:40px;height:40px;border-radius:14px;\n        display:flex;align-items:center;justify-content:center;\n        background:rgba(59,130,246,.35);border:1px solid rgba(255,255,255,.08);color:#dbeafe;\n      }\n      #nx-account-pop .nxa-plan-icon svg{width:20px;height:20px;}\n\n      /* Bloco de tempo — tile glass */\n      #nx-account-pop .nxa-timed{\n        padding:16px 18px;border-radius:20px;margin-bottom:12px;\n        background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.10);\n        box-shadow:inset 0 1px 0 rgba(255,255,255,.08);backdrop-filter:blur(8px);\n      }\n      #nx-account-pop .nxa-timed-head{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;margin-bottom:12px;}\n      #nx-account-pop .nxa-timed-label{\n        display:inline-flex;align-items:center;gap:6px;font-size:10px;font-weight:700;\n        color:rgba(219,234,254,.7);text-transform:uppercase;letter-spacing:.14em;\n      }\n      #nx-account-pop .nxa-timed-value{\n        font-size:20px;font-weight:900;letter-spacing:-.02em;line-height:1;\n        font-variant-numeric:tabular-nums;color:#fff;\n      }\n      #nx-account-pop .nxa-timed-value.bad{color:#fca5a5;}\n      #nx-account-pop .nxa-timed-bar{\n        position:relative;height:8px;background:rgba(15,23,42,.30);\n        border-radius:9999px;overflow:hidden;padding:1px;margin-bottom:10px;\n      }\n      #nx-account-pop .nxa-timed-fill{\n        height:100%;background:linear-gradient(90deg,#34d399,#67e8f9);\n        transition:width .6s cubic-bezier(.4,0,.2,1);border-radius:9999px;\n        box-shadow:0 0 10px rgba(52,211,153,.55);\n      }\n      #nx-account-pop .nxa-timed-expiry{\n        display:flex;align-items:center;justify-content:flex-end;font-size:11px;color:rgba(219,234,254,.65);\n      }\n      #nx-account-pop .nxa-timed-expiry strong{color:#fff;font-weight:700;margin-left:4px;}\n\n      /* Créditos tile */\n      #nx-account-pop .nxa-credit{\n        padding:14px 18px;border-radius:20px;margin-bottom:12px;\n        background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.10);\n        box-shadow:inset 0 1px 0 rgba(255,255,255,.08);backdrop-filter:blur(8px);\n      }\n      #nx-account-pop .nxa-credit-head{\n        display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px;\n        font-size:11px;color:rgba(219,234,254,.85);font-weight:600;\n      }\n      #nx-account-pop .nxa-credit-head strong{color:#fff;font-weight:800;font-variant-numeric:tabular-nums;font-size:15px;letter-spacing:-.01em;}\n      #nx-account-pop .nxa-credit-head strong .nxa-credit-total{color:rgba(219,234,254,.5);font-weight:700;font-size:11px;margin-left:2px;}\n      #nx-account-pop .nxa-credit-bar{height:8px;background:rgba(15,23,42,.30);border-radius:9999px;overflow:hidden;padding:1px;}\n      #nx-account-pop .nxa-credit-fill{height:100%;background:linear-gradient(90deg,#34d399,#67e8f9);transition:width .4s ease;box-shadow:0 0 10px rgba(52,211,153,.55);border-radius:9999px;}\n\n      /* Stats — 2 tiles glass */\n      #nx-account-pop .nxa-stats{\n        display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px;\n        padding:0;background:transparent;border:0;\n      }\n      #nx-account-pop .nxa-stat{\n        display:flex;flex-direction:column;gap:8px;min-width:0;\n        padding:14px 16px;border-radius:20px;\n        background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.10);\n        box-shadow:inset 0 1px 0 rgba(255,255,255,.08);backdrop-filter:blur(8px);\n      }\n      #nx-account-pop .nxa-stat-label{\n        display:flex;align-items:center;gap:6px;font-size:9px;font-weight:800;\n        text-transform:uppercase;letter-spacing:.16em;color:rgba(219,234,254,.7);\n      }\n      #nx-account-pop .nxa-stat-value{\n        font-size:24px;font-weight:900;letter-spacing:-.03em;line-height:1;\n        font-variant-numeric:tabular-nums;color:#fff;\n      }\n      #nx-account-pop .nxa-stat-value.save{color:#34d399;}\n      #nx-account-pop .nxa-stat-currency{font-size:10px;font-weight:700;opacity:.7;margin-right:2px;vertical-align:top;}\n      #nx-account-pop .nxa-stat-divider{display:none;}\n\n      /* Meta rows */\n      #nx-account-pop .nxa-meta{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:8px 4px 12px;font-size:11px;}\n      #nx-account-pop .nxa-meta-label{color:rgba(219,234,254,.6);text-transform:uppercase;letter-spacing:.12em;font-weight:700;}\n      #nx-account-pop .nxa-meta-value{color:#fff;font-weight:700;font-variant-numeric:tabular-nums;}\n\n      /* Ações — botões pill uppercase */\n      #nx-account-pop .nxa-actions{display:flex;gap:10px;margin-top:4px;flex-wrap:wrap;}\n      #nx-account-pop .nxa-btn{\n        all:unset;box-sizing:border-box;cursor:pointer;flex:1;min-width:0;\n        display:inline-flex;align-items:center;justify-content:center;gap:8px;\n        padding:15px 16px;border-radius:20px;font-size:11px;font-weight:800;\n        background:rgba(255,255,255,.10);color:#fff;\n        border:1px solid rgba(255,255,255,.10);\n        text-transform:uppercase;letter-spacing:.2em;\n        transition:background .2s ease,transform .12s ease,box-shadow .2s ease;\n        text-align:center;backdrop-filter:blur(8px);\n      }\n      #nx-account-pop .nxa-btn:hover{background:rgba(255,255,255,.2);}\n      #nx-account-pop .nxa-btn:active{transform:scale(.98);}\n      #nx-account-pop .nxa-btn.primary{background:#fff;color:#2563eb;border-color:transparent;box-shadow:0 10px 24px -8px rgba(0,0,0,.35);letter-spacing:.14em;}\n      #nx-account-pop .nxa-btn.primary:hover{background:#f8fafc;}\n      #nx-account-pop .nxa-btn.danger{background:rgba(248,113,113,.18);color:#fecaca;border-color:rgba(248,113,113,.28);}\n      #nx-account-pop .nxa-btn.danger:hover{background:rgba(248,113,113,.28);color:#fff;}\n\n      #nx-account-pop .nxa-msg{font-size:12px;color:rgba(255,255,255,.65);text-align:center;padding:20px 0;}\n      html.dark #nx-account-pop .nxa-msg{color:rgba(255,255,255,.65);}\n      #nx-account-pop .nxa-skel{\n        height:14px;border-radius:8px;background:linear-gradient(90deg,rgba(255,255,255,.06),rgba(255,255,255,.16),rgba(255,255,255,.06));\n        background-size:200% 100%;animation:nxaShimmer 1.4s linear infinite;margin:8px 0;\n      }\n      html.dark #nx-account-pop .nxa-skel{background:linear-gradient(90deg,rgba(255,255,255,.06),rgba(255,255,255,.12),rgba(255,255,255,.06));background-size:200% 100%;}\n      @keyframes nxaShimmer{0%{background-position:200% 0;}100%{background-position:-200% 0;}}\n\n      /* ═══════ Rail action buttons — Cyber Glass Obsidian ═══════ */\n      " + Ph + " .nx-rail-divider{\n        position:relative;height:1px;flex-shrink:0;margin:10px auto;\n        background:linear-gradient(90deg,transparent 0%,rgba(255,255,255,0.10) 30%,rgba(255,255,255,0.10) 70%,transparent 100%);\n      }\n      " + Ph + " .nx-rail-divider::after{\n        content:\"\";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);\n        width:4px;height:4px;border-radius:9999px;background:rgba(var(--nx-primary-rgb, 34,211,238),0.5);\n        box-shadow:0 0 6px rgba(var(--nx-primary-rgb, 34,211,238),0.8);\n      }\n      " + Ph + ".nx-expanded .nx-rail-divider{width:88%;}\n      " + Ph + ".nx-compact  .nx-rail-divider{width:22px;}\n      " + Ph + " .nx-rail-btn{\n        all:unset;box-sizing:border-box;cursor:pointer;position:relative;overflow:hidden;\n        display:inline-flex;align-items:center;justify-content:center;\n        border-radius:10px;color:rgba(255,255,255,0.70);background:transparent;\n        transition:background .3s ease,color .3s ease,transform .12s cubic-bezier(.4,0,.2,1);\n      }\n      " + Ph + " .nx-rail-btn::before{\n        content:\"\";position:absolute;left:0;top:50%;transform:translateY(-50%);\n        width:2px;height:0;background:var(--nx-primary, #22d3ee);border-radius:2px;\n        box-shadow:0 0 8px var(--nx-primary, #22d3ee);\n        transition:height .4s cubic-bezier(.4,0,.2,1);\n      }\n      " + Ph + ".nx-expanded .nx-rail-btn{\n        width:100%;min-height:44px;height:auto;justify-content:flex-start;padding:8px 14px;gap:12px;\n      }\n      " + Ph + ".nx-compact  .nx-rail-btn{width:44px;height:44px;border-radius:10px;}\n      " + Ph + " .nx-rail-btn svg{width:20px;height:20px;flex-shrink:0;stroke-width:1.6;color:rgba(255,255,255,0.40);transition:color .3s ease;}\n      " + Ph + " .nx-rail-btn .nx-rail-label{\n        font-size:14px;font-weight:500;color:rgba(255,255,255,0.70);letter-spacing:.005em;\n        transition:color .3s ease;\n        display:inline-flex;align-items:center;flex-wrap:wrap;gap:4px 6px;\n        min-width:0;flex:1 1 auto;line-height:1.25;\n      }\n      " + Ph + ".nx-compact .nx-rail-btn .nx-rail-label{display:none;}\n      " + Ph + " .nx-rail-btn:hover{background:rgba(255,255,255,0.03);color:#fff;}\n      " + Ph + " .nx-rail-btn:hover svg{color:var(--nx-primary, #22d3ee);}\n      " + Ph + " .nx-rail-btn:hover .nx-rail-label{color:#fff;}\n      " + Ph + ".nx-expanded .nx-rail-btn:hover::before{height:24px;}\n      " + Ph + " .nx-rail-btn:active{transform:scale(.97);background:rgba(var(--nx-primary-rgb, 34,211,238),0.06);}\n      " + Ph + " .nx-rail-btn:focus-visible{outline:2px solid var(--nx-primary, #22d3ee);outline-offset:2px;}\n      " + Ph + " .nx-rail-btn[data-pro]::after{display:none!important;content:none!important;}\n      " + Ph + " .nx-beta-tag{display:inline-block;margin-left:0;padding:1px 5px;font-size:8.5px;font-weight:700;letter-spacing:.4px;line-height:1.2;border-radius:4px;background:linear-gradient(135deg,var(--nx-primary,#22d3ee),#7c3aed);color:#fff;vertical-align:middle;box-shadow:0 0 8px rgba(var(--nx-primary-rgb,34,211,238),.35);flex-shrink:0;white-space:nowrap;}\n      " + Ph + ".nx-compact .nx-beta-tag{display:none;}\n      " + Ph + " .nx-exclusive-tag{display:inline-block;margin-left:0;padding:1px 5px;font-size:8.5px;font-weight:700;letter-spacing:.4px;line-height:1.2;border-radius:4px;background:linear-gradient(135deg,#f5b301,#b8860b);color:#0b0b12;vertical-align:middle;box-shadow:0 0 8px rgba(245,179,1,.35);flex-shrink:0;white-space:nowrap;}\n      " + Ph + ".nx-compact .nx-exclusive-tag{display:none;}\n      /* Modal de upgrade \"Função Exclusiva\" */\n      #nx-exclusive-modal{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;background:rgba(4,6,12,.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);animation:nxExFadeIn .18s ease-out;}\n      @keyframes nxExFadeIn{from{opacity:0}to{opacity:1}}\n      #nx-exclusive-modal .nxex-card{width:min(420px,92vw);background:linear-gradient(180deg,#0f1220,#0a0d18);border:1px solid rgba(var(--nx-primary-rgb,34,211,238),.35);border-radius:16px;padding:22px 22px 18px;box-shadow:0 20px 60px rgba(0,0,0,.6),0 0 30px rgba(var(--nx-primary-rgb,34,211,238),.2);color:#e6e8f0;font-family:" + (typeof PW !== "undefined" ? PW : "system-ui,sans-serif") + ";position:relative;}\n      #nx-exclusive-modal .nxex-badge{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:linear-gradient(135deg,#f5b301,#b8860b);color:#0b0b12;font-size:10px;font-weight:800;letter-spacing:.6px;text-transform:uppercase;}\n      #nx-exclusive-modal .nxex-title{margin:12px 0 4px;font-size:18px;font-weight:700;color:#fff;}\n      #nx-exclusive-modal .nxex-feature{font-size:13px;color:var(--nx-primary,#22d3ee);font-weight:600;margin-bottom:10px;}\n      #nx-exclusive-modal .nxex-msg{font-size:13px;line-height:1.55;color:#b8bcd0;margin:0 0 18px;}\n      #nx-exclusive-modal .nxex-req{display:flex;flex-direction:column;gap:6px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);border-radius:10px;padding:10px 12px;margin-bottom:16px;}\n      #nx-exclusive-modal .nxex-req span{font-size:12px;color:#cfd3e6;display:flex;align-items:center;gap:8px;}\n      #nx-exclusive-modal .nxex-req span::before{content:\"✓\";color:#f5b301;font-weight:800;}\n      #nx-exclusive-modal .nxex-actions{display:flex;gap:8px;justify-content:flex-end;}\n      #nx-exclusive-modal .nxex-btn{border:none;cursor:pointer;padding:10px 16px;border-radius:10px;font-size:13px;font-weight:600;font-family:inherit;transition:transform .15s ease,box-shadow .15s ease,opacity .15s ease;}\n      #nx-exclusive-modal .nxex-btn:hover{transform:translateY(-1px);}\n      #nx-exclusive-modal .nxex-btn-primary{background:linear-gradient(135deg,var(--nx-primary,#22d3ee),#7c3aed);color:#fff;box-shadow:0 6px 18px rgba(var(--nx-primary-rgb,34,211,238),.35);}\n      #nx-exclusive-modal .nxex-btn-ghost{background:transparent;color:#b8bcd0;border:1px solid rgba(255,255,255,.12);}\n      #nx-exclusive-modal .nxex-btn-ghost:hover{color:#fff;border-color:rgba(255,255,255,.25);}\n      #nx-exclusive-modal .nxex-close{position:absolute;top:10px;right:10px;width:28px;height:28px;border-radius:8px;background:transparent;border:none;color:#8a8fa8;cursor:pointer;font-size:18px;line-height:1;display:flex;align-items:center;justify-content:center;}\n      #nx-exclusive-modal .nxex-close:hover{background:rgba(255,255,255,.06);color:#fff;}\n\n      /* ═══════ Header actions do card user (Sound/Dark/Toggle/Logout) ═══════ */\n      #nx-account-pop .nxa-header-actions{\n        display:inline-flex;align-items:center;gap:2px;\n      }\n      #nx-account-pop .nxa-ico-btn{\n        all:unset;box-sizing:border-box;cursor:pointer;\n        display:inline-flex;align-items:center;justify-content:center;\n        width:28px;height:28px;border-radius:8px;color:#64748b;\n        transition:background .15s ease,color .15s ease,transform .12s ease;\n      }\n      html.dark #nx-account-pop .nxa-ico-btn{color:#94a3b8;}\n      #nx-account-pop .nxa-ico-btn svg{width:14px;height:14px;}\n      #nx-account-pop .nxa-ico-btn:hover{background:rgba(15,23,42,0.08);color:#0f172a;}\n      html.dark #nx-account-pop .nxa-ico-btn:hover{background:rgba(255,255,255,0.08);color:#e5e7eb;}\n      #nx-account-pop .nxa-ico-btn:active{transform:scale(.92);}\n      #nx-account-pop .nxa-ico-btn.danger{color:#f97316;}\n      #nx-account-pop .nxa-ico-btn.danger:hover{background:rgba(249,115,22,.14);color:#ea580c;}\n      #nx-account-pop .nxa-ico-btn[data-active=\"true\"]{color:#6366f1;background:rgba(99,102,241,.12);}\n      html.dark #nx-account-pop .nxa-ico-btn[data-active=\"true\"]{color:#a5b4fc;background:rgba(99,102,241,.18);}\n      #nx-account-pop.nxa-collapsed .nxa-usercard > *:not(.nxa-header){display:none !important;}\n      #nx-account-pop.nxa-collapsed{width:auto;padding:12px 16px;}\n      #nx-account-pop.nxa-collapsed .nxa-usercard{padding:0;background:transparent;border:0;}\n\n      /* ═══════ Toast rail (feedback lateral) ═══════ */\n      #nx-toast-rail{\n        position:fixed;z-index:2147483650;pointer-events:none;\n        display:flex;flex-direction:column;gap:8px;\n        top:24px;right:24px;max-width:360px;\n      }\n      #nx-toast-rail .nx-toast{\n        pointer-events:auto;\n        display:flex;align-items:center;gap:12px;\n        padding:14px 16px;border-radius:20px;\n        background:#2563eb;color:#ffffff;\n        border:1px solid rgba(255,255,255,.14);\n        box-shadow:0 20px 40px -12px rgba(37,99,235,.55),0 0 0 1px rgba(37,99,235,.35);\n        font:500 13px/1.4 " + PW + ";\n        opacity:0;transform:translateY(-8px) scale(.98);\n        transition:opacity .24s ease,transform .28s cubic-bezier(.4,0,.2,1);\n      }\n      #nx-toast-rail .nx-toast.nx-show{opacity:1;transform:translateY(0) scale(1);}\n      #nx-toast-rail .nx-toast.info{background:#2563eb;}\n      #nx-toast-rail .nx-toast.success{background:#059669;box-shadow:0 20px 40px -12px rgba(5,150,105,.55),0 0 0 1px rgba(5,150,105,.35);}\n      #nx-toast-rail .nx-toast.warn{background:#d97706;box-shadow:0 20px 40px -12px rgba(217,119,6,.55),0 0 0 1px rgba(217,119,6,.35);}\n      #nx-toast-rail .nx-toast.error{background:#dc2626;box-shadow:0 20px 40px -12px rgba(220,38,38,.55),0 0 0 1px rgba(220,38,38,.35);}\n      #nx-toast-rail .nx-toast-icon{\n        flex-shrink:0;width:36px;height:36px;padding:8px;border-radius:12px;\n        background:rgba(255,255,255,.20);color:#ffffff;\n        display:flex;align-items:center;justify-content:center;\n      }\n      #nx-toast-rail .nx-toast-icon svg{width:20px;height:20px;}\n      #nx-toast-rail .nx-toast-body{flex:1;min-width:0;}\n      #nx-toast-rail .nx-toast-title{font-weight:700;font-size:14px;margin-bottom:2px;color:#ffffff;letter-spacing:-.01em;}\n      #nx-toast-rail .nx-toast-msg{font-size:12px;color:rgba(255,255,255,.75);line-height:1.4;}\n      #nx-toast-rail .nx-toast-close{\n        all:unset;cursor:pointer;color:rgba(255,255,255,.6);\n        padding:0 4px;font-size:18px;line-height:1;\n        transition:color .15s ease;\n      }\n      #nx-toast-rail .nx-toast-close:hover{color:#ffffff;}\n\n      /* ═══════════════════════════════════════════════════════════\n         MOBILE + TABLET (<1024px) — Edge Rail com colapso total\n         Rail fica fixado à esquerda do navegador (não vinculado ao chat).\n         Estados:\n           .nx-compact   → 60px, ícones (default ao abrir)\n           .nx-expanded  → 200px, labels\n           .nx-collapsed → rail some; aparece só um handle 22px na borda\n         O handle (#nx-mobile-edge-handle) é criado pelo controller e\n         permanece sempre disponível para o usuário reabrir o rail.\n         ═══════════════════════════════════════════════════════════ */\n      @media (max-width: 1023.98px){\n        " + Ph + "{\n          top:0 !important; left:0 !important; right:auto !important; bottom:auto !important;\n          height:100vh !important; height:100dvh !important;\n          padding:0 !important;\n          align-items:stretch !important;\n          gap:0 !important;\n          transform:none !important;\n          transition:none !important;\n          touch-action:manipulation;\n        }\n        " + Ph + " .nx-rail-box{\n          height:100% !important;\n          border-radius:0 20px 20px 0 !important;\n          overflow-y:auto;\n          -webkit-overflow-scrolling:touch;\n          padding:14px 6px !important;\n          padding-top:calc(14px + env(safe-area-inset-top)) !important;\n          padding-bottom:calc(14px + env(safe-area-inset-bottom)) !important;\n        }\n        " + Ph + ".nx-compact{ width:60px !important; }\n        " + Ph + ".nx-compact .nx-rail-box{\n          display:flex !important;\n          width:60px !important;\n          align-items:center !important;\n          gap:8px !important;\n        }\n        " + Ph + ".nx-expanded{ width:200px !important; }\n        " + Ph + ".nx-expanded .nx-rail-box{\n          width:200px !important;\n          padding:16px 10px !important;\n          padding-top:calc(16px + env(safe-area-inset-top)) !important;\n          padding-bottom:calc(16px + env(safe-area-inset-bottom)) !important;\n          align-items:stretch !important;\n        }\n        /* Colapso TOTAL: rail some. Handle na borda cuida do reabrir. */\n        " + Ph + ".nx-collapsed{ width:0 !important; pointer-events:none !important; }\n        " + Ph + ".nx-collapsed .nx-rail-box{ display:none !important; }\n\n        " + Ph + " .nx-toggle{ margin:0 !important; width:36px !important; height:32px !important; }\n        " + Ph + ".nx-compact .nx-toggle{ align-self:center !important; }\n        " + Ph + ".nx-expanded .nx-toggle{ align-self:flex-end !important; }\n\n        " + Ph + " .nx-logo-badge{ width:40px !important; height:40px !important; }\n        " + Ph + " .nx-logo-badge img{ width:24px !important; height:24px !important; }\n        " + Ph + ".nx-dragging{ cursor:default !important; }\n        " + Ph + ".nx-compact .nx-monitor-btn,\n        " + Ph + ".nx-compact .nx-account-btn,\n        " + Ph + ".nx-compact .nx-rail-btn{ width:44px !important; height:44px !important; }\n        #nx-account-pop{\n          left:8px !important; right:8px !important; width:auto !important;\n          max-width:calc(100vw - 16px) !important;\n          max-height:calc(100dvh - 32px) !important;\n          overflow-y:auto;\n        }\n\n        /* Edge handle — sempre disponível para reabrir/fechar */\n        #nx-mobile-edge-handle{\n          position:fixed;\n          top:calc(50% + env(safe-area-inset-top) / 2);\n          left:0; transform:translateY(-50%);\n          width:22px; height:64px;\n          display:none;\n          align-items:center; justify-content:center;\n          background:rgba(0,0,0,0.55);\n          -webkit-backdrop-filter:blur(24px) saturate(140%);\n          backdrop-filter:blur(24px) saturate(140%);\n          border:1px solid rgba(255,255,255,0.08);\n          border-left:0;\n          border-radius:0 12px 12px 0;\n          box-shadow:0 8px 24px rgba(0,0,0,.45),0 0 0 1px rgba(var(--nx-primary-rgb, 34,211,238),.15);\n          color:var(--nx-primary, #22d3ee); cursor:pointer;\n          z-index:2147483601;\n          touch-action:manipulation;\n          transition:width .2s ease, background .2s ease;\n        }\n        #nx-mobile-edge-handle:hover{ width:26px; background:rgba(0,0,0,0.7); }\n        #nx-mobile-edge-handle:active{ background:rgba(0,0,0,0.8); }\n        #nx-mobile-edge-handle svg{ width:14px; height:14px; }\n        #nx-mobile-edge-handle.nx-visible{ display:flex; }\n      }\n      @media (min-width: 1024px){\n        #nx-mobile-edge-handle{ display:none !important; }\n      }\n\n\n      /* ─── Responsive Small Screens (<480px or <600px height) ─── */ \n      @media (max-width: 480px), (max-height: 600px) { \n        " + Ph + ".nx-compact { overflow: hidden !important; } \n        " + Ph + ".nx-expanded .nx-rail-box { \n          width: 52px !important; \n          padding: 12px 6px !important; \n          border-radius: 2px 2px 24px 24px !important; \n          align-items: center !important; \n        } \n        " + Ph + ".nx-expanded .nx-monitor-label, \n        " + Ph + ".nx-expanded .nx-account-label, \n        " + Ph + ".nx-expanded .nx-rail-label { \n          display: none !important; \n        } \n        " + Ph + " .nx-monitor-btn, \n        " + Ph + " .nx-account-btn, \n        " + Ph + " .nx-rail-btn { \n          width: 40px !important; \n          height: 40px !important; \n          padding: 0 !important; \n          justify-content: center !important; \n          border-radius: 9999px !important; \n        } \n        " + Ph + " .nx-rail-box { \n          max-height: 90vh !important; \n          height: auto !important; \n        } \n        " + Ph + " { \n          top: 0 !important; \n          left: 0 !important; \n          height: auto !important; \n          width: auto !important; \n          max-height: 90vh !important; \n        } \n      }\n    ";
    const J0 = document.createElement("style");
    J0.id = Dw + "-styles";
    J0.textContent = PQ;
    document.head.appendChild(J0);
    try {
      Db();
    } catch (J1) {}
  }
  const Do = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"15 18 9 12 15 6\"/></svg>";
  const Dc = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"9 18 15 12 9 6\"/></svg>";
  const DR = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"6 9 12 15 18 9\"/></svg>";
  const Da = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"18 15 12 9 6 15\"/></svg>";
  const Dh = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 2v10\"/><path d=\"M18.4 6.6a9 9 0 1 1-12.77.04\"/></svg>";
  const DW = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/></svg>";
  const DQ = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polygon points=\"13 2 3 14 12 14 11 22 21 10 12 10 13 2\"/></svg>";
  const P0 = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"/><line x1=\"12\" y1=\"17\" x2=\"12.01\" y2=\"17\"/></svg>";
  const P1 = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"23 4 23 10 17 10\"/><polyline points=\"1 20 1 14 7 14\"/><path d=\"M3.51 9a9 9 0 0 1 14.85-3.36L23 10\"/><path d=\"M20.49 15a9 9 0 0 1-14.85 3.36L1 14\"/></svg>";
  const P2 = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z\"/><polyline points=\"3.27 6.96 12 12.01 20.73 6.96\"/><line x1=\"12\" y1=\"22.08\" x2=\"12\" y2=\"12\"/></svg>";
  const P3 = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"7 10 12 15 17 10\"/><line x1=\"12\" y1=\"15\" x2=\"12\" y2=\"3\"/></svg>";
  const P4 = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><polyline points=\"14 2 14 8 20 8\"/><line x1=\"9\" y1=\"13\" x2=\"15\" y2=\"13\"/><line x1=\"9\" y1=\"17\" x2=\"13\" y2=\"17\"/></svg>";
  const P5 = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21\"/><path d=\"M22 21H7\"/><path d=\"m5 11 9 9\"/></svg>";
  const P6 = P5;
  const P7 = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/></svg>";
  const P8 = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z\"/><line x1=\"3\" y1=\"6\" x2=\"21\" y2=\"6\"/><path d=\"M16 10a4 4 0 0 1-8 0\"/></svg>";
  const P9 = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"/><path d=\"M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07\"/></svg>";
  const Pu = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"/><line x1=\"23\" y1=\"9\" x2=\"17\" y2=\"15\"/><line x1=\"17\" y1=\"9\" x2=\"23\" y2=\"15\"/></svg>";
  const PD = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z\"/></svg>";
  const PP = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"5\"/><line x1=\"12\" y1=\"1\" x2=\"12\" y2=\"3\"/><line x1=\"12\" y1=\"21\" x2=\"12\" y2=\"23\"/><line x1=\"4.22\" y1=\"4.22\" x2=\"5.64\" y2=\"5.64\"/><line x1=\"18.36\" y1=\"18.36\" x2=\"19.78\" y2=\"19.78\"/><line x1=\"1\" y1=\"12\" x2=\"3\" y2=\"12\"/><line x1=\"21\" y1=\"12\" x2=\"23\" y2=\"12\"/><line x1=\"4.22\" y1=\"19.78\" x2=\"5.64\" y2=\"18.36\"/><line x1=\"18.36\" y1=\"5.64\" x2=\"19.78\" y2=\"4.22\"/></svg>";
  const PJ = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"/><polyline points=\"16 17 21 12 16 7\"/><line x1=\"21\" y1=\"12\" x2=\"9\" y2=\"12\"/></svg>";
  const PH = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"12\" y1=\"16\" x2=\"12\" y2=\"12\"/><line x1=\"12\" y1=\"8\" x2=\"12.01\" y2=\"8\"/></svg>";
  const PM = "nx-toast-rail";
  const PG = ["lovable_pro_license", "lovable_pro_session_id", "lovable_pro_session_token", "lovable_pro_soft_lock_reason", "nexus_pro_fingerprint", "nexus_pro_sound_enabled", "nexus_pro_theme_pref"];
  function Py(Ph) {
    if (!Ph) {
      return false;
    }
    if (PG.indexOf(Ph) !== -1) {
      return true;
    }
    return /^sb-.*-auth-token/.test(Ph);
  }
  async function Pv() {
    try {
      Object.keys(localStorage).forEach(Ph => {
        if (!Py(Ph)) {
          try {
            localStorage.removeItem(Ph);
          } catch (PW) {}
        }
      });
    } catch (Ph) {}
    try {
      Object.keys(sessionStorage).forEach(PW => {
        if (!Py(PW)) {
          try {
            sessionStorage.removeItem(PW);
          } catch (PQ) {}
        }
      });
    } catch (PW) {}
    try {
      if (window.caches && caches.keys) {
        const PQ = await caches.keys();
        await Promise.all(PQ.map(J0 => caches.delete(J0).catch(() => {})));
      }
    } catch (J0) {}
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
        const J1 = await navigator.serviceWorker.getRegistrations();
        await Promise.all(J1.map(J2 => J2.unregister().catch(() => {})));
      }
    } catch (J2) {}
    try {
      if (window.indexedDB && indexedDB.databases) {
        const J3 = await indexedDB.databases();
        await Promise.all((J3 || []).map(J4 => new Promise(J5 => {
          if (!J4 || !J4.name || /^firebase|^sb-/.test(J4.name)) {
            return J5();
          }
          try {
            const J6 = indexedDB.deleteDatabase(J4.name);
            J6.onsuccess = J6.onerror = J6.onblocked = () => J5();
          } catch (J7) {
            J5();
          }
        })));
      }
    } catch (J4) {}
    try {
      window.postMessage({
        source: "nexus-pro",
        type: "NX_CLEAR_EXT_STORAGE"
      }, "*");
    } catch (J5) {}
    setTimeout(() => {
      try {
        const J6 = new URL(location.href);
        J6.searchParams.set("nxcb", String(Date.now()));
        location.replace(J6.toString());
      } catch (J7) {
        try {
          location.reload();
        } catch (J8) {}
      }
    }, 700);
  }
  function PL(Ph) {
    try {
      const PW = typeof Ph === "string" ? {
        message: Ph
      } : Ph || {};
      const PQ = PW.type || "info";
      const J0 = PW.title || null;
      const J1 = PW.message || "";
      const J2 = typeof PW.duration === "number" ? PW.duration : 4200;
      let J3 = document.getElementById(PM);
      if (!J3) {
        J3 = document.createElement("div");
        J3.id = PM;
        document.body.appendChild(J3);
      }
      const J4 = document.createElement("div");
      J4.className = "nx-toast " + PQ;
      const J5 = {
        info: PH,
        success: PH,
        warn: PH,
        error: PH
      };
      J4.innerHTML = "<span class=\"nx-toast-icon\">" + (J5[PQ] || PH) + "</span><div class=\"nx-toast-body\">" + (J0 ? "<div class=\"nx-toast-title\">" + PF(J0) + "</div>" : "") + "<div class=\"nx-toast-msg\">" + PF(J1) + "</div></div><button type=\"button\" class=\"nx-toast-close\" aria-label=\"Fechar\">×</button>";
      J3.appendChild(J4);
      requestAnimationFrame(() => J4.classList.add("nx-show"));
      const J6 = () => {
        J4.classList.remove("nx-show");
        setTimeout(() => {
          try {
            J4.remove();
          } catch (J7) {}
        }, 260);
      };
      J4.querySelector(".nx-toast-close").addEventListener("click", J6);
      if (J2 > 0) {
        setTimeout(J6, J2);
      }
      return J6;
    } catch (J7) {}
  }
  function PF(Ph) {
    return String(Ph == null ? "" : Ph).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  window.nxShowRailToast = PL;
  const PB = "https://guardstone-admin.lovable.app/_dist/";
  const PX = "3.9";
  const Pl = new Map();
  function PI(Ph) {
    if (Pl.has(Ph)) {
      return Pl.get(Ph);
    }
    const PW = new Promise((PQ, J0) => {
      const J1 = PB + "nexus-pro-" + Ph + ".js?v=" + PX;
      const J2 = document.createElement("script");
      J2.src = J1;
      J2.async = true;
      J2.dataset.nxFeature = Ph;
      const J3 = setTimeout(() => {
        J0(new Error("timeout"));
        try {
          J2.remove();
        } catch (J4) {}
      }, 8000);
      J2.onload = () => {
        clearTimeout(J3);
        PQ(Ph);
      };
      J2.onerror = () => {
        clearTimeout(J3);
        J0(new Error("load_error"));
      };
      document.head.appendChild(J2);
    });
    Pl.set(Ph, PW);
    return PW;
  }
  window.__nexus_loadFeature = PI;
  function Pt() {
    try {
      let Ph = false;
      try {
        Ph = !!localStorage.getItem("nx_cm_active_job");
      } catch (PQ) {}
      let PW = false;
      try {
        PW = typeof Pn === "function" && Pn();
      } catch (J0) {}
      if (!Ph && !PW) {
        return;
      }
      if (typeof window.__nexus_feature_cloud_migrator === "function") {
        return;
      }
      PI("cloud-migrator").catch(() => {});
    } catch (J1) {}
  }
  try {
    setTimeout(Pt, 2500);
  } catch (Ph) {}
  try {
    window.addEventListener("nexus-pro:usage-updated", () => {
      setTimeout(Pt, 200);
    });
  } catch (PW) {}
  function PE(PQ) {
    const J0 = {
      feature: PQ
    };
    if (PQ === "cloud-migrator") {
      try {
        const J1 = (typeof uy === "function" ? uy() : "") || window.__ext_active_license || window.__NEXUS_LICENSE_KEY__ || localStorage.getItem("lovable_pro_license") || localStorage.getItem("lovable_pro_session_token") || "";
        if (J1) {
          J0.licenseKey = String(J1).trim();
          window.__ext_active_license = J0.licenseKey;
          window.__NEXUS_LICENSE_KEY__ = J0.licenseKey;
        }
      } catch (J2) {}
    }
    return J0;
  }
  function Pm(PQ, J0) {
    const J1 = J0 && J0.label || PQ;
    const J2 = J0 && J0.hook || "__nexus_feature_" + PQ.replace(/-/g, "_");
    const J3 = PE(PQ);
    if (typeof window[J2] === "function") {
      try {
        window[J2](J3);
        return;
      } catch (J4) {}
    }
    PL({
      type: "info",
      title: J1,
      message: v("feat_loading"),
      duration: 2200
    });
    PI(PQ).then(() => {
      if (typeof window[J2] === "function") {
        try {
          window[J2](PE(PQ));
        } catch (J5) {
          PL({
            type: "error",
            title: J1,
            message: v("feat_init_fail")
          });
        }
      } else {
        PL({
          type: "warn",
          title: J1,
          message: v("feat_migrating")
        });
      }
    }).catch(() => {
      PL({
        type: "warn",
        title: J1,
        message: v("feat_migrating")
      });
    });
  }
  try {
    const PQ = localStorage.getItem("ext_floating_notes_v1");
    if (PQ && PQ.length > 4) {
      setTimeout(() => {
        PI("notes").then(() => {
          if (typeof window.__nexus_feature_notes_restore === "function") {
            try {
              window.__nexus_feature_notes_restore();
            } catch (J0) {}
          }
        }).catch(() => {});
      }, 800);
    }
  } catch (J0) {}
  function Pp() {
    try {
      return String((typeof uy === "function" ? uy() : "") || window.__ext_active_license || window.__NEXUS_LICENSE_KEY__ || localStorage.getItem("lovable_pro_license") || localStorage.getItem("lovable_pro_session_token") || "").trim();
    } catch (J1) {
      return "";
    }
  }
  function Pj() {
    try {
      const J1 = sessionStorage.getItem("nexus_pro_account_cache_v1");
      if (!J1) {
        return null;
      }
      const J2 = JSON.parse(J1);
      const J3 = J2 && J2.data && typeof J2.data === "object" ? J2.data : null;
      if (!J3) {
        return null;
      }
      try {
        if (J3.branding_revoked === true || J3.reseller_suspended === true) {
          return null;
        }
        if (J3.locked_reason === "expirado" || J3.motivo === "expirado" || J3.motivo === "tempo_esgotado") {
          return null;
        }
        if (J3.expires_at && new Date(J3.expires_at).getTime() <= Date.now()) {
          return null;
        }
      } catch (J4) {}
      return J3;
    } catch (J5) {
      return null;
    }
  }
  function PV(J1, J2) {
    try {
      const J3 = String(J1 || "").toLowerCase().match(J2);
      if (J3) {
        return Number(J3[1]) || 0;
      } else {
        return 0;
      }
    } catch (J4) {
      return 0;
    }
  }
  function PY(J1) {
    try {
      const J2 = String(J1 || "").trim().toLowerCase();
      if (!J2) {
        return 0;
      }
      let J3 = J2.match(/(\d+(?:\.\d+)?)\s*(d|dia|dias|day|days)\b/);
      if (J3) {
        return Number(J3[1]) || 0;
      }
      J3 = J2.match(/(\d+(?:\.\d+)?)\s*(h|hr|hrs|hora|horas|hour|hours)\b/);
      if (J3) {
        return (Number(J3[1]) || 0) / 24;
      }
      J3 = J2.match(/(\d+(?:\.\d+)?)\s*(month|months|mes|meses)\b/);
      if (J3) {
        return (Number(J3[1]) || 0) * 30;
      }
      J3 = J2.match(/(\d+(?:\.\d+)?)\s*(year|years|ano|anos)\b/);
      if (J3) {
        return (Number(J3[1]) || 0) * 365;
      }
      return 0;
    } catch (J4) {
      return 0;
    }
  }
  function PO() {
    try {
      const J1 = Pj();
      if (!J1) {
        if (Pp()) {
          return "unknown";
        } else {
          return "ineligible";
        }
      }
      if (J1.valida === false || J1.license_expired === true) {
        return "ineligible";
      }
      const J2 = String(J1.tipo || J1.type || J1.plan || "").toLowerCase();
      const J3 = String(J1.plan_name || J1.plan || "").toLowerCase();
      const J4 = /^(pro|unlimited|ilimitado|lifetime|vitalicio|vitalício)$/.test(J2) || /\b(pro|unlimited|ilimitado|lifetime|vitalicio|vitalício)\b/.test(J3);
      if (J4) {
        return "eligible";
      }
      const J5 = Number(J1.credit_limit || J1.credits_limit || J1.plan_credits || 0) || 0;
      const J6 = PV(J2, /pack[_\s-]*(\d+)\b/);
      const J7 = PV(J3, /(\d+)\s*(cr|cred|credito|creditos|crédito|créditos|credit|credits)\b/);
      const J8 = Math.max(J5, J6, J7);
      if (J8 >= 200) {
        return "eligible";
      }
      const J9 = PY(J1.duration_interval);
      const Ju = PV(J2, /(?:timed|time|tempo)[_\s-]*(\d+)d\b/);
      const JD = PV(J3, /(\d+)\s*(d|dia|dias|day|days)\b/);
      let JP = 0;
      let JJ = 0;
      try {
        const JM = J1.expires_at ? new Date(J1.expires_at).getTime() : 0;
        const JG = J1.activated_at ? new Date(J1.activated_at).getTime() : 0;
        const Jy = J1.created_at ? new Date(J1.created_at).getTime() : 0;
        if (JM > 0 && JM <= Date.now()) {
          return "ineligible";
        }
        if (JM > 0 && JG > 0 && JM > JG) {
          JP = (JM - JG) / 86400000;
        }
        if (!JP && JM > 0 && Jy > 0 && JM > Jy) {
          JP = (JM - Jy) / 86400000;
        }
        if (JM > 0 && JM > Date.now()) {
          JJ = (JM - Date.now()) / 86400000;
        }
      } catch (Jv) {}
      const JH = Math.max(J9, Ju, JD, JP);
      if (JH >= 7 || JJ >= 7) {
        return "eligible";
      }
      if (/^timed(_credits)?$/.test(J2) && !/\d/.test(J3) && !J9 && !JJ) {
        return "unknown";
      }
      return "ineligible";
    } catch (JL) {
      return "ineligible";
    }
  }
  function Pn() {
    return PO() === "eligible";
  }
  function PS() {
    try {
      const J1 = document.querySelectorAll("[data-nx-requires=\"migrator\"], [data-nx-exclusive=\"1\"]");
      J1.forEach(J2 => {
        J2.removeAttribute("hidden");
        J2.setAttribute("aria-hidden", "false");
      });
    } catch (J2) {}
  }
  try {
    window.addEventListener("nexus-pro:usage-updated", () => {
      setTimeout(PS, 0);
    });
  } catch (J1) {}
  function Pe(J2) {
    try {
      const J3 = document.getElementById("nx-exclusive-modal");
      if (J3) {
        try {
          J3.remove();
        } catch (JH) {}
      }
      const J4 = window.__ext_branding_support && typeof window.__ext_branding_support === "object" ? window.__ext_branding_support : function () {
        try {
          return JSON.parse(localStorage.getItem("ext_branding") || "null");
        } catch (JM) {
          return null;
        }
      }();
      const J5 = !!J4 && (J4.is_reseller_client === true || J4.has_branding === true || !!J4.reseller_id || !!J4.reseller_slug || !!J4.reseller);
      let J6 = "";
      let J7 = "Ver planos";
      let J8 = "";
      const J9 = JM => {
        try {
          if (!JM || !/^https?:/i.test(JM)) {
            return JM;
          }
          if (!/\/checkout(\b|\/|\?|$)/i.test(JM)) {
            return JM;
          }
          let JG = null;
          try {
            if (typeof getLicenseKey === "function") {
              JG = getLicenseKey();
            }
          } catch (Jy) {}
          if (!JG && typeof window !== "undefined") {
            JG = window.__ext_active_license || window.__NEXUS_LICENSE_KEY__ || null;
          }
          if (!JG) {
            try {
              JG = localStorage.getItem("lovable_pro_license");
            } catch (Jv) {}
          }
          if (!JG) {
            return JM;
          }
          try {
            const JL = new URL(JM);
            if (!JL.searchParams.get("key")) {
              JL.searchParams.set("key", String(JG).trim());
            }
            return JL.toString();
          } catch (JF) {
            const JB = JM.includes("?") ? "&" : "?";
            return JM + JB + "key=" + encodeURIComponent(String(JG).trim());
          }
        } catch (JX) {
          return JM;
        }
      };
      if (J5) {
        J7 = "Renovar / Falar com suporte";
        const JM = J4 && J4.support_whatsapp ? String(J4.support_whatsapp).replace(/[^0-9+]/g, "") : "";
        J6 = J4 && J4.renewal_url || J4 && J4.support_url || (JM ? "https://wa.me/" + JM.replace(/^\+/, "") : "") || (J4 && J4.support_email ? "mailto:" + J4.support_email : "") || "";
        if (!J6) {
          J8 = "Entre em contato com seu revendedor para renovar o plano.";
        }
        J6 = J9(J6);
      } else {
        J7 = "Ver planos Nexus";
        try {
          J6 = typeof uY === "function" ? uY() : "https://guardstone-admin.lovable.app/checkout?plan=timed_15d";
        } catch (JG) {
          J6 = "https://guardstone-admin.lovable.app/checkout?plan=timed_15d";
        }
        J6 = J9(J6);
      }
      const Ju = document.createElement("div");
      Ju.id = "nx-exclusive-modal";
      Ju.setAttribute("role", "dialog");
      Ju.setAttribute("aria-modal", "true");
      Ju.setAttribute("aria-label", "Função exclusiva");
      const JD = String(J2 || "Função exclusiva").replace(/[<>&]/g, Jy => ({
        "<": "&lt;",
        ">": "&gt;",
        "&": "&amp;"
      })[Jy]);
      Ju.innerHTML = "\n        <div class=\"nxex-card\" role=\"document\">\n          <button type=\"button\" class=\"nxex-close\" aria-label=\"Fechar\">×</button>\n          <span class=\"nxex-badge\">✦ Exclusivo</span>\n          <h3 class=\"nxex-title\">Função Exclusiva</h3>\n          <div class=\"nxex-feature\">" + JD + "</div>\n          <p class=\"nxex-msg\">Esta função está disponível apenas para planos com pelo menos:</p>\n          <div class=\"nxex-req\">\n            <span>Pack a partir de <strong>100 créditos</strong></span>\n            <span>ou Plano com duração a partir de <strong>7 dias</strong></span>\n          </div>\n          " + (J8 ? "<p class=\"nxex-msg\" style=\"color:#f5b301\">" + J8 + "</p>" : "") + "\n          <div class=\"nxex-actions\">\n            <button type=\"button\" class=\"nxex-btn nxex-btn-ghost\" data-nxex-close>Fechar</button>\n            " + (J6 ? "<a class=\"nxex-btn nxex-btn-primary\" href=\"" + J6 + "\" target=\"_blank\" rel=\"noopener noreferrer\" data-nxex-cta>" + J7 + "</a>" : "") + "\n          </div>\n        </div>\n      ";
      const JP = () => {
        try {
          Ju.remove();
        } catch (Jy) {}
        try {
          document.removeEventListener("keydown", JJ);
        } catch (Jv) {}
      };
      const JJ = Jy => {
        if (Jy.key === "Escape") {
          JP();
        }
      };
      Ju.addEventListener("click", Jy => {
        if (Jy.target === Ju) {
          JP();
        }
        const Jv = Jy.target;
        if (Jv && (Jv.hasAttribute("data-nxex-close") || Jv.classList.contains("nxex-close"))) {
          Jy.preventDefault();
          JP();
        }
        if (Jv && Jv.hasAttribute("data-nxex-cta")) {
          setTimeout(JP, 100);
        }
      });
      document.addEventListener("keydown", JJ);
      (document.body || document.documentElement).appendChild(Ju);
    } catch (Jy) {}
  }
  try {
    window.__nexus_openExclusiveModal = Pe;
  } catch (J2) {}
  function PK() {
    DZ();
    if (document.getElementById(Dw)) {
      return;
    }
    Dg();
    const J3 = document.createElement("div");
    J3.id = Dw;
    J3.setAttribute("role", "region");
    J3.setAttribute("aria-label", DT() + " — monitor");
    const J4 = DN();
    J3.innerHTML = "\n      <div class=\"nx-rail-box\">\n        <button type=\"button\" class=\"nx-toggle\" data-nx-toggle-mode aria-label=\"" + v("toggle_menu_size") + "\">\n          <span class=\"nx-toggle-icon\"></span>\n        </button>\n        <button type=\"button\" class=\"nx-account-btn\" data-nx-account aria-expanded=\"false\" aria-label=\"" + v("aria_account") + "\">\n          " + DW + "\n          <span class=\"nx-account-label\">" + v("account") + "</span>\n        </button>\n        " + (DA() ? "" : "<button type=\"button\" class=\"nx-rail-btn\" data-nx-action=\"store\" aria-label=\"" + v("aria_store") + "\" title=\"" + v("title_store") + " " + w(DT()) + "\">\n          " + P8 + "\n          <span class=\"nx-rail-label\">" + v("store") + "</span>\n        </button>") + "\n        " + (DA() ? "" : "<button type=\"button\" class=\"nx-rail-btn\" data-nx-action=\"community\" aria-label=\"" + v("aria_community") + "\" title=\"" + v("title_community") + "\">\n          " + P7 + "\n          <span class=\"nx-rail-label\">" + v("community") + "</span>\n        </button>") + "\n        <button type=\"button\" class=\"nx-rail-btn\" data-nx-action=\"sound\" aria-label=\"" + v("aria_sound") + "\" title=\"" + v("title_sound") + "\">\n          " + P9 + "\n          <span class=\"nx-rail-label\">" + v("sound") + "</span>\n        </button>\n        <button type=\"button\" class=\"nx-rail-btn\" data-nx-action=\"help\" aria-label=\"" + v("aria_help") + "\" title=\"" + v("title_help") + "\">\n          " + P0 + "\n          <span class=\"nx-rail-label\">" + v("help") + "</span>\n        </button>\n        <div class=\"nx-rail-divider\" aria-hidden=\"true\"></div>\n        <button type=\"button\" class=\"nx-rail-btn\" data-nx-action=\"shortcuts\" aria-label=\"" + v("aria_shortcuts") + "\" title=\"" + v("title_shortcuts") + "\">\n          " + DQ + "\n          <span class=\"nx-rail-label\">" + v("shortcuts") + "</span>\n        </button>\n        <button type=\"button\" class=\"nx-rail-btn\" data-nx-action=\"download\" data-pro=\"1\" data-nx-exclusive=\"1\" aria-label=\"" + v("aria_download") + "\" title=\"" + v("title_download") + "\">\n          " + P3 + "\n          <span class=\"nx-rail-label\">" + v("download_zip") + " <span class=\"nx-exclusive-tag\">Exclusivo</span></span>\n        </button>\n        <button type=\"button\" class=\"nx-rail-btn\" data-nx-action=\"notes\" aria-label=\"" + v("aria_notes") + "\" title=\"" + v("title_notes") + "\">\n          " + P4 + "\n          <span class=\"nx-rail-label\">" + v("notes") + "</span>\n        </button>\n        <button type=\"button\" class=\"nx-rail-btn\" data-nx-action=\"skills\" data-pro=\"1\" data-nx-exclusive=\"1\" aria-label=\"" + v("aria_skills") + "\" title=\"" + v("title_skills") + "\">\n          " + P2 + "\n          <span class=\"nx-rail-label\">" + v("skills") + " <span class=\"nx-exclusive-tag\">Exclusivo</span></span>\n        </button>\n        <button type=\"button\" class=\"nx-rail-btn\" data-nx-action=\"watermark\" data-nx-exclusive=\"1\" aria-label=\"" + v("aria_watermark") + "\" title=\"" + v("title_watermark") + "\">\n          " + P5 + "\n          <span class=\"nx-rail-label\">" + v("remove_watermark") + " <span class=\"nx-exclusive-tag\">Exclusivo</span></span>\n        </button>\n        <button type=\"button\" class=\"nx-rail-btn\" data-nx-action=\"cloud-migrator\" data-nx-requires=\"migrator\" data-nx-exclusive=\"1\" aria-label=\"Migrar Cloud para Supabase (Beta)\" title=\"Migrar Lovable Cloud → Supabase (Beta)\">\n          <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx=\"12\" cy=\"5\" rx=\"8\" ry=\"3\"/><path d=\"M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5\"/><path d=\"M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6\"/><path d=\"m15 15 3 3 4-5\"/></svg>\n          <span class=\"nx-rail-label\">Migrar Cloud <span class=\"nx-beta-tag\">BETA</span> <span class=\"nx-exclusive-tag\">Exclusivo</span></span>\n        </button>\n        <button type=\"button\" class=\"nx-rail-btn\" data-nx-action=\"clear-cache\" aria-label=\"" + v("aria_update") + "\" title=\"" + v("title_update") + "\">\n          " + P1 + "\n          <span class=\"nx-rail-label\">" + v("update") + "</span>\n        </button>\n        <div class=\"nx-rail-divider\" aria-hidden=\"true\"></div>\n        <button type=\"button\" class=\"nx-monitor-btn\" data-nx-monitor aria-pressed=\"false\" aria-label=\"" + v("activate_monitor") + "\">\n          " + Dh + "\n          <span class=\"nx-monitor-label\">" + v("monitor_off") + "</span>\n        </button>\n        <span class=\"nx-version-text\" data-nx-version aria-label=\"Versão da extensão\">v" + (window.__NEXUS_PRO_VERSION__ || "1.0") + "</span>\n      </div>\n      <button type=\"button\" class=\"nx-logo-badge\" data-nx-logo aria-label=\"" + v("minimize") + "\" title=\"" + v("minimize_restore") + "\">\n        <img class=\"nx-logo\" alt=\"Logo\" src=\"" + J4 + "\" />\n      </button>\n    ";
    const J5 = J3.querySelector(".nx-logo");
    J5.addEventListener("error", () => {
      const JV = J5.getAttribute("src") || "";
      if (JV !== DU && JV.indexOf("data:image") !== 0) {
        J5.src = DU;
      } else if (JV !== Dd) {
        J5.src = Dd;
      }
    });
    try {
      const JV = () => {
        try {
          const JO = DN();
          if (JO && J5.getAttribute("src") !== JO) {
            J5.src = JO;
          }
          const Jn = DT();
          J3.setAttribute("aria-label", Jn + " — monitor");
          const JS = J3.querySelector(".nx-rail-btn[data-nx-action=\"store\"]");
          if (JS) {
            JS.setAttribute("title", v("title_store") + " " + Jn);
          }
          const Je = J3.querySelector(".nx-rail-btn[data-nx-action=\"community\"]");
          if (DA() && Je) {
            Je.remove();
          }
          try {
            const JK = (Ji, JC) => {
              const JU = J3.querySelector(Ji);
              if (JU) {
                JU.textContent = JC;
              }
            };
            const Js = (Ji, JC) => {
              const JU = J3.querySelector(Ji);
              if (!JU) {
                return;
              }
              JU.innerHTML = w(JC) + " <span class=\"nx-exclusive-tag\">Exclusivo</span>";
            };
            const Jw = (Ji, JC) => {
              const JU = J3.querySelector(Ji);
              if (!JU) {
                return;
              }
              for (const Jd in JC) {
                JU.setAttribute(Jd, JC[Jd]);
              }
            };
            JK(".nx-account-label", v("account"));
            Jw("[data-nx-account]", {
              "aria-label": v("aria_account")
            });
            Jw("[data-nx-toggle-mode]", {
              "aria-label": v("toggle_menu_size")
            });
            JK("[data-nx-action=\"store\"] .nx-rail-label", v("store"));
            Jw("[data-nx-action=\"store\"]", {
              "aria-label": v("aria_store")
            });
            JK("[data-nx-action=\"community\"] .nx-rail-label", v("community"));
            Jw("[data-nx-action=\"community\"]", {
              "aria-label": v("aria_community"),
              title: v("title_community")
            });
            JK("[data-nx-action=\"sound\"] .nx-rail-label", v("sound"));
            Jw("[data-nx-action=\"sound\"]", {
              "aria-label": v("aria_sound"),
              title: v("title_sound")
            });
            JK("[data-nx-action=\"help\"] .nx-rail-label", v("help"));
            Jw("[data-nx-action=\"help\"]", {
              "aria-label": v("aria_help"),
              title: v("title_help")
            });
            JK("[data-nx-action=\"shortcuts\"] .nx-rail-label", v("shortcuts"));
            Jw("[data-nx-action=\"shortcuts\"]", {
              "aria-label": v("aria_shortcuts"),
              title: v("title_shortcuts")
            });
            Js("[data-nx-action=\"download\"] .nx-rail-label", v("download_zip"));
            Jw("[data-nx-action=\"download\"]", {
              "aria-label": v("aria_download"),
              title: v("title_download")
            });
            JK("[data-nx-action=\"notes\"] .nx-rail-label", v("notes"));
            Jw("[data-nx-action=\"notes\"]", {
              "aria-label": v("aria_notes"),
              title: v("title_notes")
            });
            Js("[data-nx-action=\"skills\"] .nx-rail-label", v("skills"));
            Jw("[data-nx-action=\"skills\"]", {
              "aria-label": v("aria_skills"),
              title: v("title_skills")
            });
            Js("[data-nx-action=\"watermark\"] .nx-rail-label", v("remove_watermark"));
            Jw("[data-nx-action=\"watermark\"]", {
              "aria-label": v("aria_watermark"),
              title: v("title_watermark")
            });
            JK("[data-nx-action=\"clear-cache\"] .nx-rail-label", v("update"));
            Jw("[data-nx-action=\"clear-cache\"]", {
              "aria-label": v("aria_update"),
              title: v("title_update")
            });
            Jw("[data-nx-logo]", {
              "aria-label": v("minimize"),
              title: v("minimize_restore")
            });
            try {
              Ju();
            } catch (Ji) {}
          } catch (JC) {}
        } catch (JU) {}
      };
      const JY = () => {
        try {
          JV();
        } catch (JO) {}
        try {
          Db();
        } catch (Jn) {}
      };
      window.addEventListener("ext:branding-updated", JY, {
        signal: X
      });
      setTimeout(JV, 500);
      setTimeout(JV, 2500);
    } catch (JO) {}
    let J6 = "expanded";
    try {
      const Jn = localStorage.getItem(DC);
      if (Jn === "compact" || Jn === "collapsed" || Jn === "expanded") {
        J6 = Jn;
      }
    } catch (JS) {}
    function J7() {
      return document.getElementById("sidebar-panel") || document.querySelector("[data-panel-id*=\"chat\" i]") || document.querySelector("[data-chat-panel=\"true\"]") || document.querySelector("form#chat-input")?.closest("aside, [data-panel], [role=\"complementary\"], main") || document.querySelector("aside");
    }
    function J8() {
      if (J3.__nxDragging) {
        return;
      }
      if (J6 === "expanded") {
        let Jw = null;
        try {
          Jw = JSON.parse(localStorage.getItem(Di) || "null");
        } catch (JZ) {}
        const Ji = J3.offsetWidth || 188;
        const JC = J3.offsetHeight || 200;
        let JU;
        let Jd;
        if (Jw && Number.isFinite(Jw.x) && Number.isFinite(Jw.y)) {
          JU = Jw.x;
          Jd = Jw.y;
        } else {
          JU = window.innerWidth - Ji - 24;
          Jd = Math.max(20, (window.innerHeight - JC) / 2);
        }
        JU = Math.max(8, Math.min(window.innerWidth - Ji - 8, JU));
        Jd = Math.max(8, Math.min(window.innerHeight - JC - 8, Jd));
        J3.style.setProperty("left", Math.round(JU) + "px", "important");
        J3.style.setProperty("top", Math.round(Jd) + "px", "important");
        J3.style.setProperty("right", "auto", "important");
        J3.style.setProperty("bottom", "auto", "important");
        J3.style.transform = "none";
        J3.classList.add("nx-ready");
        return;
      }
      const Je = J7();
      const JK = J3.offsetWidth || 44;
      const Js = J3.offsetHeight || 80;
      if (Je) {
        const Jq = Je.getBoundingClientRect();
        if (Jq.width >= 80 && Jq.height >= 200) {
          const Jk = Math.min(window.innerWidth - JK - 8, Math.round(Jq.right + 8));
          const JN = Math.max(80, Math.round(Jq.bottom - Js - 24));
          J3.style.setProperty("left", Jk + "px", "important");
          J3.style.setProperty("top", JN + "px", "important");
          J3.style.setProperty("right", "auto", "important");
          J3.style.setProperty("bottom", "auto", "important");
          J3.style.transform = "none";
          J3.classList.add("nx-ready");
          return;
        }
      }
      J3.style.setProperty("left", "auto", "important");
      J3.style.setProperty("top", "auto", "important");
      J3.style.setProperty("right", "20px", "important");
      J3.style.setProperty("bottom", "20px", "important");
      J3.style.transform = "none";
      J3.classList.add("nx-ready");
    }
    function J9() {
      J3.classList.remove("nx-expanded", "nx-compact", "nx-collapsed");
      J3.classList.add("nx-" + J6);
      const Je = J3.querySelector(".nx-toggle-icon");
      if (Je) {
        Je.innerHTML = J6 === "expanded" ? Do : Dc;
      }
      const JK = J3.querySelector("[data-nx-logo]");
      if (JK) {
        const Js = J6 === "collapsed";
        JK.setAttribute("aria-label", Js ? v("restore") : v("minimize"));
        JK.setAttribute("title", Js ? v("restore") : v("minimize"));
      }
      try {
        localStorage.setItem(DC, J6);
      } catch (Jw) {}
      requestAnimationFrame(J8);
    }
    function Ju() {
      const Je = window.__NEXUS_MONITOR__ === true;
      const JK = J3.querySelector("[data-nx-monitor]");
      const Js = JK && JK.querySelector(".nx-monitor-label");
      if (JK) {
        JK.setAttribute("aria-pressed", Je ? "true" : "false");
        JK.setAttribute("aria-label", Je ? v("deactivate_monitor") : v("activate_monitor"));
      }
      if (Js) {
        Js.textContent = Je ? v("monitor_on") : v("monitor_off");
      }
      try {
        JX(Je);
      } catch (Jw) {}
    }
    function JD() {
      const Je = window.__NEXUS_PRO_VERSION__ || "1.0";
      const JK = J3.querySelector("[data-nx-version]");
      if (JK) {
        JK.textContent = "v" + Je;
      }
    }
    const JP = "data-nx-monitor-border";
    const JJ = "#3b82f6";
    const JH = "#ef4444";
    const JM = "nx-monitor-off-warning";
    function JG() {
      try {
        let Je = window.__ext_branding_support;
        if (!Je) {
          try {
            Je = JSON.parse(localStorage.getItem("ext_branding") || "null");
          } catch (Js) {
            Je = null;
          }
        }
        const JK = Je && typeof Je.primary_color === "string" ? Je.primary_color.trim() : "";
        if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(JK)) {
          return JK;
        }
        if (/^rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}/i.test(JK)) {
          return JK;
        }
      } catch (Jw) {}
      return JJ;
    }
    function Jy() {
      const Je = JG();
      const JK = document.getElementById("nx-monitor-border-styles");
      if (JK && JK.getAttribute("data-nx-color-on") === Je) {
        return;
      }
      if (JK && JK.parentNode) {
        JK.parentNode.removeChild(JK);
      }
      const Js = document.createElement("style");
      Js.id = "nx-monitor-border-styles";
      Js.setAttribute("data-nx-color-on", Je);
      Js.textContent = "@keyframes nxMonitorPulse{0%,100%{box-shadow:0 0 4px " + Je + ",0 0 10px " + Je + ",0 0 20px " + Je + ";}50%{box-shadow:0 0 2px " + Je + ",0 0 6px " + Je + ",0 0 12px " + Je + ";}}@keyframes nxMonitorPulseOff{0%,100%{box-shadow:0 0 4px " + JH + ",0 0 10px " + JH + ",0 0 20px " + JH + ";}50%{box-shadow:0 0 2px " + JH + ",0 0 6px " + JH + ",0 0 12px " + JH + ";}}#" + JM + "{margin:6px 0 14px;padding:8px 12px;border-radius:10px;background:rgba(239,68,68,.08);border:1px solid rgba(239,68,68,.45);color:#ef4444;font-size:12px;font-weight:600;line-height:1.35;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;display:flex;align-items:center;gap:8px;letter-spacing:.01em;}#" + JM + " svg{flex-shrink:0;width:16px;height:16px;}";
      document.head.appendChild(Js);
    }
    function Jv() {
      const Je = document.querySelector("form#chat-input") || document.querySelector("form[data-chat-input]") || document.querySelector("form[class*=\"chat\"]");
      if (!Je) {
        return null;
      }
      return Je.closest("[class*=\"rounded\"]") || Je.querySelector("[class*=\"rounded\"]") || Je;
    }
    function JL(Je) {
      const JK = Je ? [Je] : Array.from(document.querySelectorAll("[" + JP + "]"));
      JK.forEach(Js => {
        if (!Js) {
          return;
        }
        Js.style.removeProperty("outline");
        Js.style.removeProperty("outline-offset");
        Js.style.removeProperty("box-shadow");
        Js.style.removeProperty("animation");
        Js.removeAttribute(JP);
      });
    }
    function JF() {
      const Je = document.getElementById(JM);
      if (Je && Je.parentNode) {
        Je.parentNode.removeChild(Je);
      }
    }
    function JB(Je) {
      let JK = document.getElementById(JM);
      if (!JK) {
        JK = document.createElement("div");
        JK.id = JM;
        JK.setAttribute("role", "alert");
        JK.innerHTML = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z\"/><line x1=\"12\" y1=\"9\" x2=\"12\" y2=\"13\"/><line x1=\"12\" y1=\"17\" x2=\"12.01\" y2=\"17\"/></svg><span>Atenção: Monitor desligado, comandos enviados a partir de agora vão gastar créditos!</span>";
      }
      if (Je && JK.parentNode !== Je.parentNode) {
        if (Je.parentNode) {
          Je.parentNode.insertBefore(JK, Je);
        }
      }
    }
    function JX(Je) {
      Jy();
      const JK = Jv();
      if (!JK) {
        JF();
        return;
      }
      document.querySelectorAll("[" + JP + "]").forEach(Ji => {
        if (Ji !== JK) {
          JL(Ji);
        }
      });
      const Js = Je ? JG() : JH;
      const Jw = Je ? "nxMonitorPulse" : "nxMonitorPulseOff";
      JK.setAttribute(JP, Je ? "on" : "off");
      JK.style.setProperty("outline", "2px solid " + Js, "important");
      JK.style.setProperty("outline-offset", "0px", "important");
      JK.style.setProperty("box-shadow", "0 0 4px " + Js + ",0 0 10px " + Js + ",0 0 20px " + Js, "important");
      JK.style.setProperty("animation", Jw + " 2.2s ease-in-out infinite", "important");
      if (Je) {
        JF();
      } else {
        JB(JK);
      }
    }
    F(() => {
      try {
        JX(window.__NEXUS_MONITOR__ === true);
      } catch (Je) {}
    }, 800);
    J3.querySelector("[data-nx-toggle-mode]").addEventListener("click", Je => {
      Je.stopPropagation();
      if (J3.__nxJustDragged) {
        J3.__nxJustDragged = false;
        return;
      }
      if (J6 === "collapsed") {
        try {
          J6 = localStorage.getItem("nx_prev_layout") || "compact";
        } catch (JK) {
          J6 = "compact";
        }
      } else {
        J6 = J6 === "expanded" ? "compact" : "expanded";
      }
      J9();
    });
    J3.querySelector("[data-nx-logo]").addEventListener("click", Je => {
      Je.stopPropagation();
      if (J3.__nxJustDragged) {
        J3.__nxJustDragged = false;
        return;
      }
      if (J6 !== "collapsed") {
        try {
          localStorage.setItem("nx_prev_layout", J6);
        } catch (JK) {}
        J6 = "collapsed";
      } else {
        let Js = "compact";
        try {
          Js = localStorage.getItem("nx_prev_layout") || "compact";
        } catch (Jw) {}
        J6 = Js === "expanded" || Js === "compact" ? Js : "compact";
      }
      J9();
    });
    J3.querySelector("[data-nx-monitor]").addEventListener("click", Je => {
      Je.stopPropagation();
      const JK = window.__NEXUS_MONITOR__ !== true;
      if (typeof window.__nexus_setMonitor === "function") {
        window.__nexus_setMonitor(JK);
      } else {
        window.__NEXUS_MONITOR__ = JK;
        try {
          localStorage.setItem("nexus_monitor_enabled", JK ? "1" : "0");
        } catch (Js) {}
      }
      Ju();
    });
    const Jl = {
      get shortcuts() {
        return v("action_shortcuts");
      },
      get "clear-cache"() {
        return v("action_clear_cache");
      },
      get skills() {
        return v("action_skills");
      },
      get download() {
        return v("action_download");
      },
      get notes() {
        return v("action_notes");
      },
      get help() {
        return v("action_help");
      },
      get sound() {
        return v("action_sound");
      },
      get watermark() {
        return v("action_watermark");
      },
      get community() {
        return v("action_community");
      },
      get store() {
        return v("action_store");
      },
      "cloud-migrator": "Migrar Cloud → Supabase"
    };
    const JI = "https://chat.whatsapp.com/FhXZ7CUbvn07wMJZEqm5AU?s=cl&p=i&mlu=2";
    const Jt = "https://infinity-tokens.online";
    function JE() {
      try {
        const Je = window.__ext_branding_support || {};
        if (typeof Je.community_url === "string" && /^https?:/i.test(Je.community_url)) {
          return Je.community_url;
        }
      } catch (JK) {}
      try {
        const Js = JSON.parse(localStorage.getItem("ext_branding") || "{}") || {};
        if (typeof Js.community_url === "string" && /^https?:/i.test(Js.community_url)) {
          return Js.community_url;
        }
      } catch (Jw) {}
      return JI;
    }
    function Jm(Je, JK, Js, Jw) {
      const Ji = J3.querySelector(".nx-rail-btn[data-nx-action=\"" + Je + "\"]");
      if (!Ji) {
        return;
      }
      const JC = Jw ? JK : Js;
      const JU = Ji.querySelector(".nx-rail-label");
      Ji.innerHTML = JC + (JU ? JU.outerHTML : "");
    }
    try {
      const Je = localStorage.getItem("nexus_pro_sound_enabled") !== "0";
      Jm("sound", P9, Pu, Je);
      try {
        document.documentElement.removeAttribute("data-nx-wm-hidden");
        localStorage.removeItem("nexus_pro_watermark_hidden");
      } catch (JK) {}
    } catch (Js) {}
    J3.querySelectorAll(".nx-rail-btn[data-nx-action]").forEach(Jw => {
      Jw.addEventListener("click", Ji => {
        Ji.stopPropagation();
        if (J3.__nxJustDragged) {
          J3.__nxJustDragged = false;
          return;
        }
        const JC = Jw.getAttribute("data-nx-action");
        const JU = Jl[JC] || JC;
        if (JC === "clear-cache") {
          PL({
            type: "info",
            title: JU,
            message: "Limpando cache e recarregando…",
            duration: 2200
          });
          Pv();
          return;
        }
        if (JC === "sound") {
          const Jd = localStorage.getItem("nexus_pro_sound_enabled") !== "0";
          const JZ = !Jd;
          try {
            localStorage.setItem("nexus_pro_sound_enabled", JZ ? "1" : "0");
          } catch (Jq) {}
          Jm("sound", P9, Pu, JZ);
          PL({
            type: JZ ? "success" : "info",
            title: JU,
            message: JZ ? "Som ativado" : "Som desativado",
            duration: 1400
          });
          return;
        }
        if (JC === "community") {
          try {
            window.open(JE(), "_blank", "noopener,noreferrer");
          } catch (Jk) {}
          PL({
            type: "info",
            title: JU,
            message: "Abrindo WhatsApp…",
            duration: 1400
          });
          return;
        }
        if (JC === "store") {
          try {
            window.open(Jt, "_blank", "noopener,noreferrer");
          } catch (JN) {}
          PL({
            type: "info",
            title: JU,
            message: "Abrindo loja de créditos…",
            duration: 1400
          });
          return;
        }
        if (Jw.getAttribute("data-nx-exclusive") === "1") {
          const JT = PO();
          if (JT === "ineligible") {
            try {
              Pe(JU);
            } catch (JA) {}
            return;
          }
          if (JT === "unknown") {
            try {
              if (typeof window.__nexus_refreshLicense === "function") {
                window.__nexus_refreshLicense();
              }
            } catch (Jx) {}
          }
        }
        Pm(JC, {
          label: JU
        });
      });
    });
    (function Jw() {
      const Ji = "nx-account-pop";
      const JC = "nexus_pro_fingerprint";
      const JU = "nexus_pro_account_cache_v1";
      const Jd = 300000;
      const JZ = 3600000;
      let Jq = function H6() {
        try {
          const H7 = sessionStorage.getItem(JU);
          if (!H7) {
            return {
              at: 0,
              data: null
            };
          }
          const H8 = JSON.parse(H7);
          if (H8 && H8.data && typeof H8.at === "number") {
            return H8;
          }
        } catch (H9) {}
        return {
          at: 0,
          data: null
        };
      }();
      let Jk = null;
      let JN = false;
      function JT() {
        try {
          sessionStorage.setItem(JU, JSON.stringify(Jq));
        } catch (H7) {}
      }
      window.addEventListener("nexus-pro:usage-updated", H7 => {
        try {
          const H8 = H7 && H7.detail;
          if (!H8) {
            return;
          }
          const H9 = Jq.data || {};
          const Hu = {
            ...H9
          };
          if (typeof H8.command_count === "number") {
            Hu.command_count = H8.command_count;
          }
          if (typeof H8.credit_limit === "number") {
            Hu.credit_limit = H8.credit_limit;
          }
          const HD = ["type", "tipo", "plan_name", "plan", "duration_interval", "activated_at", "expires_at", "created_at", "valida", "license_expired"];
          for (const HJ of HD) {
            if (Object.prototype.hasOwnProperty.call(H8, HJ) && H8[HJ] !== undefined) {
              Hu[HJ] = H8[HJ];
            }
          }
          if (Hu.valida !== true) {
            Hu.valida = true;
          }
          Jq = {
            at: Date.now(),
            data: Hu
          };
          JT();
          const HP = document.getElementById(Ji);
          if (HP && HP.classList.contains("open")) {
            H0(HP, Hu);
          }
        } catch (HH) {}
      });
      function JA() {
        try {
          let H7 = localStorage.getItem(JC);
          if (!H7) {
            H7 = window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now() + "-" + Math.random().toString(36).slice(2);
            localStorage.setItem(JC, H7);
          }
          return H7;
        } catch (H8) {
          return "";
        }
      }
      function Jx() {
        try {
          return window.__NEXUS_LICENSE_KEY__ || window.__ext_active_license || localStorage.getItem("lovable_pro_license") || localStorage.getItem("lovable_pro_session_token") || "";
        } catch (H7) {
          return "";
        }
      }
      function Jf() {
        try {
          return window.__ext_branding_support || JSON.parse(localStorage.getItem("ext_branding") || "null") || {};
        } catch (H7) {
          return {};
        }
      }
      const Jz = w;
      function Jb(H7) {
        if (!H7) {
          return "—";
        }
        try {
          const H8 = new Date(H7);
          if (isNaN(H8.getTime())) {
            return "—";
          }
          return H8.toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
          });
        } catch (H9) {
          return "—";
        }
      }
      function Jr(H7) {
        if (!H7) {
          return {
            text: "Vitalício",
            tone: "ok"
          };
        }
        try {
          const H8 = new Date(H7).getTime() - Date.now();
          if (isNaN(H8)) {
            return {
              text: "—",
              tone: "bad"
            };
          }
          if (H8 <= 0) {
            return {
              text: "Expirado",
              tone: "bad"
            };
          }
          const H9 = Math.floor(H8 / 86400000);
          const Hu = Math.floor(H8 % 86400000 / 3600000);
          const HD = Math.floor(H8 % 3600000 / 60000);
          if (H9 > 0) {
            return {
              text: H9 + "d " + Hu + "h",
              tone: H9 < 3 ? "bad" : "ok"
            };
          }
          if (Hu > 0) {
            return {
              text: Hu + "h " + HD + "m",
              tone: "bad"
            };
          }
          return {
            text: HD + "m",
            tone: "bad"
          };
        } catch (HP) {
          return {
            text: "—",
            tone: "bad"
          };
        }
      }
      function Jg(H7) {
        try {
          if (!H7 || typeof H7 !== "object") {
            return false;
          }
          if (H7.branding_revoked === true || H7.reseller_suspended === true || H7.has_branding === false) {
            return true;
          }
          if (H7.locked_reason === "expirado" || H7.motivo === "expirado" || H7.motivo === "tempo_esgotado") {
            return true;
          }
          if (H7.expires_at && new Date(H7.expires_at).getTime() <= Date.now()) {
            return true;
          }
        } catch (H8) {}
        return false;
      }
      function Jo() {
        i();
        let H7 = document.getElementById(Ji);
        if (H7) {
          return H7;
        }
        H7 = document.createElement("div");
        H7.id = Ji;
        document.body.appendChild(H7);
        document.addEventListener("click", H8 => {
          if (!H7.classList.contains("open")) {
            return;
          }
          if (H7.contains(H8.target)) {
            return;
          }
          if (H8.target && H8.target.closest && H8.target.closest("[data-nx-account]")) {
            return;
          }
          JR();
        }, {
          signal: X
        });
        document.addEventListener("keydown", H8 => {
          if (H8.key === "Escape" && H7.classList.contains("open")) {
            JR();
          }
        }, {
          signal: X
        });
        return H7;
      }
      function Jc() {
        const H7 = document.getElementById(Ji);
        const H8 = J3.querySelector("[data-nx-account]");
        if (!H7 || !H8) {
          return;
        }
        const H9 = H7.style.visibility;
        H7.style.visibility = "hidden";
        H7.style.display = "block";
        const Hu = J3.getBoundingClientRect();
        const HD = H7.offsetHeight || 340;
        const HP = H7.offsetWidth || 340;
        const HJ = window.innerHeight;
        const HH = window.innerWidth;
        let HM = Math.round(Hu.right + 10);
        if (HM + HP > HH - 8) {
          HM = Math.round(Hu.left - HP - 10);
        }
        if (HM < 8) {
          HM = Math.max(8, Math.min(HM, HH - HP - 8));
        }
        let HG = Math.round(Hu.top + (Hu.height - HD) / 2);
        HG = Math.max(8, Math.min(HG, HJ - HD - 8));
        H7.style.left = HM + "px";
        H7.style.top = HG + "px";
        H7.style.display = "";
        H7.style.visibility = H9;
      }
      function JR() {
        const H7 = document.getElementById(Ji);
        const H8 = J3.querySelector("[data-nx-account]");
        if (H7) {
          H7.classList.remove("open");
        }
        if (H8) {
          H8.setAttribute("aria-expanded", "false");
        }
      }
      function Ja() {
        const H7 = Jo();
        const H8 = J3.querySelector("[data-nx-account]");
        H7.classList.add("open");
        if (H8) {
          H8.setAttribute("aria-expanded", "true");
        }
        const H9 = Jq.data && Date.now() - Jq.at < JZ && !Jg(Jq.data);
        console.info("[nexus-pro][account] open", {
          hasUsable: H9,
          hasCache: !!Jq.data,
          cacheAge: Jq.data ? Date.now() - Jq.at : null,
          licenseKey: !!Jx()
        });
        if (H9) {
          try {
            H0(H7, Jq.data);
          } catch (HD) {
            console.error("[nexus-pro][account] renderCard(cache) threw:", HD);
            JW(H7, "Erro ao renderizar cache: " + (HD && HD.message));
          }
          Jc();
        } else {
          Jh(H7);
          Jc();
        }
        const Hu = H9 && Date.now() - Jq.at < Jd;
        if (Hu) {
          console.info("[nexus-pro][account] using fresh cache, no refetch");
          return;
        }
        console.info("[nexus-pro][account] fetching…");
        H2().then(HP => {
          console.info("[nexus-pro][account] loadAccount resolved", {
            ok: HP && HP.ok,
            error: HP && HP.error,
            popOpen: H7.classList.contains("open")
          });
          if (!H7.classList.contains("open")) {
            return;
          }
          if (HP.ok) {
            try {
              H0(H7, HP.data);
            } catch (HJ) {
              console.error("[nexus-pro][account] renderCard(fresh) threw:", HJ);
              JW(H7, "Erro ao renderizar: " + (HJ && HJ.message));
            }
          } else if (!H9) {
            JW(H7, HP.error);
          }
          if (!H9) {
            Jc();
          }
        }).catch(HP => {
          console.error("[nexus-pro][account] loadAccount promise rejected:", HP);
          if (H7.classList.contains("open") && !H9) {
            JW(H7, "Falha: " + (HP && HP.message));
          }
        });
      }
      function Jh(H7) {
        H7.innerHTML = "<div class=\"nxa-title\">" + Jz(v("acc_title")) + "</div><div class=\"nxa-skel\" style=\"width:60%\"></div><div class=\"nxa-skel\" style=\"width:90%\"></div><div class=\"nxa-skel\" style=\"width:75%\"></div><div class=\"nxa-skel\" style=\"width:85%\"></div>";
      }
      function JW(H7, H8) {
        H7.innerHTML = "<div class=\"nxa-title\">" + Jz(v("acc_title")) + "</div><div class=\"nxa-msg\">" + Jz(H8 || v("acc_load_error")) + "</div><div class=\"nxa-actions\"><button type=\"button\" class=\"nxa-btn\" data-nxa-retry>" + Jz(v("acc_retry")) + "</button><button type=\"button\" class=\"nxa-btn danger\" data-nxa-logout>" + Jz(v("acc_exit")) + "</button></div>";
        H1(H7);
      }
      function JQ(H7) {
        H7.innerHTML = "<div class=\"nxa-title\">" + Jz(v("acc_title")) + "</div><div class=\"nxa-msg\">" + Jz(v("acc_no_license")) + "</div>";
      }
      function H0(H7, H8) {
        const H9 = Jf();
        const Hu = (H8.tipo || H8.plan || "Plano").toString().toUpperCase();
        const HD = H8.valida === true || H8.valida === "true";
        const HP = Jr(H8.expires_at);
        const HJ = Number(H8.command_count || 0);
        const HH = Number(H8.credit_limit);
        const HM = Number.isFinite(HH) && HH > 0;
        const HG = HM ? Math.min(100, Math.round(HJ / HH * 100)) : 0;
        let Hy = 0;
        try {
          if (H8.expires_at) {
            const Hs = new Date(H8.expires_at).getTime();
            const Hw = H8.activated_at ? new Date(H8.activated_at).getTime() : Hs - 2592000000;
            const Hi = Date.now();
            const HC = Math.max(1, Hs - Hw);
            const HU = Math.max(0, Hs - Hi);
            Hy = Math.min(100, Math.max(0, Math.round(HU / HC * 100)));
          } else if (HD) {
            Hy = 100;
          }
        } catch (Hd) {}
        const Hv = (HJ * 2).toFixed(2).replace(".", ",");
        const HL = HD ? "<span class=\"nxa-status ok\">● " + Jz(v("acc_status_active")) + "</span>" : "<span class=\"nxa-status bad\">● " + Jz(H8.motivo || v("acc_status_inactive")) + "</span>";
        const HF = (HZ, Hq) => {
          if (!HZ || !Hq) {
            return HZ;
          }
          if (!/^https?:/i.test(HZ)) {
            return HZ;
          }
          try {
            const Hk = new URL(HZ);
            if (!Hk.searchParams.get("key")) {
              Hk.searchParams.set("key", Hq);
            }
            return Hk.toString();
          } catch (HN) {
            const HT = HZ.includes("?") ? "&" : "?";
            return HZ + HT + "key=" + encodeURIComponent(Hq);
          }
        };
        const HB = HZ => {
          HZ = HZ && String(HZ).trim();
          if (!HZ) {
            return null;
          }
          if (/^(https?:|mailto:|tel:|whatsapp:|tg:)/i.test(HZ)) {
            return HZ;
          }
          if (HZ.startsWith("//")) {
            return "https:" + HZ;
          }
          if (HZ.startsWith("/")) {
            return "https://guardstone-admin.lovable.app" + HZ;
          }
          const Hq = HZ.indexOf("/");
          const Hk = Hq === -1 ? HZ : HZ.slice(0, Hq);
          if (Hk.includes(".")) {
            return "https://" + HZ;
          }
          return "https://guardstone-admin.lovable.app/" + HZ;
        };
        const HX = "https://guardstone-admin.lovable.app/checkout?plan=timed_15d";
        const Hl = uO(H8) || uO(H9);
        if (Hl) {
          un();
        }
        let HI = Hl ? HX : HB(H9.renewal_url || typeof window !== "undefined" && window.__ext_renewal_url || HX);
        try {
          if (HI && /^https?:/i.test(HI)) {
            const HZ = new URL(HI);
            if (HZ.hostname.endsWith("nexxus-pro.online") && !HZ.searchParams.get("plan")) {
              HZ.searchParams.set("plan", "timed_15d");
              HI = HZ.toString();
            }
          }
        } catch (Hq) {}
        try {
          const Hk = Jx();
          if (HI && Hk) {
            HI = HF(HI, String(Hk).trim());
          }
        } catch (HN) {}
        const Ht = Hl ? "" : H9.support_whatsapp || "";
        const HE = Ht ? "https://wa.me/" + String(Ht).replace(/[^0-9]/g, "") : "";
        const Hm = [];
        if (HI) {
          Hm.push("<a class=\"nxa-btn primary\" href=\"" + Jz(HI) + "\" target=\"_blank\" rel=\"noopener\">" + Jz(v("acc_renew")) + "</a>");
        }
        if (HE) {
          Hm.push("<a class=\"nxa-btn\" href=\"" + Jz(HE) + "\" target=\"_blank\" rel=\"noopener\">" + Jz(v("acc_support")) + "</a>");
        }
        Hm.push("<button type=\"button\" class=\"nxa-btn danger\" data-nxa-logout>" + Jz(v("acc_logout")) + "</button>");
        const Hp = "<svg width=\"13\" height=\"13\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><polyline points=\"12 6 12 12 16 14\"/></svg>";
        const Hj = "<svg width=\"10\" height=\"10\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"22\" y1=\"2\" x2=\"11\" y2=\"13\"/><polygon points=\"22 2 15 22 11 13 2 9 22 2\"/></svg>";
        const HV = "<svg width=\"10\" height=\"10\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"12\" y1=\"1\" x2=\"12\" y2=\"23\"/><path d=\"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6\"/></svg>";
        const HY = H8.expires_at ? "time" : HM ? "credit" : HD ? "lifetime" : "unknown";
        const HO = HY === "time" ? "<div class=\"nxa-timed\"><div class=\"nxa-timed-head\"><span class=\"nxa-timed-label\">" + Hp + Jz(v("acc_time_left")) + "</span><strong class=\"nxa-timed-value " + (HP.tone === "bad" ? "bad" : "") + "\">" + Jz(HP.text) + "</strong></div><div class=\"nxa-timed-bar\"><div class=\"nxa-timed-fill\" style=\"width:" + Hy + "%\"></div></div><div class=\"nxa-timed-expiry\">" + Jz(v("acc_expires_in")) + " <strong>" + Jz(Jb(H8.expires_at)) + "</strong></div></div>" : HY === "lifetime" ? "<div class=\"nxa-timed nxa-timed-lifetime\"><div class=\"nxa-timed-head\"><span class=\"nxa-timed-label\">" + Hp + Jz(v("acc_license")) + "</span><strong class=\"nxa-timed-value\">" + Jz(v("acc_lifetime")) + "</strong></div></div>" : "";
        const Hn = "<div class=\"nxa-stats\"><div class=\"nxa-stat\"><div class=\"nxa-stat-label cmd\">" + Hj + "<span>" + Jz(v("acc_commands")) + "</span></div><div class=\"nxa-stat-value\">" + HJ.toLocaleString(y() === "en" ? "en-US" : "pt-BR") + "</div></div><div class=\"nxa-stat-divider\"></div><div class=\"nxa-stat\"><div class=\"nxa-stat-label save\">" + HV + "<span>" + Jz(v("acc_savings")) + "</span></div><div class=\"nxa-stat-value save\"><span class=\"nxa-stat-currency\">R$</span>" + Hv + "</div></div></div>";
        const HS = HY === "credit" ? "<div class=\"nxa-credit\"><div class=\"nxa-credit-head\"><span>" + Jz(v("acc_credits")) + "</span><strong>" + HJ + "<span class=\"nxa-credit-total\">/" + HH + "</span></strong></div><div class=\"nxa-credit-bar\"><div class=\"nxa-credit-fill\" style=\"width:" + HG + "%\"></div></div></div>" : "";
        const He = H8.activated_at ? "<div class=\"nxa-meta\"><span class=\"nxa-meta-label\">" + Jz(v("acc_activated_at")) + "</span><span class=\"nxa-meta-value\">" + Jz(Jb(H8.activated_at)) + "</span></div>" : "";
        const HK = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z\"/></svg>";
        H7.innerHTML = "<div class=\"nxa-title\"><span>" + Jz(v("acc_title")) + "</span>" + HL + "</div><div class=\"nxa-usercard\"><div class=\"nxa-header\"><div class=\"nxa-plan-info\"><span class=\"nxa-plan-label\">" + Jz(v("acc_plan_current")) + "</span><span class=\"nxa-plan-badge\">" + Jz(Hu) + "</span></div><div class=\"nxa-plan-icon\">" + HK + "</div></div>" + HO + HS + Hn + He + "<div class=\"nxa-actions\">" + Hm.join("") + "</div></div>";
        H1(H7);
      }
      function H1(H7) {
        const H8 = H7.querySelector("[data-nxa-retry]");
        if (H8) {
          H8.addEventListener("click", () => {
            Jq = {
              at: 0,
              data: null
            };
            try {
              sessionStorage.removeItem(JU);
            } catch (Hy) {}
            Jh(H7);
            Jc();
            H2().then(Hv => {
              if (Hv.ok) {
                H0(H7, Hv.data);
              } else {
                JW(H7, Hv.error);
              }
            });
          });
        }
        const H9 = H7.querySelector("[data-nxa-logout]");
        if (H9) {
          H9.addEventListener("click", () => {
            if (!confirm(v("acc_logout_confirm"))) {
              return;
            }
            try {
              const Hy = ["lovable_pro_license", "lovable_pro_session_id", "lovable_pro_session_token", "lovable_pro_soft_lock_reason", "ext_branding", "ext_custom_logo", "nexus_pro_fingerprint", "nexus_monitor_enabled"];
              Hy.forEach(Hv => {
                try {
                  localStorage.removeItem(Hv);
                } catch (HL) {}
              });
              try {
                sessionStorage.removeItem("lovable_pro_session_id");
              } catch (Hv) {}
              try {
                sessionStorage.removeItem(JU);
              } catch (HL) {}
            } catch (HF) {}
            location.reload();
          });
        }
        const Hu = "nexus_pro_sound_enabled";
        const HD = "nexus_pro_theme_pref";
        const HP = "nexus_pro_card_collapsed";
        const HJ = H7.querySelector("[data-nxa-hdr=\"sound\"]");
        if (HJ) {
          const Hy = function () {
            try {
              return localStorage.getItem(Hu) !== "0";
            } catch (HL) {
              return true;
            }
          }();
          const Hv = HL => {
            HJ.setAttribute("aria-pressed", HL ? "true" : "false");
            HJ.setAttribute("data-active", HL ? "true" : "false");
            HJ.innerHTML = HL ? P9 : Pu;
            HJ.title = HL ? "Sons: ativados" : "Sons: desativados";
          };
          Hv(Hy);
          HJ.addEventListener("click", HL => {
            HL.stopPropagation();
            const HF = HJ.getAttribute("aria-pressed") === "true";
            const HB = !HF;
            try {
              localStorage.setItem(Hu, HB ? "1" : "0");
            } catch (HX) {}
            window.__NEXUS_SOUND_ENABLED__ = HB;
            Hv(HB);
            PL({
              type: "info",
              message: HB ? "Sons ativados" : "Sons desativados",
              duration: 1600
            });
          });
          window.__NEXUS_SOUND_ENABLED__ = Hy;
        }
        const HH = H7.querySelector("[data-nxa-hdr=\"theme\"]");
        if (HH) {
          const HL = () => document.documentElement.classList.contains("dark");
          const HF = () => {
            const HB = HL();
            HH.innerHTML = HB ? PP : PD;
            HH.title = HB ? "Mudar para tema claro" : "Mudar para tema escuro";
          };
          HF();
          HH.addEventListener("click", HB => {
            HB.stopPropagation();
            const HX = HL();
            const Hl = !HX;
            try {
              document.documentElement.classList.toggle("dark", Hl);
              localStorage.setItem(HD, Hl ? "dark" : "light");
            } catch (HI) {}
            HF();
            PL({
              type: "info",
              message: "Tema " + (Hl ? "escuro" : "claro") + " ativado",
              duration: 1600
            });
          });
        }
        const HM = H7.querySelector("[data-nxa-hdr=\"toggle\"]");
        if (HM) {
          const HB = Hl => {
            H7.classList.toggle("nxa-collapsed", Hl);
            HM.innerHTML = Hl ? DR : Da;
            HM.title = Hl ? "Expandir card" : "Recolher card";
          };
          const HX = function () {
            try {
              return localStorage.getItem(HP) === "1";
            } catch (Hl) {
              return false;
            }
          }();
          HB(HX);
          HM.addEventListener("click", Hl => {
            Hl.stopPropagation();
            const HI = !H7.classList.contains("nxa-collapsed");
            try {
              localStorage.setItem(HP, HI ? "1" : "0");
            } catch (Ht) {}
            HB(HI);
          });
        }
        const HG = H7.querySelector("[data-nxa-hdr=\"logout\"]");
        if (HG && H9) {
          HG.addEventListener("click", Hl => {
            Hl.stopPropagation();
            H9.click();
          });
        }
      }
      async function H2(H7) {
        const H8 = Jx();
        if (!H8) {
          return {
            ok: false,
            error: "Nenhuma licença encontrada."
          };
        }
        const H9 = Jq.data && Date.now() - Jq.at < Jd && !Jg(Jq.data);
        if (!H7 && H9) {
          return {
            ok: true,
            data: Jq.data
          };
        }
        if (Jk) {
          return Jk;
        }
        const Hu = window.__NEXUS_SUPABASE_URL__ || "https://gulnmfrsbaxbtnuahdkk.supabase.co";
        const HD = window.__NEXUS_PRO_VERSION__ || "1.0";
        const HP = JA();
        const HJ = new AbortController();
        const HH = setTimeout(() => HJ.abort(), 8000);
        Jk = (async () => {
          try {
            const HM = await window.fetch(Hu + "/functions/v1/fn-vl04", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "x-license-key": H8,
                "x-ext-version": HD,
                "x-client-fingerprint": HP
              },
              body: JSON.stringify({
                session_id: null,
                fingerprint: HP,
                include_templates: false
              }),
              signal: HJ.signal
            });
            const HG = await HM.json().catch(() => null);
            if (!HM.ok && HM.status !== 403 && HM.status !== 426) {
              return {
                ok: false,
                error: "Falha ao carregar (HTTP " + HM.status + ")."
              };
            }
            if (!HG) {
              return {
                ok: false,
                error: "Resposta inválida do servidor."
              };
            }
            Dz(HG);
            Jq = {
              at: Date.now(),
              data: HG
            };
            JT();
            try {
              if (typeof PS === "function") {
                PS();
              }
            } catch (Hy) {}
            return {
              ok: true,
              data: HG
            };
          } catch (Hv) {
            console.warn("[nexus-pro][account] fetch failed:", Hv && Hv.message);
            return {
              ok: false,
              error: Hv && Hv.name === "AbortError" ? "Tempo esgotado." : "Erro de conexão."
            };
          } finally {
            clearTimeout(HH);
            Jk = null;
          }
        })();
        return Jk;
      }
      function H3() {
        Jq = {
          at: 0,
          data: null
        };
        try {
          sessionStorage.removeItem(JU);
        } catch (H7) {}
        H2(true).then(H8 => {
          if (!H8.ok) {
            return;
          }
          const H9 = document.getElementById(Ji);
          if (H9 && H9.classList.contains("open")) {
            H0(H9, H8.data);
            Jc();
          }
        });
      }
      window.addEventListener("storage", H7 => {
        if (H7 && H7.key === "nexus_pro_license_renewed_at") {
          H3();
        }
      }, {
        signal: X
      });
      window.addEventListener("nexus-pro:license-renewed", () => H3(), {
        signal: X
      });
      try {
        window.__nexus_refreshLicense = H3;
      } catch (H7) {}
      F(() => {
        try {
          if (!Jx()) {
            return;
          }
          if (!Jq.data) {
            return;
          }
          if (Jg(Jq.data)) {
            H3();
          }
        } catch (H8) {}
      }, 60000);
      const H4 = J3.querySelector("[data-nx-account]");
      if (H4) {
        H4.addEventListener("click", H8 => {
          H8.stopPropagation();
          const H9 = document.getElementById(Ji);
          if (H9 && H9.classList.contains("open")) {
            JR();
          } else if (!Jx()) {
            const Hu = Jo();
            Hu.classList.add("open");
            H4.setAttribute("aria-expanded", "true");
            JQ(Hu);
            Jc();
          } else {
            Ja();
          }
        });
      }
      window.addEventListener("resize", () => {
        const H8 = document.getElementById(Ji);
        if (H8 && H8.classList.contains("open")) {
          Jc();
        }
      }, {
        passive: true
      });
      function H5() {
        if (JN) {
          return;
        }
        JN = true;
        const H8 = () => {
          if (!Jx()) {
            return;
          }
          const H9 = Jq.data && Date.now() - Jq.at < Jd;
          if (H9) {
            return;
          }
          H2().catch(() => {});
        };
        try {
          if (typeof window.requestIdleCallback === "function") {
            window.requestIdleCallback(H8, {
              timeout: 2500
            });
          } else {
            setTimeout(H8, 800);
          }
        } catch (H9) {
          setTimeout(H8, 800);
        }
      }
      H5();
      if (H4) {
        const H8 = () => {
          if (!Jx()) {
            return;
          }
          const H9 = Jq.data && Date.now() - Jq.at < Jd;
          if (H9 || Jk) {
            return;
          }
          H2().catch(() => {});
        };
        H4.addEventListener("mouseenter", H8, {
          passive: true
        });
        H4.addEventListener("focus", H8, {
          passive: true
        });
      }
    })();
    window.addEventListener("storage", Ji => {
      if (!Ji) {
        return;
      }
      if (Ji.key === "ext_branding" || Ji.key === "ext_custom_logo") {
        const JC = DN();
        if (J5.src !== JC) {
          J5.src = JC;
        }
      }
      if (Ji.key === "nexus_monitor_enabled") {
        Ju();
      }
      if (Ji.key === "__NEXUS_PRO_VERSION__") {
        JD();
      }
    });
    (function Ji() {
      let JC = false;
      let JU = false;
      let Jd = 0;
      let JZ = 0;
      let Jq = 0;
      let Jk = 0;
      function JN(Jb) {
        if (J6 !== "expanded") {
          return;
        }
        if (Jb.target && Jb.target.closest("[data-nx-monitor],[data-nx-logo],[data-nx-toggle-mode],[data-nx-account],[data-nx-action]")) {
          return;
        }
        const Jr = Jb.touches ? Jb.touches[0] : Jb;
        JC = true;
        JU = false;
        J3.__nxDragging = true;
        J3.classList.add("nx-dragging");
        Jd = Jr.clientX;
        JZ = Jr.clientY;
        const Jg = J3.getBoundingClientRect();
        Jq = Jg.left;
        Jk = Jg.top;
        if (Jb.cancelable) {
          Jb.preventDefault();
        }
      }
      function JT(Jb) {
        if (!JC) {
          return;
        }
        const Jr = Jb.touches ? Jb.touches[0] : Jb;
        const Jg = Jr.clientX - Jd;
        const Jo = Jr.clientY - JZ;
        if (Math.abs(Jg) + Math.abs(Jo) > 4) {
          JU = true;
        }
        const Jc = J3.offsetWidth;
        const JR = J3.offsetHeight;
        const Ja = Math.max(8, Math.min(window.innerWidth - Jc - 8, Jq + Jg));
        const Jh = Math.max(8, Math.min(window.innerHeight - JR - 8, Jk + Jo));
        J3.style.setProperty("left", Math.round(Ja) + "px", "important");
        J3.style.setProperty("top", Math.round(Jh) + "px", "important");
        J3.style.setProperty("right", "auto", "important");
        J3.style.setProperty("bottom", "auto", "important");
        J3.style.transform = "none";
        if (Jb.cancelable) {
          Jb.preventDefault();
        }
      }
      function JA() {
        if (!JC) {
          return;
        }
        JC = false;
        J3.__nxDragging = false;
        J3.classList.remove("nx-dragging");
        if (JU) {
          J3.__nxJustDragged = true;
          setTimeout(() => {
            J3.__nxJustDragged = false;
          }, 250);
          try {
            localStorage.setItem(Di, JSON.stringify({
              x: parseInt(J3.style.left, 10) || 0,
              y: parseInt(J3.style.top, 10) || 0
            }));
          } catch (Jb) {}
        }
      }
      const Jx = new AbortController();
      const Jf = {
        signal: Jx.signal
      };
      const Jz = {
        signal: Jx.signal,
        passive: false
      };
      J3.addEventListener("mousedown", JN, Jf);
      J3.addEventListener("touchstart", JN, Jz);
      window.addEventListener("mousemove", JT, Jf);
      window.addEventListener("touchmove", JT, Jz);
      window.addEventListener("mouseup", JA, Jf);
      window.addEventListener("touchend", JA, Jf);
      window.addEventListener("touchcancel", JA, Jf);
      try {
        window.addEventListener("pagehide", () => {
          try {
            Jx.abort();
          } catch (Jb) {}
        }, {
          once: true
        });
      } catch (Jb) {}
    })();
    (document.body || document.documentElement).appendChild(J3);
    J9();
    Ju();
    JD();
    try {
      PS();
    } catch (JC) {}
    let Jp = false;
    function Jj() {
      if (Jp || J3.__nxDragging) {
        return;
      }
      Jp = true;
      requestAnimationFrame(() => {
        Jp = false;
        try {
          J8();
        } catch (JU) {}
      });
    }
    window.addEventListener("resize", Jj, {
      passive: true
    });
    F(() => {
      if (J6 !== "expanded") {
        Jj();
      }
    }, 2000);
  }
  function Ps() {
    if (document.getElementById(Dw)) {
      return;
    }
    if (uG) {
      return;
    }
    uG = true;
    const J3 = Date.now();
    let J4 = false;
    let J5 = null;
    let J6 = null;
    let J7 = null;
    const J8 = () => {
      uG = false;
      try {
        if (J5) {
          J5.disconnect();
        }
      } catch (JP) {}
      try {
        window.removeEventListener("ext:branding-updated", Ju);
      } catch (JJ) {}
      try {
        window.removeEventListener(uu, Ju);
      } catch (JH) {}
      try {
        window.removeEventListener(uD, Ju);
      } catch (JM) {}
      if (J6) {
        clearTimeout(J6);
      }
      if (J7) {
        clearTimeout(J7);
      }
    };
    const J9 = JP => {
      if (J4) {
        return;
      }
      if (!JP && !ul(J3)) {
        return;
      }
      J4 = true;
      J8();
      try {
        PK();
      } catch (JJ) {}
    };
    function Ju() {
      if (J4) {
        return;
      }
      if (document.getElementById(u4)) {
        uM = true;
        return;
      }
      J9(false);
    }
    try {
      J5 = new MutationObserver(Ju);
      J5.observe(document.documentElement, {
        childList: true,
        subtree: true
      });
    } catch (JP) {}
    try {
      window.addEventListener("ext:branding-updated", Ju);
    } catch (JJ) {}
    try {
      window.addEventListener(uu, Ju);
    } catch (JH) {}
    try {
      window.addEventListener(uD, Ju);
    } catch (JM) {}
    const JD = () => {
      if (J4) {
        return;
      }
      Ju();
      J6 = setTimeout(JD, 120);
    };
    JD();
    J7 = setTimeout(() => {
      if (J4) {
        return;
      }
      if (document.getElementById(u4)) {
        return;
      }
      uB("rail-hard-timeout");
      uM = true;
      J9(true);
    }, u9);
  }
  if (document.body) {
    Ps();
  } else {
    document.addEventListener("DOMContentLoaded", Ps, {
      once: true
    });
  }
  let Pw = 0;
  const Pi = setInterval(() => {
    Pw++;
    if (!ul(uP)) {
      if (Pw >= 20) {
        clearInterval(Pi);
      }
      return;
    }
    const J3 = DK.some(J5 => document.getElementById(J5));
    const J4 = !!document.getElementById(Dw);
    if (J3 || !J4) {
      try {
        Ps();
      } catch (J5) {}
    }
    if (Pw >= 20) {
      clearInterval(Pi);
    }
  }, 500);
  (function J3() {
    if (window.__nexus_pro_rewrite_btn_installed) {
      return;
    }
    window.__nexus_pro_rewrite_btn_installed = true;
    const J4 = "ext-native-rewrite-btn";
    const J5 = "ext-native-rewrite-style";
    const J6 = (window.__NEXUS_SUPABASE_URL__ || I) + "/functions/v1/rewrite-prompt";
    const J7 = 20;
    const J8 = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72Z\"/><path d=\"m14 7 3 3\"/><path d=\"M5 6v4\"/><path d=\"M19 14v4\"/><path d=\"M10 2v2\"/><path d=\"M7 8H3\"/><path d=\"M21 16h-4\"/><path d=\"M11 3H9\"/></svg>";
    const J9 = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\"><path d=\"M21 12a9 9 0 1 1-6.2-8.55\"/></svg>";
    if (!document.getElementById(J5)) {
      const JX = document.createElement("style");
      JX.id = J5;
      JX.textContent = "\n        #" + J4 + "{\n          --nx-h:32px;--nx-radius:9999px;\n          --nx-fg:var(--fg-primary,#0f172a);\n          --nx-fg-muted:var(--fg-secondary,#64748b);\n          --nx-surface:rgba(255,255,255,0.55);\n          --nx-border:rgba(15,23,42,0.10);\n          --nx-ring:rgba(124,58,237,0.40);\n          --nx-shadow:0 1px 0 rgba(255,255,255,.6) inset,0 1px 2px rgba(15,23,42,.06);\n          display:inline-flex;align-items:center;justify-content:center;gap:7px;\n          height:var(--nx-h);min-width:var(--nx-h);padding:0 13px;\n          border:1px solid var(--nx-border);border-radius:var(--nx-radius);\n          background:var(--nx-surface);color:var(--nx-fg);\n          backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);\n          font:600 12px/1 ui-sans-serif,system-ui,-apple-system,\"Segoe UI\",sans-serif;\n          letter-spacing:.01em;white-space:nowrap;cursor:pointer;outline:none;\n          box-shadow:var(--nx-shadow);opacity:.55;margin-left:6px;box-sizing:border-box;\n          transition:opacity .2s ease,background .18s ease,border-color .18s ease,box-shadow .25s ease,transform .12s ease,color .18s ease;\n        }\n        html.dark #" + J4 + "{\n          --nx-fg:#fafafa;--nx-fg-muted:rgba(255,255,255,.55);\n          --nx-surface:rgba(255,255,255,0.04);--nx-border:rgba(255,255,255,0.10);\n          --nx-shadow:0 1px 0 rgba(255,255,255,.06) inset,0 1px 2px rgba(0,0,0,.4);\n        }\n        #" + J4 + ".has-text{\n          opacity:1;\n          background:linear-gradient(135deg,rgba(168,85,247,.10),rgba(236,72,153,.08));\n          border-color:rgba(168,85,247,.35);\n        }\n        #" + J4 + ".has-text:hover{\n          background:linear-gradient(135deg,rgba(168,85,247,.18),rgba(236,72,153,.14));\n          border-color:rgba(168,85,247,.55);\n          box-shadow:var(--nx-shadow),0 4px 14px -4px rgba(168,85,247,.45);\n          transform:translateY(-.5px);\n        }\n        #" + J4 + ".has-text:active{transform:translateY(.5px);}\n        #" + J4 + ":focus-visible{box-shadow:var(--nx-shadow),0 0 0 3px var(--nx-ring);}\n        #" + J4 + " svg{width:14px;height:14px;flex:none;color:#a855f7;filter:drop-shadow(0 0 4px rgba(168,85,247,.45));}\n        #" + J4 + ":not(.has-text) svg{color:var(--nx-fg-muted);filter:none;}\n        #" + J4 + ".loading{pointer-events:none;opacity:.85;}\n        #" + J4 + ".loading svg{animation:nxRwSpin .9s linear infinite !important;color:#a855f7 !important;transform-origin:50% 50%;}\n        @keyframes nxRwSpin{from{transform:rotate(0)}to{transform:rotate(360deg)}}\n        #" + J4 + ".flash-ok{border-color:#10b981 !important;box-shadow:var(--nx-shadow),0 0 0 3px rgba(16,185,129,.22);}\n        #" + J4 + ".flash-ok svg{color:#10b981 !important;}\n        #" + J4 + ".flash-err{border-color:#ef4444 !important;box-shadow:var(--nx-shadow),0 0 0 3px rgba(239,68,68,.22);animation:nxRwShake .35s;}\n        #" + J4 + ".flash-err svg{color:#ef4444 !important;}\n        @keyframes nxRwShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}\n      ";
      document.head.appendChild(JX);
    }
    function Ju() {
      const Jl = document.querySelector("form#chat-input") || document.querySelector("form[data-chat-input]");
      if (!Jl) {
        return null;
      }
      return Jl.querySelector("[contenteditable=\"true\"].ProseMirror") || Jl.querySelector("[contenteditable=\"true\"]") || Jl.querySelector("textarea");
    }
    function JD() {
      const Jl = document.querySelector("form#chat-input") || document.querySelector("form[data-chat-input]");
      if (!Jl) {
        return null;
      }
      const JI = Jl.querySelector("#chatinput-send-message-button") || Jl.querySelector("button[type=\"submit\"]");
      if (JI && JI.parentElement) {
        return JI.parentElement;
      }
      const Jt = Jl.querySelector("[data-testid=\"chat-input-action-menu-trigger\"]");
      if (Jt && Jt.parentElement) {
        return Jt.parentElement;
      }
      return Jl;
    }
    function JP(Jl) {
      if (!Jl) {
        return "";
      }
      if (Jl.tagName === "TEXTAREA") {
        return Jl.value || "";
      }
      return (Jl.innerText || Jl.textContent || "").trim();
    }
    function JJ(Jl, JI) {
      if (!Jl) {
        return;
      }
      if (Jl.tagName === "TEXTAREA") {
        try {
          const Jt = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value").set;
          Jt.call(Jl, JI);
        } catch (JE) {
          Jl.value = JI;
        }
        Jl.dispatchEvent(new Event("input", {
          bubbles: true
        }));
        return;
      }
      try {
        Jl.focus();
        const Jm = window.getSelection();
        const Jp = document.createRange();
        Jp.selectNodeContents(Jl);
        Jm.removeAllRanges();
        Jm.addRange(Jp);
        if (!document.execCommand("insertText", false, JI)) {
          Jl.innerHTML = "<p>" + JI.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\n/g, "<br>") + "</p>";
          Jl.dispatchEvent(new InputEvent("input", {
            inputType: "insertText",
            data: JI,
            bubbles: true
          }));
        }
        const Jj = document.createRange();
        Jj.selectNodeContents(Jl);
        Jj.collapse(false);
        Jm.removeAllRanges();
        Jm.addRange(Jj);
      } catch (JV) {
        j("setEditorText falhou:", JV);
      }
    }
    let JH = null;
    let JM = null;
    function JG() {
      if (!JH || !JM) {
        return;
      }
      const Jl = JP(JM).trim().length;
      const JI = Jl >= J7;
      JH.classList.toggle("has-text", JI);
      JH.setAttribute("aria-disabled", JI ? "false" : "true");
      JH.setAttribute("aria-label", JI ? "Reescrever prompt com IA" : "Digite pelo menos " + J7 + " caracteres para reescrever (" + Jl + "/" + J7 + ")");
    }
    function Jy(Jl, JI) {
      if (!Jl) {
        return;
      }
      Jl.classList.add("flash-err");
      setTimeout(() => Jl.classList.remove("flash-err"), 900);
      try {
        j("rewrite abort:", JI);
      } catch (Jt) {}
    }
    async function Jv(Jl) {
      const JI = Ju();
      if (!JI) {
        Jy(Jl, "no-editor");
        return;
      }
      const Jt = JP(JI).trim();
      if (Jt.length < J7) {
        Jy(Jl, "min-chars");
        return;
      }
      const JE = window.__NEXUS_LICENSE_KEY__ || "";
      if (!JE) {
        Jy(Jl, "no-license");
        return;
      }
      Jl.classList.add("loading");
      Jl.innerHTML = J9 + "<span>Reescrevendo…</span>";
      try {
        const Jm = await fetch(J6, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            "x-license-key": JE,
            "x-ext-version": window.__NEXUS_PRO_CORE__ && window.__NEXUS_PRO_CORE__.version || "core-1.0"
          },
          body: JSON.stringify({
            text: Jt,
            session_id: null
          })
        });
        const Jp = await Jm.json().catch(() => ({}));
        if (Jm.ok && Jp.success !== false && Jp.rewritten_text) {
          JJ(JI, Jp.rewritten_text);
          Jl.classList.add("flash-ok");
          setTimeout(() => Jl.classList.remove("flash-ok"), 900);
        } else {
          Jy(Jl, Jp?.error || "http-" + Jm.status);
        }
      } catch (Jj) {
        Jy(Jl, Jj && (Jj.message || String(Jj)) || "network");
      } finally {
        Jl.classList.remove("loading");
        Jl.innerHTML = J8 + "<span>Reescrever</span>";
        JG();
      }
    }
    function JL() {
      const Jl = Ju();
      if (!Jl) {
        return;
      }
      const JI = JD();
      if (!JI) {
        return;
      }
      let Jt = document.getElementById(J4);
      if (!Jt) {
        Jt = document.createElement("button");
        Jt.type = "button";
        Jt.id = J4;
        Jt.setAttribute("aria-label", "Reescrever prompt com IA");
        Jt.innerHTML = J8 + "<span>Reescrever</span>";
        Jt.addEventListener("click", Jm => {
          Jm.preventDefault();
          Jm.stopPropagation();
          Jv(Jt);
        });
      }
      const JE = JI.querySelector("#chatinput-send-message-button") || JI.querySelector("button[type=\"submit\"]");
      if (JE && JE.parentElement === JI) {
        if (Jt.nextSibling !== JE) {
          JI.insertBefore(Jt, JE);
        }
      } else if (Jt.parentNode !== JI) {
        JI.appendChild(Jt);
      }
      JH = Jt;
      JM = Jl;
      if (!Jl.__nxRwBound) {
        Jl.__nxRwBound = true;
        const Jm = () => JG();
        Jl.addEventListener("input", Jm);
        Jl.addEventListener("keyup", Jm);
        Jl.addEventListener("focus", Jm);
        Jl.addEventListener("blur", () => setTimeout(Jm, 50));
      }
      JG();
    }
    try {
      let Jl = false;
      const JI = "form#chat-input, #chatinput-send-message-button, [contenteditable=\"true\"], textarea";
      const Jt = Jp => {
        try {
          for (const Jj of Jp || []) {
            if (Jj.type !== "childList") {
              continue;
            }
            for (const JV of Array.from(Jj.addedNodes || []).slice(0, 20)) {
              if (!JV || JV.nodeType !== 1) {
                continue;
              }
              if (JV.matches?.(JI) || JV.querySelector?.(JI)) {
                return true;
              }
            }
          }
        } catch (JY) {
          return true;
        }
        return false;
      };
      const JE = () => {
        if (Jl) {
          return;
        }
        Jl = true;
        requestAnimationFrame(() => {
          Jl = false;
          try {
            JL();
          } catch (Jp) {}
        });
      };
      const Jm = new MutationObserver(Jp => {
        if (Jt(Jp)) {
          JE();
        }
      });
      if (document.body) {
        Jm.observe(document.body, {
          childList: true,
          subtree: true
        });
      } else {
        document.addEventListener("DOMContentLoaded", () => Jm.observe(document.body, {
          childList: true,
          subtree: true
        }), {
          once: true
        });
      }
    } catch (Jp) {}
    let JF = 0;
    const JB = setInterval(() => {
      try {
        JL();
      } catch (Jj) {}
      if (++JF > 30) {
        clearInterval(JB);
      }
    }, 500);
    if (document.body) {
      JL();
    } else {
      document.addEventListener("DOMContentLoaded", JL, {
        once: true
      });
    }
  })();
  (function J4() {
    var J5 = "(max-width: 1023.98px)";
    var J6 = "nx-mobile-rail-handle";
    var J7 = "nx-mobile-rail-backdrop";
    var J8 = "nx-mobile-edge-handle";
    var J9 = ["nx-compact", "nx-expanded", "nx-collapsed"];
    var Ju = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"9 18 15 12 9 6\"/></svg>";
    var JD = null;
    try {
      JD = window.matchMedia(J5);
    } catch (Jp) {}
    var JP = false;
    var JJ = null;
    var JH = false;
    function JM() {
      if (JD) {
        return JD.matches;
      } else {
        return window.innerWidth < 1024;
      }
    }
    function JG() {
      return document.getElementById("nexus-pro-monitor-widget-v2");
    }
    function Jy(Jj) {
      for (var JV = 0; JV < J9.length; JV++) {
        if (Jj.classList.contains(J9[JV])) {
          return true;
        }
      }
      return false;
    }
    function Jv() {
      var Jj = document.getElementById(J6);
      if (Jj && Jj.parentNode) {
        Jj.parentNode.removeChild(Jj);
      }
      var JV = document.getElementById(J7);
      if (JV && JV.parentNode) {
        JV.parentNode.removeChild(JV);
      }
    }
    function JL() {
      var Jj = document.getElementById(J8);
      if (!Jj) {
        Jj = document.createElement("button");
        Jj.id = J8;
        Jj.type = "button";
        Jj.setAttribute("aria-label", "Abrir Nexus PRO");
        Jj.innerHTML = Ju;
        Jj.addEventListener("click", function (JV) {
          JV.preventDefault();
          JV.stopPropagation();
          var JY = JG();
          if (!JY) {
            return;
          }
          JB(function () {
            JY.classList.remove("nx-collapsed");
            JY.classList.add("nx-compact");
          });
          JF();
        });
        document.body.appendChild(Jj);
      }
      return Jj;
    }
    function JF() {
      var Jj = JL();
      var JV = JG();
      var JY = JM() && JV && JV.classList.contains("nx-collapsed");
      Jj.classList.toggle("nx-visible", !!JY);
    }
    function JB(Jj) {
      if (JP) {
        try {
          Jj();
        } catch (JY) {}
        return;
      }
      JP = true;
      try {
        if (JJ) {
          JJ.disconnect();
        }
      } catch (JO) {}
      try {
        Jj();
      } catch (Jn) {}
      try {
        var JV = JG();
        if (JJ && JV) {
          JJ.observe(JV, {
            attributes: true,
            attributeFilter: ["class"]
          });
        }
      } catch (JS) {}
      JP = false;
    }
    function JX() {
      var Jj = JG();
      if (!Jj) {
        return;
      }
      if (!JM()) {
        return;
      }
      JB(function () {
        if (Jj.classList.contains("nx-mobile-open")) {
          Jj.classList.remove("nx-mobile-open");
        }
        if (!Jy(Jj)) {
          Jj.classList.add("nx-collapsed");
        }
      });
    }
    function Jl() {
      Jv();
      JX();
      JF();
    }
    var JI = 0;
    var Jt = setInterval(function () {
      if (JG()) {
        clearInterval(Jt);
        Jl();
        Jm();
      } else if (++JI > 60) {
        clearInterval(Jt);
      }
    }, 300);
    function JE() {
      if (JH) {
        return;
      }
      JH = true;
      requestAnimationFrame(function () {
        JH = false;
        Jl();
      });
    }
    if (JD && JD.addEventListener) {
      JD.addEventListener("change", JE);
    } else if (JD && JD.addListener) {
      JD.addListener(JE);
    }
    window.addEventListener("resize", JE, {
      passive: true
    });
    JJ = new MutationObserver(function (Jj) {
      if (JP) {
        return;
      }
      var JV = JG();
      if (!JV) {
        return;
      }
      var JY = false;
      for (var JO = 0; JO < Jj.length; JO++) {
        var Jn = Jj[JO];
        if (Jn.type === "attributes" && Jn.attributeName === "class") {
          if (JM() && !Jy(JV)) {
            JY = true;
            break;
          }
        }
      }
      if (JY) {
        JX();
        JF();
      }
    });
    function Jm() {
      var Jj = JG();
      if (Jj) {
        try {
          JJ.observe(Jj, {
            attributes: true,
            attributeFilter: ["class"]
          });
        } catch (JV) {}
      } else {
        setTimeout(Jm, 500);
      }
    }
  })();
  (function J5() {
    if (window.__NEXUS_MARKETPLACE_INIT__) {
      return;
    }
    window.__NEXUS_MARKETPLACE_INIT__ = true;
    var J6 = window.__NEXUS_PRO_CORE__ && window.__NEXUS_PRO_CORE__.version || "1.0.0";
    var J7 = "https://guardstone-admin.lovable.app/extensao-core-marketplace.js?v=" + J6;
    var J8 = null;
    function J9() {
      if (window.__NEXUS_MARKETPLACE__ && typeof window.__NEXUS_MARKETPLACE__.open === "function") {
        return Promise.resolve(window.__NEXUS_MARKETPLACE__);
      }
      if (J8) {
        return J8;
      }
      J8 = new Promise(function (JG, Jy) {
        var Jv = document.createElement("script");
        Jv.src = J7;
        Jv.async = true;
        Jv.onload = function () {
          if (window.__NEXUS_MARKETPLACE__) {
            JG(window.__NEXUS_MARKETPLACE__);
          } else {
            Jy(new Error("marketplace_bundle_missing_global"));
          }
        };
        Jv.onerror = function () {
          J8 = null;
          Jy(new Error("marketplace_bundle_load_failed"));
        };
        (document.head || document.documentElement).appendChild(Jv);
      });
      return J8;
    }
    function Ju() {
      if (typeof window.__nxFindNativeChat === "function") {
        try {
          return window.__nxFindNativeChat();
        } catch (JF) {}
      }
      var JG = document.querySelector("form[data-chat=\"true\"]") || document.querySelector("[data-chat-panel=\"true\"] form") || document.querySelector("form:has([contenteditable=\"true\"])") || document.querySelector("form:has(textarea)");
      if (!JG) {
        var Jy = document.querySelector(".ProseMirror[contenteditable=\"true\"]");
        if (Jy) {
          JG = Jy.closest("form") || Jy.parentElement;
        }
      }
      if (!JG) {
        return null;
      }
      var Jv = JG.querySelector("[contenteditable=\"true\"]") || JG.querySelector(".ProseMirror") || JG.querySelector("textarea");
      var JL = JG.querySelector("#chatinput-send-message-button") || JG.querySelector("button[type=\"submit\"]");
      return {
        form: JG,
        editor: Jv,
        sendBtn: JL
      };
    }
    function JD(JG) {
      if (!JG) {
        return;
      }
      try {
        var Jy = Ju();
        var Jv = Jy && Jy.editor;
        if (!Jv) {
          console.warn("[Nexus][marketplace] Editor do Lovable não encontrado.");
          return;
        }
        if (Jv.tagName === "TEXTAREA") {
          var JL = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value").set;
          JL.call(Jv, JG);
          Jv.dispatchEvent(new Event("input", {
            bubbles: true
          }));
          Jv.focus();
        } else {
          Jv.focus();
          if (typeof window.__nxClearNativeEditor === "function") {
            try {
              window.__nxClearNativeEditor(Jv);
            } catch (JB) {}
          }
          Jv.focus();
          var JF = document.execCommand("insertText", false, JG);
          if (!JF) {
            Jv.innerHTML = "<p>" + String(JG).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>") + "</p>";
            Jv.dispatchEvent(new InputEvent("input", {
              inputType: "insertText",
              data: JG,
              bubbles: true
            }));
          }
        }
      } catch (JX) {
        console.warn("[Nexus][marketplace] Falha ao injetar prompt:", JX);
      }
    }
    function JP() {
      J9().then(function (JG) {
        var Jy = window.__NEXUS_PROJECT_ID__ || null;
        if (!Jy) {
          try {
            var Jv = String(location.pathname).match(/\/projects\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i);
            if (Jv) {
              Jy = Jv[1];
            }
          } catch (JF) {}
        }
        var JL = window.__NEXUS_LOVABLE_TOKEN__ || null;
        if (!Jy) {
          console.warn("[Nexus][marketplace] projeto_id não detectado em", location.pathname);
        }
        if (!JL) {
          console.warn("[Nexus][marketplace] token_lovable ainda não capturado — clique em qualquer mensagem do chat e tente novamente.");
        }
        JG.open({
          licenseKey: localStorage.getItem("lovable_pro_license") || "",
          projetoId: Jy,
          tokenLovable: JL,
          onInstallPrompt: JD
        });
      }).catch(function (JG) {
        console.error("[Nexus][marketplace] Falha ao carregar bundle:", JG);
        try {
          alert("Não foi possível carregar a loja. Verifique sua conexão e tente novamente.");
        } catch (Jy) {}
      });
    }
    window.__NEXUS_OPEN_MARKETPLACE__ = JP;
    var JJ = 0;
    var JH = setInterval(function () {
      var JG = document.getElementById("btn-open-marketplace");
      if (JG && JG.dataset.bound !== "1") {
        JG.dataset.bound = "1";
        JG.addEventListener("click", function (Jy) {
          Jy.preventDefault();
          Jy.stopPropagation();
          JP();
        });
      }
      if (++JJ > 50) {
        clearInterval(JH);
      }
    }, 300);
    var JM = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M3 9l1-5h16l1 5\"/><path d=\"M5 9v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9\"/><path d=\"M9 22V12h6v10\"/><path d=\"M3 9h18\"/></svg>";
    (function JG() {
      var Jy = "nexus-chat-composer-marketplace-btn";
      var Jv = "nexus-chat-header-marketplace-btn";
      function JL(JE, Jm) {
        var Jp = document.createElement("button");
        Jp.id = JE;
        Jp.type = "button";
        Jp.title = "Loja de efeitos / funcionalidades";
        Jp.setAttribute("aria-label", "Loja de efeitos / funcionalidades");
        Jp.setAttribute("data-nexus-injected", "1");
        var Jj = Jm || 28;
        Jp.style.cssText = "display:inline-flex;align-items:center;justify-content:center;width:" + Jj + "px;height:" + Jj + "px;border-radius:8px;border:1px solid rgba(148,163,184,0.25);background:transparent;color:currentColor;cursor:pointer;transition:background .15s ease,transform .12s ease;margin:0 4px;";
        Jp.innerHTML = JM;
        Jp.addEventListener("mouseenter", function () {
          Jp.style.background = "rgba(148,163,184,0.16)";
        });
        Jp.addEventListener("mouseleave", function () {
          Jp.style.background = "transparent";
        });
        Jp.addEventListener("click", function (JV) {
          JV.preventDefault();
          JV.stopPropagation();
          Jp.style.transform = "scale(0.92)";
          setTimeout(function () {
            Jp.style.transform = "";
          }, 120);
          JP();
        });
        return Jp;
      }
      function JF() {
        if (document.getElementById(Jy)) {
          return true;
        }
        var JE = Ju();
        if (!JE || !JE.form) {
          return false;
        }
        var Jm = JE.sendBtn || JE.form.querySelector("#chatinput-send-message-button") || JE.form.querySelector("button[type=\"submit\"]");
        var Jp = JE.form.querySelector("button[aria-label*=\"attach\" i], button[aria-label*=\"anex\" i], button[aria-label*=\"add\" i], button[aria-label*=\"adicion\" i], button[data-testid*=\"attach\" i], button[data-testid*=\"add\" i]");
        if (!Jp) {
          var Jj = JE.form.querySelectorAll("button");
          for (var JV = 0; JV < Jj.length; JV++) {
            var JY = Jj[JV];
            if (JY === Jm) {
              continue;
            }
            if (JY.id === Jy) {
              continue;
            }
            Jp = JY;
            break;
          }
        }
        if (!Jp || !Jp.parentElement) {
          return false;
        }
        var JO = JL(Jy, 28);
        if (Jp.nextSibling) {
          Jp.parentElement.insertBefore(JO, Jp.nextSibling);
        } else {
          Jp.parentElement.appendChild(JO);
        }
        return true;
      }
      function JB() {
        var JE = document.getElementById(Jv);
        if (JE && JE.parentNode) {
          JE.parentNode.removeChild(JE);
        }
      }
      function JX() {
        try {
          JF();
        } catch (JE) {}
        try {
          JB();
        } catch (Jm) {}
      }
      JX();
      var Jl = new MutationObserver(function () {
        JX();
      });
      Jl.observe(document.documentElement, {
        childList: true,
        subtree: true
      });
      var JI = 0;
      var Jt = setInterval(function () {
        JX();
        if (++JI > 60) {
          clearInterval(Jt);
        }
      }, 5000);
    })();
  })();
  p("core v1.0.0 pronto — monitor:", O() ? "ON" : "OFF");
})();
