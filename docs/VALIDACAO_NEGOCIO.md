# Validação de negócio — ecossistema Cara Core
> **Nota de 16/12/2026:** laudo datado, preservado como registro. A frente institucional nomeada "Área 51" saiu do catálogo da casa — não é produto, vitrine nem loja; as linhas que a nomeiam refletem a data do documento, não o estado de hoje.

Objetivo: checklist de coerência comercial — produtos, preços, fluxos e discurso.
Uso interno. Atualizado: 2026-11-04 (secção Ink; restantes leituras anteriores).

Referências: ECOSYSTEM_LOJAS.md · VALIDACAO_LOJAS_MATRIZ.md · portfolio.html · docs/SITE_MATRIZ.md · DILEMA.md
Histórico detalhado (delivery/): docs/archive/sessoes-trabalho/VALIDACAO_NEGOCIO_HISTORICO.md


---


PREMISSA

- **Principais (09/11/2026):** PDV · CSO · Hub · Ink Agenda. **Fora do núcleo:** os demais da lista abaixo. Nenhum deles manda na fila de Agent, na headline nem no catálogo.
- Foco em **engenharia B2B boutique** + produtos Bunker como prova de entrega; capacidade limitada (sem braço de startup).
- Matriz = home B2B (`#engenharia-b2b`), portfólio (`#decisoes-engenharia`), ecossistema; loja = vitrine e download (*.caracore.com.br).
- Filosofia Bunker: desktop soberano, operação local, SQLite onde aplicável.
- Copy comercial: frase-guia B2B (ver DILEMA.md) — sem “PJ” na vitrine institucional.


---


PRODUTOS EM FOCO

  #  Produto                         Loja canónica              Release / preço
  -- ------------------------------- -------------------------- ---------------------------
  1  CaraCore PDV Java (web local)   pdv.caracore.com.br        v4.0.0 (08/11/2026) + v3.2.12-free (anterior) · Free/Premium
  2  CaraCore PDV                    pdv-rust + GitHub Releases   v0.1.4 · piloto · transparência loja
  3  chmulatoETE Minerador 4.0       ete.caracore.com.br        Free · Ouro 4.0 R$ 29,90
  4  Reino OIDC                      oidc.caracore.com.br        FREE · upgrade R$ 29,90
  5  Circuito Ferradura              circuito.caracore.com.br   FREE PF · escolas R$ 5/aluno/mês
  6  Cara Core Hub                   hub.caracore.com.br        B2B / sob consulta
  7  Suporte Área 51                 area51.caracore.com.br     serviço institucional
  8  Ink Agenda                      ink.caracore.com.br        v2.2.1 Windows e Linux · 3 perfis e equipe · PWA não antes de 2028
  9 CaraCore Seed                   seed.caracore.com.br       piloto local gratuito MIT em validação; sem instalador publicado

Garagem (portfólio + loja no ar):
 10  RU Soberano                       ru.caracore.com.br         lanç. 18/06/2027 · R$ 29,90
 11  CaraCore CSO                      cso.caracore.com.br        aplicação · Courier no ar · Amarelinha no celular

Vitrines restauradas em 10/10/2026 (CNAME → chmulato.github.io):
  - Cara Core MKT — mkt.caracore.com.br · Sala tools.caracore.com.br/sala/ · oficina caracore-mkt · gratuito, não vendemos
  - Helianto Condominium — helianto.caracore.com.br · oficina caracore-helianto · GA 30/12/2029


---


PDV — DUAS LINHAS DESKTOP (discurso fixo)

  Java (maduro)     Rust + Tauri 2 (piloto)
  pdv.*             pdv-rust.*
  v4.0.0 · 3.2.12-free     v0.1.4
  Win10/11 x64 (v4) · Win/Linux/macOS (3.2.12)   Windows · MSI pt-BR

  - Mesmo produto CaraCore PDV; stacks distintas; nenhuma substitui a outra.
  - Comparação única no portfólio: #pdv-coexistencia
  - Evitar: "PDV v3" sozinho, "substitui", "nova geração"


---


VALIDAÇÃO POR PRODUTO (resumo)


### 2.1 PDV Java

  Escopo          OK   localhost, SQLite, multi-plataforma
  Matriz          OK   portfolio#caracore-pdv, #pdv-coexistencia, #decisoes-engenharia (case coexistência)
  Loja            OK   pdv.caracore.com.br
  Preço           Atenção  Premium sem valor no portfólio (pode ser intencional)


### 2.2 PDV Rust

  Matriz          OK   portfolio#caracore-pdv-rust, #pdv-coexistencia
  Loja            OK   pdv-rust.caracore.com.br (sem SEED)
  Legado          OK   /delivery/pdv-rust → redirect


### 2.3 Minerador 4.0

  Matriz          OK   portfolio#minerador-ete
  Loja            OK   ete.caracore.com.br
  Ação            OK   Ouro 4.0 R$ 29,90 citado na loja; confirmar no portfólio se desejado


### 2.4 Reino OIDC

  Matriz          OK   portfolio#reino-oidc
  Loja            OK   oidc.caracore.com.br · EXE FREE + upgrade R$ 29,90


### 2.5 Circuito Ferradura

  Matriz          OK   portfolio#circuito-python
  Loja            OK   circuito.caracore.com.br · portal escolas


### 2.6 Hub

  Matriz          OK   portfolio#caracore-hub
  Loja            OK   hub.caracore.com.br · slides Tia Sócia


### 2.7 Área 51

  Matriz          OK   portfolio#area-51
  Loja            OK   area51.caracore.com.br


### 2.8 Seed

  Matriz: portfolio#caracore-seed apresenta piloto gratuito e distribuição fechada por convite; sem link de download público.
  Loja            OK   informa piloto Windows por convite; Linux aguarda build e smoke nativos.


### 2.9 Ink Agenda

  Matriz          OK   portfolio#caracore-ink-agenda · ecosistema#roadmap (Desktop Concluído · PWA não antes de 2028)
  Loja            OK   ink.caracore.com.br · download v2.2.1 para Windows e Linux · novidade pwa.html
  Copy 2.2.1      OK   wiki, Central e matriz publicadas em 04/11/2026 (0ffbc5d, 4d30e35, este commit); conferência no ar após o Pages


### 2.10 RU / CSO (garagem)

  Matriz          OK   portfolio + ecosistema (Garagem)
  Datas           OK   RU 18/06/2027 · Amarelinha integrada ao Courier com meta planejada em 08/11/2027
  CSO             OK   aplicação https://cso.caracore.com.br/


---


FLUXOS DO CLIENTE (smoke test)

  Portfólio → #decisoes-engenharia → index#engenharia-b2b (contratação B2B)
  Portfólio → loja do produto → download (ou feedback)
  Portfólio → #pdv-coexistencia → escolher Java ou Rust
  Ecossistema → link subdomínio
  URL legado /delivery/* → redirect para loja


---


CONSISTÊNCIA DE PREÇOS (onde visível)

  R$ 29,90 único: Minerador Ouro 4.0 · Reino upgrade · RU simulador
  R$ 5/aluno/mês: Circuito Ferradura (escolas)
  Free/Premium: PDV Java
  B2B / consulta: Hub · Área 51


---


AÇÕES RECOMENDADAS (prioridade)


## 1. Revisão periódica com VALIDACAO_LOJAS_MATRIZ.md antes de deploy matriz


## 2. Novos CTAs sempre → subdomínio da loja


## 3. Release nova → actualizar #portfolio-releases no portfólio


## 4. PDV Rust: manter valor comercial da stack na loja pdv-rust (não na matriz)


## 5. Premium PDV Java: decidir se divulga valor no portfólio ou mantém sob consulta



---


Cara Core Informática — CNPJ 23.969.028/0001-37
