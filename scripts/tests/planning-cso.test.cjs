const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const source = fs.readFileSync(path.resolve(__dirname, '../../assets/js/planning-data.js'), 'utf8');
const context = { window: {} };
vm.runInNewContext(source, context);
const planning = context.window.CARACORE_PLANNING;
const year = planning.YEARS.find(item => item.id === 'y2028');
const y2026 = planning.YEARS.find(item => item.id === 'y2026');
const cso = planning.PRODUCTS.find(item => item.id === 'cso');
const amarelinha = planning.PANEL.roadmap.find(item => item.title.includes('Amarelinha integrada à gestão de entregas'));

test('CSO targets the integrated delivery as a planned meta without claiming a confirmed GA', () => {
  assert.ok(amarelinha, 'o item da Amarelinha saiu do roadmap');
  assert.equal(amarelinha.tag, 'Meta planejada');
  assert.equal(amarelinha.when, '08/11/2027');
  assert.match(amarelinha.depends, /^Meta planejada, não é pacote já publicado/);
  assert.match(amarelinha.depends, /protocolo T2-M2/);
  assert.match(amarelinha.depends, /migração V22/);
  assert.match(amarelinha.depends, /INT-03/);
  assert.match(amarelinha.depends, /prova móvel em aparelhos reais/);
  assert.match(amarelinha.ship, /não trava a operação e não exige GPS contínuo/);
  assert.match(amarelinha.ship, /confirmação sai na próxima parada onde há cobertura/);
  assert.match(year.subtitle, /^Amarelinha · janela de cota e homologação$/);
  assert.match(year.note, /Meta planejada 08\/11\/2027, não GA garantido/);
  assert.match(year.note, /10 sprints locais estimadas \+ 21 tarefas INT em 6 etapas \(0\/21\)/);
  assert.match(year.note, /INT-03/);
  assert.match(cso.now, /em desenvolvimento/);
  assert.match(cso.now, /Sem contratação antecipada/);
  for (const text of [year.subtitle, year.note, amarelinha.title, amarelinha.ship, amarelinha.depends]) {
    assert.doesNotMatch(text, /Virtual Tracker|Virtual Check|08\/11\/2028/);
  }
});

test('funding includes the integrated Amarelinha meta subject to capacity without increasing quota', () => {
  const funding = planning.FUNDING;
  assert.equal(funding.monthly, 20);
  assert.equal(funding.total, 800);
  assert.equal(funding.capPct, 80);
  assert.equal(funding.onDemand, false);
  assert.match(funding.verdict, /INT-03/);
  assert.match(funding.verdict, /meta planejada em 08\/11\/2027/);
  assert.ok(funding.covers.some(item => item.when === 'Meta 08/11/2027'
    && item.item.includes('Amarelinha integrada à gestão de entregas')));
  assert.ok(funding.queue.some(item => item.period === '2028'
    && item.owner.includes('Amarelinha integrada à gestão de entregas, sujeita aos gates INT')));
  assert.ok(!funding.notInEnvelope.some(item => /Virtual Tracker.*mesmo ano/.test(item)));
});

test('planned relay and cadence preserve desktop-only trajectory ownership', () => {
  assert.match(year.note, /E2EE sem ler ou persistir trajetos\/envelopes/);
  assert.match(year.note, /chave privada, mapa e histórico somente no desktop/);
  assert.match(year.note, /Conexão obrigatória, sem fila offline/);
  assert.match(year.note, /presença 120 s quando necessária e posição 60 s em viagem/);
  assert.match(year.note, /não instantânea/);
});

test('planning alignment does not claim implementation progress', () => {
  assert.equal(cso.history.at(-1).m, '2026-12');
  assert.equal(cso.history.at(-1).p, 48);
  assert.equal(cso.history.at(-2).p, 40);
  assert.equal(cso.shop, 'https://courier.caracore.com.br/');
  assert.match(cso.now, /0 de 21 tarefas de integração/);
  assert.match(cso.now, /sem GPS hoje/);
});

test('freeze M1 carries the closed battery with its measured evidence and no wider claim', () => {
  const flag = planning.EXEC.flags.find(item => item.id === 'cso');
  const note = y2026.note;
  assert.match(flag.title, /freeze M1: bateria fechada em 04\/12\/2026/);
  assert.match(flag.lead, /fechou a bateria em 04\/12\/2026: a verificação completa passou com 515 testes em 97 classes/);
  assert.match(flag.lead, /o mesmo placar do servidor de integração/);
  assert.match(flag.lead, /o serviço está no ar com a checagem de saúde respondendo/);
  assert.match(flag.text, /A bateria fecha em 04\/12\/2026 com as duas pernas medidas/);
  assert.match(flag.text, /nenhuma migração de banco nova, esquema na versão 34/);
  assert.match(flag.text, /a suíte roda numa base de teste em memória, não no banco de produção/);
  assert.match(planning.PANEL.semaforo.cso, /freeze M1 fechado em 04\/12\/2026/);
  assert.match(note, /O freeze M1 do CSO está fechado em 04\/12\/2026 com as duas pernas medidas/);
  assert.match(cso.now, /o freeze M1 de 08\/11\/2026 está fechado em 04\/12\/2026/);
  for (const text of [flag.title, flag.lead, flag.text, note, cso.now]) {
    assert.doesNotMatch(text, /sem registro de fechamento|gate ainda pendente/);
    assert.doesNotMatch(text, /GPS integrado|aplicativo offline disponível|Momento 2 lançado/);
  }
  assert.match(flag.text, /A jornada do CSO Courier está no ar, somente online; sem app offline nem GPS\./);
});
