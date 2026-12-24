# Calendário de cota Cursor — Cara Core Informática

**Vigência:** 09/09/2026 → 31/12/2029  
**Assinatura:** Cursor Pro **US$ 20/mês** · teto operacional **80%** · **sem on-demand**  
**Porquê:** o roadmap público só cabe se a **empresa** tiver um dono por ciclo. **Principais (09/11/2026):** PDV · CSO · Hub · Ink Agenda. **Fora do núcleo** (PDV Rust piloto, Helianto, RU, etc.): não mandam na fila; em conflito, cedem — e o Ink, agora principal, continua limitado à fatia escrita abaixo, não a um ciclo. O calendário do CSO de 07/set/2026 reservava sozinho US$ 540 até novembro de 2028; não pode coexistir com os outros GAs do núcleo.

Este ficheiro é o **canónico de capacidade da empresa**. Trackers de escopo continuam nas oficinas. Datas públicas continuam em `AGENTS.md`, `ecosistema.html#roadmap` e o skyline mensal em `planning.html`. Envelope visível a patrocinadores: **`planning.html#patrocinio`** (US$ 20 × 40 meses = **US$ 800**, set/2026 → dez/2029).

---

## Premissas congeladas

| Premissa | Valor |
|----------|--------|
| Orçamento | US$ 20/mês, **todo mês**. Não acumula. Mês ocioso ainda é pago. |
| On-demand | **Não planejar.** Só produção quebrada. |
| Teto | **80%** do ciclo. Ao tocar 80% → parar Agent até o reset. ≥ 75% → só copy/docs. |
| Reset | ~dia 5 (confirmar no Spending). |
| Fila | **1 produto pesado por ciclo.** Duas frentes Agent no mesmo dia = estouro. |
| Fatia de exceção | Só a aprovada por escrito pelo dono (**05/11/2026: 5 dias/mês ao Desktop 2.3.0**). É cota limitada num produto já publicado, não um segundo dono de ciclo; **não acrescenta sessão** (cabe nas 2 sessões/semana do envelope) e, se o dono do período precisar do mês, a fatia cede. |
| Sessão | 1 objetivo. **2 sessões Agent / semana.** |
| Tab | Ilimitado no Pro. Não conta neste envelope. SQLite/copy/instalador podem andar em Tab + mãos. |
| Agent pesado | Flyway, auth, extract de módulo, HTTP, sync, UI de fluxo novo. |

Sexta: ler Spending, gravar % se o ciclo for de oficina com tracker, cortar o Could.

---

## Datas públicas que não escorregam (núcleo)

| Marco | Data | Cota |
|-------|------|------|
| PDV Free `v3.2.12-free` | Encerramento da última versão 3.2.x em **08/11/2026** | Manutenção restrita até a data; sem novas features |
| PDV Java v4 | **GA em 08/11/2026** (decisão escrita do dono em 04/11/2026), condicionado a pacote assinado, T032 no hash novo, Gate E escrito e canal `pdv-v4` | Agent out/2026 em diante, conforme os gates |
| Hub instalador Windows | **06/04/2027** | Agent **dez/2026–06/04/2027**. Web 2.1 já existe; o EXE é o trabalho. |
| Amarelinha integrada à gestão de entregas do CSO Courier | **meta planejada 08/11/2027** | O Courier já está no ar (jornada por QR + `1.0.2` de 23/12/2026); a janela jan–nov/2028 é da fila, e a capacidade e o total de sprints dependem de INT-03 |

08/11/2026 **é o GA da PDV v4.0.0** por decisão escrita do dono em 04/11/2026 e, no mesmo dia, encerra a manutenção de transição da última Free 3.2.x (`v3.2.12-free`). A publicação continua condicionada a pacote assinado com as duas chaves, T032 17/17 no hash novo, Gate E escrito e canal `pdv-v4` (fila #64–#69); se um gate não fechar, a data desliza e não se anuncia como cumprida. O freeze M1 do CSO nessa data permanece: congela o que já está no ar, inclusive a gestão de frota publicada em 06/10. Sem jornada, app offline nem GPS.

**Fora da fila:** Ink PWA (linha 3.0) = Tab; **sem GA com Agent** até folga do núcleo (**não antes de 2028**) — o Ink Agenda, agora produto principal, entra na fila só pelos **5 dias/mês** escritos abaixo, não por um ciclo. Helianto = **30/12/2029** (Agent 2029; cede se o CSO precisar do ano). RU 18/06/2027 = Garagem sem Agent. PIX Split = papel até o Hub no ar. **CaraCore Eco** e **Gaspar** (registrados em 03/12/2026): os dois **não têm janela escrita de Agent** neste envelope — medido: 0 menções nas tabelas de «dono do ciclo» deste ficheiro e nas de `AGENTS.md` — as ocorrências do Eco ali estão em adendos datados, não na fila de cota. O Eco está fora do núcleo de quatro desde 09/11/2026 e o Gaspar é ferramenta do PDV, não quinto produto principal; ambos têm loja e vitrine próprias e, se o dono abrir trabalho neles, entram na fila por decisão escrita, como o RU (R11), cedendo ao núcleo em conflito de cota ou de data. **Gaspar 2.0 e Gasparzinho 2.0 — banho-maria (03/12/2026):** as duas linhas (`caracore-mascote`, desktop, e `caracore-gasparzinho`, app do celular) seguem em **evolução gradual e contínua, sem data marcada de lançamento** — o que está publicado e se baixa hoje é o Desktop `v1.7.4` e o app Android `android-v1.7`; a 2.0 não tem pacote nas lojas. Em apresentação pública ou interna a frase é **«sem data definida / evolução gradual»**, sem expectativa de lançamento sincronizado. Quem recebe a cota são as entregas com data escrita: **Ink Equipe (Desktop 2.3.0) publicado em 24/12/2026, antes do 29/01/2027 a que esta linha apontava**, **PDV v4.1.0 24/03/2027**, **Hub GA Windows 06/04/2027**.

**Exceção Ink de 05/11/2026 (Desktop 2.3.0), com data revista em 08/11/2026:** o dono atribuiu **5 dias de trabalho por mês**, então até 06/04/2027, ao **Desktop 2.3.0**, e em 08/11/2026 antecipou a entrega para **29/01/2027** — a 2.3.0 foi publicada em **24/12/2026**, antes dessa data, e a fatia se encerrou ali — dez/2026 e jan/2027 passam a ser meses de release e **fev–abr/2027 (13 dias) voltam ao envelope do núcleo** — a fatia P1 (fundação multi-perfil, profissional e presença; **Onda 1 apenas** — o P1.4 «Hoje com resumo» foi cortado em 06/11/2026 e adiado para a Onda 2, `../caracore-ink/docs/ROADMAP_P1.md`). Não é a PWA: S1–S8 continuam fechados na janela do Hub, e o GA 3.0 segue **sem data dura, depois de 06/04/2027**. São 28 dias no total (~20–23 úteis), cabem dentro da janela do Hub **sem tirar dias do Hub nem do PDV**; o que passar de um mês não acumula e a fatia continua cedendo se o núcleo precisar. **Estado em 08/11/2026:** **3 dos 5 dias de nov/2026 usados** (06, 07 e 08/11) e a **Onda 1 fechada tecnicamente** (P1.1, P1.2.1–P1.2.8, P1.3 e G1; gate `mvn -B verify` 745/0 + 8 LGPD e `mvn -Ptestfx verify` 825/0, demo V30); os **2 dias restantes** vão para a homologação dos prints H-A04, H-C04, H-C06 e H-A08 na semana de 10–14/11, dez/2026 e jan/2027 ficam para o ensaio de release e o corte de 29/01/2027, e nada foi publicado — a Onda 1 foi **commitada e empurrada em `3381aa3`** em 08/11/2026 (72 ficheiros, +3.214/−262), sobre `b4fe1dd`.

**Atualização de 15/11/2026:** nov/2026 fechou com **5 de 5 dias** — o 14/11 foi o **P1.2.9** (pedido do dono) e o 15/11 a homologação manual da Onda 1 na sandbox B1 (H-A04, H-C04, H-C06 e o bloco dos dois logins): **conformes** H-C04, H-C06, H-B02 e H-B03; **H-A09 parcial** e **H-B01 pendente** do relogin do dono, que não pôde entrar porque a senha da sandbox não foi anotada (a frase de recuperação foi recusada 2×). A retomada de H-B01/H-A09 vai para a cota de **dez/2026**, em sandbox nova com senha e frase de recuperação anotadas pelo dono, seguida do **H-A08** (restore de `.inkbak` 2.2.1); a data de **29/01/2027** não se move. Registo nos docs do Ink: `../caracore-ink/docs/ROADMAP_P1.md` e `../caracore-ink/agenda-java/docs/CHECKLIST_HOMOLOGACAO_P1.md` (commit `8333f63`).

---

## Dono do ciclo (Agent pesado)

| Período | Dono | O que entrega | Não abrir |
|---------|------|---------------|-----------|
| set/2026 | **CSO COE** | COE-B/E publicados (`e193d6d`); sem novo escopo COE em fila | PDV v4 Agent; Ink S1; Hub H |
| out/2026 → 08/11/2026 | **PDV v4 RCs + transição Free** | Publicar o GA da v4 em 08/11; `v3.2.12-free` encerra no mesmo dia | MON-0; reabrir FRO; Ink extract; Hub H; CSO e PDV no mesmo dia |
| 09/11 → 04/12/2026 | **PDV v4 pós-GA + copy CSO M1** | Estabilização da v4 publicada e migração dos clientes; Freeze M1 (L) | MON-0; V34; Ink S1; Ink além dos 5 dias/mês do 2.3.0 |
| dez/2026 → 06/04/2027 | **Hub** | SQLite + EXE + SHA na loja · **GA 06/04** | Ink S1–S8; reabrir FRO; PIX Split Agent; Ink além dos 5 dias/mês do 2.3.0 |
| 08/04 → dez/2027 | — | FRO 24/24 já publicado em 06/10 | Não reabrir o epic; Ink Agent (cota a decidir); Helianto; PIX Split Agent; PWA frota |
| jan–nov/2028 | **Amarelinha integrada à gestão de entregas do CSO Courier** | Janela de fila, **meta planejada em 08/11/2027**, condicionada à prova móvel, capacidade e homologação; o Courier está no ar desde 23/12/2026 | PWA frota/offline móvel; Helianto Agent; Ink Agent; todo MON sem recorte aprovado |
| dez/2028 | buffer | Loja/wiki da integração pelo celular | Não abrir Helianto nem Ink Agent |
| 2029 | **Helianto** | SaaS condomínio **GA 30/12/2029** | RU Agent; Momento 2 / PWA frota; integração pelo celular |

Tab no Hub (SQLite, scripts) pode andar em set–nov sem Agent, sem competir com o PDV. Ink PWA: Tab + mãos; Agent só com folga do núcleo (não antes de 2028). A exceção de 05/11/2026 é **outra coisa**: 5 dias/mês para o **Desktop 2.3.0**, dentro da janela do Hub, sem tocar em S1–S8.

---

## O que cede (senão o envelope não fecha)

| Item | Antes (oficina isolada) | Agora |
|------|-------------------------|--------|
| CSO FRO 24/24 | Janela planejada 08/04–dez/2027 | **Publicado em 06/10/2026** (decisão explícita). Não reabrir o epic |
| Ink PWA Agent | dez/2026–jun/2027 | **Tab**; GA com Agent **não antes de 2028**. Exceção de 05/11/2026: **5 dias/mês** para o Desktop **2.3.0** até ele sair (data revista para 29/01/2027 em 08/11/2026, com fev–abr/2027 devolvidos ao núcleo; o 2.3.0 saiu em 24/12/2026 e a exceção se encerrou), sem antecipar S1–S8 |
| CSO Momento 2 | 2027 | Epic completo sem antecipação automática; reaproveitar somente itens necessários à integração, conforme INT-03. PWA de gestão offline cancelada em 15/10/2026 |
| Amarelinha no celular | Fora do envelope de Transportes na janela de 2028 | Decisão de 17/10/2026, alinhada em 23/12/2026: capacidade integrada, não terceiro produto; **meta planejada em 08/11/2027**, condicionada aos gates INT |
| PIX Split PDV | 2027 código | Papel até o Hub no ar; Agent **só com folga do FRO** |
| Helianto SaaS | 30/12/2027 código | **30/12/2029**; Agent **2029**; cede se o CSO precisar |

### CSO integrado — decisão de planejamento de 17/10/2026

Esta decisão substitui a exclusão anterior da integração pelo celular, mas não libera
implementação imediata, cota extra ou execução simultânea das duas oficinas.
PDV, Hub, teto de 80% e um produto pesado por ciclo permanecem.

Fonte operacional: [plano mestre de Transportes, seção 7](../../caracore-cso-transportes/docs/plano_organizado_execucao_cso.md).
São **10 sprints locais estimadas**, mais **21 tarefas integradas (0/21)** em
**6 etapas**, não seis sprints. INT-01/02 levantam o baseline e provam o celular;
INT-03 fecha estimativa total, responsáveis, ciclos e folga antes de confirmar
a viabilidade da data. MON permanece 0/53; não somar seus itens ao INT como
trabalho independente, nem antecipar todo o epic.

Frotas continua somente online. Na integração planejada, autentica e encaminha
envelopes cifrados ponta a ponta, sem ler nem persistir posições, rotas,
trânsito ou envelopes, inclusive em logs/cache/filas. Chave privada,
mapa e histórico ficam somente no desktop. Relay apenas em memória
transitória limitada; sem base conectada, não acumula. Perfil econômico
de referência: presença 120 s quando necessária e posição 60 s em viagem,
com limites, reconexão progressiva e sem fila offline. Protocolo, endpoints,
prova móvel e medições ainda pendentes; não vender localização instantânea.

Se um ciclo bater 80% cedo: **desliza o dono seguinte**, não comprime dois GAs no mesmo mês.

---

## Termómetro (antes de cada sessão Agent)

1. Abrir Cursor Spending do ciclo.
2. ≥ 80% → não implementar. Tracker/handoff só.
3. ≥ 75% → só IDs L (copy, i18n, data, FAQ).
4. Senão → 1 objetivo do **dono daquele período**, nesta tabela.
5. Confirmar que não há outra frente pesada no mesmo dia.

---

## Ponteiros por oficina

| Produto | Escopo (o quê) | Capacidade (quando) |
|---------|----------------|---------------------|
| Empresa | — | **Este ficheiro** |
| PDV v4 | `caracore-pdv/docs/arquitetura/PLANO_LANCAMENTO_V4.md` | out–nov/2026 · **GA 08/11/2026** |
| Hub Windows | `caracore-hub/docs/contexto-rapido.md` | Agent **dez/2026–06/04/2027** |
| CSO Frotas | `caracore-cso-quarkus/docs/plano-calendario-cota-2026.md` | FRO 24/24 publicado em 06/10; freeze M1 em 08/11/2026 |
| Ink PWA | `caracore-ink/docs/PLANO_PWA.md` · 2.3.0 em `docs/ROADMAP_P1.md` | 5 dias/mês até o 2.3.0 sair (**Desktop 2.3.0** em 29/01/2027 desde 08/11/2026; publicado em 24/12/2026); PWA com Agent **não antes de 2028** |
| CSO Courier | oficina `caracore-cso-transportes` | `1.0.2` publicada em 23/12/2026 (só Windows) · a cota de **2028** é da integração da Amarelinha, com meta planejada em 08/11/2027 |
| Helianto | oficina `caracore-helianto` · vitrine `helianto.caracore.com.br` | **2029** (GA 30/12/2029) |

## Funding / Patrocínio (página pública)

A matriz expõe este envelope em [`planning.html#patrocinio`](../planning.html#patrocinio). Números: **US$ 20/mês · 40 meses · US$ 800** (set/2026 → dez/2029). Não é P&L da empresa (Railway, domínio, Pix ficam fora). Patrocínio extra (segunda cota, on-demand pontual, mês de Agent) pode abrir Momento 2, dar mês a RU ou abrir Agent no Ink. Não substitui PDV v4, Hub EXE, Transportes nem Helianto, e não reabre o FRO.

## Riscos (guia de decisão)

Antes de mudar um GA, um dono de ciclo ou abrir Agent noutro produto: [`RISCOS_ECOSSISTEMA.md`](RISCOS_ECOSSISTEMA.md). Se um ciclo bater 80% cedo, desliza o dono seguinte — não comprime dois GAs.

IAs: `AGENTS.md` § cota · `.cursor/rules/ecosystem-cara-core.mdc` · `ECOSYSTEM_MEMORIA.md` · `RISCOS_ECOSSISTEMA.md`.
