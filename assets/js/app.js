/* ============================================================
   Du'Brick Automóveis — lógica do site
   Catálogo, filtros, simulador, página do veículo, formulários
   ============================================================ */
(function () {
  "use strict";

  const D = globalThis.DUBRICK;
  if (!D) return;
  const C = D.config;
  const FIN = C.financiamento;
  const BASE = document.body.dataset.base || "./";
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------------- Idiomas (PT-BR / ES) ---------------- */
  const I18N = globalThis.I18N || null;
  const isES = () => Boolean(I18N && I18N.isEs && I18N.isEs());
  const tr = (pt, es) => (isES() ? es : pt);
  const cv = (v) => (I18N && I18N.veiculo ? I18N.veiculo(v) : v);
  const refreshers = {};

  /* ---------------- Utilidades ---------------- */
  const fmtBRL = (n) =>
    (Number(n) || 0).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
      maximumFractionDigits: 0,
    });

  const fmtNum = (n) => Math.round(Number(n) || 0).toLocaleString("pt-BR");

  const fmtKm = (km) => (km == null ? tr("Consulte", "Consultar") : `${fmtNum(km)} km`);

  const norm = (s) =>
    String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c]));

  const waLink = (msg) =>
    `https://wa.me/${C.whatsapp}${msg ? `?text=${encodeURIComponent(msg)}` : ""}`;

  const linkVeiculo = (v) => `${BASE}carro/${v.slug}.html`;

  const linkEstoque = (params = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, val]) => {
      if (val !== "" && val != null) qs.set(k, val);
    });
    const s = qs.toString();
    return `${BASE}estoque.html${s ? `?${s}` : ""}`;
  };

  /* ---------------- Financiamento ---------------- */
  const taxaPara = (ano) =>
    FIN.taxas.find((t) => Number(ano) >= t.aPartirDe) || FIN.taxas[FIN.taxas.length - 1];

  const calcParcela = (preco, ano, entradaPct = FIN.entradaPadrao, meses = FIN.prazoPadrao) => {
    const taxa = taxaPara(ano).taxaMensal;
    const financiado = Math.max(0, preco - preco * entradaPct);
    if (financiado === 0) return 0;
    return (financiado * taxa) / (1 - Math.pow(1 + taxa, -meses));
  };

  /* ---------------- Ícones ---------------- */
  const svg = (paths, size = 18, extra = "") =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${paths}</svg>`;

  const I = {
    arrow: (s = 18) => svg('<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>', s),
    arrowUpRight: (s = 16) => svg('<path d="M7 17 17 7"/><path d="M8 7h9v9"/>', s),
    phone: (s = 18) =>
      svg('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.81a2 2 0 0 1-.45 2.11L8.1 9.9a16 16 0 0 0 6 6l1.26-1.26a2 2 0 0 1 2.11-.45c.9.33 1.85.56 2.81.69A2 2 0 0 1 22 16.92z"/>', s),
    pin: (s = 18) =>
      svg('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>', s),
    check: (s = 16) => svg('<path d="M20 6 9 17l-5-5"/>', s),
    calendar: (s = 15) =>
      svg('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>', s),
    gauge: (s = 15) =>
      svg('<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>', s),
    gear: (s = 15) =>
      svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>', s),
    fuel: (s = 15) =>
      svg('<path d="M3 22h12"/><path d="M4 9h10"/><path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"/><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0V9.83a2 2 0 0 0-.59-1.42L18 5"/>', s),
    bank: (s = 22) =>
      svg('<path d="M3 21h18"/><path d="M5 21V10M9 21V10M15 21V10M19 21V10"/><path d="M2 10 12 4l10 6z"/>', s),
    repeat: (s = 22) =>
      svg('<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>', s),
    chat: (s = 22) =>
      svg('<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>', s),
    shield: (s = 16) =>
      svg('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>', s),
    wallet: (s = 16) =>
      svg('<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5"/><path d="M16 12h2"/>', s),
    spark: (s = 14) =>
      svg('<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>', s),
    instagram: (s = 18) =>
      svg('<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>', s),
    search: (s = 18) => svg('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>', s),
    info: (s = 16) => svg('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>', s),
  };

  const waIcon = (size = 18) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.78-1.48-1.76-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.91-2.2-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.8.37-.27.3-1.03 1.02-1.03 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49.7.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.34z"/><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.15c-1.54 0-3.04-.41-4.35-1.19l-.31-.18-3.12.82.83-3.04-.2-.33a8.2 8.2 0 0 1-1.26-4.32c0-4.54 3.7-8.23 8.24-8.23 4.54 0 8.23 3.69 8.23 8.23 0 4.54-3.7 8.24-8.06 8.24z"/></svg>`;

  /* ---------------- Ilustrações de carro (SVG) ---------------- */
  const CARROS = {
    SUV: {
      body: "M42 214 C40 190 52 172 86 164 L104 158 C112 110 140 80 196 74 L414 76 C472 80 512 108 542 146 L590 158 C610 164 620 178 618 200 L616 214 Z",
      win: "M120 148 C130 116 156 94 200 88 L308 87 L308 148 Z M324 87 L402 89 C438 93 466 112 490 146 L324 148 Z",
      head: "M580 164 L612 172 L612 183 L584 178 Z",
      tail: "M48 168 L66 162 L68 178 L50 184 Z",
      wheels: [156, 492],
      rail: [228, 416],
      seam: "M316 150 V212",
    },
    Hatch: {
      body: "M62 214 C60 190 74 172 106 164 L150 104 C170 90 194 84 226 84 L372 86 C420 90 450 108 476 144 L528 158 C558 165 574 182 572 204 L570 214 Z",
      win: "M166 146 L200 100 C210 96 222 96 236 96 L300 96 L300 146 Z M314 96 L368 98 C402 102 426 118 446 144 L314 146 Z",
      head: "M534 164 L568 172 L568 183 L536 178 Z",
      tail: "M68 166 L84 160 L86 176 L70 180 Z",
      wheels: [166, 476],
      rail: null,
      seam: "M307 149 V212",
    },
    Sedan: {
      body: "M40 214 C38 194 50 178 84 170 L120 162 L190 112 C212 96 240 88 280 88 L382 88 C420 88 448 98 472 120 L524 156 L584 164 C606 169 618 182 616 204 L614 214 Z",
      win: "M204 148 L232 108 C240 102 250 100 262 100 L314 100 L314 148 Z M328 100 L380 100 C406 102 428 112 448 134 L456 148 L328 148 Z",
      head: "M576 170 L608 178 L608 188 L578 184 Z",
      tail: "M46 176 L62 171 L64 182 L48 186 Z",
      wheels: [158, 486],
      rail: null,
      seam: "M320 151 V212",
    },
    Picape: {
      body: "M42 214 L42 150 C42 144 46 142 52 142 L256 142 L284 88 C290 84 296 82 304 82 L390 82 C412 84 432 98 452 120 L486 148 C520 152 560 160 584 166 C606 172 618 184 616 204 L614 214 Z",
      win: "M300 140 L314 97 L382 97 C402 99 420 110 436 130 L444 140 Z",
      head: "M578 170 L608 178 L608 188 L580 184 Z",
      tail: "M48 156 L62 152 L64 166 L50 170 Z",
      wheels: [152, 490],
      rail: null,
      seam: "M288 142 V212",
      bed: true,
    },
    Minivan: {
      body: "M48 214 C46 190 58 172 88 164 L102 104 C106 86 122 76 146 76 L400 78 C446 82 484 100 516 140 L568 154 C596 160 610 178 608 202 L606 214 Z",
      win: "M128 148 L140 100 C142 92 148 90 158 90 L238 90 L238 148 Z M252 90 L332 90 L332 148 L252 148 Z M346 90 L398 92 C424 96 446 110 464 146 L346 148 Z",
      head: "M562 158 L600 168 L600 179 L566 173 Z",
      tail: "M54 170 L70 164 L72 180 L56 184 Z",
      wheels: [162, 492],
      rail: null,
      seam: "M244 150 V212",
    },
  };

  let artSeq = 0;
  function carArt(carroceria) {
    const c = CARROS[carroceria] || CARROS.SUV;
    const id = `car${++artSeq}`;
    const wheels = c.wheels
      .map(
        (x) => `
      <g>
        <circle cx="${x}" cy="216" r="43" fill="#070708"/>
        <circle cx="${x}" cy="216" r="43" fill="none" stroke="#2a2a2f" stroke-width="2"/>
        <circle cx="${x}" cy="216" r="26" fill="#17171a"/>
        <circle cx="${x}" cy="216" r="15" fill="none" stroke="#a5a29d" stroke-width="4" stroke-dasharray="6 5"/>
        <circle cx="${x}" cy="216" r="6" fill="#dcd9d4"/>
      </g>`
      )
      .join("");

    return `
    <svg class="car-art" viewBox="0 0 640 280" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#f3f1ec"/>
          <stop offset="0.42" stop-color="#c9c6c0"/>
          <stop offset="0.78" stop-color="#86837e"/>
          <stop offset="1" stop-color="#4c4a47"/>
        </linearGradient>
        <linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2f3037"/>
          <stop offset="0.55" stop-color="#101013"/>
          <stop offset="1" stop-color="#060608"/>
        </linearGradient>
        <radialGradient id="${id}s" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#000" stop-opacity="0.62"/>
          <stop offset="1" stop-color="#000" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="326" cy="258" rx="296" ry="16" fill="url(#${id}s)"/>
      <ellipse cx="588" cy="202" rx="70" ry="38" fill="#ff6b00" opacity="0.13"/>
      <path d="${c.body}" fill="url(#${id}b)" stroke="rgba(255,255,255,0.35)" stroke-width="1.2"/>
      ${c.rail ? `<rect x="${c.rail[0]}" y="66" width="${c.rail[1] - c.rail[0]}" height="6" rx="3" fill="#8c8984"/>` : ""}
      ${c.bed ? `<path d="M52 148 H254" stroke="rgba(255,255,255,0.45)" stroke-width="2" stroke-linecap="round"/>` : ""}
      <path d="${c.win}" fill="url(#${id}w)" stroke="rgba(255,255,255,0.22)" stroke-width="1.2"/>
      <path d="${c.seam}" stroke="rgba(0,0,0,0.28)" stroke-width="2" stroke-linecap="round"/>
      <path d="${c.head}" fill="#ff8a2a"/>
      <path d="${c.tail}" fill="#ff5d52" opacity="0.9"/>
      <rect x="330" y="166" width="22" height="5" rx="2.5" fill="rgba(0,0,0,0.32)"/>
      ${wheels}
    </svg>`;
  }

  /* ---------------- Cartões de veículo ---------------- */
  // Miniatura leve (-t.webp) para fotos WebP geradas pelo build; outras fotos usam o próprio arquivo.
  const thumbFoto = (f) => (/\.webp$/i.test(f) && !/-t\.webp$/i.test(f) ? f.replace(/\.webp$/i, "-t.webp") : f);

  function mediaHtml(v) {
    const foto = v.foto || (Array.isArray(v.fotos) && v.fotos[0]) || null;
    if (foto) {
      return `<img src="${esc(BASE + foto)}" alt="${esc(v.marca + " " + v.modelo + " " + v.versao + " " + v.ano)}" width="1200" height="750" loading="lazy" decoding="async">`;
    }
    return carArt(v.carroceria);
  }

  function parcelaHtml(v) {
    const p = calcParcela(v.preco, v.ano);
    return `${tr("ou", "o")} ${FIN.prazoPadrao}x ${tr("de", "de")} <b>${fmtBRL(p)}</b> <span>· ${tr("entrada de 20%", "entrada del 20%")}</span>`;
  }

  function cardVeiculo(v) {
    const w = cv(v);
    const selos = [];
    if (w.selo) selos.push(`<span class="selo${v.destaque ? " selo--destaque" : ""}">${esc(w.selo)}</span>`);
    if (w.condicao && /repasse/i.test(v.condicao || w.condicao)) {
      selos.push(`<span class="selo selo--repasse">${tr("Repasse", "Traspaso")}</span>`);
    }

    return `
    <article class="car-card" data-veiculo="${esc(v.slug)}">
      <div class="car-media">
        <div class="car-selos">${selos.join("")}</div>
        ${mediaHtml(v)}
      </div>
      <div class="car-body">
        <div class="car-top">
          <span>${esc(v.marca)} · ${esc(w.carroceria)}</span>
          <span class="car-ano">${esc(v.ano)}</span>
        </div>
        <h3 class="car-nome">${esc(v.modelo)}<span>${esc(v.versao)}</span></h3>
        <ul class="car-specs">
          <li>${I.gauge()}${fmtKm(v.km)}</li>
          <li>${I.gear()}${esc(v.cambio)}</li>
          <li>${I.fuel()}${esc(w.combustivel)}</li>
        </ul>
        <div class="car-preco">
          <small>${tr("À vista", "Al contado")}</small>
          <strong>${fmtBRL(v.preco)}</strong>
        </div>
        <p class="car-parcela">${parcelaHtml(v)}</p>
        <div class="car-foot">
          <a class="car-link stretched" href="${linkVeiculo(v)}" aria-label="${tr("Ver detalhes do", "Ver detalles del")} ${esc(v.marca + " " + v.modelo + " " + v.versao + " " + v.ano)}">${tr("Ver detalhes", "Ver detalles")} ${I.arrow(16)}</a>
        </div>
      </div>
    </article>`;
  }

  function renderCards(container, list) {
    if (!container) return;
    container.innerHTML = list.map(cardVeiculo).join("");
  }

  /* ---------------- Destaques da home + hero ---------------- */
  function renderHomeDestaques() {
    const grid = $("#destaquesGrid");
    if (!grid) return;
    renderCards(grid, D.veiculos.filter((v) => v.destaque).slice(0, 6));
  }

  function renderHomeSpotlight() {
    const spot = $("#heroSpotlight");
    if (!spot) return;
    const v = D.veiculos.find((x) => x.destaque) || D.veiculos[0];
    if (!v) return;
    const w = cv(v);
    const p = calcParcela(v.preco, v.ano);
    spot.innerHTML = `
      <span class="spotlight-tag">${I.spark()} ${tr("No pátio agora", "Disponible ahora")}</span>
      <div class="spotlight-media">${mediaHtml(v)}</div>
      <div class="spotlight-body">
        <span class="spotlight-marca">${esc(v.marca)} · ${esc(w.carroceria)} · ${esc(v.ano)}</span>
        <h3 class="spotlight-nome">${esc(v.modelo)}<span>${esc(v.versao)}</span></h3>
        <div class="spotlight-preco">
          <div><small>${tr("À vista", "Al contado")}</small><strong>${fmtBRL(v.preco)}</strong></div>
          <div class="spot-parcela">${tr("ou", "o")} ${FIN.prazoPadrao}x de<b>${fmtBRL(p)}</b></div>
        </div>
        <a class="btn btn-primary" href="${linkVeiculo(v)}">${tr("Ver detalhes do carro", "Ver detalles del auto")} ${I.arrow()}</a>
      </div>`;
  }

  function initHome() {
    if ($("#destaquesGrid") || $("#heroSpotlight")) {
      refreshers.home = () => {
        renderHomeDestaques();
        renderHomeSpotlight();
      };
      refreshers.home();
    }
  }

  /* ---------------- Busca rápida (home) ---------------- */
  function initFinder() {
    const form = $("#finderForm");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const params = {};
      ["q", "marca", "preco", "cambio"].forEach((k) => {
        const val = String(fd.get(k) || "").trim();
        if (val) params[k] = val;
      });
      window.location.href = linkEstoque(params);
    });
  }

  /* ---------------- Opções dinâmicas de marca ---------------- */
  function popularMarcas() {
    const marcas = Array.from(new Set(D.veiculos.map((v) => v.marca))).sort((a, b) => a.localeCompare(b, "pt-BR"));
    $$("select[data-marcas]").forEach((sel) => {
      const atual = sel.value || sel.dataset.valor || "";
      const origem = sel.dataset.rotuloVazio || "Todas as marcas";
      const primeira = origem === "Todas" ? tr("Todas", "Todas") : tr("Todas as marcas", "Todas las marcas");
      sel.innerHTML = `<option value="">${esc(primeira)}</option>` + marcas.map((m) => `<option value="${esc(m)}">${esc(m)}</option>`).join("");
      sel.value = atual;
    });
  }

  /* ---------------- Página de estoque ---------------- */
  function initEstoque() {
    const grid = $("#catalogoCompleto");
    if (!grid) return;

    const campos = {
      q: $("#f-q"),
      marca: $("#f-marca"),
      categoria: $("#f-categoria"),
      cambio: $("#f-cambio"),
      preco: $("#f-preco"),
      ano: $("#f-ano"),
      ordem: $("#f-ordem"),
    };
    const contagem = $("#estoqueContagem");
    const ativos = $("#filtrosAtivos");
    const limpar = $("#limparFiltros");
    const vazio = $("#estoqueVazio");
    if (!campos.q) return;

    const rotulos = () => ({
      marca: tr("Marca", "Marca"),
      categoria: tr("Categoria", "Categoría"),
      cambio: tr("Câmbio", "Cambio"),
      preco: tr("Preço", "Precio"),
      ano: tr("Ano", "Año"),
    });

    const valores = () => ({
      q: campos.q.value.trim(),
      marca: campos.marca.value,
      categoria: campos.categoria.value,
      cambio: campos.cambio.value,
      preco: campos.preco.value,
      ano: campos.ano.value,
      ordem: campos.ordem.value || "relevancia",
    });

    function textoAtivo(chave, valor) {
      const R = rotulos();
      if (chave === "preco") return `${R.preco} ${tr("até", "hasta")} ${fmtBRL(valor)}`;
      if (chave === "ano") return `${R.ano} ${tr("a partir de", "desde")} ${valor}`;
      if (chave === "categoria") {
        const cat = I18N && I18N.traduzirTermo ? I18N.traduzirTermo(valor) : valor;
        return `${R.categoria}: ${cat}`;
      }
      return `${R[chave]}: ${valor}`;
    }

    function aplicar(parcial = false) {
      const st = valores();
      const termos = norm(st.q).split(/\s+/).filter(Boolean);

      let lista = D.veiculos.filter((v) => {
        if (st.marca && v.marca !== st.marca) return false;
        if (st.categoria && v.carroceria !== st.categoria) return false;
        if (st.cambio && v.cambio !== st.cambio) return false;
        if (st.preco && v.preco > Number(st.preco)) return false;
        if (st.ano && v.ano < Number(st.ano)) return false;
        if (termos.length) {
          const alvo = norm(
            [v.marca, v.modelo, v.versao, v.ano, v.carroceria, v.cambio, v.combustivel, v.selo, v.descricao]
              .filter(Boolean)
              .join(" ")
          );
          if (!termos.every((t) => alvo.includes(t))) return false;
        }
        return true;
      });

      switch (st.ordem) {
        case "menor":
          lista.sort((a, b) => a.preco - b.preco);
          break;
        case "maior":
          lista.sort((a, b) => b.preco - a.preco);
          break;
        case "novo":
          lista.sort((a, b) => b.ano - a.ano || a.preco - b.preco);
          break;
        case "km":
          lista.sort((a, b) => (a.km == null ? Infinity : a.km) - (b.km == null ? Infinity : b.km));
          break;
        default:
          lista.sort((a, b) => Number(Boolean(b.destaque)) - Number(Boolean(a.destaque)));
      }

      renderCards(grid, lista);
      if (contagem) {
        contagem.innerHTML =
          lista.length === 0
            ? tr("<strong>Nenhum veículo</strong> encontrado", "<strong>Ningún vehículo</strong> encontrado")
            : tr(
                `<strong>${lista.length}</strong> ${lista.length === 1 ? "veículo encontrado" : "veículos encontrados"}`,
                `<strong>${lista.length}</strong> ${lista.length === 1 ? "vehículo encontrado" : "vehículos encontrados"}`
              );
      }
      if (vazio) vazio.hidden = lista.length !== 0;
      if (ativos) {
        const chips = [];
        if (st.q) chips.push(`${tr("Busca", "Búsqueda")}: “${esc(st.q)}”`);
        Object.keys(rotulos()).forEach((k) => {
          if (st[k]) chips.push(esc(textoAtivo(k, st[k])));
        });
        ativos.innerHTML = chips.map((c) => `<span>${c}</span>`).join("");
      }

      if (!parcial) {
        const qs = new URLSearchParams();
        Object.entries(st).forEach(([k, val]) => {
          if (val && !(k === "ordem" && val === "relevancia")) qs.set(k, val);
        });
        const s = qs.toString();
        const url = `${location.pathname}${s ? `?${s}` : ""}`;
        try {
          history.replaceState(null, "", url);
        } catch (e) {
          /* file:// pode bloquear history */
        }
      }
    }

    function preencher(st) {
      campos.q.value = st.q || "";
      ["marca", "categoria", "cambio", "preco", "ano", "ordem"].forEach((k) => {
        const val = st[k] || "";
        if (val && !Array.from(campos[k].options).some((o) => o.value === val)) return;
        campos[k].value = val;
      });
    }

    // Parâmetros da URL
    const qs = new URLSearchParams(location.search);
    const st = {};
    Object.keys(campos).forEach((k) => (st[k] = qs.get(k) || ""));
    if (!st.ordem) st.ordem = "relevancia";
    popularMarcas();
    preencher(st);
    refreshers.estoque = () => aplicar(true);
    aplicar(true);

    Object.values(campos).forEach((el) => {
      if (!el) return;
      el.addEventListener("change", () => aplicar());
      if (el === campos.q) {
        let t;
        el.addEventListener("input", () => {
          clearTimeout(t);
          t = setTimeout(() => aplicar(), 160);
        });
      }
    });

    if (limpar) {
      limpar.addEventListener("click", () => {
        campos.q.value = "";
        ["marca", "categoria", "cambio", "preco", "ano"].forEach((k) => (campos[k].value = ""));
        campos.ordem.value = "relevancia";
        aplicar();
        campos.q.focus();
      });
    }
  }

  /* ---------------- Simulador ---------------- */
  function initSimulador() {
    const root = $("[data-sim]");
    if (!root) return;

    const select = $("#simVeiculo");
    const range = $("#simEntrada");
    const usadoInput = $("#simUsado");
    const prazosBox = $("[data-sim-prazos]", root);
    const elPct = $("[data-sim-pct]", root);
    const elEntrada = $("[data-sim-entrada]", root);
    const elParcela = $("[data-sim-parcela]", root);
    const elDetalhe = $("[data-sim-detalhe]", root);
    const elFin = $("[data-sim-financiado]", root);
    const elMeses = $("[data-sim-meses]", root);
    const elRotulo = $("[data-sim-veiculo]", root);
    const elWa = $("[data-sim-wa]", root);

    const fixo = root.dataset.veiculo ? D.veiculos.find((v) => v.slug === root.dataset.veiculo) : null;

    if (select) {
      select.innerHTML = D.veiculos
        .map(
          (v) =>
            `<option value="${esc(v.slug)}">${esc(v.marca)} ${esc(v.modelo)} ${esc(v.versao)} · ${esc(v.ano)} — ${fmtBRL(v.preco)}</option>`
        )
        .join("");
      if (fixo) select.value = fixo.slug;
      const field = select.closest(".sim-veiculo-field");
      if (fixo && field) field.hidden = true;
    }

    let prazo = FIN.prazoPadrao;
    let usado = 0;

    if (prazosBox) {
      prazosBox.innerHTML = FIN.prazos
        .map(
          (p) =>
            `<button type="button" class="sim-prazo" data-prazo="${p}" aria-pressed="${p === prazo}">${p}x</button>`
        )
        .join("");
      prazosBox.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-prazo]");
        if (!btn) return;
        prazo = Number(btn.dataset.prazo);
        $$("[data-prazo]", prazosBox).forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.prazo) === prazo)));
        atualizar();
      });
    }

    if (usadoInput) {
      usadoInput.addEventListener("input", () => {
        const digits = usadoInput.value.replace(/\D/g, "").slice(0, 9);
        usado = Number(digits) || 0;
        usadoInput.value = usado ? usado.toLocaleString("pt-BR") : "";
        atualizar();
      });
    }

    if (range) range.addEventListener("input", atualizar);

    function atualizar() {
      const v = fixo || (select ? D.veiculos.find((x) => x.slug === select.value) : null) || D.veiculos[0];
      if (!v) return;

      const pct = Math.min(0.8, Math.max(0, Number(range ? range.value : 20) / 100));
      const entrada = v.preco * pct;
      const usadoAplicado = Math.min(usado, Math.max(0, v.preco - entrada));
      const financiado = Math.max(0, v.preco - entrada - usadoAplicado);
      const tx = taxaPara(v.ano);
      const parcela = financiado === 0 ? 0 : (financiado * tx.taxaMensal) / (1 - Math.pow(1 + tx.taxaMensal, -prazo));

      if (range) range.style.setProperty("--fill", `${(pct * 100 / 0.8).toFixed(1)}%`);
      if (elPct) elPct.textContent = `${Math.round(pct * 100)}%`;
      if (elEntrada) elEntrada.textContent = fmtBRL(entrada);
      if (elParcela) elParcela.textContent = fmtNum(parcela);
      if (elFin) elFin.textContent = fmtBRL(financiado);
      if (elMeses) elMeses.textContent = `${prazo}x`;
      if (elRotulo) elRotulo.textContent = `${tr("Parcela estimada", "Cuota estimada")} · ${v.marca} ${v.modelo} ${v.ano}`;
      if (elDetalhe) {
        const usoTxt = usadoAplicado ? ` + ${tr("usado de", "usado de")} <strong>${fmtBRL(usadoAplicado)}</strong>` : "";
        elDetalhe.innerHTML =
          financiado === 0
            ? tr(
                `Pagamento à vista, sem financiamento. Entrada de <strong>${fmtBRL(entrada)}</strong>${usoTxt}.`,
                `Pago al contado, sin financiamiento. Entrada de <strong>${fmtBRL(entrada)}</strong>${usoTxt}.`
              )
            : tr(
                `Financiado <strong>${fmtBRL(financiado)}</strong> em <strong>${prazo}x</strong> · entrada de <strong>${fmtBRL(entrada)}</strong>${usoTxt} · taxa estimada de <strong>${tx.rotulo}</strong>`,
                `Financiado <strong>${fmtBRL(financiado)}</strong> en <strong>${prazo}x</strong> · entrada de <strong>${fmtBRL(entrada)}</strong>${usoTxt} · tasa estimada de <strong>${tx.rotulo}</strong>`
              );
      }
      if (elWa) {
        const carro = `${v.marca} ${v.modelo} ${v.versao} ${v.ano}`;
        const usadoTxt = usadoAplicado ? ` + usado de ${fmtBRL(usadoAplicado)}` : "";
        const msg =
          financiado === 0
            ? tr(
                `Olá! Simulei o ${carro} no site da Du'Brick e quero negociar o pagamento à vista (entrada de ${fmtBRL(entrada)}${usadoTxt}).`,
                `¡Hola! Simulé el ${carro} en el sitio de Du'Brick y quiero negociar el pago al contado (entrada de ${fmtBRL(entrada)}${usadoTxt}).`
              )
            : tr(
                `Olá! Simulei o ${carro} no site da Du'Brick: entrada de ${fmtBRL(entrada)}${usadoTxt}, prazo de ${prazo}x, parcela estimada de ${fmtBRL(parcela)}. Quero confirmar as condições.`,
                `¡Hola! Simulé el ${carro} en el sitio de Du'Brick: entrada de ${fmtBRL(entrada)}${usadoTxt}, plazo de ${prazo}x, cuota estimada de ${fmtBRL(parcela)}. Quiero confirmar las condiciones.`
              );
        elWa.href = waLink(msg);
      }
    }

    refreshers.sim = atualizar;
    atualizar();
  }

  /* ---------------- Página do veículo ---------------- */
  function initCarro() {
    const slug = document.body.dataset.veiculo;
    if (!slug) return;
    const v = D.veiculos.find((x) => x.slug === slug);
    if (!v) return;

    let fotosAtuais = [];
    const galeriaWrap = $("#carroGaleria") ? $("#carroGaleria").parentElement : null;
    if (galeriaWrap) {
      galeriaWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-foto-idx]");
        if (!btn) return;
        const idx = Number(btn.dataset.fotoIdx);
        if (!Number.isFinite(idx) || !fotosAtuais[idx]) return;
        const main = $("#carroFotoPrincipal");
        if (!main) return;
        main.src = BASE + fotosAtuais[idx];
        main.alt = `${v.marca} ${v.modelo} ${v.versao} ${v.ano} — ${tr("foto", "foto")} ${idx + 1}`;
        const cont = $("#carroFotoContador");
        if (cont) cont.textContent = `${idx + 1} / ${fotosAtuais.length}`;
        $$(".carro-thumb", galeriaWrap).forEach((b) => {
          const ativo = b === btn;
          b.classList.toggle("is-active", ativo);
          b.setAttribute("aria-pressed", ativo ? "true" : "false");
        });
      });
    }

    function renderCarro() {
      const w = cv(v);
      const selos = [];
      if (w.selo) selos.push(`<span class="selo${v.destaque ? " selo--destaque" : ""}">${esc(w.selo)}</span>`);
      if (w.condicao && /repasse/i.test(v.condicao || w.condicao)) {
        selos.push(`<span class="selo selo--repasse">${tr("Repasse", "Traspaso")}</span>`);
      }

      const msg = tr(
        `Olá! Tenho interesse no ${v.marca} ${v.modelo} ${v.versao} ${v.ano} (${fmtBRL(v.preco)}) que vi no site da Du'Brick. Ainda está disponível?`,
        `¡Hola! Me interesa el ${v.marca} ${v.modelo} ${v.versao} ${v.ano} (${fmtBRL(v.preco)}) que vi en el sitio de Du'Brick. ¿Sigue disponible?`
      );
      const wa = waLink(msg);

      // Galeria
      const galeria = $("#carroGaleria");
      if (galeria) {
        const fotosReais = [];
        if (v.foto) fotosReais.push(v.foto);
        if (Array.isArray(v.fotos)) {
          v.fotos.forEach((f) => {
            if (f && !fotosReais.includes(f)) fotosReais.push(f);
          });
        }
        fotosAtuais = fotosReais;
        const temFotos = fotosReais.length > 0;
        galeria.classList.toggle("has-photo", temFotos);
        const wrap = galeria.parentElement;
        if (wrap) {
          const antigas = wrap.querySelector(".carro-galeria-thumbs");
          if (antigas) antigas.remove();
        }
        if (temFotos) {
          galeria.innerHTML = `
            <div class="carro-galeria-selos">${selos.join("")}</div>
            <img id="carroFotoPrincipal" src="${esc(BASE + fotosReais[0])}" alt="${esc(`${v.marca} ${v.modelo} ${v.versao} ${v.ano} — ${tr("foto", "foto")} 1`)}" width="1200" height="750" loading="eager" fetchpriority="high" decoding="async">
            ${fotosReais.length > 1 ? `<span class="carro-galeria-contador" id="carroFotoContador">1 / ${fotosReais.length}</span>` : ""}
            <div class="carro-galeria-nota carro-galeria-nota--real">
              <span>${I.check(14)} ${tr("Fotos reais do veículo", "Fotos reales del vehículo")}</span>
              <a href="${wa}" target="_blank" rel="noopener">${tr("Falar com um consultor no WhatsApp", "Hablar con un asesor por WhatsApp")} ${I.arrow(15)}</a>
            </div>`;
          if (wrap && fotosReais.length > 1) {
            const thumbs = document.createElement("div");
            thumbs.className = "carro-galeria-thumbs";
            thumbs.setAttribute("role", "group");
            thumbs.setAttribute("aria-label", tr("Fotos do veículo", "Fotos del vehículo"));
            thumbs.innerHTML = fotosReais
              .map(
                (f, i) =>
                  `<button type="button" class="carro-thumb${i === 0 ? " is-active" : ""}" data-foto-idx="${i}" aria-label="${tr("Ver foto", "Ver foto")} ${i + 1}" aria-pressed="${i === 0 ? "true" : "false"}"><img src="${esc(BASE + thumbFoto(f))}" width="320" height="200" alt="" loading="lazy" decoding="async"></button>`
              )
              .join("");
            wrap.appendChild(thumbs);
          }
        } else {
          galeria.innerHTML = `
            <div class="carro-galeria-selos">${selos.join("")}</div>
            ${mediaHtml(v)}
            <div class="carro-galeria-nota">
              <span>${I.info(14)} ${tr("Imagens ilustrativas — peça fotos e vídeo reais deste veículo", "Imágenes ilustrativas — solicita fotos y video reales de este vehículo")}</span>
              <a href="${wa}" target="_blank" rel="noopener">${tr("Pedir fotos no WhatsApp", "Pedir fotos por WhatsApp")} ${I.arrow(15)}</a>
            </div>`;
        }
      }

      // Card de compra
      const titulo = $("#carroTitulo");
      if (titulo) titulo.textContent = `${v.modelo} ${v.versao}`;
      const set = (sel, html) => {
        const el = $(sel);
        if (el) el.innerHTML = html;
      };
      set("#comprarSelos", selos.join(""));
      set("#comprarMarca", `${esc(v.marca)} · ${esc(w.carroceria)} · ${esc(v.ano)}`);
      set("#comprarVersao", `${fmtKm(v.km)} · ${esc(v.cambio)} · ${esc(w.combustivel)} · ${esc(v.ano)}`);
      set("#comprarPreco", `<small>${tr("À vista", "Al contado")}</small><strong>${fmtBRL(v.preco)}</strong>`);

      const p = calcParcela(v.preco, v.ano);
      const tx = taxaPara(v.ano);
      set(
        "#comprarParcela",
        tr(
          `ou <b>${FIN.prazoPadrao}x de ${fmtBRL(p)}</b> com entrada de 20% (${fmtBRL(v.preco * 0.2)}) · simulação estimativa com taxa de ${tx.rotulo}`,
          `o <b>${FIN.prazoPadrao}x de ${fmtBRL(p)}</b> con entrada del 20% (${fmtBRL(v.preco * 0.2)}) · simulación estimativa con tasa de ${tx.rotulo}`
        )
      );

      const cond = $("#comprarCondicao");
      if (cond) {
        if (w.condicao) {
          cond.textContent = w.condicao;
          cond.hidden = false;
        } else {
          cond.textContent = "";
          cond.hidden = true;
        }
      }

      const btnWhats = $("#comprarWhats");
      if (btnWhats) {
        btnWhats.href = wa;
        btnWhats.innerHTML = `${waIcon(18)} ${tr("Tenho interesse neste carro", "Me interesa este auto")}`;
      }
      const btnLigar = $("#comprarLigar");
      if (btnLigar) {
        btnLigar.href = `tel:+${C.whatsapp}`;
        btnLigar.innerHTML = `${I.phone(17)} ${tr("Ligar agora", "Llamar ahora")} · ${esc(C.telefone)}`;
      }

      const bc = $("#breadcrumbAtual");
      if (bc) bc.textContent = `${v.marca} ${v.modelo} ${v.ano}`;

      // Destaques
      set(
        "#carroDestaques",
        (w.destaques || []).map((d) => `<li>${esc(d)}</li>`).join("")
      );

      // Descrição
      set("#carroDescricao", esc(w.descricao));
      const nota = $("#carroNotaFin");
      if (nota) {
        nota.innerHTML = w.financiamentoNota ? `${I.wallet(16)} ${esc(w.financiamentoNota)}` : "";
      }

      // Ficha técnica
      const ficha = [
        [tr("Marca", "Marca"), v.marca],
        [tr("Modelo", "Modelo"), v.modelo],
        [tr("Versão", "Versión"), v.versao],
        [tr("Ano", "Año"), v.ano],
        [tr("Quilometragem", "Kilometraje"), fmtKm(v.km)],
        [tr("Câmbio", "Cambio"), v.cambio],
        [tr("Combustível", "Combustible"), w.combustivel],
        [tr("Carroceria", "Carrocería"), w.carroceria],
        [tr("Cor", "Color"), w.cor || tr("Consulte", "Consultar")],
        ...(w.especificos || []),
      ];
      set(
        "#carroFicha",
        ficha.map(([k, val]) => `<div><dt>${esc(k)}</dt><dd>${esc(val)}</dd></div>`).join("")
      );

      // Opcionais
      set(
        "#carroOpcionais",
        (w.opcionais || []).map((o) => `<li>${I.check(15)}<span>${esc(o)}</span></li>`).join("")
      );

      // Similares
      const similares = D.veiculos
        .filter((x) => x.slug !== v.slug)
        .map((x) => ({
          v: x,
          score:
            (x.carroceria === v.carroceria ? 2 : 0) +
            (x.marca === v.marca ? 1 : 0) +
            (1 - Math.min(1, Math.abs(x.preco - v.preco) / 60000)),
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
        .map((x) => x.v);
      renderCards($("#similaresGrid"), similares);

      // Título e descrição da aba/navegador no idioma atual (na ficha do veículo)
      if (isES()) {
        document.title = `${v.marca} ${v.modelo} ${v.versao} ${v.ano} por ${fmtBRL(v.preco)} | Du'Brick Automóveis — Palhoça/SC`;
        const md = document.querySelector('meta[name="description"]');
        if (md) {
          md.setAttribute(
            "content",
            `${v.marca} ${v.modelo} ${v.versao} ${v.ano} por ${fmtBRL(v.preco)} en Du'Brick Automóveis, Palhoça/SC. ${fmtKm(v.km)} · ${v.cambio} · ${w.combustivel}. Simula el financiamiento y habla con un asesor por WhatsApp.`
          );
        }
      }
    }

    refreshers.carro = renderCarro;
    renderCarro();
  }

  /* ---------------- Formulários → WhatsApp ---------------- */
  function initForm(id, buildMsg) {
    const form = $(id);
    if (!form) return;
    const status = $(".form-status", form.parentElement) || $(`${id}Status`);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const fd = new FormData(form);
      const data = {};
      fd.forEach((val, key) => (data[key] = String(val).trim()));
      const msg = buildMsg(data);
      const url = waLink(msg);
      window.open(url, "_blank", "noopener");
      if (status) {
        status.classList.remove("is-erro");
        status.classList.add("is-visible");
        status.innerHTML = tr(
          `Mensagem pronta! Abrimos o WhatsApp em outra aba. Se não abrir, <a href="${url}" target="_blank" rel="noopener">toque aqui para falar com um consultor</a>.`,
          `¡Mensaje listo! Abrimos WhatsApp en otra pestaña. Si no se abre, <a href="${url}" target="_blank" rel="noopener">toca aquí para hablar con un asesor</a>.`
        );
      }
    });
  }

  function initForms() {
    const linha = (rotulo, valor) => (valor ? `${rotulo}: ${valor}` : null);

    initForm("#trocaForm", (d) =>
      [
        tr("Olá, Du'Brick! Quero avaliar meu carro na troca.", "¡Hola, Du'Brick! Quiero tasar mi auto para la permuta."),
        "",
        linha(tr("Nome", "Nombre"), d.nome),
        linha("WhatsApp", d.whatsapp),
        linha(tr("Carro", "Auto"), [d.marca, d.modelo, d.versao].filter(Boolean).join(" ")),
        linha(tr("Ano", "Año"), d.ano),
        linha("Km", d.km),
        linha(tr("Câmbio", "Cambio"), d.cambio),
        linha(tr("Combustível", "Combustible"), d.combustivel),
        linha(tr("Valor FIPE aproximado", "Valor FIPE aproximado"), d.fipe),
        linha(tr("Observações", "Observaciones"), d.mensagem),
      ]
        .filter((l) => l !== null)
        .join("\n")
    );

    initForm("#venderForm", (d) =>
      [
        tr("Olá, Du'Brick! Quero vender meu carro.", "¡Hola, Du'Brick! Quiero vender mi auto."),
        "",
        linha(tr("Nome", "Nombre"), d.nome),
        linha("WhatsApp", d.whatsapp),
        linha(tr("Carro", "Auto"), [d.marca, d.modelo, d.versao].filter(Boolean).join(" ")),
        linha(tr("Ano", "Año"), d.ano),
        linha("Km", d.km),
        linha(tr("Câmbio", "Cambio"), d.cambio),
        linha(tr("Combustível", "Combustible"), d.combustivel),
        linha(tr("Valor pretendido", "Valor deseado"), d.pretendido),
        linha(tr("Observações", "Observaciones"), d.mensagem),
      ]
        .filter((l) => l !== null)
        .join("\n")
    );
  }

  /* ---------------- Vídeo do showroom (autoplay leve + controles) ---------------- */
  function initShowroom() {
    const blocos = $$("[data-showroom]");
    if (!blocos.length) return;

    const reduzir = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const economizar = Boolean(navigator.connection && navigator.connection.saveData);

    blocos.forEach((bloco) => {
      const video = $("[data-showroom-video]", bloco);
      if (!video) return;
      const btnPlay = $("[data-showroom-toggle]", bloco);
      const btnSom = $("[data-showroom-som]", bloco);
      let pausouManual = false;

      const sincronizar = () => {
        bloco.classList.toggle("is-paused", video.paused);
      };

      const tocar = () => {
        const p = video.play();
        if (p && typeof p.catch === "function") p.catch(() => sincronizar());
      };

      const alternar = () => {
        if (video.paused) {
          pausouManual = false;
          tocar();
        } else {
          pausouManual = true;
          video.pause();
        }
      };

      video.addEventListener("play", sincronizar);
      video.addEventListener("pause", sincronizar);
      sincronizar();

      if (btnPlay) btnPlay.addEventListener("click", alternar);
      video.addEventListener("click", alternar);

      if (btnSom) {
        btnSom.addEventListener("click", () => {
          const ligar = video.muted;
          video.muted = !ligar;
          if (ligar) {
            video.volume = 0.9;
            if (video.paused) {
              pausouManual = false;
              tocar();
            }
          }
          btnSom.classList.toggle("is-on", ligar);
          btnSom.setAttribute("aria-pressed", String(ligar));
        });
      }

      // Autoplay somente quando o bloco está visível (e se o usuário não pediu menos movimento nem economiza dados).
      if (reduzir || economizar) return;
      let timer = 0;
      const verificar = () => {
        const r = bloco.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight || 0;
        const visivel = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
        const proporcao = r.height > 0 ? visivel / r.height : 0;
        if (proporcao >= 0.35) {
          if (!pausouManual && video.paused) tocar();
        } else if (proporcao < 0.1 && !video.paused) {
          video.pause();
        }
      };
      const agendar = () => {
        if (timer) return;
        timer = window.setTimeout(() => {
          timer = 0;
          verificar();
        }, 120);
      };
      window.addEventListener("scroll", agendar, { passive: true });
      window.addEventListener("resize", agendar);
      verificar();
    });
  }

  /* ---------------- Navegação e detalhes ---------------- */
  function initUI() {
    const header = $("#header");
    const toggle = $("#navToggle");
    const nav = $("#nav");

    if (header) {
      const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    if (toggle && nav) {
      const fechar = () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Abrir menu");
        document.body.classList.remove("nav-aberto");
      };
      toggle.addEventListener("click", () => {
        const aberto = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(aberto));
        toggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
        document.body.classList.toggle("nav-aberto", aberto);
      });
      nav.addEventListener("click", (e) => {
        if (e.target.closest("a")) fechar();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") fechar();
      });
      window.addEventListener("resize", () => {
        if (window.innerWidth > 980) fechar();
      });
    }

    // Ano atual
    $$("[data-year]").forEach((el) => (el.textContent = String(new Date().getFullYear())));

    // Revelação suave
    const reveals = $$("[data-reveal]");
    if (reveals.length) {
      if (!("IntersectionObserver" in window)) {
        reveals.forEach((el) => el.classList.add("is-visible"));
      } else {
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((en) => {
              if (en.isIntersecting) {
                en.target.classList.add("is-visible");
                io.unobserve(en.target);
              }
            });
          },
          { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
        );
        reveals.forEach((el) => io.observe(el));
      }
    }
  }

  /* ---------------- Atualização dinâmica ao trocar o idioma ---------------- */
  function atualizarConteudoIdioma() {
    popularMarcas();
    if (refreshers.home) refreshers.home();
    if (refreshers.estoque) refreshers.estoque();
    if (refreshers.sim) refreshers.sim();
    if (refreshers.carro) refreshers.carro();
    $$("[data-year]").forEach((el) => (el.textContent = String(new Date().getFullYear())));
  }

  /* ---------------- Inicialização ---------------- */
  function init() {
    initUI();
    initShowroom();
    popularMarcas();
    initHome();
    initFinder();
    initEstoque();
    initSimulador();
    initCarro();
    initForms();
    if (I18N && typeof I18N.onChange === "function") I18N.onChange(atualizarConteudoIdioma);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
