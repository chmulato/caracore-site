/**
 * Planning Cara Core — visão, projetos e roadmap.
 * Dados: window.CARACORE_PLANNING (planning-data.js).
 * A camada visual explica o jargão; não altera percentuais, datas nem flags.
 */
(function () {
  const data = window.CARACORE_PLANNING;
  if (!data) return;

  const STATE_LABEL = {
    risk: "risco",
    watch: "atenção",
    ok: "saudável",
    done: "concluído",
  };

  const STATE_ICON = {
    risk: "exclamation-octagon-fill",
    watch: "exclamation-triangle-fill",
    ok: "check-circle-fill",
    done: "patch-check-fill",
  };

  const STATE_COLOR = {
    risk: "#b42318",
    watch: "#b54708",
    ok: "#067647",
    done: "#175cd3",
  };

  const STATE_ORDER = { risk: 0, watch: 1, ok: 2, done: 3 };

  const BADGE_CLASS = { risk: "risco", watch: "watch", ok: "ok", done: "done" };

  const COUNT_PHRASE = {
    done: ["projeto concluído", "projetos concluídos"],
    ok: ["projeto saudável", "projetos saudáveis"],
    watch: ["projeto em atenção", "projetos em atenção"],
    risk: ["projeto em risco", "projetos em risco"],
  };

  const KIND_LABEL = {
    risco: "Risco",
    desvio: "Atenção",
  };

  const GLOSSARY = [
    ["v4.0.0", "Lançamento da linha v4 do PDV Java: release publicada em 06/11/2026 e lançamento em 08/11/2026. ZIP Windows x64 com Java 25 embutido, migração do banco da 3.2.x no primeiro acesso e SHA-256 publicado; o SHA256SUMS é assinado com duas chaves Ed25519."],
    ["v4.0.0-rc6", "Prévia anterior (10/10/2026). Fica no histórico; a linha atual é a v4.0.0."],
    ["v4.0.0-rc5", "Prévia anterior. Fica no histórico."],
    ["v3.2.12-free", "Versão anterior do PDV Java Free, última da linha 3.2.x, para Windows, Linux e macOS; manutenção encerrada em 08/11/2026, com os pacotes ainda disponíveis."],
    ["v2.1.0-rc1.10", "Pré-release Windows publicada em 07/11/2026, em ZIP portátil e sem assinatura. Fica no histórico: a linha atual é a v2.2.0, publicada em 30/12/2026. O GA do instalador segue previsto para 06/04/2027."],
      ["v2.2.0", "Versão do Hub publicada em 30/12/2026 como estável/Latest: Windows x64 e Linux x64, sem assinatura digital, com o aceite de QA ainda pendente. O GA do instalador está previsto para 06/04/2027."],
    ["T032", "Gate interno do roteiro operacional."],
    ["Agent", "Sessão pesada do Cursor. É o que consome a cota do mês."],
    ["FRO", "Frente da frota 24/24, publicada em 06/10/2026. Freeze M1 em 08/11/2026."],
    ["PWA", "Aplicativo web instalável. No Ink, não antes de 2028."],
    ["GA", "Lançamento estável (general availability)."],
    ["M1", "Freeze de estabilização do CSO Frotas. Não é um lançamento novo."],
    ["Amarelinha", "Nome do fluxo de posse do veículo no celular, no CSO Courier: cada célula do tabuleiro é um registro confirmado onde há sinal — a bipagem do veículo, o turno, o hodômetro — e o traço entre duas células é o trecho sem sinal, onde nada é medido nem fica em fila até a parada seguinte. Não é GPS contínuo."],
  ];

  function lastPct(product) {
    const h = product.history;
    return h.length ? h[h.length - 1].p : 0;
  }

  function fmtMonth(m) {
    const [y, mo] = m.split("-");
    const names = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
    return names[Number(mo) - 1] + "/" + y.slice(2);
  }

  function historyMonths() {
    const seen = [];
    data.PRODUCTS.forEach(function (p) {
      p.history.forEach(function (pt) {
        if (seen.indexOf(pt.m) === -1) seen.push(pt.m);
      });
    });
    seen.sort();
    return seen;
  }

  function pctAt(product, month) {
    const pt = product.history.find(function (h) {
      return h.m === month;
    });
    return pt ? pt.p : null;
  }

  function monthAverages() {
    return historyMonths().map(function (m) {
      const vals = data.PRODUCTS.map(function (p) {
        return pctAt(p, m);
      }).filter(function (v) {
        return v !== null;
      });
      const avg = vals.reduce(function (s, v) {
        return s + v;
      }, 0) / (vals.length || 1);
      return { m: m, avg: avg };
    });
  }

  function sparkPoints(history) {
    if (!history.length) return "";
    const w = 120;
    const h = 28;
    const n = Math.max(history.length - 1, 1);
    return history
      .map(function (pt, i) {
        const x = (i / n) * w;
        const y = h - (pt.p / 100) * h;
        return x.toFixed(1) + "," + y.toFixed(1);
      })
      .join(" ");
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function icon(name) {
    return '<i class="bi bi-' + name + '" aria-hidden="true"></i>';
  }

  function glossHtml(s) {
    let src = String(s);
    const parts = [];
    while (src.length) {
      let hit = null;
      let at = -1;
      for (let i = 0; i < GLOSSARY.length; i++) {
        const token = GLOSSARY[i][0];
        const idx = src.indexOf(token);
        if (idx === -1) continue;
        if (at === -1 || idx < at || (idx === at && token.length > hit[0].length)) {
          hit = GLOSSARY[i];
          at = idx;
        }
      }
      if (!hit) {
        parts.push(escapeHtml(src));
        break;
      }
      parts.push(escapeHtml(src.slice(0, at)));
      parts.push('<abbr title="' + escapeHtml(hit[1]) + '">' + escapeHtml(hit[0]) + "</abbr>");
      src = src.slice(at + hit[0].length);
    }
    return parts.join("");
  }

  function badge(state) {
    const kind = BADGE_CLASS[state] || "ok";
    return (
      '<span class="pl-badge pl-badge-' +
      kind +
      '">' +
      icon(STATE_ICON[state] || "circle") +
      " " +
      STATE_LABEL[state] +
      "</span>"
    );
  }

  function kindBadge(kind) {
    const label = KIND_LABEL[kind] || kind;
    const cls = kind === "desvio" ? "desvio" : "risco";
    const glyph = kind === "desvio" ? "exclamation-triangle-fill" : "exclamation-octagon-fill";
    return '<span class="pl-badge pl-badge-' + cls + '">' + icon(glyph) + " " + escapeHtml(label) + "</span>";
  }

  function productById(id) {
    return data.PRODUCTS.find(function (p) {
      return p.id === id;
    });
  }

  function flagById(id) {
    const flags = (data.EXEC && data.EXEC.flags) || [];
    return flags.find(function (f) {
      return f.id === id;
    });
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function setHtml(id, value) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = value;
  }

  function countState(state) {
    return data.PRODUCTS.filter(function (p) {
      return (p.state || "ok") === state;
    }).length;
  }

  function phrase(state, n) {
    const pair = COUNT_PHRASE[state];
    return pair[n === 1 ? 0 : 1];
  }

  const MONTH_ABR = { jan: 1, fev: 2, mar: 3, abr: 4, mai: 5, jun: 6, jul: 7, ago: 8, set: 9, out: 10, nov: 11, dez: 12 };

  function paraYmd(a, m, d) {
    return Number(a) * 10000 + Number(m) * 100 + Number(d);
  }

  function dataDaLeitura() {
    const m = String(data.AS_OF_LABEL || "").match(/(\d{2})\/(\d{2})\/(\d{4})/);
    return m ? paraYmd(m[3], m[2], m[1]) : 0;
  }

  // Maior data citada na frase em yyyyMMdd, zero quando a frase não tem data.
  // Mês abreviado e ano solto contam pelo primeiro dia: é a margem mais próxima de "até dez/2029" e "não antes de 2028".
  function ultimaData(frase) {
    const re = /(\d{2})\/(\d{2})\/(\d{4})|([A-Za-z]{3,4})\/(\d{4})|\b(20\d{2})\b/gi;
    let m;
    let maior = 0;
    while ((m = re.exec(frase)) !== null) {
      const abrev = m[4] ? MONTH_ABR[m[4].slice(0, 3).toLowerCase()] : 0;
      const ymd = m[3] ? paraYmd(m[3], m[2], m[1]) : abrev ? paraYmd(m[5], abrev, 1) : m[6] ? paraYmd(m[6], 1, 1) : 0;
      if (ymd > maior) maior = ymd;
    }
    return maior;
  }

  // "Próxima entrega" não pode mostrar o que já foi entregue: primeiro o recorte com data
  // depois da leitura, na falta dele o estado vigente sem data, e só então a data passada.
  function nextDelivery(product) {
    const src = String(product.hundred || "").trim();
    if ((product.state || "ok") === "done") return src;
    const parts = src.split(/\.\s+/).filter(Boolean);
    const hoje = dataDaLeitura();
    const futura = parts.find(function (s) {
      return ultimaData(s) > hoje;
    });
    const vigente = parts.find(function (s) {
      return ultimaData(s) === 0;
    });
    const entregue = parts.find(function (s) {
      return ultimaData(s) > 0;
    });
    const chosen = futura || vigente || entregue || parts[0] || src;
    return /[.!?]$/.test(chosen) ? chosen : chosen + ".";
  }

  function deliveryCaption(product) {
    return (product.state || "ok") === "done" ? "Compromisso" : "Próxima entrega";
  }

  function gateHtml(next) {
    if (!next || !next.gate) return "";
    const tip = next.gate === "T032" ? "Gate interno do roteiro operacional." : "Detalhe interno deste marco.";
    return ' · <abbr title="' + escapeHtml(tip) + '">' + escapeHtml(next.gate) + "</abbr>";
  }

  function yearMeter(y) {
    const pct = Math.max(0, Math.min(100, y.pct));
    return (
      '<p class="pl-year">' +
      "<strong>" +
      escapeHtml(y.label) +
      " · " +
      pct +
      "%</strong>" +
      "<span>" +
      escapeHtml(y.subtitle) +
      "</span>" +
      '<span class="pl-track" style="--fill:' +
      pct +
      '%"><span class="pl-fill"></span></span>' +
      "</p>"
    );
  }

  function sortedProducts() {
    return data.PRODUCTS.slice().sort(function (a, b) {
      const sa = Object.prototype.hasOwnProperty.call(STATE_ORDER, a.state) ? STATE_ORDER[a.state] : 2;
      const sb = Object.prototype.hasOwnProperty.call(STATE_ORDER, b.state) ? STATE_ORDER[b.state] : 2;
      if (sa !== sb) return sa - sb;
      if (!!a.core !== !!b.core) return a.core ? -1 : 1;
      return (a.n || 0) - (b.n || 0);
    });
  }

  function projectCardFace(p) {
    const pct = lastPct(p);
    const state = p.state || "ok";
    const role = p.core ? "Núcleo" : "Complemento";
    const delivery = nextDelivery(p);
    return (
      '<article class="pl-proj is-' +
      state +
      (p.core ? " is-core" : "") +
      '">' +
      '<div class="pl-proj-body">' +
      '<div class="pl-proj-top"><p class="pl-proj-role">' +
      role +
      "</p>" +
      badge(state) +
      "</div>" +
      '<div class="pl-proj-id"><h4 class="pl-proj-name">' +
      escapeHtml(p.name) +
      '</h4><p class="pl-proj-pct">' +
      pct +
      "%</p></div>" +
      '<div class="pl-track" style="--fill:' +
      pct +
      '%" aria-hidden="true"><span class="pl-fill"></span></div>' +
      '<dl class="pl-proj-meta"><div><dt>Atualizado</dt><dd>' +
      escapeHtml(data.AS_OF_LABEL) +
      "</dd></div><div><dt>" +
      escapeHtml(deliveryCaption(p)) +
      '</dt><dd title="' +
      escapeHtml(delivery) +
      '">' +
      glossHtml(delivery) +
      "</dd></div></dl></div>" +
      '<p class="pl-proj-actions">' +
      '<button type="button" class="pl-tower is-' +
      state +
      '" data-product="' +
      p.id +
      '" aria-pressed="false" aria-controls="pl-fiche" aria-label="Resumo de ' +
      escapeHtml(p.name) +
      '">Resumo</button>' +
      '<a class="pl-proj-more" href="#produto-' +
      p.id +
      '">Ver detalhe</a></p></article>'
    );
  }

  function projectGroup(label, items, hint) {
    if (!items.length) return "";
    const title = hint ? ' title="' + escapeHtml(hint) + '"' : "";
    return (
      '<section class="pl-proj-group" aria-label="' +
      escapeHtml(label) +
      '">' +
      "<h3 class=\"pl-tower-sep\"" +
      title +
      ">" +
      escapeHtml(label) +
      "</h3>" +
      '<div class="pl-proj-grid">' +
      items.map(projectCardFace).join("") +
      "</div></section>"
    );
  }

  function renderTowers() {
    const rows = document.getElementById("pl-tower-rows");
    if (!rows) return;
    const products = sortedProducts();
    const core = products.filter(function (p) {
      return p.core;
    });
    const other = products.filter(function (p) {
      return !p.core;
    });
    rows.innerHTML = projectGroup("Núcleo", core, "") + projectGroup("Complementos", other, "Cada um declara o estágio. Não mandam na cota.");
  }

  function panel() {
    return data.PANEL || {};
  }

  function attentionProduct() {
    return (
      data.PRODUCTS.find(function (p) {
        return p.state === "risk";
      }) ||
      data.PRODUCTS.find(function (p) {
        return p.state === "watch";
      })
    );
  }

  function dashTile(o) {
    const tag = o.href ? "a" : "div";
    const href = o.href ? ' href="' + o.href + '"' : "";
    const num = o.num ? '<em class="pl2-tile-num">' + escapeHtml(o.num) + "</em>" : "";
    return (
      "<" +
      tag +
      ' class="pl2-tile' +
      (o.cls ? " " + o.cls : "") +
      '" role="listitem"' +
      href +
      ">" +
      '<span class="pl2-tile-label">' +
      escapeHtml(o.label) +
      '</span><span class="pl2-tile-main"><strong>' +
      escapeHtml(o.value) +
      "</strong>" +
      num +
      '</span><span class="pl2-tile-sub">' +
      escapeHtml(o.sub) +
      "</span></" +
      tag +
      ">"
    );
  }

  function renderDash() {
    const el = document.getElementById("pl-dash");
    if (!el) return;
    const core = data.PRODUCTS.filter(function (p) {
      return p.core;
    });
    const top = core
      .slice()
      .sort(function (a, b) {
        return lastPct(b) - lastPct(a);
      })[0];
    const attn = attentionProduct();
    const next = data.EXEC && data.EXEC.next;
    const cfg = panel();
    const why = cfg.semaforo || {};

    const tiles = [
      dashTile({
        label: "Projetos ativos",
        value: String(data.PRODUCTS.length),
        sub: core.length + " no núcleo · " + (data.PRODUCTS.length - core.length) + " complementos",
      }),
    ];
    if (next) {
      tiles.push(
        dashTile({
          label: "Próximo marco",
          value: next.when,
          sub: next.what,
          href: "#roadmap",
          cls: "pl2-tile--next",
        })
      );
    }
    if (top) {
      tiles.push(
        dashTile({
          label: "Projeto mais avançado",
          value: top.name,
          num: lastPct(top) + "%",
          sub: "maior avanço do núcleo",
          href: "#produto-" + top.id,
          cls: "pl2-tile--good",
        })
      );
    }
    if (attn) {
      tiles.push(
        dashTile({
          label: "Exige atenção",
          value: attn.name,
          sub: why[attn.id] || STATE_LABEL[attn.state || "ok"],
          href: "#semaforo",
          cls: "pl2-tile--risk",
        })
      );
    }
    el.innerHTML = tiles.join("");
  }

  function renderCore() {
    const el = document.getElementById("pl-core");
    if (!el) return;
    const cfg = panel().core || {};
    const order = ["pdv-java", "cso", "hub", "ink"];
    el.innerHTML = order
      .map(function (id) {
        const p = productById(id);
        const c = cfg[id];
        if (!p || !c) return "";
        const pct = lastPct(p);
        const state = p.state || "ok";
        return (
          '<article class="pl2-core-card is-' +
          state +
          '">' +
          '<header class="pl2-core-head"><span class="pl2-core-kicker">' +
          escapeHtml(c.kicker) +
          "</span>" +
          badge(state) +
          "</header>" +
          '<h3 class="pl2-core-name">' +
          icon(c.icon) +
          " " +
          escapeHtml(c.display) +
          "</h3>" +
          '<p class="pl2-core-status">' +
          escapeHtml(c.status) +
          "</p>" +
          '<div class="pl2-core-meter"><span class="pl2-track" style="--fill:' +
          pct +
          '%" aria-hidden="true"><span class="pl2-fill"></span></span>' +
          '<p class="pl2-core-pct"><strong>' +
          pct +
          "%</strong> do compromisso 2029</p></div>" +
          '<p class="pl2-core-line">' +
          glossHtml(c.line) +
          "</p>" +
          '<dl class="pl2-core-meta">' +
          "<div><dt>Próximo marco</dt><dd>" +
          glossHtml(c.milestone) +
          "</dd></div>" +
          "<div><dt>Prioridade</dt><dd><strong>" +
          escapeHtml(c.priority) +
          "</strong> · " +
          escapeHtml(c.priorityNote) +
          "</dd></div></dl>" +
          '<p class="pl2-core-actions">' +
          (p.shop
            ? '<a class="pl2-btn pl2-btn--primary" href="' +
              escapeHtml(p.shop) +
              '" rel="noopener">Abrir a loja</a>'
            : "") +
          '<a class="pl2-btn" href="#produto-' +
          p.id +
          '">Histórico mensal</a></p></article>'
        );
      })
      .join("");
  }

  function renderSatellites() {
    const el = document.getElementById("pl-sat");
    if (!el) return;
    const groups = panel().satellites || [];
    el.innerHTML = groups
      .map(function (g) {
        const items = (g.items || []).map(productById).filter(Boolean);
        if (!items.length) return "";
        const cards = items
          .map(function (p) {
            const state = p.state || "ok";
            return (
              '<article class="pl2-sat-card is-' +
              state +
              '">' +
              '<p class="pl2-sat-top"><strong>' +
              escapeHtml(p.name) +
              '</strong><span class="pl2-sat-pct">' +
              lastPct(p) +
              "%</span></p>" +
              '<p class="pl2-sat-line">' +
              glossHtml(p.now) +
              "</p>" +
              '<p class="pl2-sat-foot">' +
              badge(state) +
              '<a href="#produto-' +
              p.id +
              '">Detalhe</a>' +
              (p.shop
                ? '<a href="' +
                  escapeHtml(p.shop) +
                  '" rel="noopener">Loja</a>'
                : "") +
              "</p></article>"
            );
          })
          .join("");
        return (
          '<section class="pl2-sat-group" aria-label="' +
          escapeHtml(g.label) +
          '">' +
          '<header class="pl2-sat-head"><h3>' +
          icon(g.icon || "circle") +
          " " +
          escapeHtml(g.label) +
          "</h3><p>" +
          escapeHtml(g.hint || "") +
          "</p></header>" +
          '<div class="pl2-sat-grid">' +
          cards +
          "</div></section>"
        );
      })
      .join("");
  }

  function renderSemaforo() {
    const el = document.getElementById("pl-sem");
    if (!el) return;
    const why = panel().semaforo || {};
    const buckets = [
      {
        key: "green",
        label: "Dentro do planejado",
        icon: "check-circle-fill",
        hint: "Publicado e mantido, sem pendência que trave o próximo passo.",
        states: ["done", "ok"],
      },
      {
        key: "yellow",
        label: "Requer atenção",
        icon: "exclamation-triangle-fill",
        hint: "Publicado, mas com aceite ou escopo ainda aberto.",
        states: ["watch"],
      },
      {
        key: "red",
        label: "Bloqueado ou atrasado",
        icon: "exclamation-octagon-fill",
        hint: "Gates e aceites pendentes travam a próxima entrega.",
        states: ["risk"],
      },
    ];
    el.innerHTML = buckets
      .map(function (b) {
        const items = data.PRODUCTS.filter(function (p) {
          return b.states.indexOf(p.state || "ok") !== -1;
        }).sort(function (a, c) {
          if (!!a.core !== !!c.core) return a.core ? -1 : 1;
          return (a.n || 0) - (c.n || 0);
        });
        const compact = b.key === "green";
        const rows = items
          .map(function (p) {
            const note = why[p.id] || "";
            const whyHtml = compact
              ? ""
              : '<span class="pl2-sem-why">' + escapeHtml(note) + "</span>";
            return (
              '<li><a href="#produto-' +
              p.id +
              '" title="' +
              escapeHtml(p.name + " · " + note) +
              '"><strong>' +
              escapeHtml(p.name) +
              "</strong>" +
              (p.core ? '<span class="pl2-core-tag">núcleo</span>' : "") +
              whyHtml +
              "</a></li>"
            );
          })
          .join("");
        return (
          '<article class="pl2-sem is-' +
          b.key +
          '">' +
          '<header class="pl2-sem-head">' +
          icon(b.icon) +
          "<strong>" +
          items.length +
          "</strong><span>" +
          escapeHtml(b.label) +
          "</span></header>" +
          '<p class="pl2-sem-hint">' +
          escapeHtml(b.hint) +
          "</p>" +
          '<ul class="pl2-sem-list' +
          (compact ? " pl2-sem-list--compact" : "") +
          '">' +
          rows +
          "</ul></article>"
        );
      })
      .join("");
  }

  function renderNarrative() {
    const el = document.getElementById("pl-narr");
    if (!el) return;
    const steps = panel().roadmap || [];
    setText("pl-narr-count", String(steps.length));
    el.innerHTML = steps
      .map(function (s) {
        return (
          '<li class="pl2-narr-item' +
          (s.now ? " is-now" : "") +
          '">' +
          '<span class="pl2-narr-tag">' +
          escapeHtml(s.tag) +
          '</span><p class="pl2-narr-when">' +
          escapeHtml(s.when) +
          "</p><h3>" +
          escapeHtml(s.title) +
          "</h3>" +
          '<dl class="pl2-narr-facts">' +
          "<div><dt>O que será entregue</dt><dd>" +
          escapeHtml(s.ship) +
          "</dd></div>" +
          "<div><dt>Impacto esperado</dt><dd>" +
          escapeHtml(s.impact) +
          "</dd></div>" +
          "<div><dt>Dependências</dt><dd>" +
          escapeHtml(s.depends) +
          "</dd></div></dl></li>"
        );
      })
      .join("");
  }

  function renderRisks() {
    const el = document.getElementById("pl-risks");
    if (!el) return;
    const risks = panel().risks || [];
    el.innerHTML = risks
      .map(function (r) {
        return (
          '<article class="pl2-risk"><p class="pl2-risk-kind">' +
          escapeHtml(r.kind) +
          "</p><h3>" +
          escapeHtml(r.title) +
          '</h3><p class="pl2-risk-lead">' +
          escapeHtml(r.lead) +
          "</p><dl>" +
          "<div><dt>Efeito</dt><dd>" +
          escapeHtml(r.effect) +
          "</dd></div>" +
          "<div><dt>Mitigação</dt><dd>" +
          escapeHtml(r.mitigation) +
          "</dd></div></dl></article>"
        );
      })
      .join("");
  }

  function renderGovernance() {
    const el = document.getElementById("pl-gov");
    if (!el) return;
    const items = panel().governance || [];
    el.innerHTML = items
      .map(function (g) {
        return (
          '<article class="pl2-gov"><h3>' +
          escapeHtml(g.term) +
          "</h3><p>" +
          escapeHtml(g.text) +
          "</p></article>"
        );
      })
      .join("");
  }

  function renderDoughnut(counts) {
    const el = document.getElementById("pl-doughnut");
    if (!el) return;
    const parts = [
      { state: "done", n: counts.done },
      { state: "ok", n: counts.ok },
      { state: "watch", n: counts.watch },
      { state: "risk", n: counts.risk },
    ];
    const total = parts.reduce(function (s, part) {
      return s + part.n;
    }, 0);
    const r = 36;
    const c = 2 * Math.PI * r;
    const gap = 3;
    let offset = 0;
    const arcs = parts
      .map(function (part) {
        if (!part.n || !total) return "";
        const raw = (part.n / total) * c;
        const len = Math.max(raw - gap, 1);
        const circle =
          '<circle cx="60" cy="60" r="36" fill="none" stroke="' +
          STATE_COLOR[part.state] +
          '" stroke-width="14" stroke-linecap="butt" stroke-dasharray="' +
          len.toFixed(2) +
          " " +
          (c - len).toFixed(2) +
          '" stroke-dashoffset="' +
          (-offset).toFixed(2) +
          '" transform="rotate(-90 60 60)"/>';
        offset += raw;
        return circle;
      })
      .join("");
    const legend = parts
      .map(function (part) {
        return (
          '<li class="is-' +
          part.state +
          '">' +
          icon(STATE_ICON[part.state]) +
          "<strong>" +
          part.n +
          "</strong> " +
          phrase(part.state, part.n) +
          "</li>"
        );
      })
      .join("");
    el.innerHTML =
      '<figcaption>Projetos por estado</figcaption>' +
      '<div class="pl-donut"><svg viewBox="0 0 120 120" aria-hidden="true">' +
      '<circle cx="60" cy="60" r="36" fill="none" stroke="#e9ecef" stroke-width="14"/>' +
      arcs +
      '<text x="60" y="58" text-anchor="middle" font-size="22" font-weight="700" fill="#212529">' +
      total +
      '</text><text x="60" y="74" text-anchor="middle" font-size="9" fill="#6c757d">projetos</text></svg>' +
      '<ul class="pl-donut-legend">' +
      legend +
      "</ul></div>";
  }

  function renderTrend() {
    const el = document.getElementById("pl-trend");
    if (!el) return;
    const series = monthAverages();
    if (!series.length) return;
    const w = 360;
    const h = 148;
    const padL = 36;
    const padR = 28;
    const padT = 18;
    const padB = 24;
    const innerW = w - padL - padR;
    const innerH = h - padT - padB;
    const n = Math.max(series.length - 1, 1);
    const pts = series.map(function (pt, i) {
      return {
        m: pt.m,
        avg: pt.avg,
        x: padL + (i / n) * innerW,
        y: padT + (1 - pt.avg / 100) * innerH,
      };
    });
    const poly = pts
      .map(function (p) {
        return p.x.toFixed(1) + "," + p.y.toFixed(1);
      })
      .join(" ");
    const area =
      pts[0].x.toFixed(1) +
      "," +
      (padT + innerH).toFixed(1) +
      " " +
      poly +
      " " +
      pts[pts.length - 1].x.toFixed(1) +
      "," +
      (padT + innerH).toFixed(1);
    const grids = [0, 50, 100]
      .map(function (v) {
        const y = padT + (1 - v / 100) * innerH;
        return (
          '<line x1="' +
          padL +
          '" y1="' +
          y.toFixed(1) +
          '" x2="' +
          (padL + innerW) +
          '" y2="' +
          y.toFixed(1) +
          '" stroke="#e9ecef"/>' +
          '<text x="0" y="' +
          (y + 3).toFixed(1) +
          '" font-size="10" fill="#6c757d">' +
          v +
          "</text>"
        );
      })
      .join("");
    const dots = pts
      .map(function (p, i) {
        const label = Math.round(p.avg);
        const anchor = i === 0 ? "start" : i === pts.length - 1 ? "end" : "middle";
        return (
          '<circle cx="' +
          p.x.toFixed(1) +
          '" cy="' +
          p.y.toFixed(1) +
          '" r="3.5" fill="#175cd3"/>' +
          '<text x="' +
          p.x.toFixed(1) +
          '" y="' +
          (p.y - 8).toFixed(1) +
          '" text-anchor="' +
          anchor +
          '" font-size="10" font-weight="700" fill="#212529">' +
          label +
          "</text>" +
          '<text x="' +
          p.x.toFixed(1) +
          '" y="' +
          (h - 6) +
          '" text-anchor="' +
          anchor +
          '" font-size="10" fill="#6c757d">' +
          fmtMonth(p.m) +
          "</text>"
        );
      })
      .join("");
    const caption = pts
      .map(function (p) {
        return fmtMonth(p.m) + " " + Math.round(p.avg) + "%";
      })
      .join(" · ");
    el.innerHTML =
      "<figcaption>Evolução do progresso médio</figcaption>" +
      '<svg viewBox="0 0 ' +
      w +
      " " +
      h +
      '" role="img" aria-label="Média dos ' +
      data.PRODUCTS.length +
      " produtos: " +
      escapeHtml(caption) +
      '">' +
      grids +
      '<polygon points="' +
      area +
      '" fill="#175cd3" opacity="0.08"/>' +
      '<polyline points="' +
      poly +
      '" fill="none" stroke="#175cd3" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>' +
      dots +
      "</svg>" +
      '<p class="pl-chart-fallback">Média dos ' +
      data.PRODUCTS.length +
      " produtos · " +
      escapeHtml(caption) +
      "</p>";
  }

  function renderHeatmap() {
    const el = document.getElementById("pl-heatmap");
    if (!el) return;
    const months = historyMonths();
    const head = months
      .map(function (m, i) {
        const latest = i === months.length - 1;
        return (
          '<th scope="col"' +
          (latest ? ' class="is-latest"' : "") +
          ">" +
          fmtMonth(m) +
          (latest ? " · hoje" : "") +
          "</th>"
        );
      })
      .join("");
    const body = sortedProducts()
      .map(function (p) {
        const state = p.state || "ok";
        const cells = months
          .map(function (m, i) {
            const val = pctAt(p, m);
            const heat = val === null ? 0 : (val / 100).toFixed(3);
            const text = val === null ? "—" : String(val);
            const latest = i === months.length - 1 ? " is-latest" : "";
            return (
              '<td class="' +
              latest.trim() +
              '" style="--heat:' +
              heat +
              '" title="' +
              escapeHtml(p.name + " · " + fmtMonth(m) + " · " + text + (val === null ? "" : "%")) +
              '">' +
              text +
              "</td>"
            );
          })
          .join("");
        return (
          '<tr class="is-' +
          state +
          '"><th scope="row"><span class="pl-heat-name">' +
          icon(STATE_ICON[state]) +
          escapeHtml(p.name) +
          '<span class="pl-heat-state">' +
          STATE_LABEL[state] +
          "</span></span></th>" +
          cells +
          "</tr>"
        );
      })
      .join("");
    el.innerHTML =
      "<figcaption>Percentual mês a mês</figcaption>" +
      '<div class="pl-heat-wrap"><table class="pl-heat">' +
      "<caption>A intensidade da célula acompanha o percentual daquele mês. O ícone da linha é o estado de hoje.</caption>" +
      "<thead><tr><th scope=\"col\">Projeto</th>" +
      head +
      "</tr></thead><tbody>" +
      body +
      "</tbody></table></div>";
  }

  function renderTimeline() {
    const el = document.getElementById("pl-timeline");
    const fund = data.FUNDING;
    if (!el || !fund || !fund.queue) return;
    const ownerPeriod = data.EXEC && data.EXEC.owner && data.EXEC.owner.period;
    const nextPeriod = data.EXEC && data.EXEC.ownerNext && data.EXEC.ownerNext.period;
    const nowIdx = fund.queue.findIndex(function (row) {
      return row.period === ownerPeriod;
    });
    const next = data.EXEC && data.EXEC.next;
    el.innerHTML = fund.queue
      .map(function (row, i) {
        let cls = "pl-tl";
        let tag = "Previsto";
        if (i === nowIdx) {
          cls += " is-now";
          tag = "Agora";
        } else if (row.period === nextPeriod) {
          cls += " is-next";
          tag = "Seguinte";
        } else if (nowIdx !== -1 && i < nowIdx) {
          cls += " is-past";
          tag = "Feito";
        }
        const note =
          i === nowIdx && next
            ? '<span class="pl-tl-note">' + escapeHtml(next.when) + " · " + glossHtml(next.what) + gateHtml(next) + "</span>"
            : "";
        return (
          '<li class="' +
          cls +
          '"><span class="pl-tl-tag">' +
          tag +
          '</span><span class="pl-tl-when">' +
          escapeHtml(row.period) +
          "</span><strong>" +
          glossHtml(row.owner) +
          "</strong>" +
          note +
          "</li>"
        );
      })
      .join("");
  }

  function productCard(p) {
    const pct = lastPct(p);
    const state = p.state || "ok";
    const months = p.history
      .map(function (pt) {
        return "<li><span>" + fmtMonth(pt.m) + "</span><strong>" + pt.p + "%</strong></li>";
      })
      .join("");
    const role = p.core ? "Núcleo" : "Complemento";
    return (
      '<article class="pl-card is-' +
      state +
      '" id="produto-' +
      p.id +
      '">' +
      '<header class="pl-card-head">' +
      "<h3>" +
      escapeHtml(p.name) +
      "</h3>" +
      '<p class="pl-card-pct">' +
      pct +
      "%</p>" +
      "</header>" +
      "<p>" +
      badge(state) +
      " · " +
      role +
      "</p>" +
      "<p>" +
      glossHtml(p.hundred) +
      "</p>" +
      "<p>" +
      glossHtml(p.now) +
      "</p>" +
      '<svg class="pl-spark" viewBox="0 0 120 28" aria-hidden="true"><polyline points="' +
      sparkPoints(p.history) +
      '" /></svg>' +
      '<ol class="pl-months">' +
      months +
      "</ol>" +
      "</article>"
    );
  }

  function renderFlags() {
    const el = document.getElementById("pl-flags");
    const title = document.getElementById("pl-flags-title");
    if (!el) return;
    const flags = (data.EXEC && data.EXEC.flags) || [];
    if (title) title.hidden = !flags.length;
    if (!flags.length) {
      el.innerHTML = '<p class="pl-empty">Nenhum ponto fora do ritmo.</p>';
      return;
    }
    el.innerHTML =
      '<ul class="pl-flag-list">' +
      flags
        .map(function (f) {
          const lead = f.lead || f.text || "";
          const detail = f.detail || "";
          const tip = f.tip ? ' title="' + escapeHtml(f.tip) + '"' : "";
          return (
            '<li class="pl-flag pl-flag-' +
            f.kind +
            '"' +
            tip +
            '><p class="pl-flag-head">' +
            kindBadge(f.kind) +
            "<strong>" +
            escapeHtml(f.title) +
            "</strong></p><span class=\"pl-flag-lead\">" +
            escapeHtml(lead) +
            "</span>" +
            (detail ? '<span class="pl-flag-detail">' + escapeHtml(detail) + "</span>" : "") +
            "</li>"
          );
        })
        .join("") +
      "</ul>";
  }

  function showFiche(id) {
    const box = document.getElementById("pl-fiche");
    const p = productById(id);
    if (!box || !p) return;
    const flag = flagById(id);
    const role = p.core ? "Núcleo" : "Complemento";
    const state = p.state || "ok";
    box.hidden = false;
    box.className = "pl-fiche is-" + state;
    const trigger = document.querySelector('.pl-tower[data-product="' + id + '"]');
    const card = trigger && trigger.closest(".pl-proj");
    if (card && card.parentNode) card.parentNode.appendChild(box);
    box.innerHTML =
      '<p class="pl-fiche-title"><strong>' +
      escapeHtml(p.name) +
      "</strong> " +
      badge(state) +
      ' <span class="pl-fiche-role">' +
      role +
      "</span> · " +
      lastPct(p) +
      "%</p>" +
      '<p class="pl-fiche-human">' +
      glossHtml(p.hundred) +
      "</p>" +
      '<p class="pl-fiche-now">' +
      glossHtml(p.now) +
      "</p>" +
      (flag && flag.tip ? '<p class="pl-fiche-tip">' + escapeHtml(flag.tip) + "</p>" : "") +
      '<p class="pl-fiche-links"><a href="#produto-' +
      p.id +
      '">Histórico mensal</a>' +
      (p.shop
        ? ' · <a href="' +
          escapeHtml(p.shop) +
          '" rel="noopener">Abrir a loja</a>'
        : "") +
      "</p>";
  }

  function bindTowers() {
    const list = document.getElementById("pl-tower-rows");
    if (!list) return;
    list.addEventListener("click", function (ev) {
      const btn = ev.target.closest(".pl-tower");
      if (!btn) return;
      const id = btn.getAttribute("data-product");
      list.querySelectorAll(".pl-tower").forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      showFiche(id);
      document.querySelectorAll(".pl-card").forEach(function (c) {
        c.classList.toggle("is-open", c.id === "produto-" + id);
      });
      const box = document.getElementById("pl-fiche");
      if (box && box.scrollIntoView) {
        box.scrollIntoView({ behavior: motion(), block: "nearest" });
      }
    });
  }

  function motion() {
    try {
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "auto";
    } catch (err) {
      return "smooth";
    }
    return "smooth";
  }

  function revealOpsNotes() {
    const ops = document.getElementById("pl-ops");
    if (!ops) return;
    let edit = false;
    try {
      edit = new URLSearchParams(window.location.search).get("edit") === "1";
    } catch (err) {
      edit = false;
    }
    if (edit) ops.hidden = false;
  }

  function syncLgpdPadding() {
    const banner = document.getElementById("lgpd-banner");
    if (!banner) return;
    const open = window.getComputedStyle(banner).display !== "none";
    document.body.classList.toggle("pl-lgpd-open", open);
  }

  const counts = {
    done: countState("done"),
    ok: countState("ok"),
    watch: countState("watch"),
    risk: countState("risk"),
  };

  setText("pl-asof", data.AS_OF_LABEL);
  setText("pl-count", String(data.PRODUCTS.length));
  setText("pl-note", data.NOTE);
  setText("pl-preview-hist", data.PRODUCTS.length + " produtos");
  if (data.FUNDING && data.FUNDING.queue) {
    const ultimaJanela = data.FUNDING.queue[data.FUNDING.queue.length - 1];
    setText(
      "pl-queue-meta",
      data.FUNDING.queue.length + " janelas até " + (ultimaJanela ? ultimaJanela.period : "2029")
    );
  }

  const asofEl = document.getElementById("pl-asof");
  if (asofEl && data.AS_OF_LABEL) {
    const parts = String(data.AS_OF_LABEL).match(/(\d{2})\/(\d{2})\/(\d{4})/);
    if (parts) asofEl.setAttribute("datetime", parts[3] + "-" + parts[2] + "-" + parts[1]);
  }

  renderDash();
  renderCore();
  renderSatellites();
  renderSemaforo();
  renderNarrative();
  renderRisks();
  renderGovernance();

  renderDoughnut(counts);
  renderTrend();
  renderFlags();
  renderTowers();
  bindTowers();
  renderHeatmap();
  renderTimeline();

  const years = document.getElementById("pl-years");
  if (years) years.innerHTML = data.YEARS.map(yearMeter).join("");

  const yearNotes = document.getElementById("pl-year-notes");
  if (yearNotes) {
    yearNotes.innerHTML = data.YEARS.map(function (y) {
      return "<li>" + glossHtml(y.label + " — " + y.note) + "</li>";
    }).join("");
  }

  const cards = document.getElementById("pl-cards");
  if (cards) cards.innerHTML = data.PRODUCTS.map(productCard).join("");

  const fund = data.FUNDING;
  if (fund) {
    setText("pl-fund-total", fund.currency + " " + fund.total);
    setText("pl-fund-month", fund.currency + " " + fund.monthly);
    setText("pl-fund-months", String(fund.months));
    setText("pl-fund-range", fund.fromLabel + " → " + fund.toLabel);
    setText("pl-fund-verdict", fund.verdict);
    setHtml("pl-fund-paid", glossHtml(fund.paidNote));
    setText("pl-fund-sponsor", fund.sponsorAdds);

    const cta = document.querySelector(".pl-fund-cta a");
    if (cta && fund.contactHref) cta.setAttribute("href", fund.contactHref);

    const covers = document.getElementById("pl-fund-covers");
    if (covers) {
      covers.innerHTML = fund.covers
        .map(function (row) {
          return (
            "<tr><td>" +
            escapeHtml(row.when) +
            "</td><td>" +
            glossHtml(row.item) +
            "</td><td>" +
            glossHtml(row.spend) +
            "</td></tr>"
          );
        })
        .join("");
    }

    const queue = document.getElementById("pl-fund-queue");
    if (queue) {
      queue.innerHTML = fund.queue
        .map(function (row) {
          return "<tr><td>" + escapeHtml(row.period) + "</td><td>" + glossHtml(row.owner) + "</td></tr>";
        })
        .join("");
    }

    const notIn = document.getElementById("pl-fund-notin");
    if (notIn) {
      notIn.innerHTML = fund.notInEnvelope
        .map(function (item) {
          return '<span class="pl-chip">' + glossHtml(item) + "</span>";
        })
        .join("");
    }

    const rules = document.getElementById("pl-fund-rules");
    if (rules) {
      const chips = [
        fund.tool,
        "teto " + fund.capPct + "%",
        fund.sessionsPerWeek + " sessões/semana",
        "on-demand " + (fund.onDemand ? "sim" : "não"),
        "1 produto pesado/ciclo",
        "cota não acumula",
      ];
      rules.innerHTML = chips
        .map(function (c) {
          return '<span class="pl-chip">' + escapeHtml(c) + "</span>";
        })
        .join("");
    }
  }

  revealOpsNotes();
  syncLgpdPadding();
  const lgpdBanner = document.getElementById("lgpd-banner");
  if (lgpdBanner && window.MutationObserver) {
    new MutationObserver(syncLgpdPadding).observe(lgpdBanner, {
      attributes: true,
      attributeFilter: ["style", "class", "hidden"],
    });
  }

  function openHashTarget(hash) {
    if (!hash || hash === "#") return;
    var target;
    try {
      target = document.querySelector(hash);
    } catch (err) {
      return;
    }
    if (!target) return;
    var fold = target.closest("details");
    if (fold) fold.open = true;
    if (target.tagName === "DETAILS") target.open = true;
    if (target.classList && target.classList.contains("pl-card")) {
      document.querySelectorAll(".pl-card").forEach(function (c) {
        c.classList.toggle("is-open", c === target);
      });
    }
    if (target.scrollIntoView) {
      target.scrollIntoView({ behavior: motion(), block: "start" });
    }
  }

  function hashFromHref(href) {
    var i = href.indexOf("#");
    return i === -1 ? "" : href.slice(i);
  }

  function isPlanningPath(path) {
    return !path || path === location.pathname || /(^|\/)planning\.html$/.test(path);
  }

  openHashTarget(location.hash);

  window.addEventListener("hashchange", function () {
    openHashTarget(location.hash);
  });

  document.addEventListener("click", function (ev) {
    var a = ev.target.closest("a[href]");
    if (!a) return;
    var href = a.getAttribute("href") || "";
    var hash = hashFromHref(href);
    if (hash.length < 2) return;
    var path = href.slice(0, href.indexOf("#"));
    if (!isPlanningPath(path)) return;
    openHashTarget(hash);
  });
})();
