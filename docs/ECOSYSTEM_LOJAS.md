# Ecossistema — lojas online (URLs canónicas)

**Matriz institucional (identidade Cara Core no domínio principal):**  
https://www.caracore.com.br/ · https://www.caracore.com.br/portfolio.html · https://www.caracore.com.br/ecosistema.html · https://tools.caracore.com.br/sala/  
Campanhas e CTAs devem reforçar este conjunto para a “cara” da empresa; **não** usar `https://www.caracore.com.br/delivery/...` como destino principal (legado mantido apenas por redirects — ver `docs/FONTES_CANONICAS_MATRIZ_LOJAS.md` §1.0a).

**Por loja:** cada subdomínio mantém a sua própria apresentação (texto, estrutura, estilo do produto). Alinhamento canónico = URL e repo oficiais — não copiar tudo para um único molde institucional (ver `docs/FONTES_CANONICAS_MATRIZ_LOJAS.md` §1.0b).

O site de cada produto **é** o produto na web (oferta, download, docs, feedback); não é anexo descartável.

**Verdade de produto (vitrine, download, manuais, feedback):** subdomínio oficial de cada loja.

  Produto                      Loja online (URL canónica)                              Observação
  ---------------------------- ------------------------------------------------------- ------------------------------------------
  CaraCore PDV Java (web local) https://pdv.caracore.com.br/                            Oferta principal: v4.0.0, lançada em 08/11/2026 para Windows 10/11 x64 (release publicada em 06/11/2026, duas chaves Ed25519); v3.2.12-free é a versão anterior, última da linha 3.2.x, com manutenção encerrada em 08/11/2026 e pacotes ainda disponíveis; PWA da vitrine
  CaraCore PDV                 https://pdv-rust.caracore.com.br/                       Loja própria (Pages do repo caracore-rust-pdv-releases)
  (download oficial Rust)      https://github.com/chmulato/caracore-rust-pdv-releases/releases   Mesmo repo da loja; tag v0.1.4. NÃO usar /latest de caracore-pdv-releases (Java)
  Cara Core Hub                https://hub.caracore.com.br/                            Encomendas; web 2.1 concluída na oficina; pré-release Windows v2.1.0-rc1.10 (ZIP portátil, unsigned); GA instalador Windows 06/04/2027
  Circuito Ferradura           https://circuito.caracore.com.br/
  Reino OIDC                   https://oidc.caracore.com.br/
  Minerador 4.0 ETE            https://ete.caracore.com.br/
  Cara Core Seed               https://seed.caracore.com.br/
  Caracol Lab Escola           https://caracol.caracore.com.br/                      Escola e aprendizado; vitrine da frente educacional (não é produto à venda).
  RU Soberano                  https://ru.caracore.com.br/
  CaraCore CSO                 https://courier.caracore.com.br/                      Loja única: CSO Courier no ar — jornada do motorista por QR e componente do computador 1.0.2 publicado em 23/12/2026 (só Windows) — e a integração da Amarelinha à gestão de entregas em desenvolvimento, com meta planejada em 08/11/2027 e condicionada aos gates INT; sem contratação antecipada. Frotas disponível em cso.caracore.com.br, sem GPS. Clone: D:\onedrive\dev\caracore-cso-releases.
  Ink Agenda                   https://ink.caracore.com.br/                 Desktop v2.3.0 (Latest, 24/12/2026) para Windows e Linux, unsigned, 3 perfis, equipe com papéis, agendamento por profissional e mensageria WhatsApp/Telegram · a v2.2.1 (04/11/2026) é a versão anterior · plano antigo: Desktop 2.3.0 em 06/04/2027 (5 dias/mês de nov/2026 a abril) · PWA pós-Hub, não antes de 2028 (/pwa.html); macOS sem instalador
  Cara Core MKT                https://mkt.caracore.com.br/                            Vitrine gratuita. Não vendemos. Sala: https://tools.caracore.com.br/sala/. CNAME → chmulato.github.io (restaurado 10/10/2026)
  Helianto Condominium         https://helianto.caracore.com.br/                       Oficina caracore-helianto. GA 30/12/2029. CNAME → chmulato.github.io (restaurado 10/10/2026)
  Wiki institucional           https://wiki.caracore.com.br/                           caracore-wiki (não é loja de produto)
  Artigos Retrô (editorial)   https://retro.caracore.com.br/                          caracore-retro (não é loja de produto)

PDV — duas lojas desktop
  pdv.caracore.com.br (Java) e pdv-rust.caracore.com.br (Rust) — vitrines canónicas; coexistência na comunicação.

Alinhamento de CTAs (matriz e loja)
  Loja: CTAs comerciais e de produto permanecem na loja.  
  Matriz: “Ver loja” aponta para o subdomínio ou GitHub Pages acima; narrativa institucional em portfolio e ecossistema.  
  Referência de validação: VALIDACAO_LOJAS_MATRIZ.md · ECOSYSTEM_CARA_CORE.md

Retomada de contexto (ler nesta ordem):
  1. docs/INICIAR_NOVA_TAREFA.md — ao iniciar nova tarefa
  2. docs/ECOSYSTEM_MEMORIA.md — visão e changelog

## 3. ECOSYSTEM_CARA_CORE.md — mapa de repos


Portfólio institucional: https://www.caracore.com.br/portfolio.html (nunca wiki.caracore.com.br/portfolio).

Atualizado em 24/12/2026 (Ink `v2.3.0` publicada em 24/12/2026, com a `v2.2.1` como anterior; Hub `v2.1.0-rc1.10`, PDV `v4.0.0` com `v3.2.12-free` como versão anterior). Política de fontes canónicas: docs/FONTES_CANONICAS_MATRIZ_LOJAS.md. DNS: MEMORIA_INFRAESTRUTURA_CARACORE.txt.
