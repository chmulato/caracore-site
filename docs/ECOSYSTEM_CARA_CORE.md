# Ecossistema Cara Core — mapa de repositórios

Documento de referência dos repositórios e pastas que compõem o ecossistema da Cara Core Informática (CSO atualizado em 17/10/2026).

**CSO — decisão vigente:** duas aplicações no ar — Frotas Web desde 06/10 e CSO Courier com o
componente `1.0.2` de 23/12/2026 e a jornada por QR; a Amarelinha — posse por etapas no celular,
sem GPS contínuo — é capacidade integrada, não terceiro produto, **meta planejada em 08/11/2027**, condicionada à prova móvel, estimativa e homologação.
São 10 sprints locais estimadas + 21 tarefas INT em 6 etapas (0/21);
total integrado de sprints a fechar em INT-03, sem somar o epic MON.
Frotas somente online: autenticação/presença e relay E2EE em memória limitada,
sem ler nem persistir telemetria ou envelopes. Somente o desktop tem a chave
privada, mapa e histórico. Presença 120 s, posição 60 s em viagem como referência
a medir; sem fila offline ou promessa de localização instantânea.
Fonte: [plano mestre](../../caracore-cso-transportes/docs/plano_organizado_execucao_cso.md).

**Produtos-chave (09/11/2026, quatro):** PDV · CSO · Hub · Ink Agenda. Fonte para IAs: `caracore-site/AGENTS.md` + `docs/ECOSYSTEM_MEMORIA.md` — o antigo `AGENTS.md` da raiz do workspace **não existe mais**.
**PDV hoje:** a linha v4 está na **`v4.1.1`**, pré-release publicada em 22/12/2026 sobre a `v4.1.0` (19/12/2026), com corte Windows `.msi`/ZIP portátil e pacote Linux, Java 25 embutido e lista de hashes assinada por duas chaves Ed25519. A **`v4.0.0`** foi lançada em 08/11/2026 e ficou no histórico: **não é a versão indicada** e não tem pacote público — o repositório `caracore-pdv4-releases`, onde a release foi publicada em 06/11/2026, não existe mais (a API responde 404, conferido em 22/12/2026) e `releases/pdv-v4/latest.json` responde 404, então não há aviso automático de versão nova. Os números do corte de 08/11/2026 seguem como registro medido na época: T032 17/17, matriz 11/11 com M11 não medida, banco 3.2.12 migrado 9/9. A **`v3.2.12-free` é a versão anterior**, última da linha 3.2.x, com manutenção encerrada em 08/11/2026 e pacotes ainda disponíveis. A candidata `v4.0.0-candidato-20261031`, a rc6 e a rc5 ficam no histórico. Os ramos `feature/4.1.0-*` do aplicativo (Appmax, Mercado Pago, PlugNotas) seguem fora da trunk e **não se anunciam**: é esse trabalho que alimenta o Plano Pro projetado para a `v4.2.0`.


---


VISÃO GERAL

  Diretório / Repositório       Papel                                      Observação
  ----------------------------- ------------------------------------------ ----------------------------------------------------------
  caracore-site                 Site oficial (matriz institucional)         caracore.com.br — portfólio, ecossistema, redirects /delivery
  caracore-retro                Artigos Retrô (LinkedIn / editorial)        GitHub Pages: retro.caracore.com.br (149 artigos)
  caracore-wiki                 Wiki institucional                          GitHub Pages: wiki.caracore.com.br
  caracore-pdv                  Oficina — PDV Java web local / v4           PDV v4.1.1 (pré-release publicada em 22/12/2026 sobre a v4.1.0 de 19/12/2026, Java 25 embutido, duas chaves Ed25519 na lista de hashes); a v4.0.0 de 08/11/2026 ficou no histórico, sem pacote público — o repositório caracore-pdv4-releases não existe mais e o canal pdv-v4 responde 404 (medido em 22/12/2026), então não há aviso automático; v3.2.12-free é a linha anterior, última da linha 3.2.x, com pacotes disponíveis; SCA OSV 06/11/2026, NVD não medido; candidata 31/10, rc6 e rc5 no histórico
  caracore-pdv-releases         Loja — PDV Java web local                   pdv.caracore.com.br · CTA Baixar Free · v4.1.1 (pré-release de 22/12/2026, Windows e Linux) e v3.2.12-free (linha anterior) · Free 100 vendas/mês
  caracore-pdv-rust             Oficina — PDV Desktop (Rust + Tauri 2)      Rust, Tauri 2, React, SQLite; release v0.1.4
  caracore-rust-pdv-releases    Loja + artefatos — PDV Desktop Rust         UM repo: Pages = pdv-rust.caracore.com.br · Releases = NSIS/MSI/ZIP (tag v0.1.4). Clone local: caracore-pdv-rust-releases
  caracore-hub                  Oficina — CaraCore Hub                      Encomendas; aplicação web 2.1 concluída; Tomcat embutido no instalador, SQLite local; GA Windows 06/04/2027; retomada docs/contexto-rapido.md
  caracore-hub-releases         Loja online e releases do Hub               GitHub Pages: hub.caracore.com.br; pré-release Windows v2.1.0-rc1.10 (ZIP portátil, unsigned, 07/11/2026); GA 06/04/2027
  caracore-ete                  Código do Minerador 4.0 (ETE)               chmulatoETE Minerador; Windows .exe
  caracore-ete-releases         Loja online e releases Minerador 4.0        GitHub Pages: ete.caracore.com.br
  caracore-seed                 Oficina do Cara Core Seed                   Piloto local MIT; Java 25; pré-release candidata Windows 0.1.5
  caracore-seed-releases        Vitrine do Seed e releases                   Piloto público; 0.1.5 candidata unsigned para avaliação; homologação pendente
  caracore-ink                  Oficina do Cara Core Ink Agenda             Java 25 + JavaFX; v2.3.0 publicada em 24/12/2026 para Windows e Linux, unsigned (a v2.2.1, de 04/11/2026, é a versão anterior); 3 perfis, equipe com papéis, agendamento por profissional e mensageria; Desktop 2.3.0 (P1 Onda 1 — data decidida em 08/11/2026, era 06/04/2027) com a Onda 1 fechada tecnicamente em 08/11/2026 (gate 745/0 + 8 LGPD e 825/0, demo V30; commitada e empurrada em `3381aa3` em 08/11/2026)
  caracore-ink-releases         Loja online e releases Ink Agenda           GitHub Pages: ink.caracore.com.br; v2.3.0 é a versão atual (setup, ZIP e .deb), com a v2.2.1 como anterior e o canal serve os envelopes publicados sem chave no Railway desde 07/11/2026; macOS fica para a 3.0 em PWA
  caracore-ru                   Oficina do RU Soberano e do BioReator 4.0  Java 25 + JavaFX; sala RETRO + simulador; BioReator Community 1.1.1
  caracore-ru-releases          Loja do RU e seção do BioReator 4.0        GitHub Pages: ru.caracore.com.br · release bioreator-1.1.1 (MSI e ZIP)
  caracore-circuito             Oficina do Circuito Ferradura               Curso proprietário de lógica e Python
  caracore-circuito-releases    Loja online e releases Circuito Ferradura   GitHub Pages: circuito.caracore.com.br
  caracore-oidc                 Oficina do Reino OIDC (identidade)          OAuth 2.1 / OIDC; ReinoOIDC.exe
  caracore-oidc-releases        Loja online e releases do Reino OIDC        GitHub Pages: oidc.caracore.com.br
  caracore-area51               Oficina do sistema de acesso (código)     Autenticação OAuth 2.1/OIDC/PKCE que a casa usa; não é vitrine de produto
  caracore-caracol-releases     Vitrine do Caracol Lab                      renomeado de caracore-area51-releases
  caracore-helianto             Oficina do Helianto Condominium             Java 25 + Spring Boot 4 + React; GA 30/12/2029
  caracore-helianto-releases    Loja do Helianto Condominium                GitHub Pages: helianto.caracore.com.br (CNAME restaurado 10/10/2026)
  caracore-cso-quarkus          Oficina — CSO Gestão de Frotas (Web)        Produção `b90d1dc`, Flyway V33, FRO 24/24 desde 06/10 · freeze M1 até 08/11/2026 · `e193d6d` é commit anterior de COE · janela 08/abr–dez/2027 não reabre
  caracore-cso-transportes      Oficina — componente do computador do CSO Courier   v1.0.2 publicada 23/12/2026, só Windows (sem ZIP nem mídia Linux neste corte) · Quarkus 3.32 + SPA Vue 3 no navegador + SQLite local; integração da Amarelinha às entregas com meta planejada em 08/11/2027, sujeita aos gates INT
  caracore-cso-releases         Loja única CSO                             CSO Courier no ar (jornada por QR + componente 1.0.2 de 23/12/2026, só Windows) e a integração pelo celular em desenvolvimento; Frotas disponível como complemento. Pages: courier.caracore.com.br (app: cso.caracore.com.br)
  caracore-mkt                  Oficina do Cara Core MKT                    Ferramenta interna. Sala: tools.caracore.com.br/sala/
  caracore-mkt-releases         Loja do Cara Core MKT                       GitHub Pages: mkt.caracore.com.br (CNAME restaurado 10/10/2026); vitrine gratuita; não vendemos
  caracore-tools                Tools / Sala Cara Core                      tools.caracore.com.br/sala/
  caracore-personal             Blog pessoal de Christian Mulato            personal.caracore.com.br (268 artigos)


---


CARACORE PDV — DUAS LINHAS INDEPENDENTES

  Java: aplicação web local no navegador, com SQLite local.
  Rust: aplicativo desktop com Tauri e SQLite local.
  Nenhuma linha substitui a outra. Stacks e faixas de versão são independentes.

  Linha                    Oficina                  Loja                         Release / canal
  ------------------------ ------------------------ ---------------------------- ---------------------------
  PDV Java web local       caracore-pdv             caracore-pdv-releases        v4.1.1 (pré-release de 22/12/2026) · v3.2.12-free (versão anterior) · Free 100 vendas/mês
  CaraCore PDV             caracore-pdv-rust        caracore-rust-pdv-releases    v0.1.4 (piloto Windows; loja + NSIS/MSI/ZIP no mesmo repo)

  Posicionamento V3 (negócio): PME, PIX Split 2027 — comum às duas linhas.
  Não confundir: V3 negócio ≠ canal Java v3.2.x ≠ release Rust v0.1.x.
  Evitar na comunicação: "PDV v3" sozinho, "nova geração", "substitui", "reescrito"; e não chamar a v4 de "estável" ou "GA".

  Matriz site: portfólio #caracore-pdv-rust · loja pdv-rust.caracore.com.br
  Wiki institucional: caracore-wiki — projeto-pdv.html (hub), projeto-pdv-rust.html


---


AGRUPAMENTO POR FUNÇÃO

Site e presença pública
  caracore-site: Site matriz (home, portfólio, ecossistema, _redirects legado → lojas).
  caracore-wiki: Wiki institucional (projetos, tecnologias, trilhas, ecossistema). Portfólio: www.caracore.com.br apenas.
  caracore-retro: Artigos Retrô LinkedIn (retro.caracore.com.br).
  Retomada / produtividade: caracore-site/docs/INICIAR_NOVA_TAREFA.md + docs/ECOSYSTEM_MEMORIA.md

Produtos com entrega ativa (matriz + loja online)
  CaraCore PDV Java (web local): caracore-pdv + caracore-pdv-releases. Loja: pdv.caracore.com.br
  CaraCore PDV: caracore-pdv-rust + caracore-rust-pdv-releases (clone local caracore-pdv-rust-releases). Loja: **pdv-rust.caracore.com.br**. Artefatos: github.com/chmulato/caracore-rust-pdv-releases/releases (mesmo repo). Sem delivery matriz.
  Cara Core Hub: caracore-hub + caracore-hub-releases. Loja: hub.caracore.com.br. Banco: SQLite local (WAL). Download vigente: pré-release Windows v2.1.0-rc1.10 (ZIP portátil, unsigned, de 07/11/2026; tag nova na release seguinte). GA instalador 06/04/2027. Central: download.caracore.com.br. Não é Flask. Retomada: caracore-hub/docs/contexto-rapido.md. Manual: wiki.caracore.com.br/hub/
  CaraCore CSO: caracore-cso-quarkus (Frotas em produção desde 06/10, Flyway V33; FRO 24/24) + caracore-cso-transportes (componente do computador `1.0.2` publicado em 23/12/2026, só Windows + integração da Amarelinha, com meta planejada em 08/11/2027). Freeze M1: 08/11/2026. Não reabrir FRO. Loja única: D:\onedrive\dev\caracore-cso-releases → courier.caracore.com.br; apresenta o Courier no ar + a integração da Amarelinha com meta planejada em 08/11/2027, sem contratação antecipada. App disponível: cso.caracore.com.br, sem GPS. Não inferir SHA atual de produção a partir do checkout.
  Circuito Ferradura: caracore-circuito + caracore-circuito-releases. Loja: circuito.caracore.com.br
  Reino OIDC: caracore-oidc + caracore-oidc-releases. Loja: oidc.caracore.com.br
  Ink Agenda: caracore-ink + caracore-ink-releases. Loja: ink.caracore.com.br · Desktop v2.3.0 (Latest, 24/12/2026) para Windows (setup/ZIP) e Linux (.deb), unsigned, com os perfis Tatuagem, Odontologia e Beleza, equipe com papéis, agendamento por profissional e mensageria WhatsApp/Telegram · a v2.2.1 (04/11/2026) fica como versão anterior · planejado para 29/01/2027 e antecipado: (data decidida em 08/11/2026; era 06/04/2027, o dia do GA do Hub) (P1 **Onda 1 apenas** — o P1.4 foi cortado em 06/11/2026 e adiado para a Onda 2; 5 dias/mês até a release, com fev–abr/2027 devolvidos ao núcleo) — **Onda 1 fechada tecnicamente em 08/11/2026** (P1.1, P1.2.1–P1.2.8, P1.3 e G1; gate `mvn -B verify` 745/0 + 8 LGPD e `mvn -Ptestfx verify` 825/0, demo V30), faltando a homologação dos prints H-A04, H-C04, H-C06 e H-A08 em 10–14/11 · 3.0 em PWA pós-Hub, não antes de 2028, substitui o Desktop após importação dos dados (macOS sem instalador nativo)
  RU Soberano: caracore-ru + caracore-ru-releases. O código de sala fica na oficina. A loja promete o BioReator 4.0.
  BioReator 4.0: mesma oficina. Loja: https://ru.caracore.com.br/ (subdomínio do RU; edições em download.html#bioreator40); Central: download.caracore.com.br/download.html#bioreator40. Community 1.1.1 publicada em 13/10/2026, Windows x64, MSI e ZIP na release bioreator-1.1.1, sem assinatura. Distingue biomassa viável/total, calcula P/V com volume líquido e registra o primeiro critério de término em end_reason. EXE dentro do ZIP. A loja traz também o manual técnico, os critérios de término, fundamentos e exemplo de batelada. Premium em 18/06/2027, sem preço e sem PIX. A loja promete um produto.

Vitrines restauradas em 10/10/2026 (CNAME → chmulato.github.io; ver MEMORIA_INFRAESTRUTURA_CARACORE.txt)
  Helianto Condominium: caracore-helianto + caracore-helianto-releases. Loja: helianto.caracore.com.br. GA 30/12/2029.
  Cara Core MKT: caracore-mkt + caracore-mkt-releases. Loja: mkt.caracore.com.br. Sala: tools.caracore.com.br/sala/. Vitrine gratuita; não vendemos.

Pilotos em validação
  Cara Core Seed: piloto público local gratuito sob MIT, sem ativação do próprio Seed; sem convite, checkout nem monitoramento remoto de heartbeats. Loja: seed.caracore.com.br. Pré-release candidata Windows 0.1.5 publicada para avaliação (0.1.4 é a release estável anterior), unsigned; homologação independente pendente. Linux fica fora desta etapa; o código-fonte da oficina não está publicado.

Serviço institucional
  Identidade e acesso: oficina caracore-area51 (código do sistema de login da casa). A rota pública dessa frente saiu do ar e não resolve mais no DNS; o repo de releases renomeou-se para caracore-caracol-releases (vitrine do Caracol Lab)


---


REFERÊNCIAS CRUZADAS

  Lojas online (URLs e matriz): ver ECOSYSTEM_LOJAS.md
  Componentes padrão das lojas: ver COMPONENTES_LOJA.md
  Índice memorias (retomada): docs/ECOSYSTEM_MEMORIA.md — fonte única jun/2026
  Retrô B2B / IA (art. 115): retro.caracore.com.br/articles/2026_12_25_article_115.html
  Retrô PDV Rust (art. 114): retro.caracore.com.br/articles/2026_12_20_article_114.html
  Memória Cursor da matriz: caracore-site/.cursor/rules/project-memory.mdc
  Portfólio: https://www.caracore.com.br/portfolio.html
  Mapa visual: https://www.caracore.com.br/ecosistema.html
  Validação matriz/lojas: VALIDACAO_LOJAS_MATRIZ.md

Alinhamento matriz e lojas
  Em cada portal da matriz: links "Ver loja" apontam para o subdomínio ou GitHub Pages oficial.
  Regra de nomenclatura: oficina = caracore-<produto>; loja = caracore-<produto>-releases; publicação via docs/.


---


Atualizado em 07/11/2026.
