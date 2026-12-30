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
 *
 * Régua do percentual — a mesma para os oito produtos, escrita em 23/12/2026: o número é a
 * soma dos pesos dos marcos do compromisso já verificados no ar (pacote publicado com mídia
 * conferida, serviço em produção com a checagem de saúde respondendo, ou bateria de testes
 * fechada com placar medido no corte). Data planejada, pré-release sem aceite e trabalho em
 * curso pesam zero, para «corte entregue» não se misturar com «meta de 2029».
 * CSO = 48: Frotas em produção com o freeze M1 medido vale 20, a jornada no ar como PWA vale
 * 12, o pacote do computador 1.0.2 publicado vale 16; o pacote seguinte do componente do computador, ainda sem corte publicado nem etiqueta (10), e
 * o acompanhamento da viagem pelo celular ainda sem pacote homologado (42) valem zero hoje.
 * Os outros sete não se mexem nesta régua: PDV Java 84 e Hub 70 estão travados pelo aceite ainda
 * não feito — o PDV na pré-release v4.1.1, o Hub na v2.2.0 publicada em 30/12/2026 com 0 rodadas
 * nos 36 casos. Ink 75 espera a homologação visual das telas da 2.3.0, PDV Rust 38 e Seed 100 têm
 * como compromisso o próprio piloto no ar, Eco 24 e Gaspar 70 têm pacote publicado sem o envelope
 * que alimenta o aviso de versão nova.
 */
window.CARACORE_PLANNING = {
  AS_OF: "2026-12",
  AS_OF_LABEL: "30/12/2026",
  HORIZON: "2026 → 2029",
  NOTE:
    "Leitura de 30/12/2026, que acompanha a v2.2.0 do Hub publicada nesse dia como estável/Latest, com o aceite formal de QA ainda em 0 rodadas nos 36 casos de cenário — nada aqui declara GA e o envelope de cota não se mexe. A leitura anterior, de 28/12/2026, incorporou o corte do app do celular — o Gasparzinho 1.8 (android-v1.8, publicada em 28/12/2026, versionCode 10) entrou como exceção pontual de compatibilidade com o Gaspar 1.7.4: validada por bancada e automação, com o toque humano planejado para a janela 02/01–03/01/2027 e o par já provado em aparelho ainda sendo o 1.7 × 1.7.4 — e não reabriu o banho-maria das linhas 2.0 nem do pacote conjunto Mascotes 2.0. A de 27/12/2026 atualizou a data, o marco e a fila sem medir os percentuais de novo: a régua em vigor continua sendo a aplicada em 23/12/2026, revisada naquele dia pelo corte do CSO Courier. O marco que a página apontava como próximo (24/12/2026, Ink Desktop 2.3.0) foi cumprido e passa a constar como publicado; o próximo marco com data escrita no calendário da casa é o CaraCore PDV v4.1.0, em 24/03/2027, seguido do GA do Hub em 06/04/2027. Fica declarado o que não foi auditado naquela passada: os percentuais não foram medidos de novo desde 23/12/2026 — incluindo o do Ink, que segue em 75% com a 2.3.0 publicada em 24/12/2026 e a homologação visual das telas em aberto —, o canal pdv-v4 não foi medido de novo naquele dia (respondia 404 na medição de 24/12/2026, frente delegada ao gateway) e o pacote seguinte do componente do computador do CSO Courier continua sem corte publicado, sem etiqueta e sem data anunciada. Os quatro produtos que sustentam a operação são PDV, CSO, Hub e Ink Agenda; o resto é complementar e não manda na cota. No PDV, a v4.1.1 (pré-release) publicada em 22/12/2026 é a versão indicada para operar — release de infraestrutura da linha v4, com corte Windows x64 (instalador .msi e ZIP portátil) e Linux x64 (.tar.gz), Java 25 embutido e lista de hashes assinada com duas chaves Ed25519; o aviso automático ainda não entrega a linha v4 — medido em 22/12/2026, o canal pdv-v4 responde 404 e o canal legado serve a 3.2.12-free —; a v4.1.0 foi cortada em 19/12/2026 sem etiqueta nem pacote no ar, com GA planejado para 24/03/2027 e a v4.2.0 depois, sem data garantida; a v4.0.0 foi lançada em 08/11/2026 e ficou sem pacote público no ar, a v3.2.12-free é a versão anterior, com a manutenção encerrada em 08/11/2026 e os pacotes ainda disponíveis; na v4.1.1 o PIX entra no caixa por QR Code gerado no próprio computador, sem servidor e mesmo sem internet, no plano Pro — a edição Free não traz PIX. Integração com adquirente externa e NF-e/NFC-e são evolução futura opcional, em estudo, sem data garantida. O CSO mantém a Frotas em produção desde 06/10/2026, sem GPS, e o CSO Courier com o pacote do computador na 1.0.2 publicado em 23/12/2026, com instalador só para Windows, e a jornada do motorista no ar como PWA, somente online; nenhum pacote novo do componente do computador está publicado além da 1.0.2 — sem corte, sem etiqueta e sem data anunciada — e a integração do registro do celular à gestão de entregas tem meta planejada em 08/11/2027, condicionada ao protocolo T2-M2, à migração V22, às etapas INT e à prova móvel em aparelhos reais — meta de planejamento, não pacote publicado. O Hub tem a v2.2.0 publicada em 30/12/2026 como estável/Latest — instalador Windows x64, .deb e AppImage para Linux x64 e ZIP portátil, todos sem assinatura digital — com o aceite formal de QA ainda pendente (0 rodadas nos 36 casos de cenário) e o GA do instalador previsto para 06/04/2027, com corte técnico do código em 04/04/2027; a pré-release Windows v2.1.0-rc1.10, publicada em 07/11/2026, fica no histórico como a versão anterior da linha. Os modelos PUDO Clássico e Condomínio (PUDO é ponto de retirada e entrega de encomendas) seguem sem data: a previsão de 18/06/2027 foi escrita antes da publicação. O Ink Agenda está na v2.3.0, publicada em 24/12/2026, que embarca a Onda 1 fechada tecnicamente em 08/11/2026; a v2.2.1 fica como versão anterior; a PWA segue depois do Hub, não antes de 2028. O que muda nesta leitura é a fila e o calendário — a janela pós-GA do PDV fechou em 04/12/2026 e o Hub assume a cota até 06/04/2027. Os 5 dias/mês reservados ao Ink cobriam só a atualização 2.3.0 do Desktop, não a PWA, e não tiravam dias do Hub nem do PDV; a fatia se encerrou com a publicação de 24/12/2026. Percentual representa avanço rumo ao compromisso público, não homologação técnica, e não sobe por lançamento que ainda não saiu.",

  /**
   * Camada executiva (L1). Actualizar no 1.º dia útil com AS_OF.
   * flags[] = só exceções. Produto em ritmo normal não entra aqui.
   * text permanece o parágrafo-fonte. lead + detail são as duas linhas públicas; tip vai para hover e ficha.
   */
  EXEC: {
    owner: { period: "dez/2026–06/04/2027", who: "Hub · v2.2.0 no ar, GA 06/04/2027" },
    ownerNext: { period: "08/04–dez/2027", who: "Sem dono · FRO já publicado" },
    next: {
      when: "24/03/2027",
      what: "PDV · v4.1.0 (GA planejada) · linha v4 com Java 25 embutido e lista de hashes assinada",
      gate: "Meta de planejamento, não pacote publicado: o corte de 19/12/2026 saiu sem etiqueta nem pacote no ar e o canal pdv-v4 respondia 404 na medição de 24/12/2026",
      action: "Montar o canal da linha v4 no gateway e cortar a v4.1.0 com etiqueta, pacote e hashes; a cota do ciclo segue com o Hub até 06/04/2027, e o Ink fica na fila pela homologação visual das telas",
    },
    flags: [
      {
        id: "cso",
        kind: "desvio",
        title: "CSO · freeze M1: bateria fechada em 04/12/2026",
        lead: "Frotas em produção desde 06/10. O freeze M1 de 08/11/2026 fechou a bateria em 04/12/2026: a verificação completa passou com 515 testes em 97 classes, o mesmo placar do servidor de integração, e o serviço está no ar com a checagem de saúde respondendo, medidos na mesma data.",
        detail: "CSO Courier: pacote do computador 1.0.2 publicado em 23/12/2026, só Windows · jornada no ar como PWA com a Amarelinha por QR · o pacote seguinte do componente do computador ainda não tem corte publicado, etiqueta nem data anunciada",
        tip: "Frotas sem GPS hoje. A integração pelo celular tem meta planejada em 08/11/2027, condicionada ao protocolo T2-M2, à migração V22, às etapas INT e à prova móvel em aparelhos reais; histórico somente no desktop.",
        text: "Frotas em produção desde 06/10. O freeze M1 de 08/11/2026 é marco de estabilização da versão já publicada, sem produto novo. A bateria fecha em 04/12/2026 com as duas pernas medidas: a verificação completa com saída 0 e 515 testes em 97 classes, o mesmo placar do servidor de integração, e o serviço no ar com a publicação de 03/12 concluída e a checagem de saúde respondendo, além da página inicial, do login e do cadastro respondendo em 04/12. Nada de recurso novo na janela: nenhuma migração de banco nova, esquema na versão 34 e o monitoramento reservado da versão 35 em diante. Ressalva medida: a suíte roda numa base de teste em memória, não no banco de produção, então o portão não aplica migrações no banco real. A jornada do CSO Courier está no ar, somente online; sem app offline nem GPS.",
      },
      {
        id: "hub",
        kind: "desvio",
          title: "Hub · v2.2.0 publicada, aceite em aberto",
          lead: "v2.2.0 publicada em 30/12/2026; o aceite de QA desta build ainda está pendente.",
          detail: "v2.2.0 · Windows x64 e Linux x64 · unsigned · GA previsto em 06/04/2027, com corte técnico em 04/04/2027",
          text: "Versão 2.2.0 publicada em 30/12/2026 como estável/Latest: instalador Windows x64, .deb e AppImage para Linux e ZIP portátil, todos sem assinatura digital. O aceite de QA ainda não foi feito: 0 rodadas nos 36 casos de cenário e o smoke de instalação do pacote adiado. GA do instalador previsto para 06/04/2027, com corte técnico do código em 04/04/2027. macOS fica fora desta edição.",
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
        status: "Em operação · v4.1.1 (pré-release) publicada em 22/12/2026",
        milestone: "GA da v4.1.0 planejada para 24/03/2027 · v4.2.0 depois, como versão de estabilidade e segurança da linha v4, sem data garantida",
        priority: "Alta",
        priorityNote: "em pós-GA; o Hub assumiu a cota em 04/12/2026",
        line: "A v4.1.1 está publicada desde 22/12/2026 como pré-release, com corte Windows x64 (.msi e ZIP) e Linux x64 (.tar.gz) e migração do banco da 3.2.x no primeiro acesso; a 3.2.12-free passa a versão anterior. O corte v4.1.0 de 19/12/2026 saiu sem etiqueta nem pacote no ar e tem GA planejado para 24/03/2027; a v4.2.0 vem depois, sem data garantida.",
      },
      hub: {
        display: "CaraCore Hub",
        icon: "box-seam",
        kicker: "Produto 02 · Logística de retirada",
        status: "Estável/Latest v2.2.0 · Windows x64 e Linux x64 · sem aceite de QA",
        milestone: "06/04/2027 · GA do instalador Windows, com corte técnico em 04/04/2027",
        priority: "Alta",
        priorityNote: "assume a cota desde 04/12/2026 e segue dono até 06/04/2027",
        line: "A v2.2.0 está no ar desde 30/12/2026 como estável/Latest, sem assinatura digital. O GA depende do aceite de QA e dos gates ainda abertos.",
      },
      cso: {
        display: "CaraCore CSO",
        icon: "truck",
        kicker: "Produto 03 · Frotas e Courier",
        status: "Frotas em operação · CSO Courier no ar com a Amarelinha por QR · pacote do computador 1.0.2",
        milestone: "1.0.2 publicada em 23/12/2026 · o pacote seguinte do componente do computador ainda sem corte publicado nem data anunciada",
        priority: "Alta",
        priorityNote: "execução paralela, sem cota de Agent hoje",
        line: "Frotas roda desde 06/10/2026, sem GPS, de 3 a 50 veículos conforme o plano. O CSO Courier tem a jornada do motorista no ar como PWA, somente online, e o pacote do computador na 1.0.2 desde 23/12/2026, com instalador só para Windows. O registro no celular é a Amarelinha, feita para o Brasil e sem GPS contínuo: em /jornada/, cada célula do tabuleiro é uma posse confirmada — a bipagem do veículo, o turno, o hodômetro — e o traço entre duas células é o trecho sem sinal, onde nada é medido nem fica em fila até a parada seguinte — vale para rua sem cobertura, estrada e área de serra. A ligação desse registro à gestão de entregas tem meta planejada em 08/11/2027, que é meta de planejamento, não pacote publicado.",
      },
      ink: {
        display: "CaraCore Ink Agenda",
        icon: "calendar2-check",
        kicker: "Produto 04 · Agenda",
        status: "Desktop v2.3.0 em operação desde 24/12/2026",
        milestone: "Desktop 2.3.0 publicada em 24/12/2026 · a PWA vem depois do Hub, não antes de 2028, e a fila tem a homologação visual das telas",
        priority: "Média",
        priorityNote: "fatia de 5 dias/mês encerrada com a 2.3.0 publicada; os dias voltam ao núcleo",
        line: "O Desktop 2.3.0 está publicado desde 24/12/2026 para Windows e Linux, com agendamento por profissional e dossiê .inkbak com senha; a 2.2.1 fica como versão anterior; falta a homologação visual das telas novas; a PWA não sai antes de 2028.",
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
        label: "Ferramentas complementares",
        icon: "tools",
        hint: "Apoio à operação e a projetos de nicho. A frente educacional não aparece aqui: vive no guarda-chuva Caracol Lab - Ensino e Aprendizagem.",
        items: ["eco", "gaspar"],
      },
    ],

    /** Uma linha por projeto: por que ele está naquela cor do semáforo. */
    semaforo: {
      ink: "Desktop 2.3.0 publicada em 24/12/2026; homologação visual das telas novas pendente; PWA só depois de 2028.",
      "pdv-rust": "v0.1.4 no ar; fora da cota.",
      hub: "v2.2.0 publicada em 30/12/2026 como estável/Latest, sem aceite de QA.",
      cso: "Publicado e medido: freeze M1 fechado em 04/12/2026, jornada no ar com a Amarelinha por QR e pacote 1.0.2 desde 23/12/2026; em atenção porque o preço do Courier está por definir e o acompanhamento da viagem pelo celular ainda não tem pacote, com meta planejada em 08/11/2027.",
      seed: "Candidata 0.1.5 sem homologação independente.",
      eco: "v1.0.7 publicada em 11/12/2026 e servida pelo canal de atualização, que está montado e responde 200; o aviso dentro do app depende do envelope assinado.",
      gaspar: "v1.7.6 publicada em 30/12/2026 no computador, com o canal do desktop montado servindo esta versão. No celular, a 1.8 (android-v1.8) está publicada desde 28/12/2026 como exceção pontual de compatibilidade com o 1.7.4, validada por bancada e com toque humano em 02/01–03/01/2027, sendo o 1.7 × 1.7.4 o par já provado em aparelho; o app não tem canal de aviso montado, então a troca é pelo arquivo da Central. O Gasparzinho 2.0 e o pacote conjunto Mascotes 2.0 seguem em banho-maria, sem data de lançamento. A chamada automática pelo PDV não tem versão nem data.",
      "pdv-java": "v4.1.1 (pré-release) publicada em 22/12/2026; a 3.2.12-free vira versão anterior; GA da v4.1.0 planejado para 24/03/2027 e v4.2.0 sem data garantida.",
    },

    roadmap: [
      {
        tag: "Marco publicado",
        when: "23/12/2026",
        title: "CSO Gestão de Transportes (CSO Courier) · componente do computador na 1.0.2",
        ship: "Pacote do computador publicado em 23/12/2026, só Windows, com a jornada do motorista no ar como PWA somente online e a Amarelinha registrando a posse do veículo por etapas.",
        impact: "O instalador 1.0.2 é o que se baixa hoje; nenhum pacote novo do componente do computador tem corte, etiqueta ou data anunciada.",
        depends: "Corte, empacotamento e número da versão seguinte só existem quando a tag e o pacote saírem na loja; antes disso nada é anunciado como release candidate.",
      },
      {
        tag: "Marco publicado",
        when: "24/12/2026",
        title: "Ink Agenda · Desktop 2.3.0",
        ship: "Onda 1 da P1 na linha 2.x, publicada em 24/12/2026: profissional em cada agendamento e presença separando atendido, falta e cancelado, com a edição Equipe a R$ 79,90/mês por estabelecimento.",
        impact: "A atualização saiu antes do GA do Hub, dentro da fatia de 5 dias/mês, sem tirar dias do PDV.",
        depends: "Publicada em 24/12/2026; falta a homologação visual das telas novas, os achados R-C03/R-C04 e a perna Linux do CI. A PWA segue fora, não antes de 2028.",
      },
      {
        tag: "Marco publicado",
        when: "28/12/2026",
        title: "Gasparzinho · app do celular na 1.8",
        ship: "Linha Android do Gaspar: a 1.8 (etiqueta android-v1.8, versionCode 10) foi publicada em 28/12/2026 como exceção pontual de compatibilidade com o Gaspar 1.7.4, levando o mesmo recado do caixa ao celular da própria loja no chip e no plano já contratados, sem mensalidade por mensagem.",
        impact: "Quem instala hoje pelo arquivo da Central de Downloads já instala a 1.8. O par já provado em aparelho continua sendo o Gasparzinho 1.7 com o Gaspar 1.7.4: a 1.8 está validada por bancada e automação, e o toque humano está planejado para a janela 02/01–03/01/2027.",
        depends: "O canal de aviso do app não está montado: medido em 30/12/2026, releases/gasparzinho/latest.json responde 404 (not_found), então não há aviso de versão nova dentro do app — a atualização se faz pelo arquivo da Central de Downloads. A linha 2.0 do app segue em banho-maria, sem data marcada de lançamento.",
      },
      {
        tag: "Marco publicado",
        when: "30/12/2026",
        title: "Gaspar · v1.7.6 no computador",
        ship: "Linha do computador: a v1.7.6 foi publicada em 30/12/2026 como estável/Latest, com instalador Windows x64 (32.711.716 bytes), .deb (43.284.912 bytes) e AppImage (31.582.712 bytes) para Linux x64, todos sem assinatura digital, cada pacote com o SHA256SUMS.txt publicado ao lado e assinado.",
        impact: "É a versão baixada hoje na Central de Downloads e a que o cartão da vitrine nomeia; mantém a mesma ponte de SMS do caixa e os tetos de 20 envios por minuto e 300 por dia.",
        depends: "Aqui o canal está montado e serve esta versão: medido em 30/12/2026, releases/gaspar/latest.json responde 200 com a 1.7.6 e suporte mínimo declarado 1.7.0. A publicação não reabre o banho-maria das linhas 2.0 nem do pacote conjunto Mascotes 2.0.",
      },
      {
        tag: "Etapa atual · marco publicado",
        when: "30/12/2026",
        now: true,
        title: "CaraCore Hub · v2.2.0",
        ship: "Linha estável do orquestrador local-first de encomendas publicada em 30/12/2026 como estável/Latest: instalador Windows x64, .deb e AppImage para Linux x64 e ZIP portátil, todos sem assinatura digital. É pré-GA: o aceite formal de qualidade ainda não tem rodada.",
        impact: "É o que se baixa hoje na Central de Downloads, para avaliação. O GA de 06/04/2027 é que acrescenta a entrada comercial estável; os modelos de ponto de retirada e entrega saem numa versão seguinte.",
        depends: "Aceite de QA em 0 rodadas nos 36 casos de cenário, com o smoke de instalação do pacote adiado — por isso o Hub segue em 70% e nada aqui declara GA. A linha foi publicada antes da previsão de 18/06/2027 que estava escrita neste marco.",
      },
      {
        tag: "Meta 2027",
        when: "24/03/2027",
        title: "PDV · v4.1.0 (GA planejada)",
        ship: "O corte 4.1.0 de 19/12/2026 embutiu o Java 25 nos dois sistemas e pôs a lista de hashes assinada ao lado do pacote Windows, mas saiu sem etiqueta e sem pacote no ar. A data escrita no calendário para o GA desta linha é 24/03/2027.",
        impact: "Enquanto o GA não sai, o que se baixa e opera é a v4.1.1, marcada como pré-release.",
        depends: "Depende do canal da linha v4 no gateway, que ainda não está montado: medido em 30/12/2026, o endereço releases/pdv-v4/latest.json responde 404 (no_release) e o canal legado serve a 3.2.12-free — enquanto o canal não existir, não há aviso automático de versão nova para a linha. Etiqueta, pacote e número do GA só são anunciados quando existirem.",
      },
      {
        tag: "Meta 2027",
        when: "sem data garantida",
        title: "PDV · v4.2.0 (próxima versão planejada)",
        ship: "Próxima versão planejada da linha v4: estabilidade, melhorias e ajustes de segurança sobre o que já está publicado, com corte e gate próprios antes de qualquer anúncio.",
        impact: "A v4.1.1 publicada já recebe PIX no caixa por QR Code gerado no próprio computador, no plano Pro, e emite recibo digital sem valor fiscal. NF-e/NFC-e continuam fora dos dois planos.",
        depends: "A v4.2.0 ainda não tem versão publicada, nem pacote oficial, nem data: vem depois do GA da v4.1.0, planejado para 24/03/2027; cada frente nasce com plano próprio e gate completo antes de virar anúncio. Sandbox é simulação, não homologação.",
      },
      {
        tag: "Dono da cota · GA planejado",
        when: "06/04/2027",
        title: "Hub · lançamento GA",
        ship: "Instalador Windows com Tomcat embutido e SQLite local: o orquestrador local-first de encomendas sai do beta com a edição gratuita e o plano comercial para pontos de coleta PUDO — ponto de retirada e entrega de encomendas.",
        impact: "A linha estável já está no ar desde 30/12/2026; o GA acrescenta a entrada comercial estável.",
        depends: "Aceite de QA independente, decisões abertas do dono (meta de subida, Defender e leitor físico), o corte técnico do código em 04/04/2027 e a janela de cota dez/2026–06/04/2027.",
      },
      {
        tag: "Meta planejada",
        when: "18/06/2027",
        title: "CaraCore Hub · v2.3.0 (PUDO Clássico e PUDO Condomínio)",
        ship: "PUDO Clássico e PUDO Condomínio (ponto de retirada e entrega de encomendas): a evolução do orquestrador local-first de encomendas, ampliando os modelos de operação sem mexer no que o GA entrega.",
        impact: "Depois do GA, é o marco que abre a operação de condomínio sem alterar o que já está publicado na linha v2.2.0.",
        depends: "Meta planejada, não é pacote já publicado: medida em 30/12/2026, a release mais recente da linha é a v2.2.0 (30/12/2026) e não existe etiqueta nem pacote da 2.3.0. Condicionada ao GA de 06/04/2027, com corte técnico do código em 04/04/2027, e à janela de cota que fecha naquele dia.",
      },
      {
        tag: "Meta planejada",
        when: "08/11/2027",
        title: "CSO Transporte & Courier · Amarelinha integrada à gestão de entregas",
        ship: "A Amarelinha é o registro da viagem no celular que não precisa de sinal o tempo todo. O percurso vira um tabuleiro de amarelinha: 1 → [2, 3] → 4 → [5, 6] → 7 → [8, 9] → Céu, onde cada célula é uma posse confirmada (a bipagem do veículo, o turno, o hodômetro) e o traço entre duas células é o trecho sem sinal. Passar por um ponto cego — rua ou estrada sem cobertura, área de serra, comum nas estradas e bairros do Brasil e também em região montanhosa na Europa — não trava a operação e não exige GPS contínuo: nada é medido nem fica em fila no trecho sem sinal, e a confirmação sai na próxima parada onde há cobertura. Nesta meta entra a ligação desse registro à baixa e à gestão de entregas no computador. Já está no ar hoje: o pacote do computador 1.0.2, publicado em 23/12/2026, e a jornada do motorista em /jornada/, instalável como PWA e somente online.",
        impact: "Fechada a meta, o despacho vê no computador a posse que o celular confirmou na parada com sinal, sem rastreamento contínuo do veículo; o que já está publicado não muda.",
        depends: "Meta planejada, não é pacote já publicado e não é compromisso contratual: condicionada à conclusão do protocolo T2-M2 (o acordo entre o servidor do CSO e o componente do computador, hoje em espera), à migração V22 reservada no componente, às etapas de integração INT com o total a fechar no INT-03, e à prova móvel em aparelhos reais. A fila do calendário de cota ainda aponta jan–nov/2028, então a meta só se sustenta com um ciclo de Agent em 2027.",
      },
      {
        tag: "Piloto · meta de projeto",
        when: "06/04/2028",
        title: "PDV Rust · v5.0.0 (piloto, não-GA)",
        ship: "Rota do CaraCore PDV v5: sair do piloto que está no ar hoje (v0.1.4) para a linha 5.0.0 é meta de engenharia da casa, escrita como meta de projeto — não é data contratada, não é GA e não substitui o PDV Java.",
        impact: "Fica fora da linha comercial principal: o que se baixa é o pacote do piloto, com teto de 100 vendas na vida do piloto, e quem atende a operação continua sendo o PDV Java.",
        depends: "Meta de projeto sem etiqueta, sem pacote da 5.0.0 e sem aceite, e fora da frente de cota enquanto o GA Java da v4 não sair. Medido em 30/12/2026, o endereço releases/pdv-v4/latest.json responde 404 (no_release): o canal da linha v4 não está montado, então o aviso automático de versão nova não entrega nenhuma frente v4.",
      },
      {
        tag: "Garagem · fora do núcleo",
        when: "29/12/2029",
        title: "Helianto Condominium · lançamento público (GA)",
        ship: "SaaS de administração condominial com soberania de dados, isolamento multi-tenant e motor financeiro auditável, com backend Spring Boot e front React; a vitrine já está publicada em helianto.caracore.com.br.",
        impact: "É o marco que fecha a série desta página. Não movimenta a cota de 2027 e 2028: o Helianto está fora do núcleo de quatro produtos e cede ao núcleo em conflito de cota ou de data.",
        depends: "Data do calendário canônico de capacidade da casa, com Agent no ano civil de 2029 e o código entrando antes, em 30/12/2027. Apoia-se depois da integração pelo celular ao Courier, na janela que fecha o envelope de patrocínio em dez/2029.",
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
        lead: "É produto núcleo, está em 48% depois do corte de 23/12/2026 e o freeze M1 foi fechado em 04/12/2026 com medição das duas pernas. O que resta é de fila: a execução segue paralela, sem dono de ciclo.",
        effect: "A integração da Amarelinha à gestão de entregas tem meta planejada em 08/11/2027 e depende de capacidade que hoje não está alocada; o atraso do CSO não tem para onde escorrer.",
        mitigation: "Dar um ciclo ao CSO em 2027 — é o que sustenta a meta planejada de 08/11/2027, que segue escrita como planejada e não como pacote publicado.",
      },
      {
        kind: "Dependência externa",
        title: "Aceite de QA do Hub",
        lead: "A rc1.7 foi reprovada na rodada 5, com N1 e N2 bloqueantes; a linha está na v2.2.0, publicada em 30/12/2026, e o aceite formal dela segue pendente — 0 rodadas nos 36 casos de cenário.",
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
        lead: "A integração da Amarelinha ao CSO Courier depende do INT-03, que ainda não fechou o total de sprints.",
        effect: "Sem a capacidade fechada, a meta planejada de 08/11/2027 do celular perde sustentação: continua meta, não é pacote publicado.",
        mitigation: "Fechar INT-03 antes de comprometer prazo público.",
      },
      {
        kind: "Projetos críticos",
        title: "Cinco produtos concentram o risco",
        lead: "Hub, CSO, Seed, Eco e Gaspar estão em amarelo; o PDV saiu do vermelho com o lançamento da v4.0.0 em 08/11/2026. Os outros cinco projetos não têm pendência que trave entrega.",
        effect: "Nenhuma frente complementar compensa um atraso no Hub ou no CSO Courier.",
        mitigation: "Semáforo acima e a lista de pontos fora do ritmo logo abaixo, item por item.",
      },
    ],

    governance: [
      {
        term: "Como o percentual é calculado",
        text: "Cada produto vai de 0 a 100% do compromisso público declarado para dezembro de 2029. É uma estimativa interna revista na primeira leitura de cada mês: sobe quando existe entrega verificável e não sobe por lançamento que ainda não saiu. O percentual do ano segue a mesma lógica editorial e não é a soma automática dos produtos. Não mede qualidade de código nem homologação técnica. A régua é uma só para os oito produtos e conta apenas o que está verificado no ar: pacote publicado com a mídia conferida, serviço em produção com a checagem de saúde respondendo, ou bateria de testes fechada com placar medido no corte. Data planejada, pré-release sem aceite e trabalho em curso valem zero — assim corte entregue não se soma com meta de 2029 na mesma barra. Exemplo medido em 23/12/2026: o CSO sai de 40% para 48% porque a jornada do Courier está no ar como PWA e o pacote do computador 1.0.2 foi publicado, e não porque a integração pelo celular planejada para 08/11/2027 tenha avançado. Fonte das verificações: o AGENTS.md desta matriz, o docs/CALENDARIO_COTA_CURSOR.md e o AGENTS.md da loja de cada produto.",
      },
      {
        term: "Como os marcos são definidos",
        text: "Marco é uma data pública com três coisas presas a ela: entrega nomeada, impacto esperado e dependências. Nenhuma data desta página é garantia de lançamento: 06/04/2027 é a data do Hub; 08/11/2027 é a meta planejada para o registro do celular do CSO Courier chegar à gestão de entregas, condicionada ao protocolo T2-M2, à migração V22, às etapas INT e à prova móvel em aparelhos reais — não é pacote publicado.",
      },
      {
        term: "O que significa GA",
          text: "GA é lançamento estável (general availability): versão com aceite formal de qualidade e suporte assumido. O PDV v4.0.0 foi o núcleo em GA novo lançado em 08/11/2026; a linha v4 segue com a v4.1.1, pré-release publicada em 22/12/2026 como release de infraestrutura. O Hub tem a v2.2.0 publicada desde 30/12/2026 como estável/Latest, mas sem aceite formal de QA, portanto fora de GA. O CSO Courier tem o pacote do computador 1.0.2 publicado desde 23/12/2026, apresentado como pacote e não como GA. O Frotas está em produção desde 06/10/2026.",
      },
      {
        term: "O que significa pré-release",
          text: "Build publicada para avaliação, com aceite ainda pendente — é o caso do PDV v4.1.1, pré-release publicada em 22/12/2026. Pode ser baixada e usada, mas não é o lançamento estável.",
      },
      {
        term: "O que significa piloto",
        text: "Piloto é produto utilizável com limite explícito e sem promessa de continuidade: o PDV Rust tem teto de 100 vendas na vida do piloto, e o Seed é piloto público sob MIT com homologação independente pendente.",
      },
      {
        term: "O que significa protótipo",
        text: "Protótipo é prova técnica ou demonstração, sem compromisso de suporte nem de prazo. Protótipo não entra na fila da cota.",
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
      "Envelope de US$ 20/mês até dezembro de 2029, com um produto pesado por ciclo e sem on-demand. A integração da Amarelinha à gestão de entregas tem meta planejada em 08/11/2027 e depende do protocolo T2-M2, da migração V22, da estimativa INT-03, da prova móvel em aparelhos reais e de um ciclo de Agent em 2027; não é prazo garantido.",
    paidNote:
      "A cota não acumula. Mês ocioso ainda é cobrado. Mês cheio não empresta crédito ao seguinte. Tab e autocomplete não entram nesta conta; o que queima o envelope é Agent (Flyway, auth, extract, HTTP).",
    covers: [
      { when: "08/11/2026", item: "PDV v4.0.0 lançada; manutenção da 3.2.12 encerrada", spend: "Agent out–nov/2026" },
      { when: "06/04/2027", item: "Hub instalador Windows", spend: "Agent dez/2026–06/04/2027" },
      { when: "24/12/2026", item: "Ink Desktop 2.3.0 publicada (atualização do produto atual)", spend: "5 dias/mês nov/2026–jan/2027; fev–abr voltam ao núcleo; cede ao Hub e ao PDV" },
      { when: "08/04–dez/2027", item: "Sem dono de Agent", spend: "FRO 24/24 já publicado em 06/10" },
      { when: "Meta 08/11/2027", item: "Amarelinha integrada à gestão de entregas do CSO Courier", spend: "planejada, a validar em INT-03; a fila do calendário de cota ainda aponta jan–nov/2028" },
      { when: "29/12/2029", item: "Helianto Condominium (GA)", spend: "Agent 2029" },
    ],
    queue: [
      { period: "set/2026", owner: "CSO COE (concluído)" },
      { period: "out–08/nov/2026", owner: "PDV v4.0.0 · GA em 08/11/2026" },
      { period: "09/nov–04/dez/2026", owner: "PDV v4 pós-GA + copy CSO M1" },
      { period: "dez/2026–06/04/2027", owner: "Hub · atualização Ink 2.3.0 publicada em 24/12/2026 (fatia de 5 dias/mês encerrada)" },
      { period: "08/04–dez/2027", owner: "Sem dono · FRO já publicado" },
      { period: "2028", owner: "Amarelinha integrada à gestão de entregas, sujeita aos gates INT" },
      { period: "dez/2028", owner: "Buffer da integração pelo celular" },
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
      note: "A PDV v4.0.0 foi lançada em 08/11/2026, com a release publicada em 06/11/2026 e o pacote assinado por duas chaves Ed25519; a 3.2.12-free passa a versão anterior, com a manutenção encerrada na mesma data e os pacotes ainda disponíveis. As v4.0.0-rc6 e v4.0.0-rc5 ficam no histórico, e o canal público da v4 (pdv-v4) responde 404 em 22/12/2026, com a pré-release 4.1.1 baixável na vitrine desde 22/12/2026. O Hub publicou a pré-release v2.1.0-rc1.10 em 07/11 e a v2.2.0 em 30/12 como estável/Latest; o aceite de QA desta ainda não tem rodada, e por isso o Hub permanece em 70%. Novembro fechou com o CaraCore Eco na v1.0.1 (30/11), dentro da previsão pública de até 01/12, e o Gaspar na v1.7.4; o Eco chegou à v1.0.6 em 09/12/2026, e os dois entram no quadro neste mês. O freeze M1 do CSO está fechado em 04/12/2026 com as duas pernas medidas — a verificação completa com 515 testes em 97 classes e o serviço no ar com a checagem de saúde respondendo na mesma data. O ano sai de 77% para 80% pela entrega do Eco, não por lançamento que ainda não saiu.",
    },
    {
      id: "y2027",
      label: "2027",
      subtitle: "Hub",
      pct: 14,
      note: "Hub: v2.2.0 publicada em 30/12/2026 como estável/Latest, com o aceite de QA ainda sem rodada; a pré-release Windows v2.1.0-rc1.10, de 07/11/2026, fica no histórico. A frente pesada da cota passa do PDV para o Hub em 04/12/2026, com as decisões C6 (meta de subida, até 04/12) e T1 (Defender, até 18/12) caindo neste mês. Ink Desktop 2.3.0 publicado em 24/12/2026, antes do 29/01/2027 planejado; a fatia de 5 dias/mês se encerrou com a publicação e devolve fev–abr ao núcleo. GA do instalador do Hub em 06/04. A janela 08/04–dez não reabre o FRO, e é nela que a meta planejada de 08/11/2027 da Amarelinha se apoia: sem ciclo de Agent em 2027, a data não se sustenta. Ink PWA = Tab, não antes de 2028.",
    },
    {
      id: "y2028",
      label: "2028",
      subtitle: "Amarelinha · janela de cota e homologação",
      pct: 6,
      note: "Meta planejada 08/11/2027, não GA garantido; a fila do calendário de cota declara a janela jan–nov/2028. Duas aplicações, a posse pelo celular como capacidade integrada. 10 sprints locais estimadas + 21 tarefas INT em 6 etapas (0/21); INT-03 fecha o total após baseline e prova móvel. Frotas somente relay E2EE sem ler ou persistir trajetos/envelopes; chave privada, mapa e histórico somente no desktop. Conexão obrigatória, sem fila offline. Perfil a medir: presença 120 s quando necessária e posição 60 s em viagem, não instantânea.",
    },
    {
      id: "y2029",
      label: "2029",
      subtitle: "Helianto",
      pct: 0,
      note: "GA público 29/12/2029. Agent no ano civil 2029, depois da integração pelo celular ao Courier.",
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
      hundred: "Migração do banco da 3.2.x e suporte à linha v4 até dez/2029. A v4.1.1 está publicada desde 22/12/2026 como pré-release; o GA da v4.1.0 tem data escrita em 24/03/2027 e a v4.2.0 segue sem data garantida.",
      now: "v4.1.1 (pré-release) publicada em 22/12/2026, com corte Windows x64 (instalador .msi e ZIP portátil) e corte Linux x64 (.tar.gz), migração do banco da 3.2.x no primeiro acesso; a 3.2.12-free é a versão anterior, com os pacotes ainda disponíveis. Na v4.1.1 publicada, o PIX entra na tela do caixa por QR Code gerado no próprio computador, a partir da chave gravada no cadastro — sem site, sem servidor e mesmo sem internet; o recibo é digital e não tem valor fiscal. A edição Free não traz PIX, e NF-e/NFC-e não são emitidos em nenhum dos dois planos. O corte 4.1.0 de 19/12/2026 saiu sem etiqueta nem pacote no ar e tem GA planejado para 24/03/2027; a v4.2.0 vem depois, sem data garantida. Integração com adquirente externa e emissão fiscal são evolução futura opcional, em estudo, sem data garantida.",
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
      hundred: "Rota do CaraCore PDV v5: meta de engenharia em 06/04/2028, não data contratada. Piloto Windows utilizável, sem substituir o Java, até Mar/2029.",
      now: "v0.1.4 no ar, na rota do PDV v5 com meta de engenharia em 06/04/2028 (meta de projeto, não contratada). Não é a frente de cota até o GA Java v4.",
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
          now: "v2.2.0 publicada em 30/12/2026 como estável/Latest: instalador Windows x64, .deb e AppImage para Linux e ZIP portátil, sem assinatura digital; aceite de QA pendente (0 rodadas nos 36 casos e smoke de instalação adiado). GA 06/04/2027, com corte técnico do código em 04/04/2027. macOS fora desta edição.",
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
      id: "ink",
      n: 4,
      name: "Ink Agenda",
      core: true,
      state: "ok",
      tone: "ink",
      shop: "https://ink.caracore.com.br/",
      hundred: "Desktop 2.3.0 publicado em 24/12/2026. PWA em roadmap, não antes de 2028.",
      now: "Desktop v2.3.0 publicado em 24/12/2026 para Windows e Linux, com três perfis, equipe com papéis, agendamento por profissional e mensagem por WhatsApp ou Telegram; a v2.2.1 fica como versão anterior. A Onda 1 fechou tecnicamente em 08/11/2026 e falta a homologação visual das telas novas. PWA em roadmap, não antes de 2028, sem Agent até folga do núcleo.",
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
      n: 5,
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
      n: 6,
      name: "CSO",
      core: true,
      state: "watch",
      tone: "cso",
      shop: "https://courier.caracore.com.br/",
      hundred: "Frotas em produção e CSO Courier no ar, com a jornada do motorista por QR na Amarelinha e o pacote do computador 1.0.2 (só Windows). O pacote seguinte do componente do computador ainda não tem corte publicado, etiqueta nem data anunciada; a 1.0.2 de 23/12/2026 é o que se baixa hoje. Falta o acompanhamento da viagem pelo celular integrado à gestão de entregas: ainda sem pacote homologado, sujeito aos gates INT, com meta planejada em 08/11/2027 e sem disponibilidade automática.",
      now: "Frotas em produção desde 06/10, sem GPS hoje; o freeze M1 de 08/11/2026 está fechado em 04/12/2026, com a verificação completa em 515 testes e o serviço no ar com a checagem de saúde respondendo — relida em 23/12/2026, com as três verificações em UP. O CSO Courier tem o pacote do computador 1.0.2 publicado desde 23/12/2026, com instalador só para Windows, e preço e condições ainda não definidos. No celular, a posse do veículo entra pela Amarelinha: bipagem, turno e hodômetro registrados em /jornada/, no ar como PWA somente online, sem app offline nem GPS, e o traço entre duas células não é medido nem fica em fila. O acompanhamento da viagem pelo celular, integrado à gestão de entregas, está em desenvolvimento, com meta planejada em 08/11/2027: 0 de 21 tarefas de integração, com o total de etapas e a capacidade ainda a fechar na terceira etapa de integração. Sem contratação antecipada.",
      history: [
        { m: "2026-06", p: 30 },
        { m: "2026-07", p: 34 },
        { m: "2026-08", p: 36 },
        { m: "2026-09", p: 38 },
        { m: "2026-10", p: 40 },
        { m: "2026-11", p: 40 },
        { m: "2026-12", p: 48 },
      ],
    },
    {
      id: "eco",
      n: 7,
      name: "CaraCore Eco",
      core: false,
      state: "watch",
      tone: "eco",
      shop: "https://eco.caracore.com.br/",
      hundred: "Pacote Android no ar desde 30/11/2026, hoje na v1.0.7 (11/12/2026). O canal de atualização está montado e serve esta versão; o aviso dentro do app depende do envelope assinado.",
      now: "v1.0.7 publicada em 11/12/2026: APK de 3.473.304 bytes (versionCode 8), gratuito e de código aberto (MIT), baixado na Central de Downloads, com SHA256SUMS.txt (89 bytes) e a impressão digital do certificado publicados ao lado do pacote. Medido em 30/12/2026, o canal está montado e serve a 1.0.7; a atualização pelo app depende do envelope assinado, então se faz pelo arquivo da Central. A v1.0.6, de 09/12/2026 (APK de 3.417.188 bytes, Android 7.0+ / API 24), fica no histórico como registro datado da versão anterior.",
      history: [
        { m: "2026-11", p: 24 },
        { m: "2026-12", p: 24 },
      ],
    },
    {
      id: "gaspar",
      n: 8,
      name: "Gaspar",
      core: false,
      state: "watch",
      tone: "gaspar",
      shop: "https://gaspar.caracore.com.br/",
      hundred: "Mensageria local do caixa sem mensalidade por mensagem. Windows, Linux e Android no ar, com o Gasparzinho levando o mesmo recado pelo celular da loja; a chamada automática pelo PDV não tem versão nem data.",
      now: "v1.7.6 publicada em 30/12/2026 no computador: instalador Windows x64 (32.711.716 bytes), .deb (43.284.912 bytes) e AppImage (31.582.712 bytes) para Linux x64, gratuito e de código aberto, sem assinatura digital. Medido em 30/12/2026, o canal do computador está montado e serve esta versão, com suporte mínimo declarado 1.7.0; cada corte publica o SHA256SUMS.txt junto do pacote (271 bytes, com o arquivo de assinatura ao lado). Tetos de 20 envios por minuto e 300 por dia. As três pernas do celular: a 1.8 (android-v1.8, versionCode 10) publicada em 28/12/2026 como exceção pontual de compatibilidade com o Gaspar 1.7.4 — validada por bancada e automação, com o toque humano planejado para 02/01–03/01/2027, e o par já provado em aparelho ainda sendo o 1.7 × 1.7.4; esse corte tem um único ativo (APK de 2.073.273 bytes) e nenhum SHA256SUMS.txt, então a prova pública dele é o SHA-256 da nota da release. O app do celular não tem canal de aviso montado: medido em 30/12/2026, o endereço releases/gasparzinho/latest.json responde 404 (not_found), então a troca é feita pelo arquivo da Central de Downloads. O Gasparzinho 2.0, publicado em 13/12/2026 no repositório do Gaspar, e o pacote conjunto Mascotes 2.0 com a linha 2.0 do computador seguem em banho-maria — evolução gradual e contínua, sem data marcada de lançamento. O PDV v4.1.1 publicado ainda não chama o Gaspar.",
      history: [
        { m: "2026-11", p: 70 },
        { m: "2026-12", p: 70 },
      ],
    },
  ],
};
