/**
 * Cara Core Informática — catálogo canônico do ecossistema.
 *
 * Fonte única para nome público, categoria, estágio de maturidade, edição
 * gratuita, oferta paga, preço e loja de cada produto apresentado na matriz
 * (portfolio.html e ecosistema.html). Os planos de desenvolvimento de sites
 * não entram aqui: vivem em sites.html.
 *
 * Regras de manutenção:
 * - Não criar nome alternativo aqui: o nome deste arquivo é o nome da matriz.
 * - Estágio não é preço. "Free" e "Community" são edições; "Gratuito" é preço.
 * - Preço só entra quando está publicado na loja do produto. Sem publicação,
 *   usar "a definir", "sob proposta" ou "conferir na loja" — nunca estimar.
 * - Versões, datas, limites e ressalvas devem espelhar o AGENTS.md da matriz.
 * - Este arquivo é consumido por assets/js/catalog.js (tabela e legenda).
 */
(function (global) {
  'use strict';

  var CATALOGO = {
    atualizadoEm: '11/12/2026',

    /**
     * Quatro estágios canônicos. Toda página da matriz usa estes rótulos.
     */
    estagios: [
      {
        id: 'disponivel',
        rotulo: 'Disponível',
        descricao: 'Release pública estável, com download ou acesso ativo na loja do produto.'
      },
      {
        id: 'beta',
        rotulo: 'Beta (RC)',
        descricao: 'Pré-release pública em ciclo de RC. GA só depois dos gates e aceites formais, sem data presumida.'
      },
      {
        id: 'piloto',
        rotulo: 'Piloto',
        descricao: 'Edição piloto pública, com limite declarado e homologação parcial. Não é GA.'
      },
      {
        id: 'desenvolvimento',
        rotulo: 'Em desenvolvimento',
        descricao: 'Em construção ou na Garagem. Sem contratação antecipada, sem instalador publicado.'
      }
    ],

    /**
     * Categorias comerciais. Núcleo = PDV, CSO, Hub e Ink Agenda (produtos
     * principais); os demais são complementos do ecossistema.
     */
    categorias: [
      { id: 'nucleo', rotulo: 'Núcleo', descricao: 'PDV, CSO, Hub e Ink Agenda — os produtos principais.' },
      { id: 'satelite', rotulo: 'Satélite', descricao: 'Verticais próprias que complementam o núcleo.' },
      { id: 'educacao', rotulo: 'Educação', descricao: 'Formação, estudo e critério técnico.' },
      { id: 'institucional', rotulo: 'Institucional', descricao: 'Identidade, licenciamento e ferramentas internas.' },
      { id: 'garagem', rotulo: 'Garagem', descricao: 'Lançamento futuro, sem venda antecipada.' }
    ],

    produtos: [
      {
        id: 'pdv-java',
        nome: 'CaraCore PDV Java',
        categoria: 'nucleo',
        estagio: 'disponivel',
        versao: 'v4.0.0 (linha atual, lançada em 08/11/2026) · v3.2.12-free (versão anterior)',
        detalhe: 'A v4.0.0 teve a release publicada em 06/11/2026, com pacote assinado por duas chaves Ed25519, e foi lançada em 08/11/2026; a 3.2.12-free é a versão anterior, com a manutenção encerrada na mesma data e os pacotes ainda disponíveis.',
        free: 'Até 100 vendas/mês, 100 produtos, 1 operador, 4 vendedores e 1 loja.',
        pago: 'Pro: sem os tetos do Free em vendas, produtos, operadores, vendedores e lojas.',
        preco: 'R$ 79,90/mês',
        pagamento: 'Contratação pela loja; o Pro é apresentado sob demonstração.',
        loja: 'pdv.caracore.com.br',
        url: 'https://pdv.caracore.com.br/',
        portfolio: 'portfolio.html#caracore-pdv',
        nota: 'Frente de caixa Local-First: aplicação local no Windows, aberta pelo launcher no Edge, com banco em ./data. Sem PIX integrado nem NF-e/NFC-e na v4.0.0 — no Free e no Pro. PIX (Mercado Pago) e NFC-e sob demanda (PlugNotas) são módulos do Plano Pro na v4.1.0, cada um ativado pela credencial do próprio provedor, com meta em 24/03/2027.'
      },
      {
        id: 'cso',
        nome: 'CaraCore CSO',
        categoria: 'nucleo',
        estagio: 'disponivel',
        versao: 'Frotas em produção · Transportes v1.0.0',
        detalhe: 'Auditoria operacional da frota; Frotas no ar desde 06/10/2026. Transportes com pacote 1.0.0 publicado em 06/12/2026; Virtual Tracker integrado em desenvolvimento (alvo 08/11/2028).',
        free: 'Frotas: grátis até 3 veículos, sem cartão no cadastro.',
        pago: 'Frotas: até 5, até 10 e até 50 veículos, com os mesmos recursos — muda só o limite. No Transportes, preço e condições ainda não estão definidos.',
        preco: 'R$ 5,00 · R$ 10,00 · R$ 49,00/mês',
        pagamento: 'Pix no Brasil e transferência internacional fora dele; o plano é liberado pela Cara Core depois da conferência do comprovante.',
        loja: 'cso-transp.caracore.com.br',
        url: 'https://cso-transp.caracore.com.br/',
        portfolio: 'portfolio.html#caracore-cso',
        nota: 'Não emite nota fiscal. Placa única e histórico por veículo (km, combustível e manutenção) dão lastro operacional à apuração de CBS/IBS. Sem GPS; uso online.'
      },
      {
        id: 'hub',
        nome: 'CaraCore Hub',
        categoria: 'nucleo',
        estagio: 'beta',
        versao: 'v2.1.0-rc1.10',
        detalhe: 'Pré-release Windows em ZIP portátil, unsigned, publicada em 07/11/2026; aceite de QA da rc1.10 pendente. GA em 06/04/2027.',
        free: 'Free (Starter): até 150 pacotes em estoque e 300 pedidos por mês civil, com backup manual.',
        pago: 'Pro: sem teto de estoque nem de volume, com backup automático.',
        preco: 'R$ 79,90/mês',
        pagamento: 'Sem checkout no aplicativo: o convite abre a conversa com a Cara Core e a ativação é um ato local do administrador.',
        loja: 'hub.caracore.com.br',
        url: 'https://hub.caracore.com.br/',
        portfolio: 'portfolio.html#caracore-hub',
        nota: 'Encomendas de Mercado Livre, Shopee e Temu. Amazon e B2W não são canais operacionais.'
      },
      {
        id: 'ink',
        nome: 'CaraCore Ink Agenda',
        categoria: 'nucleo',
        estagio: 'disponivel',
        versao: 'v2.2.1',
        detalhe: 'Desktop Windows e Linux desde 04/11/2026, metamórfico com os perfis Tatuagem, Odontologia e Beleza, equipe com papéis e mensagem por WhatsApp ou Telegram; próxima atualização do Desktop, a 2.3.0, em 29/01/2027; PWA em roadmap, não antes de 2028.',
        free: 'Ink Individual (v2.2.1): edição gratuita, sem mensalidade e sem prazo.',
        pago: 'Ink Equipe (Desktop 2.3.0, lançamento em 29/01/2027): assinatura mensal, preço fixo por estabelecimento.',
        preco: 'Individual: R$ 0 · Equipe: R$ 79,90/mês',
        pagamento: 'Contratação pelo canal de atendimento da loja; a assinatura inclui suporte, correções de bug e as novas versões da linha Equipe.',
        loja: 'ink.caracore.com.br',
        url: 'https://ink.caracore.com.br/',
        portfolio: 'portfolio.html#caracore-ink-agenda',
        nota: 'Agenda e financeiro para estúdios, consultórios e espaços de beleza, com os dados no computador. Windows e Linux; macOS sem instalador, pelo navegador na linha 3.0.'
      },
      {
        id: 'pdv-rust',
        nome: 'CaraCore PDV Rust (piloto)',
        categoria: 'satelite',
        estagio: 'piloto',
        versao: 'v0.1.4',
        detalhe: 'Piloto Windows; linha independente da Java, nenhuma substitui a outra.',
        free: 'Piloto gratuito com teto de 100 vendas na vida do banco.',
        pago: 'Sem edição paga publicada.',
        preco: 'R$ 0 (piloto)',
        pagamento: 'Sem checkout; download no GitHub Releases.',
        loja: 'pdv-rust.caracore.com.br',
        url: 'https://pdv-rust.caracore.com.br/',
        portfolio: 'portfolio.html#caracore-pdv-rust',
        nota: 'Rust + Tauri 2 + React. Não é migração forçada nem substituto do PDV Java.'
      },
      {
        id: 'minerador',
        nome: 'Minerador 4.0',
        categoria: 'satelite',
        estagio: 'disponivel',
        versao: 'v1.2.3',
        detalhe: 'Canal público Ouro 4.0.',
        free: 'Edição Free.',
        pago: 'Módulo mineração Premium.',
        preco: 'R$ 29,90 (módulo Premium)',
        pagamento: 'Compra na loja do produto.',
        loja: 'ete.caracore.com.br',
        url: 'https://ete.caracore.com.br/',
        portfolio: 'portfolio.html#minerador-ete',
        nota: '"ETE" é o domínio de aplicação (efluentes), não outro produto. O nome público é Minerador 4.0.'
      },
      {
        id: 'bioreator',
        nome: 'BioReator 4.0',
        categoria: 'satelite',
        estagio: 'disponivel',
        versao: 'Community 1.1.1',
        detalhe: 'Community publicada em 13/10/2026; Premium prevista para 18/06/2027.',
        free: 'Community 1.1.1 (MSI e ZIP Windows x64).',
        pago: 'Premium: catálogo, batelada alimentada, custos e PDF.',
        preco: 'a definir',
        pagamento: 'Sem PIX nesta etapa; Premium sem preço publicado.',
        loja: 'ru.caracore.com.br',
        url: 'https://ru.caracore.com.br/bioreator.html',
        portfolio: 'portfolio.html#bioreator40',
        nota: 'Produto da oficina do RU; a loja do RU hospeda a vitrine. Parâmetros são simulações.'
      },
      {
        id: 'eco',
        nome: 'CaraCore Eco',
        categoria: 'satelite',
        estagio: 'disponivel',
        versao: 'v1.0.6',
        detalhe: 'Pacote Android publicado em 09/12/2026; a próxima versão tem lançamento previsto para 30/12/2026, ainda sem pacote publicado.',
        free: 'Gratuito e de código aberto (MIT), baixado na Central de Downloads.',
        pago: 'Sem edição paga publicada.',
        preco: 'R$ 0',
        pagamento: 'Sem checkout; o download sai da Central de Downloads.',
        loja: 'eco.caracore.com.br',
        url: 'https://eco.caracore.com.br/',
        portfolio: 'portfolio.html#caracore-eco',
        nota: 'APK de 3.417.188 bytes, SHA-256 57a04d27… (o digest completo está na Central de Downloads), assinado com a chave da casa, Android 7.0+ (API 24). O canal de atualização está publicado e ativo, servindo esta versão; o aviso dentro do app depende do envelope assinado, então a atualização se faz pelo arquivo da Central.'
      },
      {
        id: 'gaspar',
        nome: 'Gaspar',
        categoria: 'satelite',
        estagio: 'disponivel',
        versao: 'v1.7.4',
        detalhe: 'Complemento do PDV: leva o recado do caixa ao celular da própria loja, no chip e no plano já contratados.',
        free: 'Gratuito e de código aberto; instalador Windows (com BlackBox), Linux (.deb e AppImage) e APK Android.',
        pago: 'Sem edição paga publicada.',
        preco: 'R$ 0',
        pagamento: 'Sem checkout; download na loja do produto.',
        loja: 'gaspar.caracore.com.br',
        url: 'https://gaspar.caracore.com.br/',
        portfolio: '—',
        nota: 'Sem mensalidade por mensagem. O PDV v4.0.0 publicado ainda não chama o Gaspar, e a chamada automática não tem versão nem data. Tetos de 20 envios por minuto e 300 por dia; instaladores sem assinatura digital e atualização feita à mão, com SHA256SUMS.txt por versão. Sem seção própria no portfolio; aparece em ecosistema.html#nucleo. A linha 2.0 — o Gaspar do computador e o Gasparzinho do celular — está em evolução gradual e contínua, sem data de lançamento marcada; o que se baixa hoje é o Desktop 1.7.4 e o app Android 1.7.'
      },
      {
        id: 'reino',
        nome: 'Reino OIDC',
        categoria: 'educacao',
        estagio: 'disponivel',
        versao: 'v2.0.2-free',
        detalhe: 'Três Eras gratuitas para estudo pessoal.',
        free: 'Currículo completo das três Eras.',
        pago: 'Edição paga em desenvolvimento.',
        preco: 'a definir',
        pagamento: 'Sem PIX nesta etapa.',
        loja: 'oidc.caracore.com.br',
        url: 'https://oidc.caracore.com.br/',
        portfolio: 'portfolio.html#reino-oidc',
        nota: 'Produto educativo de estudo. A oferta institucional de identidade é a Área 51.'
      },
      {
        id: 'circuito',
        nome: 'Circuito Ferradura',
        categoria: 'educacao',
        estagio: 'disponivel',
        versao: 'v2.0.24',
        detalhe: 'Curso e demo de console; Windows, macOS e HTML.',
        free: 'Gratuito para pessoa física (estudo).',
        pago: 'Escolas: R$ 5 por aluno/mês.',
        preco: 'R$ 5/aluno/mês',
        pagamento: 'Contratação escolar na loja do produto.',
        loja: 'circuito.caracore.com.br',
        url: 'https://circuito.caracore.com.br/',
        portfolio: 'portfolio.html#circuito-python',
        nota: 'Executável apenas Windows, sem assinatura digital.'
      },
      {
        id: 'rebeldia-mecatronica',
        nome: 'A Rebeldia da Mecatrônica',
        categoria: 'educacao',
        estagio: 'disponivel',
        versao: 'Livro publicado · app Universo Rebeldia em piloto',
        detalhe: 'Romance instrutivo de tecnologia e sociedade: 13 capítulos e 3 apêndices em PDF; app de estudo em piloto.',
        free: 'Leitura online e PDF abertos; app Universo Rebeldia em piloto.',
        pago: 'Sem edição paga publicada.',
        preco: 'a definir',
        pagamento: 'Sem checkout',
        loja: 'eng.caracore.com.br',
        url: 'https://eng.caracore.com.br/',
        portfolio: 'portfolio.html#rebeldia-mecatronica',
        nota: 'Livro e app de estudo do mesmo produto. É material didático, não núcleo: não consome a cota de Agent.'
      },
      {
        id: 'area51',
        nome: 'Área 51',
        categoria: 'institucional',
        estagio: 'disponivel',
        versao: 'baseline 0.1.0-dev',
        detalhe: 'Identidade e acesso institucional: pacote licenciado, implantação assistida e suporte.',
        free: 'Sem edição gratuita publicada.',
        pago: 'Níveis 1 a 3 (licença, implantação e suporte institucional).',
        preco: 'sob proposta',
        pagamento: 'Contratação institucional.',
        loja: 'area51.caracore.com.br',
        url: 'https://area51.caracore.com.br/',
        portfolio: 'portfolio.html#area-51',
        nota: 'Não confundir com a área restrita do site (secure/), também chamada Área 51 no menu.'
      },
      {
        id: 'seed',
        nome: 'Cara Core Seed',
        categoria: 'institucional',
        estagio: 'piloto',
        versao: '0.1.5 (candidata)',
        detalhe: 'Piloto público Windows x64 sob MIT; homologação independente pendente.',
        free: 'Gratuito, sem exigir licença do próprio Seed.',
        pago: 'Sem edição paga.',
        preco: 'R$ 0',
        pagamento: 'Sem checkout.',
        loja: 'seed.caracore.com.br',
        url: 'https://seed.caracore.com.br/',
        portfolio: 'portfolio.html#caracore-seed',
        nota: 'Gestão local de clientes e licenças. Cada produto mantém o próprio banco.'
      },
      {
        id: 'mkt',
        nome: 'Cara Core MKT / Sala',
        categoria: 'institucional',
        estagio: 'disponivel',
        versao: 'Vitrine e Sala ativas',
        detalhe: 'Ferramenta interna e vitrine gratuita.',
        free: 'Vitrine e Sala Cara Core abertas.',
        pago: 'Não vendido.',
        preco: 'não vendido',
        pagamento: '—',
        loja: 'mkt.caracore.com.br',
        url: 'https://mkt.caracore.com.br/',
        portfolio: 'portfolio.html#caracore-mkt',
        nota: 'Ferramenta interna; a Sala fica em tools.caracore.com.br/sala/.'
      },
      {
        id: 'helianto',
        nome: 'Helianto Condominium',
        categoria: 'garagem',
        estagio: 'desenvolvimento',
        versao: 'GA 30/12/2029',
        detalhe: 'Vitrine no ar; sem instalador e sem contratação antecipada.',
        free: '—',
        pago: 'SaaS condominial previsto para o GA.',
        preco: 'a definir',
        pagamento: 'Sem venda antecipada.',
        loja: 'helianto.caracore.com.br',
        url: 'https://helianto.caracore.com.br/',
        portfolio: 'portfolio.html#caracore-helianto',
        nota: 'Java 25 + Spring Boot + React, multi-tenant. Data de lançamento, não de disponibilidade.'
      }
    ],

    /**
     * Regras de nomenclatura e desambiguação exibidas junto do catálogo.
     */
    notas: [
      'Marca: "Cara Core Informática" nomeia a empresa; "CaraCore" é prefixo de produto (CaraCore PDV, CaraCore Hub, CaraCore CSO, CaraCore Seed), como nos instaladores e nas lojas.',
      'Duas linhas PDV, dois nomes: "CaraCore PDV Java" (web local, versão anterior) e "CaraCore PDV Rust (piloto)" (desktop). Nenhuma substitui a outra.',
      'Produto educacional e oferta institucional: "Reino OIDC" ensina identidade e login; "Área 51" licencia identidade e acesso institucional.',
      '"Área 51" do catálogo é o produto em area51.caracore.com.br; a área restrita do site (secure/) é outro destino.',
      '"Minerador 4.0" é o único nome público; "ETE" descreve o domínio de aplicação e não é um segundo produto.',
      '"A Rebeldia da Mecatrônica" é o livro; "Universo Rebeldia" é o app de estudo do mesmo produto, não um segundo produto do catálogo.',
      'Estágio não é preço: "Free" e "Community" são edições; "Piloto" e "Beta (RC)" são estágios; "Gratuito" é preço.',
      'Planos de desenvolvimento de sites são serviço de engenharia, fora deste catálogo: consulte a página Sites da matriz.'
    ]
  };

  global.CARACORE_CATALOG = CATALOGO;
})(window);
