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
    atualizadoEm: '28/12/2026',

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
        rotulo: 'Beta',
        descricao: 'Publicação pública para uso, com aceite formal ainda em aberto. GA só depois dos gates e aceites formais, sem data presumida.',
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
      { id: 'complemento', rotulo: 'Complemento', descricao: 'Verticais próprias que complementam o núcleo.' },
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
        versao: 'v4.1.1 (pré-release publicada em 22/12/2026) · v3.2.12-free (versão anterior)',
        detalhe: 'A v4.1.1 foi publicada em 22/12/2026 como pré-release de propósito: corte Windows x64 (instalador .msi e ZIP portátil) e Linux x64 (.tar.gz), Java 25 embutido e lista de hashes assinada com duas chaves Ed25519. O aviso automático ainda não entrega a linha v4 — medido em 22/12/2026, o canal pdv-v4 responde 404 e o canal legado serve a 3.2.12-free. A 3.2.12-free é a versão anterior, com a manutenção encerrada em 08/11/2026 e os pacotes ainda disponíveis.',
        free: 'Até 100 vendas/mês, 100 produtos, 1 operador, 4 vendedores e 1 loja.',
        pago: 'Pro: sem os tetos do Free em vendas, produtos, operadores, vendedores e lojas.',
        preco: 'R$ 79,90/mês',
        pagamento: 'Contratação pela loja; o Pro é apresentado sob demonstração.',
        loja: 'pdv.caracore.com.br',
        url: 'https://pdv.caracore.com.br/',
        portfolio: 'portfolio.html#caracore-pdv',
        nota: 'Frente de caixa Local-First: aplicação local no Windows, aberta pelo launcher no Edge, com banco em ./data. Na v4.1.1 publicada, o PIX entra na tela do caixa por QR Code gerado no próprio computador, a partir da chave da loja gravada no cadastro — sem site, sem servidor e mesmo sem internet; o recibo é digital e não tem valor fiscal. A edição Free não traz PIX, e NF-e/NFC-e não são emitidos em nenhum dos dois planos. Integração com adquirente externa e emissão fiscal são evolução futura opcional, em estudo, sem data garantida.'
      },
      {
        id: 'cso',
        nome: 'CaraCore CSO',
        categoria: 'nucleo',
        estagio: 'disponivel',
        versao: 'Frotas em produção · CSO Courier 1.0.2 · jornada no ar',
        detalhe: 'Auditoria operacional da frota; Frotas no ar desde 06/10/2026. No CSO Courier, a jornada do motorista está no ar como PWA somente online e o pacote do computador saiu na 1.0.2 em 23/12/2026, com instalador só para Windows, hashes na lista da release e os dois envelopes do canal assinados; no celular, a posse do veículo entra pela Amarelinha, por etapas e sem GPS contínuo, e a integração desse registro às entregas está em desenvolvimento, com meta planejada em 08/11/2027.',
        free: 'Frotas: grátis até 3 veículos, sem cartão no cadastro.',
        pago: 'Frotas: até 5, até 10 e até 50 veículos, com os mesmos recursos — muda só o limite. No CSO Courier, preço e condições ainda não estão definidos.',
        preco: 'R$ 5,00 · R$ 10,00 · R$ 49,00/mês',
        pagamento: 'Pix no Brasil e transferência internacional fora dele; o plano é liberado pela Cara Core depois da conferência do comprovante.',
        loja: 'courier.caracore.com.br',
        url: 'https://courier.caracore.com.br/',
        portfolio: 'portfolio.html#caracore-cso',
        nota: 'Não emite nota fiscal. Placa única e histórico por veículo (km, combustível e manutenção) dão lastro operacional à apuração de CBS/IBS. Sem GPS; uso online.'
      },
      {
        id: 'hub',
        nome: 'CaraCore Hub',
        categoria: 'nucleo',
        estagio: 'beta',
        versao: 'v2.2.0',
        detalhe: 'Estável/Latest publicada em 30/12/2026 para Windows x64 e Linux x64, sem assinatura digital; aceite formal de QA pendente e GA do instalador previsto para 06/04/2027.',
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
        versao: 'v2.3.0',
        detalhe: 'Desktop Windows e Linux — a 2.3.0 publicada em 24/12/2026 traz agendamento por profissional, escopo do estúdio, telas de usuários por perfil e dossiê .inkbak com senha; metamórfico com os perfis Tatuagem, Odontologia e Beleza; a 2.2.1 fica como versão anterior; PWA em roadmap, não antes de 2028.',
        free: 'Ink Individual (v2.3.0): edição gratuita, sem mensalidade e sem prazo.',
        pago: 'Ink Equipe (Desktop 2.3.0, publicado em 24/12/2026): assinatura mensal, preço fixo por estabelecimento.',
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
        categoria: 'complemento',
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
        nota: 'Rust + Tauri 2 + React. Não é migração forçada nem substituto do PDV Java. Rota do PDV v5 com meta de engenharia em 06/04/2028 — meta de projeto, não data contratada.'
      },
      {
        id: 'eco',
        nome: 'CaraCore Eco',
        categoria: 'complemento',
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
        categoria: 'complemento',
        estagio: 'disponivel',
        versao: 'v1.7.6',
        detalhe: 'Complemento do PDV: leva o recado do caixa ao celular da própria loja, no chip e no plano já contratados.',
        free: 'Gratuito e de código aberto; instalador Windows (com BlackBox), Linux (.deb e AppImage) e APK Android.',
        pago: 'Sem edição paga publicada.',
        preco: 'R$ 0',
        pagamento: 'Sem checkout; download na loja do produto.',
        loja: 'gaspar.caracore.com.br',
        url: 'https://gaspar.caracore.com.br/',
        portfolio: '—',
        nota: 'Sem mensalidade por mensagem. O PDV v4.1.1 publicado ainda não chama o Gaspar, e a chamada automática não tem versão nem data. Tetos de 20 envios por minuto e 300 por dia; instaladores sem assinatura digital e atualização feita à mão. No computador, cada versão publica o SHA256SUMS.txt junto do pacote (conferido em 28/12/2026 na gaspar-v1.7.4 e em 30/12/2026 na gaspar-v1.7.6, os três pacotes com as três linhas batendo); no app do celular o arquivo cobre as versões 1.2 a 1.7 e a 2.0, e o corte 1.8 ainda não tem — a prova pública da 1.8 é o SHA-256 publicado na nota da release: c94c7d86b9bc8b7b0bfd295acb306f20e2ea9a835eaeb289c0a6f76c46dabd10, do pacote de 2.073.273 bytes. Sem seção própria no portfolio; aparece em ecosistema.html#nucleo. No celular, a versão 1.8 (android-v1.8, publicada em 28/12/2026, versionCode 10) é exceção pontual de compatibilidade com o Gaspar 1.7.4: entra por cima da 1.7 sem desinstalar, porque sai assinada com o mesmo certificado de release da casa, e está validada por bancada e automação — o toque humano está planejado para a janela 02/01–03/01/2027. A versão vigente do computador é a 1.7.6, publicada em 30/12/2026, que substitui a 1.7.5 (rascunho nunca publicado) e mantém a mesma ponte de SMS; o par já provado em aparelho continua o Gasparzinho 1.7 com o Gaspar 1.7.4; o Gasparzinho 2.0 tem instalador publicado (android-v2.0), entra por cima de quem vem do 1.5 ao 1.7, e quem está com build de depuração precisa desinstalar e refazer o pareamento. O pacote do celular não anuncia sozinho que há versão nova: o canal de atualização no ar cobre só os instaladores do computador. O pacote conjunto Mascotes 2.0 — Gaspar do computador e Gasparzinho — segue em banho-maria, sem data de lançamento.'
      },
      {
        id: 'caracol-lab',
        nome: 'Caracol Lab - Ensino e Aprendizagem',
        categoria: 'educacao',
        estagio: 'disponivel',
        versao: 'Vitrine no ar · livro publicado',
        detalhe: 'O guarda-chuva educacional da casa: ferramentas e materiais da escola, com acesso 100% gratuito para educação. Reúne o livro da escola (13 capítulos e 3 apêndices) e o app de estudo, ainda em piloto.',
        free: 'Acesso 100% gratuito para educação; leitura online e PDF do livro abertos.',
        pago: 'Sem edição paga publicada.',
        preco: 'R$ 0',
        pagamento: 'Sem checkout; a vitrine apresenta as frentes da escola.',
        loja: 'caracol.caracore.com.br',
        url: 'https://caracol.caracore.com.br/',
        portfolio: '—',
        nota: 'Códigos-fonte privados; a vitrine cresce por busca orgânica. As ferramentas da escola vivem na vitrine do Caracol Lab, fora deste catálogo; o livro tem casa própria em eng.caracore.com.br.'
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
      'A frente educacional da casa é o guarda-chuva "Caracol Lab - Ensino e Aprendizagem" (caracol.caracore.com.br).',
      'O catálogo da matriz tem uma entrada só para a frente educacional: o guarda-chuva "Caracol Lab". O livro da escola e o app de estudo são materiais dele, não produtos próprios deste catálogo.',
        'Estágio não é preço: "Free" e "Community" são edições; "Piloto" e "Beta" são estágios; "Gratuito" é preço.',
      'Planos de desenvolvimento de sites são serviço de engenharia, fora deste catálogo: consulte a página Sites da matriz.'
    ]
  };

  global.CARACORE_CATALOG = CATALOGO;
})(window);
