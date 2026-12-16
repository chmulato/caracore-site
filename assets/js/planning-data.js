/**
 * Planning Cara Core — dados mensais dos produtos (0–100%).
 *
 * Actualização (1.º dia útil do mês):
 * 1. Alterar AS_OF para "YYYY-MM".
 * 2. Em cada produto, acrescentar { m: "YYYY-MM", p: N } no fim de history.
 *    N = progresso rumo ao marco desse produto no horizonte 2026 → 2029.
 * 3. Ajustar YEARS[].pct (quanto daquele ano civil já está cumprido).
 * 4. FUNDING só muda se a assinatura ou o horizonte mudarem (US$ 20 × 40 = US$ 800).
 * 5. Publicar a matriz. Não inventar depoimento nem GA que não saiu.
 *
 * 100% = o compromisso público desse produto até Dez/2029, não “produto eterno”.
 * Fonte de datas: AGENTS.md · CALENDARIO_COTA_CURSOR.md · ecosistema.html#roadmap
 */
window.CARACORE_PLANNING = {
  AS_OF: "2026-12",
  AS_OF_LABEL: "11/12/2026",
  HORIZON: "2026 → 2029",
  NOTE:
    "Leitura de percentuais em 11/12/2026. Os quatro produtos que sustentam a operação são PDV, CSO, Hub e Ink Agenda; o resto é complementar e não manda na cota. No PDV, a v4.0.0 lançada em 08/11/2026 — release publicada em 06/11/2026, pacote assinado com duas chaves Ed25519 — é a versão indicada para operar, e a v3.2.12-free passa a versão anterior, com a manutenção encerrada em 08/11/2026 e os pacotes ainda disponíveis; a v4.1.0, com PIX (Mercado Pago) e NFC-e sob demanda (PlugNotas) como módulos do Plano Pro ativados pela credencial do próprio provedor, tem meta em 24/03/2027. O CSO mantém o Frotas em produção desde 06/10/2026, sem GPS, e o Transportes com o pacote 1.0.0 publicado em 06/12/2026; o Release Candidate inicial está planejado para 30/12/2026 e o lançamento comercial tem alvo conjunto em 08/11/2028, condicionado à prova móvel, capacidade e homologação. O Hub segue em pré-release Windows v2.1.0-rc1.10, em ZIP portátil, com aceite de QA pendente e GA do instalador previsto para 06/04/2027; a v2.2.0, com PUDO Clássico e Condomínio (PUDO é ponto de retirada e entrega de encomendas), está planejada para 18/06/2027, depois do GA. O Ink Agenda está na v2.2.1 desde 04/11/2026, com a Onda 1 do 2.3.0 fechada tecnicamente em 08/11/2026 e entrega planejada para 29/01/2027; a PWA segue depois do Hub, não antes de 2028. O que muda nesta leitura é a fila e o calendário — a janela pós-GA do PDV fechou em 04/12/2026 e o Hub assume a cota até 06/04/2027. Os 5 dias/mês reservados ao Ink até o 2.3.0 sair cobrem só a atualização 2.3.0 do Desktop, não a PWA, e não tiram dias do Hub nem do PDV. Percentual representa avanço rumo ao compromisso público, não homologação técnica, e não sobe por lançamento que ainda não saiu.",

  /**
   * Camada executiva (L1). Actualizar no 1.º dia útil com AS_OF.
   * flags[] = só exceções. Produto em ritmo normal não entra aqui.
   * text permanece o parágrafo-fonte. lead + detail são as duas linhas públicas; tip vai para hover e ficha.
   */
  EXEC: {
    owner: { period: "dez/2026–06/04/2027", who: "Hub · GA do instalador Windows" },
    ownerNext: { period: "08/04–dez/2027", who: "Sem dono · FRO já publicado" },
    next: {
      when: "29/01/2027",
      what: "Ink Desktop 2.3.0",
      gate: "Onda 1 fechada em 08/11/2026",
      action: "Publicar na loja do Ink depois do ensaio de release; a cota passa do PDV para o Hub em 04/12/2026",
    },
    flags: [
      {
        id: "cso",
        kind: "desvio",
        title: "CSO · freeze M1: bateria fechada em 04/12/2026",
        lead: "Frotas em produção desde 06/10. O freeze M1 de 08/11/2026 fechou a bateria em 04/12/2026: a verificação completa passou com 515 testes em 97 classes, o mesmo placar do servidor de integração, e o serviço está no ar com a checagem de saúde respondendo, medidos na mesma data.",
        detail: "Transportes com pacote 1.0.0 publicado em 06/12/2026 · Virtual Tracker integrado: alvo conjunto 08/11/2028",
        tip: "Frotas sem GPS hoje. Integração futura exige prova móvel, capacidade e homologação; histórico somente no desktop.",
        text: "Frotas em produção desde 06/10. O freeze M1 de 08/11/2026 é marco de estabilização da versão já publicada, sem produto novo. A bateria fecha em 04/12/2026 com as duas pernas medidas: a verificação completa com saída 0 e 515 testes em 97 classes, o mesmo placar do servidor de integração, e o serviço no ar com a publicação de 03/12 concluída e a checagem de saúde respondendo, além da página inicial, do login e do cadastro respondendo em 04/12. Nada de recurso novo na janela: nenhuma migração de banco nova, esquema na versão 34 e o monitoramento reservado da versão 35 em diante. Ressalva medida: a suíte roda numa base de teste em memória, não no banco de produção, então o portão não aplica migrações no banco real. Sem jornada, app offline nem GPS.",
      },
      {
        id: "hub",
        kind: "desvio",
        title: "Hub · pré-release Windows no ar",
        lead: "Pré-release Windows no ar; o aceite de QA desta build ainda está pendente.",
        detail: "v2.1.0-rc1.10 · ZIP portátil · unsigned · GA previsto em 06/04/2027",
        text: "Pré-release Windows v2.1.0-rc1.10 disponível em ZIP portátil, sem assinatura; o aceite de QA desta build ainda não foi feito. GA do instalador previsto para 06/04/2027. Mac e Linux ficam fora desta tag.",
      },
    ],
  },

  /**
   * Camada executiva do painel (2026-12). Só copy e agrupamento:
   * percentuais continuam em PRODUCTS, datas em EXEC/FUNDING.
   */
  PANEL: {
    core: {
      "pdv-java": {
        display: "CaraCore PDV",
        icon: "cash-stack",
        kicker: "Produto 01 · Varejo",
        status: "Em operação · v4.0.0 lançada em 08/11/2026",
        milestone: "24/03/2027 · meta da v4.1.0 (PIX e NFC-e do Plano Pro)",
        priority: "Alta",
        priorityNote: "em pós-GA; o Hub assumiu a cota em 04/12/2026",
        line: "A v4.0.0 está em operação desde 08/11/2026, com migração do banco da 3.2.x no primeiro acesso; a 3.2.12-free passa a versão anterior.",
      },
      hub: {
        display: "CaraCore Hub",
        icon: "box-seam",
        kicker: "Produto 02 · Logística de retirada",
        status: "Pré-release Windows · sem aceite de QA",
        milestone: "06/04/2027 · GA do instalador Windows",
        priority: "Alta",
        priorityNote: "assume a cota desde 04/12/2026 e segue dono até 06/04/2027",
        line: "A rc1.10 está no ar como pré-release unsigned desde 07/11/2026. O GA depende do aceite de QA e dos gates ainda abertos.",
      },
      cso: {
        display: "CaraCore CSO",
        icon: "truck",
        kicker: "Produto 03 · Frotas e transporte",
        status: "Frotas em operação · Transportes com pacote 1.0.0 publicado",
        milestone: "30/12/2026 · RC do Transportes; alvo comercial 08/11/2028",
        priority: "Alta",
        priorityNote: "execução paralela, sem cota de Agent hoje",
        line: "Frotas roda desde 06/10/2026, sem GPS. O Transportes tem o pacote 1.0.0 publicado desde 06/12/2026, no computador da empresa. Localizar o veículo pelo celular, integrado ao Virtual Tracker, tem alvo conjunto em 08/11/2028.",
      },
      ink: {
        display: "CaraCore Ink Agenda",
        icon: "calendar2-check",
        kicker: "Produto 04 · Agenda",
        status: "Desktop v2.2.1 em operação",
        milestone: "29/01/2027 · Desktop 2.3.0 (Onda 1)",
        priority: "Média",
        priorityNote: "5 dias/mês até o 2.3.0, sem tirar dias do Hub nem do PDV",
        line: "O Desktop v2.2.1 está publicado desde 04/11/2026 para Windows e Linux. A 2.3.0 tem data planejada para 29/01/2027 e conteúdo ainda não publicado; a PWA não sai antes de 2028.",
      },
    },

    satellites: [
      {
        label: "Laboratório",
        icon: "beaker",
        hint: "Pilotos com limite explícito, fora da fila de execução.",
        items: ["pdv-rust", "seed"],
      },
      {
        label: "Educação",
        icon: "mortarboard",
        hint: "Conteúdo e trilhas de estudo, mantidos sem Agent; a frente educacional da casa vive no guarda-chuva Caracol Lab Escola e Aprendizado.",
        items: ["rebeldia-mecatronica"],
      },
      {
        label: "Ferramentas complementares",
        icon: "tools",
        hint: "Apoio à operação e a projetos de nicho.",
        items: ["area51", "eco", "gaspar"],
      },
    ],

    /** Uma linha por projeto: por que ele está naquela cor do semáforo. */
    semaforo: {
      area51: "Baseline 0.1.0-dev publicada; loja pública fora do ar.",
      ink: "Desktop 2.2.1 publicado em 04/11/2026; PWA só depois de 2028.",
      "rebeldia-mecatronica": "Livro e PDF publicados; app em estudo.",
      "pdv-rust": "v0.1.4 no ar; fora da cota.",
      hub: "Pré-release rc1.10 sem aceite de QA.",
      cso: "Freeze M1 fechado em 04/12/2026; sem jornada, app offline nem GPS.",
      seed: "Candidata 0.1.5 sem homologação independente.",
      eco: "v1.0.6 publicada em 09/12/2026; o canal de atualização está publicado e ativo servindo esta versão, e o aviso dentro do app depende do envelope assinado.",
      gaspar: "v1.7.4 no ar; a chamada automática pelo PDV não tem versão nem data, e a linha 2.0 (Gaspar e Gasparzinho) evolui em banho-maria, sem data de lançamento.",
      "pdv-java": "v4.0.0 em operação desde 08/11/2026; a 3.2.12-free vira versão anterior.",
    },

    roadmap: [
      {
        tag: "Agora",
        when: "30/12/2026",
        title: "CSO Transportes · Release Candidate inicial",
        ship: "Primeiro marco técnico da operação local-first de entregas e rotas para equipes locais, preparado sobre o pacote 1.0.0 de Transportes publicado em 06/12/2026.",
        impact: "O Transportes sai do pacote de lançamento e entra no ciclo de RC, antes do lançamento comercial.",
        depends: "O próximo pacote e o número da versão saem na loja quando forem publicados; a RC não substitui o instalador 1.0.0 já disponível.",
      },
      {
        tag: "Próximo marco",
        when: "29/01/2027",
        title: "Ink Agenda · Desktop 2.3.0",
        ship: "Onda 1 da P1 na linha 2.x: profissional em cada agendamento e presença separando atendido, falta e cancelado, com a edição Equipe a R$ 79,90/mês por estabelecimento.",
        impact: "O Ink recebe a atualização planejada sem tirar dias do Hub nem do PDV.",
        depends: "Onda 1 fechada tecnicamente em 08/11/2026; faltam os prints e a homologação de release. A PWA segue fora, não antes de 2028.",
      },
      {
        tag: "Meta 2027",
        when: "24/03/2027",
        title: "PDV · v4.1.0",
        ship: "PIX (Mercado Pago) e NFC-e sob demanda (PlugNotas) como módulos do Plano Pro, com os controles de transição tributária (CBS/IBS) e cada módulo ativado pela credencial do próprio provedor.",
        impact: "O caixa passa a receber PIX e emitir NFC-e pelo sistema, sem servidor no meio do caminho. A v4.0.0 em operação não tem PIX integrado nem emissão fiscal, e NF-e e NFS-e não estão no escopo planejado.",
        depends: "Corte e empacotamento oficiais da v4.1.0 na loja e, só na NFC-e, homologação real junto ao fisco. Sandbox é simulação, não homologação.",
      },
      {
        tag: "Próxima entrega",
        when: "06/04/2027",
        title: "Hub · lançamento GA",
        ship: "Instalador Windows com Tomcat embutido e SQLite local: o orquestrador local-first de encomendas sai do beta com a edição gratuita e o plano comercial para pontos de coleta PUDO — ponto de retirada e entrega de encomendas.",
        impact: "O Hub deixa de ser pré-release e ganha entrada comercial estável.",
        depends: "Aceite de QA independente, decisões abertas do dono (meta de subida, Defender e leitor físico) e a janela de cota dez/2026–06/04/2027.",
      },
      {
        tag: "Depois do GA",
        when: "18/06/2027",
        title: "Hub · v2.2.0",
        ship: "PUDO Clássico e Condomínio (ponto de retirada e entrega de encomendas): a evolução do orquestrador local-first de encomendas depois do GA.",
        impact: "Amplia os modelos de operação sem mexer no que o GA entrega.",
        depends: "Planejada para depois do GA de 06/04/2027. A linha 2.2.0 ainda não tem pacote publicado, e a data é previsão pública.",
      },
      {
        tag: "Alvo 2028",
        when: "08/11/2028",
        title: "CSO Transportes · lançamento comercial",
        ship: "Consolidação comercial do módulo de transporte e da gestão de entregas locais, com a parte do celular do motorista integrada ao Virtual Tracker.",
        impact: "Fecha a operação de Transportes como produto comercial, além do pacote 1.0.0 e da RC.",
        depends: "Alvo condicionado à prova móvel, capacidade e homologação; não é data de pacote publicado.",
      },
    ],

    risks: [
      {
        kind: "Gargalo",
        title: "Uma cota, um produto pesado por ciclo",
        lead: "O envelope compra uma frente pesada por vez. Mês ocioso não acumula e mês cheio não empresta crédito ao seguinte.",
        effect: "Um atraso num ciclo passa direto para o próximo dono da fila; o Hub começa em dez/2026. Entre 08/04 e dez/2027 a fila não tem dono de Agent: as frentes de 2027 fora do Hub não têm data pública.",
        mitigation: "Ordem da fila explícita; trabalho leve (Tab, documentação, copy) fica fora da conta.",
      },
      {
        kind: "Capacidade",
        title: "O CSO executa sem cota de Agent",
        lead: "É produto núcleo, está em 40% e o freeze M1 foi fechado em 04/12/2026 com medição das duas pernas. O que resta é de fila: a execução segue paralela, sem dono de ciclo.",
        effect: "O alvo do Virtual Tracker integrado em 08/11/2028 depende de capacidade que hoje não está alocada; o atraso do CSO não tem para onde escorrer.",
        mitigation: "Dar um ciclo ao CSO em 2027 ou revisar o alvo de 2028 antes de comprometer prazo.",
      },
      {
        kind: "Dependência externa",
        title: "Aceite de QA do Hub",
        lead: "A rc1.7 foi reprovada na rodada 5, com N1 e N2 bloqueantes, e o aceite da rc1.10 segue pendente.",
        effect: "O GA de 06/04/2027 depende de aceite formal, não só de o pacote estar pronto.",
        mitigation: "Rodada de QA dedicada e correção dos bloqueantes antes de qualquer nova tag.",
      },
      {
        kind: "Decisão do dono",
        title: "Decisões abertas antes do GA do Hub",
        lead: "O mapa do GA ainda depende da meta de subida (C6, até 04/12/2026), da decisão sobre o Defender (T1, até 18/12/2026) e do teste com leitor físico (CT-06, até 15/01/2027).",
        effect: "Sem essas decisões, a data de 06/04/2027 não tem como ser provada.",
        mitigation: "Fechar cada decisão na data definida e registrar no gatekeeper do GA.",
      },
      {
        kind: "Patrocínio",
        title: "O envelope não cobre tudo o que foi pedido",
        lead: "US$ 20/mês até 2029 cobrem cinco marcos. Momento 2 do CSO e PIX Split antes do Hub ficam fora.",
        effect: "Quem espera essas frentes espera por patrocínio extra, não por uma data.",
        mitigation: "Segunda cota ou on-demand pontual abre a frente sem reabrir o que já está publicado.",
      },
      {
        kind: "Cronograma",
        title: "Datas que dependem de capacidade não medida",
        lead: "O alvo conjunto do Virtual Tracker integrado ao CSO Transportes em 08/11/2028 depende do INT-03, que ainda não fechou o total de sprints.",
        effect: "Se a capacidade não fechar, a data de 2028 escorrega.",
        mitigation: "Fechar INT-03 antes de comprometer prazo público.",
      },
      {
        kind: "Projetos críticos",
        title: "Cinco produtos concentram o risco",
        lead: "Hub, CSO, Seed, Eco e Gaspar estão em amarelo; o PDV saiu do vermelho com o lançamento da v4.0.0 em 08/11/2026. Os outros cinco projetos não têm pendência que trave entrega.",
        effect: "Nenhuma frente complementar compensa um atraso no Hub ou no Transportes.",
        mitigation: "Semáforo acima e a lista de pontos fora do ritmo logo abaixo, item por item.",
      },
    ],

    governance: [
      {
        term: "Como o percentual é calculado",
        text: "Cada produto vai de 0 a 100% do compromisso público declarado para dezembro de 2029. É uma estimativa interna revista na primeira leitura de cada mês: sobe quando existe entrega verificável e não sobe por lançamento que ainda não saiu. O percentual do ano segue a mesma lógica editorial e não é a soma automática dos produtos. Não mede qualidade de código nem homologação técnica.",
      },
      {
        term: "Como os marcos são definidos",
        text: "Marco é uma data pública com três coisas presas a ela: entrega nomeada, impacto esperado e dependências. Nenhuma data desta página é garantia de lançamento: 06/04/2027 é a data do Hub e 08/11/2028 é o alvo do Virtual Tracker integrado ao Transportes, sujeito aos gates INT.",
      },
      {
        term: "O que significa GA",
        text: "GA é lançamento estável (general availability): versão com aceite formal de qualidade e suporte assumido. O PDV v4.0.0 é o único núcleo em GA novo, lançado em 08/11/2026; o Hub segue em pré-release e o Transportes do CSO tem o pacote 1.0.0 publicado desde 06/12/2026, apresentado como pacote e não como GA. O Frotas está em produção desde 06/10/2026.",
      },
      {
        term: "O que significa pré-release",
        text: "Build publicada para avaliação, com aceite ainda pendente — é o caso do Hub v2.1.0-rc1.10. Pode ser baixada e usada, mas não é o lançamento estável.",
      },
      {
        term: "O que significa piloto",
        text: "Piloto é produto utilizável com limite explícito e sem promessa de continuidade: o PDV Rust tem teto de 100 vendas na vida do piloto, e o Seed é piloto público sob MIT com homologação independente pendente.",
      },
      {
        term: "O que significa protótipo",
        text: "Protótipo é prova técnica ou demonstração, sem compromisso de suporte nem de prazo — o baseline 0.1.0-dev da Área 51 está nesse estágio. Protótipo não entra na fila da cota.",
      },
    ],
  },

  /**
   * Envelope de Funding / Patrocínio. Actualizar só se a assinatura ou o horizonte mudarem.
   * Canónico de capacidade: caracore-site/docs/CALENDARIO_COTA_CURSOR.md
   */
  FUNDING: {
    fromLabel: "set/2026",
    toLabel: "dez/2029",
    monthly: 20,
    months: 40,
    total: 800,
    currency: "US$",
    tool: "Cursor Pro",
    capPct: 80,
    sessionsPerWeek: 2,
    onDemand: false,
    verdict:
      "Envelope de US$ 20/mês até dezembro de 2029, com um produto pesado por ciclo e sem on-demand. A viabilidade do alvo conjunto do Virtual Tracker integrado depende da prova móvel e da estimativa INT-03; não é prazo garantido.",
    paidNote:
      "A cota não acumula. Mês ocioso ainda é cobrado. Mês cheio não empresta crédito ao seguinte. Tab e autocomplete não entram nesta conta; o que queima o envelope é Agent (Flyway, auth, extract, HTTP).",
    covers: [
      { when: "08/11/2026", item: "PDV v4.0.0 lançada; manutenção da 3.2.12 encerrada", spend: "Agent out–nov/2026" },
      { when: "06/04/2027", item: "Hub instalador Windows", spend: "Agent dez/2026–06/04/2027" },
      { when: "29/01/2027", item: "Ink Desktop 2.3.0 (atualização do produto atual)", spend: "5 dias/mês nov/2026–jan/2027; fev–abr voltam ao núcleo; cede ao Hub e ao PDV" },
      { when: "08/04–dez/2027", item: "Sem dono de Agent", spend: "FRO 24/24 já publicado em 06/10" },
      { when: "Alvo: 08/11/2028", item: "Virtual Tracker integrado ao CSO Transportes", spend: "Jan–nov/2028; capacidade a validar em INT-03" },
      { when: "30/12/2029", item: "Helianto Condominium (GA)", spend: "Agent 2029" },
    ],
    queue: [
      { period: "set/2026", owner: "CSO COE (concluído)" },
      { period: "out–08/nov/2026", owner: "PDV v4.0.0 · GA em 08/11/2026" },
      { period: "09/nov–04/dez/2026", owner: "PDV v4 pós-GA + copy CSO M1" },
      { period: "dez/2026–06/04/2027", owner: "Hub · atualização Ink 2.3.0 até 29/01/2027 (5 dias/mês)" },
      { period: "08/04–dez/2027", owner: "Sem dono · FRO já publicado" },
      { period: "2028", owner: "Virtual Tracker integrado ao Transportes, sujeito aos gates INT" },
      { period: "dez/2028", owner: "Buffer da integração do VT" },
      { period: "2029", owner: "Helianto" },
    ],
    notInEnvelope: [
      "Reabrir o FRO (já publicado em 06/10/2026)",
      "Ink PWA com Agent antes de 2028 (linha 3.0 em Tab até folga do núcleo)",
      "Epic Momento 2 completo, além do recorte aprovado para integração INT",
      "PWA de gestão offline cancelada; sem fila ou recuperação de trajetos offline",
      "PIX Split PDV em código antes do Hub no ar",
    ],
    sponsorAdds:
      "Patrocínio acima deste envelope (segunda cota, on-demand pontual ou mês extra de Agent) abre Momento 2. Não substitui os GAs já calendariados nem reabre o FRO.",
    contactHref: "index.html#contato",
    source: "docs/CALENDARIO_COTA_CURSOR.md",
  },

  YEARS: [
    {
      id: "y2026",
      label: "2026",
      subtitle: "PDV v4 · freeze CSO M1 · Eco na vitrine",
      pct: 80,
      note: "A PDV v4.0.0 foi lançada em 08/11/2026, com a release publicada em 06/11/2026 e o pacote assinado por duas chaves Ed25519; a 3.2.12-free passa a versão anterior, com a manutenção encerrada na mesma data e os pacotes ainda disponíveis. As v4.0.0-rc6 e v4.0.0-rc5 ficam no histórico, e o canal da v4 responde com a versão 4.0.0 desde 06/12/2026. O Hub publicou a pré-release v2.1.0-rc1.10 em 07/11, com aceite de QA pendente; por isso permanece em 70%. Novembro fechou com o CaraCore Eco na v1.0.1 (30/11), dentro da previsão pública de até 01/12, e o Gaspar na v1.7.4; o Eco chegou à v1.0.6 em 09/12/2026, e os dois entram no quadro neste mês. O freeze M1 do CSO está fechado em 04/12/2026 com as duas pernas medidas — a verificação completa com 515 testes em 97 classes e o serviço no ar com a checagem de saúde respondendo na mesma data. O ano sai de 77% para 80% pela entrega do Eco, não por lançamento que ainda não saiu.",
    },
    {
      id: "y2027",
      label: "2027",
      subtitle: "Hub",
      pct: 14,
      note: "Hub: pré-release Windows v2.1.0-rc1.10 publicada em 07/11/2026; aceite de QA pendente. A frente pesada da cota passa do PDV para o Hub em 04/12/2026, com as decisões C6 (meta de subida, até 04/12) e T1 (Defender, até 18/12) caindo neste mês. Ink Desktop 2.3.0 planejado para 29/01/2027; a fatia de 5 dias/mês devolve fev–abr ao núcleo. GA do instalador do Hub em 06/04. A janela 08/04–dez não reabre o FRO. Ink PWA = Tab, não antes de 2028.",
    },
    {
      id: "y2028",
      label: "2028",
      subtitle: "Virtual Tracker integrado ao Transportes",
      pct: 6,
      note: "Alvo conjunto 08/11/2028, não GA garantido. Duas aplicações, VT como capacidade integrada. 10 sprints locais estimadas + 21 tarefas INT em 6 etapas (0/21); INT-03 fecha o total após baseline e prova móvel. Frotas somente relay E2EE sem ler ou persistir trajetos/envelopes; chave privada, mapa e histórico somente no desktop. Conexão obrigatória, sem fila offline. Perfil a medir: presença 120 s quando necessária e posição 60 s em viagem, não instantânea.",
    },
    {
      id: "y2029",
      label: "2029",
      subtitle: "Helianto",
      pct: 0,
      note: "GA público 30/12/2029. Agent no ano civil 2029, depois da integração do Virtual Tracker.",
    },
  ],

  PRODUCTS: [
    {
      id: "pdv-java",
      n: 1,
      name: "PDV Java",
      core: true,
      state: "ok",
      tone: "pdv",
      shop: "https://pdv.caracore.com.br/",
      hundred: "Migração do banco da 3.2.x e suporte à linha v4 até dez/2029. A v4.0.0 está em operação desde 08/11/2026.",
      now: "v4.0.0 em operação desde 08/11/2026, com migração do banco da 3.2.x no primeiro acesso e SHA-256 publicado; a 3.2.12-free é a versão anterior, com os pacotes ainda disponíveis. Sem PIX integrado nem NF-e/NFC-e na v4.0.0 — no Free e no Pro; PIX (Mercado Pago) e NFC-e sob demanda (PlugNotas) são módulos do Plano Pro na v4.1.0, ativados pela credencial do próprio provedor, com meta em 24/03/2027.",
      history: [
        { m: "2026-06", p: 62 },
        { m: "2026-07", p: 68 },
        { m: "2026-08", p: 74 },
        { m: "2026-09", p: 76 },
        { m: "2026-10", p: 80 },
        { m: "2026-11", p: 84 },
        { m: "2026-12", p: 84 },
      ],
    },
    {
      id: "pdv-rust",
      n: 2,
      name: "PDV Rust",
      core: false,
      state: "ok",
      tone: "rust",
      shop: "https://pdv-rust.caracore.com.br/",
      hundred: "Piloto Windows utilizável, sem substituir o Java, até Mar/2029.",
      now: "v0.1.4 no ar. Não é a frente de cota até o GA Java v4.",
      history: [
        { m: "2026-06", p: 28 },
        { m: "2026-07", p: 32 },
        { m: "2026-08", p: 36 },
        { m: "2026-09", p: 38 },
        { m: "2026-10", p: 38 },
        { m: "2026-11", p: 38 },
        { m: "2026-12", p: 38 },
      ],
    },
    {
      id: "hub",
      n: 3,
      name: "Hub",
      core: true,
      state: "watch",
      tone: "hub",
      shop: "https://hub.caracore.com.br/",
      hundred: "Instalador Windows com SQLite em 06/04/2027. Canais: Mercado Livre, Shopee e Temu.",
      now: "Pré-release Windows v2.1.0-rc1.10 publicada em 07/11/2026, ZIP portátil, sem assinatura; aceite de QA pendente. GA 06/04/2027. Mac e Linux fora desta tag.",
      history: [
        { m: "2026-06", p: 48 },
        { m: "2026-07", p: 52 },
        { m: "2026-08", p: 55 },
        { m: "2026-09", p: 58 },
        { m: "2026-10", p: 70 },
        { m: "2026-11", p: 70 },
        { m: "2026-12", p: 70 },
      ],
    },
    {
      id: "area51",
      n: 4,
      name: "Área 51",
      core: false,
      state: "done",
      tone: "area51",
      shop: "",
      hundred: "Baseline institucional 0.1.0-dev publicada; a loja pública está fora do ar.",
      now: "Pacote licenciado publicado. Não é o Hub nem o CSO.",
      history: [
        { m: "2026-06", p: 90 },
        { m: "2026-07", p: 95 },
        { m: "2026-08", p: 100 },
        { m: "2026-09", p: 100 },
        { m: "2026-10", p: 100 },
        { m: "2026-11", p: 100 },
        { m: "2026-12", p: 100 },
      ],
    },
    {
      id: "ink",
      n: 5,
      name: "Ink Agenda",
      core: true,
      state: "ok",
      tone: "ink",
      shop: "https://ink.caracore.com.br/",
      hundred: "Desktop 2.3.0 planejado para 29/01/2027. PWA em roadmap, não antes de 2028.",
      now: "Desktop v2.2.1 publicado em 04/11/2026 para Windows e Linux, com três perfis, equipe com papéis e mensagem por WhatsApp ou Telegram. A Onda 1 do 2.3.0 fechou tecnicamente em 08/11/2026; faltam os prints e a homologação de release. PWA em roadmap, não antes de 2028, sem Agent até folga do núcleo.",
      history: [
        { m: "2026-06", p: 68 },
        { m: "2026-07", p: 70 },
        { m: "2026-08", p: 70 },
        { m: "2026-09", p: 72 },
        { m: "2026-10", p: 72 },
        { m: "2026-11", p: 75 },
        { m: "2026-12", p: 75 },
      ],
    },
    {
      id: "seed",
      n: 6,
      name: "Seed",
      core: false,
      state: "watch",
      tone: "seed",
      shop: "https://seed.caracore.com.br/",
      hundred: "Piloto público local gratuito sob MIT; pré-release candidata Windows 0.1.5 para avaliação. Homologação independente pendente.",
      now: "v0.1.5 candidata publicada para avaliação; 0.1.4 é a release estável anterior. Não homologado nem pronto para produção.",
      history: [
        { m: "2026-06", p: 100 },
        { m: "2026-07", p: 100 },
        { m: "2026-08", p: 100 },
        { m: "2026-09", p: 100 },
        { m: "2026-10", p: 100 },
        { m: "2026-11", p: 100 },
        { m: "2026-12", p: 100 },
      ],
    },
    {
      id: "cso",
      n: 7,
      name: "CSO",
      core: true,
      state: "watch",
      tone: "cso",
      shop: "https://cso-transp.caracore.com.br/",
      hundred: "Meta em 08/11/2028: Frotas disponível e o Virtual Tracker integrado ao Transportes homologado — condicionado aos gates INT, sem disponibilidade automática.",
      now: "Frotas em produção desde 06/10, sem GPS hoje; o freeze M1 de 08/11/2026 está fechado em 04/12/2026, com a verificação completa em 515 testes e o serviço no ar com a checagem de saúde respondendo. O Transportes tem o pacote 1.0.0 publicado desde 06/12/2026, com preço e condições ainda não definidos. A integração com o Virtual Tracker está em desenvolvimento: 0 de 21 tarefas de integração, com o total de etapas e a capacidade ainda a fechar na terceira etapa de integração. Sem contratação antecipada.",
      history: [
        { m: "2026-06", p: 30 },
        { m: "2026-07", p: 34 },
        { m: "2026-08", p: 36 },
        { m: "2026-09", p: 38 },
        { m: "2026-10", p: 40 },
        { m: "2026-11", p: 40 },
        { m: "2026-12", p: 40 },
      ],
    },
    {
      id: "rebeldia-mecatronica",
      n: 8,
      name: "A Rebeldia da Mecatrônica",
      core: false,
      state: "ok",
      tone: "circuito",
      shop: "https://eng.caracore.com.br/",
      hundred: "Livro publicado (13 capítulos + 3 apêndices, PDF aberto) e app Universo Rebeldia em piloto.",
      now: "Livro publicado, leitura online e PDF abertos; app de estudo em piloto. Preço a definir, sem checkout. Não consome a cota de Agent.",
      history: [
        { m: "2026-10", p: 92 },
        { m: "2026-11", p: 92 },
        { m: "2026-12", p: 92 },
      ],
    },
    {
      id: "eco",
      n: 9,
      name: "CaraCore Eco",
      core: false,
      state: "watch",
      tone: "eco",
      shop: "https://eco.caracore.com.br/",
      hundred: "Pacote Android no ar desde 30/11/2026, hoje na v1.0.6 (09/12/2026). O canal de atualização está publicado; o aviso dentro do app depende do envelope assinado.",
      now: "v1.0.6 publicada em 09/12/2026: APK de 3.417.188 bytes, Android 7.0+ (API 24), gratuito e de código aberto (MIT), baixado na Central de Downloads. O canal está publicado e ativo servindo esta versão; a atualização pelo app depende do envelope assinado, então se faz pelo arquivo da Central.",
      history: [
        { m: "2026-11", p: 24 },
        { m: "2026-12", p: 24 },
      ],
    },
    {
      id: "gaspar",
      n: 10,
      name: "Gaspar",
      core: false,
      state: "watch",
      tone: "gaspar",
      shop: "https://gaspar.caracore.com.br/",
      hundred: "Mensageria local do caixa sem mensalidade por mensagem. Windows, Linux e Android no ar, com o Gasparzinho levando o mesmo recado pelo celular da loja; a chamada automática pelo PDV não tem versão nem data.",
      now: "v1.7.4 no ar: instalador Windows (com BlackBox), .deb e AppImage Linux e APK Android, gratuito e de código aberto, sem assinatura digital. Tetos de 20 envios por minuto e 300 por dia, atualização feita à mão com SHA256SUMS.txt por versão. O PDV v4.0.0 publicado ainda não chama o Gaspar, e o app Android 2.0 segue rascunho. As linhas 2.0 — o Gaspar do computador e o Gasparzinho, o app do celular — estão em banho-maria: evolução gradual e contínua, sem data marcada de lançamento.",
      history: [
        { m: "2026-11", p: 70 },
        { m: "2026-12", p: 70 },
      ],
    },
  ],
};
