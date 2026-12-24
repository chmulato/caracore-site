# Validação — lojas alinhadas com a matriz
> **Nota de 16/12/2026:** laudo datado, preservado como registro. A frente institucional nomeada "Área 51" saiu do catálogo da casa — não é produto, vitrine nem loja; as linhas que a nomeiam refletem a data do documento, não o estado de hoje.

Objetivo: Verificar alinhamento entre a **matriz institucional** (caracore.com.br) e as **lojas canónicas** (*.caracore.com.br). A matriz apresenta e encaminha; a loja é a fonte de vitrine, download e documentação comercial.

**Última actualização:** 2026-11-07 (Hub `v2.1.0-rc1.10`; Ink `v2.2.1`; demais secções desde 2026-10-31)  
**Referências:** ECOSYSTEM_LOJAS.md · ECOSYSTEM_CARA_CORE.md · COMPONENTES_LOJA.md · docs/FONTES_CANONICAS_MATRIZ_LOJAS.md · docs/SITE_MATRIZ.md


---


MODELO ACTUAL (desde 2026)

  Matriz (caracore-site)
    index.html (#engenharia-b2b) · portfolio.html (#decisoes-engenharia) · ecosistema.html
    CTAs → subdomínio da loja (nunca /delivery/ como destino principal)
    _redirects: /delivery/{produto}/* → loja

  Loja (caracore-*-releases)
    Fonte oficial de produto, download, wiki, feedback
    Identidade visual própria por produto (§1.0b FONTES_CANONICAS)

  Legado delivery/
    Stubs HTML mínimos (GitHub Pages) + _redirects (mapa)
    PDV Rust: redirect → pdv-rust.caracore.com.br

  Pós-deploy 2026-05-31
    52/52 rotas críticas /delivery/* OK em produção (smoke test)
    Portfólio: #pdv-coexistencia, #filosofia-bunker, releases activos
    pdv-rust.caracore.com.br: 200, sem SEED
    Lojas: footers com link portfolio.html#{produto} (2026-05-31)


---


CHECKLIST POR PRODUTO

Para cada linha: (M) matriz · (L) loja · OK / rever


## 1. CARACORE PDV DESKTOP (JAVA)

   (M) portfolio.html#caracore-pdv · ecosistema.html
   (L) caracore-pdv-releases → pdv.caracore.com.br · v4.0.0 lançada em 08/11/2026 (release publicada em 06/11/2026) + v3.2.12-free ("versão anterior · indicada para operar" no histórico, pacotes ainda disponíveis)
   Mensagem: Java é a aplicação web local (v4 pelo launcher no Edge; 3.2.12 pelo navegador); Rust é o piloto desktop
   Coexistência: #pdv-coexistencia no portfólio
   Status: OK — rever após cada release Java


## 2. CARACORE PDV (RUST + TAURI 2)

   (M) portfolio.html#caracore-pdv-rust · #pdv-coexistencia
   (L+R) caracore-rust-pdv-releases — Pages = pdv-rust.caracore.com.br · Releases = NSIS/MSI/ZIP (tag v0.1.4)
   Clone local: caracore-pdv-rust-releases
   Sem delivery/pdv-rust · sem SEED na loja Rust · não usar caracore-pdv-releases (Java)
   Status: OK — piloto Windows; CTAs matriz → GitHub Releases do repo Rust; loja e artefatos no mesmo repo


## 3. INK AGENDA

   (M) portfolio.html#caracore-ink-agenda
   (L) caracore-ink-releases → ink.caracore.com.br · v2.2.1 Windows e Linux (setup/ZIP + .deb) · um executável, três perfis (Tatuagem, Odontologia, Beleza), equipe com papéis e mensageria por WhatsApp ou Telegram · PWA não antes de 2028 em /pwa.html (roadmap; sem DMG)
   Status: OK — release 04/11/2026; loja (f65e149 + 0805fdc), wiki (0ffbc5d), Central (4d30e35) e matriz publicadas em 04/11/2026; conferência no ar após o Pages


## 4. CARA CORE HUB

   (M) portfolio.html#caracore-hub
   (L) caracore-hub-releases → hub.caracore.com.br · pré-release Windows v2.1.0-rc1.10 (ZIP portátil, unsigned, 07/11/2026)
   GA Windows 06/04/2027
   Status: OK — pré-release, não é GA


## 5. CIRCUITO FERRADURA

   (M) portfolio.html#circuito-python
   (L) caracore-circuito-releases → circuito.caracore.com.br
   Oficina: caracore-circuito
   Status: OK


## 6. REINO OIDC

   (M) portfolio.html#reino-oidc
   (L) caracore-oidc-releases → oidc.caracore.com.br · v2.0.2-free
   Oficina: caracore-oidc
   Status: OK


## 7. CARACORE SEED

   (M) portfolio.html#caracore-seed
   (L) caracore-seed-releases → seed.caracore.com.br
   Mensagem: ferramenta interna; app não disponível
   Status: OK


## 8. SUPORTE ÁREA 51

   (M) portfolio.html#area-51
   (L) repo renomeado: caracore-area51-releases → caracore-caracol-releases (vitrine do Caracol Lab)
   Loja area51.caracore.com.br: fora do ar
   Status: rever — loja pública fora do ar; vitrine movida para o Caracol Lab


## 9. MINERADOR 4.0 (ETE)

   (M) portfolio.html#minerador-ete · ecosistema.html
   (L) caracore-ete-releases → ete.caracore.com.br
   Oficina: caracore-ete
   Status: OK


## 10. RU SOBERANO (garagem)

    (M) portfolio.html#caracore-ru · ecosistema.html (Garagem)
    (L) caracore-ru-releases → ru.caracore.com.br
    Oficina: caracore-ru · lançamento previsto 18/06/2027
    Status: OK — matriz via portfólio (não delivery/ru)


## 11. CARACORE CSO (Frotas em produção)

    (M) portfolio.html#caracore-cso
    Aplicação: https://cso.caracore.com.br/
    Loja: caracore-cso-releases → courier.caracore.com.br
    Oficinas: caracore-cso-quarkus · caracore-cso-transportes
    Frotas em produção desde 06/10 (FRO 24/24). CSO Courier: no ar (jornada por QR + 1.0.2 de 23/12/2026). Amarelinha no celular (posse por etapas, sem GPS contínuo); integração às entregas com meta planejada em 08/11/2027
    Status: OK — CTAs da matriz apontam para a aplicação; a loja não substitui o SaaS


## 12. CARA CORE MKT / SALA

    (M) portfolio.html#caracore-mkt
    (L) caracore-mkt-releases → mkt.caracore.com.br
    Sala: tools.caracore.com.br/sala/
    Oficina: caracore-mkt · caracore-tools
    Vitrine gratuita. Não vendemos. CNAME → chmulato.github.io (restaurado 10/10/2026)
    Status: domínio de volta ao mapa em 10/10/2026

## 13. HELIANTO

    (M) portfolio.html#caracore-helianto
    (L) caracore-helianto-releases → helianto.caracore.com.br
    Oficina: caracore-helianto · GA 30/12/2029
    CNAME → chmulato.github.io (restaurado 10/10/2026)
    Status: domínio de volta ao mapa em 10/10/2026


---


CRITÉRIOS DE VALIDAÇÃO (aplicar em revisão periódica)

  Estrutura
    [ ] Loja tem páginas mínimas do molde (COMPONENTES_LOJA.md)
    [ ] Matriz tem bloco no portfólio com CTAs para a loja

  Mensagem
    [ ] Versão/release coerente entre portfólio (#portfolio-releases), ecossistema e loja
    [ ] PDV: coexistência Java/Rust só em #pdv-coexistencia (sem repetir em excesso)

  Links
    [ ] Nenhum CTA novo aponta para /delivery/{produto}/ como destino principal
    [ ] Breadcrumb / nav da loja referencia matriz (portfolio ou ecossistema) quando aplicável
    [ ] Redirects _redirects testados se URL legado mudou

  Discurso PDV
    [ ] Dois PDVs desktop; nenhum substitui o outro
    [ ] v3.2.x = Java · v0.1.x = Rust · evitar "PDV v3" sozinho


---


RESUMO

  Todos os produtos listados devem ter: resumo na matriz (portfólio/ecossistema) + vitrine na loja.
  Espelho interno: `mirror-delivery.html` nas lojas Ink e RU. MKT e Helianto voltaram ao mapa em 10/10/2026. Demais produtos — footer com portfolio.html#{produto}.

  Smoke test pós-alteração:
    home → portfólio → ecossistema → loja de um produto → voltar à matriz


---


Cara Core Informática — uso interno. CNPJ 23.969.028/0001-37
