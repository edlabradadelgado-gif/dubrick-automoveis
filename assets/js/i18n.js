/* ============================================================
   Du'Brick — sistema de idiomas (PT-BR padrão / ES opcional)
   ------------------------------------------------------------
   - Traduz os textos estáticos das páginas (dicionário em i18n-pt-es.js)
   - O app.js usa I18N.t()/I18N.veiculo() para o conteúdo dinâmico
   - A escolha fica salva em localStorage ("dubrick-idioma")
   - Também aceita ?lang=es ou ?lang=pt na URL
   ============================================================ */
(function () {
  "use strict";

  const CHAVE = "dubrick-idioma";
  const DIC = globalThis.I18N_DICIONARIO || {};
  const TERMOS = globalThis.I18N_TERMOS_ES || {};
  const VEIC_ES = globalThis.I18N_VEICULOS_ES || {};

  function lerUrl() {
    try {
      const p = new URLSearchParams(location.search);
      const l = (p.get("lang") || p.get("idioma") || "").toLowerCase();
      return l === "es" || l === "pt" ? l : null;
    } catch {
      return null;
    }
  }

  function lerSalvo() {
    try {
      const l = localStorage.getItem(CHAVE);
      return l === "es" || l === "pt" ? l : null;
    } catch {
      return null;
    }
  }

  let atual = lerUrl() || lerSalvo() || "pt";

  const ouvintes = [];
  const origTexto = new WeakMap(); // node -> texto original em PT
  const origAtrib = new WeakMap(); // element -> { attr: valor original }
  const origTitulo = document.title;
  const ATRIBUTOS = ["placeholder", "aria-label", "title", "alt"];
  const TAGS_IGNORADAS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE", "TEXTAREA", "CODE"]);

  function ignorado(el, permitirTextarea) {
    let n = el;
    while (n && n.nodeType === 1) {
      if (n.hasAttribute && n.hasAttribute("data-no-i18n")) return true;
      if (TAGS_IGNORADAS.has(n.tagName) && !(permitirTextarea && n.tagName === "TEXTAREA")) return true;
      n = n.parentNode;
    }
    return false;
  }

  function traduzirChave(src) {
    if (typeof src !== "string") return null;
    const m = src.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!m) return null;
    const chave = m[2];
    if (!chave) return null;
    if (Object.prototype.hasOwnProperty.call(DIC, chave)) return m[1] + DIC[chave] + m[3];
    return null;
  }

  function aplicarTexto(es) {
    if (!document.body) return;
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = w.nextNode())) {
      const pai = node.parentElement;
      if (!pai || ignorado(pai)) continue;
      if (!origTexto.has(node)) origTexto.set(node, node.nodeValue);
      const src = origTexto.get(node);
      if (!es) {
        if (node.nodeValue !== src) node.nodeValue = src;
        continue;
      }
      const t = traduzirChave(src);
      if (t !== null) {
        if (node.nodeValue !== t) node.nodeValue = t;
      } else if (node.nodeValue !== src) {
        node.nodeValue = src;
      }
    }
  }

  function aplicarAtributos(es) {
    if (document.body) {
      const els = document.body.querySelectorAll("[placeholder], [aria-label], [title], [alt]");
      els.forEach((el) => {
        if (ignorado(el, true)) return;
        let mapa = origAtrib.get(el);
        if (!mapa) {
          mapa = {};
          origAtrib.set(el, mapa);
        }
        ATRIBUTOS.forEach((attr) => {
          if (!el.hasAttribute(attr)) return;
          if (!(attr in mapa)) mapa[attr] = el.getAttribute(attr);
          const src = mapa[attr];
          if (es) {
            const t = traduzirChave(src);
            if (t !== null) {
              if (el.getAttribute(attr) !== t.trim()) el.setAttribute(attr, t.trim());
            } else if (el.getAttribute(attr) !== src) {
              el.setAttribute(attr, src);
            }
          } else if (el.getAttribute(attr) !== src) {
            el.setAttribute(attr, src);
          }
        });
      });
    }

    // <head>: título, descrição e Open Graph
    if (es) {
      const t = traduzirChave(origTitulo);
      if (t !== null) document.title = t.trim();
    } else {
      document.title = origTitulo;
    }
    document
      .querySelectorAll(
        'meta[name="description"], meta[property="og:title"], meta[property="og:description"], meta[name="twitter:title"], meta[name="twitter:description"]'
      )
      .forEach((el) => {
        let mapa = origAtrib.get(el);
        if (!mapa) {
          mapa = {};
          origAtrib.set(el, mapa);
        }
        if (!("content" in mapa)) mapa.content = el.getAttribute("content") || "";
        const src = mapa.content;
        if (es) {
          const t = traduzirChave(src);
          if (t !== null) {
            if (el.getAttribute("content") !== t.trim()) el.setAttribute("content", t.trim());
          } else if (el.getAttribute("content") !== src) {
            el.setAttribute("content", src);
          }
        } else if (el.getAttribute("content") !== src) {
          el.setAttribute("content", src);
        }
      });
  }

  function atualizarBotoes() {
    document.querySelectorAll("[data-idioma]").forEach((b) => {
      b.setAttribute("aria-pressed", b.dataset.idioma === atual ? "true" : "false");
    });
  }

  function aplicarDom() {
    const es = atual === "es";
    document.documentElement.lang = es ? "es" : "pt-BR";
    if (document.body) {
      aplicarTexto(es);
      aplicarAtributos(es);
    }
    atualizarBotoes();
  }

  function definir(lang, opts = {}) {
    if (lang !== "es" && lang !== "pt") return;
    atual = lang;
    try {
      localStorage.setItem(CHAVE, lang);
    } catch {
      /* localStorage indisponível (file:// restrito etc.) */
    }
    if (!opts.manterUrl) {
      try {
        const u = new URL(location.href);
        if (u.searchParams.has("lang") || u.searchParams.has("idioma")) {
          u.searchParams.delete("lang");
          u.searchParams.delete("idioma");
          history.replaceState(null, "", u.pathname + u.search + u.hash);
        }
      } catch {
        /* file:// pode bloquear history */
      }
    }
    aplicarDom();
    ouvintes.forEach((cb) => {
      try {
        cb(lang);
      } catch (e) {
        console.error("Erro ao atualizar conteúdo dinâmico do idioma:", e);
      }
    });
  }

  function init() {
    aplicarDom();
    document.querySelectorAll("[data-idioma]").forEach((b) => {
      if (b.dataset.i18nBound) return;
      b.dataset.i18nBound = "1";
      b.addEventListener("click", () => {
        if (b.dataset.idioma !== atual) definir(b.dataset.idioma);
      });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  globalThis.I18N = {
    lang: () => atual,
    isEs: () => atual === "es",
    t: (pt, es) => (atual === "es" ? es : pt),
    set: (lang) => definir(lang),
    onChange: (cb) => {
      if (typeof cb === "function") ouvintes.push(cb);
    },
    traduzirTermo: (x) => {
      if (x == null) return x;
      if (atual !== "es") return x;
      return Object.prototype.hasOwnProperty.call(TERMOS, x) ? TERMOS[x] : x;
    },
    veiculo: (v) => {
      if (atual !== "es" || !v) return v;
      const tr = (x) => (x == null ? x : Object.prototype.hasOwnProperty.call(TERMOS, x) ? TERMOS[x] : x);
      const bruto = VEIC_ES[v.slug];
      const over = typeof bruto === "string" ? { descricao: bruto } : bruto || {};
      const out = Object.assign({}, v);
      out.selo = over.selo !== undefined ? over.selo : tr(v.selo);
      out.condicao = over.condicao !== undefined ? over.condicao : tr(v.condicao);
      out.financiamentoNota =
        over.financiamentoNota !== undefined ? over.financiamentoNota : tr(v.financiamentoNota);
      out.descricao = over.descricao !== undefined ? over.descricao : v.descricao;
      out.destaques = over.destaques !== undefined ? over.destaques : (v.destaques || []).map(tr);
      out.opcionais = over.opcionais !== undefined ? over.opcionais : (v.opcionais || []).map(tr);
      out.especificos =
        over.especificos !== undefined
          ? over.especificos
          : (v.especificos || []).map((par) => [tr(par[0]), tr(par[1])]);
      out.carroceria = tr(v.carroceria);
      out.combustivel = tr(v.combustivel);
      out.cor = v.cor ? tr(v.cor) : v.cor;
      return out;
    },
  };
})();
