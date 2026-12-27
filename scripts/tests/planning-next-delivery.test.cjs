const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const root = path.resolve(__dirname, '../..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const ROTULO = 'Próxima entrega';
const FONTES = {
  dados: read('assets/js/planning-data.js'),
  visao: read('assets/js/planning.js'),
};

function novoNo(tag) {
  const no = {
    tagName: String(tag || 'div').toUpperCase(),
    id: '',
    innerHTML: '',
    textContent: '',
    hidden: false,
    attrs: {},
    style: { setProperty() {} },
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    setAttribute(k, v) {
      this.attrs[k] = String(v);
    },
    getAttribute(k) {
      return k in this.attrs ? this.attrs[k] : null;
    },
    appendChild(c) {
      return c;
    },
    removeChild(c) {
      return c;
    },
    addEventListener() {},
    removeEventListener() {},
    querySelector: () => null,
    querySelectorAll: () => [],
    closest: () => null,
    matches: () => false,
    getBoundingClientRect: () => ({ top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0 }),
    scrollIntoView() {},
    focus() {},
    remove() {},
  };
  no.parentNode = no;
  return no;
}

// Roda a camada visual inteira contra um DOM mínimo e devolve o que foi escrito em cada id.
function renderiza(dados) {
  const nos = new Map();
  const porId = id => {
    if (!nos.has(id)) {
      const no = novoNo('div');
      no.id = id;
      nos.set(id, no);
    }
    return nos.get(id);
  };
  const documento = {
    getElementById: porId,
    createElement: novoNo,
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener() {},
    body: novoNo('body'),
    documentElement: novoNo('html'),
  };
  const janela = {
    document: documento,
    CARACORE_PLANNING: dados,
    addEventListener() {},
    matchMedia: () => ({ matches: false, addEventListener() {}, addListener() {} }),
    getComputedStyle: () => ({ display: 'none' }),
    location: { pathname: '/planning.html', hash: '', search: '' },
    navigator: { userAgent: 'node-test' },
  };
  janela.window = janela;
  vm.runInNewContext(FONTES.visao, vm.createContext({
    window: janela,
    document: documento,
    location: janela.location,
    navigator: janela.navigator,
    URLSearchParams,
    MutationObserver: function () {
      this.observe = () => {};
      this.disconnect = () => {};
    },
  }), { filename: 'assets/js/planning.js' });
  return nos;
}

const dados = (() => {
  const contexto = { window: {} };
  vm.runInNewContext(FONTES.dados, contexto);
  return contexto.window.CARACORE_PLANNING;
})();

function emYmd(rotulo) {
  const [dia, mes, ano] = rotulo.split('/').map(Number);
  return ano * 10000 + mes * 100 + dia;
}

const RE_DATA = /(\d{2})\/(\d{2})\/(\d{4})/g;

function datasCheias(texto) {
  return [...texto.matchAll(RE_DATA)].map(match => emYmd(match[0]));
}

// Devolve, por cartão, o texto visível da entrega e o tooltip, ambos sem a glosa do <abbr>.
function entregas(nos) {
  const rows = nos.get('pl-tower-rows');
  assert.ok(rows && rows.innerHTML, 'a torre de projetos não renderizou');
  const achadas = [];
  for (const artigo of rows.innerHTML.match(/<article[\s\S]*?<\/article>/g) || []) {
    const nome = (artigo.match(/class="pl-proj-name">([^<]*)</) || [, ''])[1];
    for (const [, dt, attrs, bruto] of artigo.matchAll(/<dt>([\s\S]*?)<\/dt><dd([^>]*)>([\s\S]*?)<\/dd>/g)) {
      if (!dt.includes(ROTULO) && dt !== 'Compromisso') continue;
      achadas.push({
        nome,
        rotulo: dt,
        visivel: bruto.replace(/<[^>]*>/g, '').replace(/&quot;/g, '"'),
        tooltip: (attrs.match(/title="([^"]*)"/) || [, ''])[1].replace(/&quot;/g, '"'),
      });
    }
  }
  return achadas;
}

const entregaDe = (nome) => {
  const achadas = entregas(renderiza(dados)).filter(item => item.nome === nome);
  assert.equal(achadas.length, 1, `cartão ${nome} com ${achadas.length} legendas de entrega`);
  return achadas[0];
};

function fixture(id, hundred, state) {
  const clonado = JSON.parse(JSON.stringify(dados));
  const produto = clonado.PRODUCTS.find(item => item.id === id);
  assert.ok(produto, `produto ${id} não existe no painel`);
  produto.name = `Legenda ${id}`;
  produto.hundred = hundred;
  if (state) produto.state = state;
  const carta = entregas(renderiza(clonado)).find(item => item.nome === `Legenda ${id}`);
  assert.ok(carta, `fixture ${id} não renderizou`);
  return carta;
}

test('a torre inteira deixa de exibir data já entregue sob a legenda de próxima entrega', () => {
  const limite = emYmd(dados.AS_OF_LABEL);
  const cartoes = entregas(renderiza(dados)).filter(item => item.rotulo === ROTULO);
  assert.equal(cartoes.length, dados.PRODUCTS.filter(p => (p.state || 'ok') !== 'done').length);
  for (const carta of cartoes) {
    const atrasadas = datasCheias(carta.visivel + ' ' + carta.tooltip).filter(ymd => ymd <= limite);
    assert.deepEqual(atrasadas, [], `${carta.nome} mostra data entregue: ${carta.visivel}`);
  }
});

test('Ink Agenda troca o desktop publicado em 24/12/2026 pela próxima entrega real', () => {
  const carta = entregaDe('Ink Agenda');
  assert.match(carta.visivel, /PWA em roadmap/);
  assert.doesNotMatch(carta.visivel, /24\/12\/2026/);
  assert.doesNotMatch(carta.tooltip, /24\/12\/2026/);
});

test('CaraCore Eco sai do pacote de 30/11 e da v1.0.6 de 09/12/2026', () => {
  const carta = entregaDe('CaraCore Eco');
  assert.doesNotMatch(carta.visivel, /30\/11\/2026|09\/12\/2026/);
  assert.doesNotMatch(carta.tooltip, /30\/11\/2026|09\/12\/2026/);
  assert.match(carta.visivel, /canal de atualização está publicado/);
});

test('CSO Courier aponta a meta planejada em vez do pacote já baixado', () => {
  const carta = entregaDe('CSO');
  assert.match(carta.visivel, /meta planejada em 08\/11\/2027/);
  assert.doesNotMatch(carta.visivel, /23\/12\/2026/);
});

test('a primeira frase com data futura vence a frase sem data e a frase entregue', () => {
  const carta = fixture('hub', 'Corte em 01/02/2026. Instalador em 05/05/2027. Canais em 06/06/2028.');
  assert.equal(carta.visivel, 'Instalador em 05/05/2027.');
});

test('sem data futura o cartão fica no estado vigente, não na data entregue', () => {
  const carta = fixture('hub', 'Corte em 01/02/2026. Canal publicado sem data. Outro em 03/03/2025.');
  assert.equal(carta.visivel, 'Canal publicado sem data.');
});

test('quando só existem datas entregues o recorte antigo continua valendo', () => {
  const carta = fixture('hub', 'Corte em 01/02/2026. Ajuste em 03/03/2025.');
  assert.equal(carta.visivel, 'Corte em 01/02/2026.');
});

test('mês abreviado e ano solto contam como data futura da leitura', () => {
  assert.equal(fixture('hub', 'Entregue em jun/2026. Piloto até mar/2027.').visivel, 'Piloto até mar/2027.');
  assert.match(fixture('ink', 'Publicado em 24/12/2026. PWA não antes de 2028.').visivel, /não antes de 2028/);
});

test('a legenda segue a data da leitura gravada no dado, não o relógio da máquina', () => {
  const antes = JSON.parse(JSON.stringify(dados));
  antes.AS_OF_LABEL = '31/12/2025';
  const carta = entregas(renderiza(antes)).find(item => item.nome === 'Ink Agenda');
  assert.match(carta.visivel, /Desktop 2\.3\.0 publicado em 24\/12\/2026/);
});

test('projeto concluído mantém o compromisso inteiro com a data entregue e a legenda própria', () => {
  const carta = fixture('gaspar', 'Mensageria local sem mensalidade. Entregue em 01/02/2026.', 'done');
  assert.equal(carta.rotulo, 'Compromisso');
  assert.match(carta.visivel, /Entregue em 01\/02\/2026/);
});
