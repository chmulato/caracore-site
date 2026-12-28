# Riscos do ecossistema — guia de decisão

**Canónico de risco (empresa).** Capacidade = [`CALENDARIO_COTA_CURSOR.md`](CALENDARIO_COTA_CURSOR.md). Datas públicas = `AGENTS.md` · `ecosistema.html#roadmap` · `planning.html`. Envelope visível = `planning.html#patrocinio`.

**Vigência:** 09/09/2026 → 31/12/2029  
**Actualizar:** quando um GA público mudar, quando a assinatura mudar, ou no 1.º dia útil do mês se um risco materializou.

Este ficheiro **não** é P&L nem tracker de oficina. Serve para **dizer não** (ou deslizar o dono seguinte) antes de abrir Agent, mudar data pública ou meter uma frente **fora do núcleo** na fila dos produtos principais.

**Decisão CSO de 17/10/2026, alinhada em 23/12/2026:** a Amarelinha, integrada
ao Courier, passa a ter janela de fila em 2028, com meta planejada em 08/11/2027 e sem garantia de GA. Essa frente não é terceiro
produto. O plano mestre da oficina do CSO Courier contém 21 tarefas INT (0/21)
em 6 etapas, além das 10 sprints locais estimadas; INT-03 fecha o total e
a capacidade após baseline e prova móvel. Sem liberação imediata de código,
cota extra ou antecipação de todo MON. PWA de gestão offline cancelada.
Frotas somente online e relay E2EE sem ler/persistir telemetria; histórico,
mapa e chave privada somente no desktop, sem fila offline.

---

## Como usar (antes de decidir)

1. Confirmar o **dono do ciclo** em `CALENDARIO_COTA_CURSOR.md`.
2. Abrir Cursor Spending. ≥ 80% → não implementar. ≥ 75% → só copy/docs.
3. Se a decisão **muda uma data pública**, um **dono de ciclo**, ou **abre Agent noutro produto**: ler a tabela abaixo e aplicar a regra da coluna «Decisão».
4. Se um ciclo bater 80% cedo: **desliza o dono seguinte**. Não comprimir dois GAs no mesmo mês.
5. **Principais (09/11/2026, substitui o trio):** PDV · CSO · Hub · Ink Agenda. **Fora do núcleo:** todo o resto (PDV Rust piloto, Helianto, RU, OIDC, Seed, Circuito, Área 51, MKT, Minerador, e — registrados em 03/12/2026 — **CaraCore Eco** e **Gaspar**, os dois com loja e vitrine próprias, **sem janela escrita de Agent** neste envelope e cedendo ao núcleo em conflito de cota ou de data; a entrada do Eco na fila está em [`CALENDARIO_COTA_CURSOR.md`](CALENDARIO_COTA_CURSOR.md)). Nada fora do núcleo fura a fila, não toma a headline nem o catálogo e **cede** em conflito. Janelas do núcleo (PDV v4, Hub EXE, FRO, Transportes) e o Helianto 2029 só mudam com actualização explícita deste ficheiro + calendário + `AGENTS.md`. Ink PWA **não** tem GA com Agent neste envelope; a fatia do **Desktop 2.3.0** é a exceção nomeada em R14 e **não cresce** por o Ink ter entrado no núcleo.

---

## Premissas que não se negociam no dia a dia

| Premissa | Valor | Se violar |
|----------|--------|-----------|
| Principais vs resto | PDV · CSO · Hub · Ink Agenda mandam (09/11/2026); o resto cede | Frente fora do núcleo a furar Agent, headline ou catálogo do núcleo. |
| Fila | **1 produto pesado por ciclo** | Estouro. O GA seguinte escorrega. |
| Fatia limitada | Só a aprovada por escrito pelo dono (**05/11/2026: 5 dias/mês ao Desktop 2.3.0** até a entrega em 29/01/2027 — encerrada com a publicação em 24/12/2026) | Cota limitada num produto já publicado não é segundo dono de ciclo; fatia a crescer sem decisão nova = R4 violado. |
| Orçamento Agent | US$ 20/mês, **não acumula**, sem on-demand | Mês ocioso ainda é pago; mês cheio não empresta. |
| Teto | 80% do ciclo | Parar código até o reset (~dia 5). |
| Sessão | 1 objectivo · **2 sessões Agent / semana** | Terceira sessão = outro produto a roubar o dono. |
| Tab | Ilimitado; não conta neste envelope | SQLite, copy, SHA, instalador podem andar em Tab + mãos. |
| Funding público | Cursor só (US$ 20 × 40 = **US$ 800** até dez/2029) | Railway, domínio, Pix e certificado de assinatura **não** estão no envelope. |

---

## Matriz de riscos → decisão

| ID | Risco | Quando dói | O que quebra | Decisão (regra) |
|----|--------|------------|--------------|-----------------|
| R1 | T032 do PDV v4 não fecha | out–08/nov/2026 | Headline de 08/11/2026. Hub e freeze CSO M1 deslizam. | Outubro = só PDV. Se A–D não caberem, **reavaliar a data pública** — não abrir Hub H nem Ink S1 em novembro para «compensar». Dezembro, se o PDV escorregar, **não** vai para o Ink. |
| R2 | Duas frentes Agent no mesmo ciclo | Qualquer mês | Cota estoura. O dono seguinte perde o mês. | **Não.** CSO + PDV, Hub + FRO, Frotas + Courier no mesmo dia = proibido. |
| R3 | Hub EXE não fecha a 06/04 | dez/2026–06/04/2027 | GA Windows do núcleo falha e pressiona o calendário seguinte. | Hub **é** o dono desta janela (não uma semana leve). Tab em set–nov sem competir com o PDV. Não abrir Ink S1–S8 nem reabrir o FRO já publicado. A fatia de 5 dias/mês do Desktop 2.3.0 (R14) não abre sprint da PWA. |
| R4 | Produto fora do núcleo (ou fatia limitada) a ocupar o ciclo | qualquer mês até folga | Helianto/RU/Seed/PDV Rust tomam Agent de Hub/FRO/Transportes, ou a fatia do Ink 2.3.0 cresce além do escrito. | Ink PWA = **Tab**. Sem GA com Agent **não antes de 2028**. Se PDV, CSO, Hub ou Ink precisarem do mês, o produto fora do ciclo e a fatia de 5 dias/mês **cedem** — a entrada do Ink no núcleo não abre dias novos. Sinal de alerta: Ink acima dos 5 dias/mês em qualquer mês da janela do Hub. |
| R5 | Freeze M1 da Frotas não fecha | até 08/11/2026 | A versão já publicada fica sem a estabilização prevista. | FRO 24/24 está em produção desde 06/10/2026 (`b90d1dc`, Flyway V33). Fechar o Freeze M1 com smoke `-Full`/gates finais até 08/11. Sem jornada, app offline nem GPS; não reabrir o epic FRO na janela de 2027. |
| R6 | A Amarelinha integrada ao CSO Courier não cabe na janela | INT-02/03 e homologação na fila de 2028 | A oferta conjunta com meta planejada em 08/11/2027 e a fila de Helianto ficam em risco. | Provar viabilidade móvel e estimar backlog local + integrado antes de confirmar prazo. Se não couber, aprovar corte explícito ou nova data e espelhar na loja; deslizar Helianto se necessário. Não ocultar a ausência dessa integração nem presumir duas oficinas simultâneas. |
| R7 | Copy pública à frente da loja | Contínuo | Mac/Linux «em breve», PIX no Free, `/releases/latest` cruzado. | Copy de download/perfis **só na loja da linha**. O Ink Desktop 2.x publica Windows e Linux (`.deb`) e **não** tem macOS; a 3.0 é PWA e **não** sai com `.dmg`/`.deb`/Electron/GluonFX. Sem PIX no Free Java. Java ≠ Rust (pasta, launcher, senha). Publicar a camada que mudou. |
| R8 | Envelope Cursor ≠ P&L | Qualquer corte de instalador | Certificado Windows, Railway, domínio, Pix travam Hub EXE ou PDV v4. | Antes de um GA com instalador: confirmar custo **fora** dos US$ 20. Funding extra não substitui os GAs calendariados. |
| R9 | Uma cadeira, uma pessoa | Folga / incidente / mês a 80% no dia 12 | O dono seguinte herda o atraso. | Não planear on-demand. Segunda cota só com patrocínio explícito (`planning.html#patrocinio`). |
| R10 | Helianto (garagem) a «abrir só um pouco» antes de 2029 | 2027–2028 | Fura a fila do núcleo. | Agent Helianto **só em 2029**. Até lá: Tab, copy, docs. Se CSO precisar de 2029, Helianto cede. |
| R11 | RU com data pública e sem Agent | 18/06/2027 | Promessa sem capacidade. | Garagem: copy/docs. **Sem** mês de Agent. Não competir com Hub nem FRO. |
| R13 | Exceção Ink Desktop 2.0.1 (07/10/2026) | out/2026 | Agent do Ink dentro da janela PDV v4. Risco de atrasar T032. | **Decisão explícita do dono em 07/10/2026:** patch Desktop Windows 2.0.1 (achados do QA da 2.0.0: importação, pt-BR, build limpo, promessas da loja, P2). Não é Ink PWA (3.0 segue não antes de 2028). Gera e valida localmente; publicação só com aprovação. Se o PDV v4 precisar da cota, a 2.0.1 pára. |
| R12 | Canais PDV Java × Rust misturados | Qualquer release | Loja errada, banco errado, senha errada. | Nunca `/releases/latest` de `caracore-pdv-releases` para o Rust. Free Java = `admin`/`admin`, 1 operador. Rust piloto = quatro logins na **loja Rust**. |
| R14 | Fatia Ink a virar dono de ciclo | nov/2026–04/2027 (2.3.0 publicada em 24/12/2026; risco reabre só se a fila residual consumir Agent) | O 2.3.0 comeu dias do Hub antes da meta de 06/04; o GA não escorrega. | **Decisão explícita do dono em 05/11/2026:** **5 dias de trabalho por mês** ao **Desktop 2.3.0** (P1 **Onda 1 apenas** — o P1.4 foi cortado em 06/11/2026 e adiado para a Onda 2, `../caracore-ink/docs/ROADMAP_P1.md`), de nov/2026 até ele sair — 28 dias, ~20–23 úteis. **Revisão do dono em 08/11/2026:** a entrega passa de 06/04/2027 para **29/01/2027**, porque os 3 dias de abril da fatia Ink (01, 02 e 05/04) são exatamente a Fase 4 do Hub; o corte cai na Fase 2A (G2 em 05/02) e **mar–abr/2027 ficam intocados**. A fatia passa a gastar nov+dez+jan (15 dias) e devolve **13 dias (fev–abr) ao envelope do núcleo**. Risco assumido: um atraso de uma semana cai no G2 do Hub. Fora do PWA: S1–S8 continuam fechados, a interface PWA e o GA 3.0 seguem pós-Hub, sem data dura. Não acumula mês ocioso, não tira dias do Hub nem do PDV, não vira segunda frente pesada no mesmo dia, e cede inteira se o núcleo precisar. Medido que o GA 3.0 completo (78–108 dias) não cabe na fatia: 06/04/2027 entrega o Desktop 2.3.0, não o 3.0. **Estado em 08/11/2026:** a fatia se manteve — **3 dos 5 dias de nov/2026** usados, **Onda 1 fechada tecnicamente** (P1.1, P1.2.1–P1.2.8, P1.3 e G1; gate 745/0 + 8 LGPD e 825/0, demo V30), **commitada e empurrada em `3381aa3`** (08/11/2026) e com os prints H-A04, H-C04, H-C06 e H-A08 pendentes para 10–14/11; nenhum dia do Hub ou do PDV foi consumido. A data da entrega foi revista para **29/01/2027** no mesmo dia. **Contagem harmonizada em 03/12/2026 com [`CALENDARIO_COTA_CURSOR.md`](CALENDARIO_COTA_CURSOR.md):** aquele documento fecha nov/2026 em **5 de 5 dias** (medição de 15/11/2026 — 14/11 foi o P1.2.9 pedido pelo dono e 15/11, a homologação manual da Onda 1 na sandbox B1, com **H-B01** e **H-A09** movidos para dez/2026); o «3 dos 5» desta célula é o estado de 08/11, registro, não estado de hoje. A entrega de **29/01/2027** não se movia — registro de 08/11/2026, superado: o Desktop **2.3.0** foi publicado em **24/12/2026** e a fatia se encerrou ali, com 0 dias do Hub ou do PDV consumidos além dela. |
| R15 | Gaspar 2.0 / Gasparzinho 2.0 apresentados com data | contínuo | Ruído operacional e expectativa de lançamento sincronizado, desviando a atenção das entregas com calendário escrito. | **Banho-maria — decisão do dono em 03/12/2026.** As duas linhas (`caracore-mascote`, desktop, e `caracore-gasparzinho`, app do celular) seguem em **evolução gradual e contínua, sem data marcada de lançamento**. Publicar só o que tem pacote: **Gaspar Desktop `v1.7.4`** e o app Android **`android-v1.7`** — a 2.0 não tem pacote nas lojas. Em qualquer apresentação, pública ou interna, a frase é **«sem data definida / evolução gradual»**. O foco e a cota ficam com **Ink Equipe (Desktop 2.3.0 publicado em 24/12/2026, antes do 29/01/2027 planejado)**, **PDV v4.1.0 24/03/2027** e **Hub GA Windows 06/04/2027**; em conflito, o banho-maria cede. **Exceção pontual registrada em 28/12/2026, sem reabrir esta linha:** o app do celular publicou a **1.8** (`android-v1.8`, `versionCode` 10) como ponte de compatibilidade com o Gaspar **1.7.4**. A prova é de **bancada, não de aparelho**: gate de 8 classes, 62 casos e 0 falhas; Moto G50 com 15/15 ciclos das 5 rotas de fechamento da gaveta; e o laudo E2E de compatibilidade 1.8 × 1.7.4 de 28/12/2026 — fio JVM sem aparelho, com leitura cruzada do QR, pareamento respondendo 200, token morto no reuso em 403 e cifra cruzada Python × Java com as três iscas recusadas — mora na **custódia das validações, fora do repositório** (`validacao-2026-12-28-gasparzinho-e2e-compat-174-18.md`). Falta o toque humano, planejado para a janela **02/01–03/01/2027**, e o par já provado em aparelho continua **1.7 × 1.7.4**. Nada disso reabre o congelamento: as linhas 2.0 e o pacote conjunto **Mascotes 2.0** seguem em evolução gradual, sem data marcada de lançamento. Fica nomeada a divergência medida na própria nota da release `android-v1.8`, que ainda grava **18/06/2027** para o pacote conjunto — ajuste do texto da release, frente do Release Builder, não da copy desta casa. |

---

## Fora do envelope (até depois de 2029, salvo patrocínio)

Estes itens **não** entram na fila sem actualizar este ficheiro, o calendário e o `FUNDING` em `planning-data.js`:

- Epic CSO Momento 2 completo, além do recorte necessário à integração INT
- Escopo adicional da integração pelo celular além do mínimo aprovado em INT-03; PWA de gestão offline está cancelada, não depende de patrocínio para voltar à fila
- PIX Split PDV em **código** antes do Hub no ar (2027 em papel; Agent só com folga do FRO)
- Ink PWA (3.0) com Agent **antes de 2028**; a fatia de 5 dias/mês do Desktop 2.3.0 (R14) não abre S1 nem antecipa a PWA
- RU Soberano com mês de Agent
- Segunda linha nativa **da 3.0** Ink (`.dmg` / `.deb` / Electron / GluonFX) — **cancelada**; a 3.0 é PWA quando houver folga do núcleo. O Desktop 2.x continua Windows + Linux (`.deb`), em manutenção até o S9

Patrocínio acima do envelope (segunda cota, on-demand pontual, mês extra) pode abrir Momento 2, dar mês a RU ou **abrir Agent no Ink**. **Não** substitui PDV v4, Hub EXE, Transportes nem Helianto, e não reabre o FRO já publicado.

---

## Caminho crítico (o que tem de fechar)

| Janela | Tem de fechar | Se falhar |
|--------|---------------|-----------|
| out–08/nov/2026 | PDV v4: T032 + corte | **Histórico datado em 03/12/2026:** o risco de 11/10 («corte recusado, 08/11 sem data nova») foi superado — a release `v4.0.0` saiu em 06/11/2026 em `caracore-pdv4-releases` (ZIP portátil Windows x64 de 176.613.179 B, SHA-256 `9557e0b1…d81eac`, `SHA256SUMS.txt` com duas assinaturas Ed25519) e foi lançada em 08/11/2026, com T032 17/17, Gate E escrito e a matriz 11 itens conferida (M11, desempenho, não medida). **O risco de entrega passa a ser a linha 4.1.0:** PIX (Mercado Pago) e NFC-e sob demanda (PlugNotas) como módulos do Plano Pro, meta 24/03/2027, cada um ativado pela credencial do próprio provedor — nunca anunciados como disponíveis antes de pacote publicado. O canal `pdv-v4/latest.json` segue `404` com `no_release` (medido 03/12/2026), ou seja não é contado entre o que o corte cumpriu. |
| dez/2026–06/04/2027 | Hub: SQLite + EXE + SHA na loja — e, na fatia de 5 dias/mês, o Ink Desktop 2.3.0 (R14), publicado em **24/12/2026**, antes do **29/01/2027** planejado, devolvendo fev–abr ao núcleo | GA 06/04 falha e pressiona a sequência dos marcos do núcleo. O 2.3.0 é a primeira coisa a cair: o Hub não desliza por causa da fatia do Ink. |
| 08/04–dez/2027 | Sem dono de Agent; FRO 24/24 já publicado | Não reabrir o epic FRO; não abrir Helianto, Ink Agent nem PIX Split Agent. |
| jan–nov/2028 | Amarelinha integrada à gestão de entregas do CSO Courier (o Courier já está no ar desde 23/12/2026), janela de fila com meta planejada em 08/11/2027, sujeita aos gates INT | Aprovar recorte ou nova data; espelhar na loja e deslizar Helianto se necessário. |
| 2029 | Helianto GA 30/12/2029 | Sem segundo produto pesado neste ano. |

---

## Perguntas de decisão (usar à letra)

Antes de um Agent pesado ou de uma data nova:

1. Isto é o **dono deste ciclo**? Se não, parar.
2. Spending ≥ 75%? Se sim, só copy. ≥ 80%? Só tracker/handoff.
3. Isto muda um GA da tabela «não escorregam»? Se sim, actualizar `AGENTS.md`, `ecosistema.html#roadmap`, `planning-data.js` e este ficheiro **no mesmo movimento**.
4. Isto é uma frente **fora do núcleo** a furar PDV/CSO/Hub/Ink, ou fatia limitada a crescer? Se sim, cede — não «só um extract». Revisão da fila só com actualização explícita dos canónicos.
5. A loja daquela linha já diz a verdade? Se a copy pública mentir (Mac «em breve», PIX no Free), **corrigir a loja antes** de mais código.

---

## Ponteiros

| Papel | Ficheiro |
|-------|----------|
| Capacidade (quando) | [`CALENDARIO_COTA_CURSOR.md`](CALENDARIO_COTA_CURSOR.md) |
| Funding público | [`../planning.html#patrocinio`](../planning.html#patrocinio) |
| Skyline 0–100% | [`../planning.html`](../planning.html) |
| Retomada | [`ECOSYSTEM_MEMORIA.md`](ECOSYSTEM_MEMORIA.md) · [`INICIAR_NOVA_TAREFA.md`](INICIAR_NOVA_TAREFA.md) |
| Fonte IAs | `caracore-site/AGENTS.md` + `caracore-site/docs/ECOSYSTEM_MEMORIA.md` (o `AGENTS.md` da raiz do workspace **não existe** — ponteiro morto) |
| PDV v4 | `caracore-pdv/docs/arquitetura/PLANO_LANCAMENTO_V4.md` |
| Ink PWA | `caracore-ink/docs/PLANO_PWA.md` · 2.3.0 em `caracore-ink/docs/ROADMAP_P1.md` |
| Hub EXE | `caracore-hub/docs/contexto-rapido.md` |

IAs: após corte ou mudança de dono, sincronizar este ficheiro + calendário + `ECOSYSTEM_MEMORIA.md` (linha no changelog) + regras Cursor do repo tocado.
