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
       
