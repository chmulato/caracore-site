# Mapa de Rotas
## Delivery (legado na matriz) → lojas (fonte oficial)

**Plano:** cada rota `/delivery/{produto}/...` na matriz deve corresponder ao destino na **loja** desse produto (`https://{produto}.caracore.com.br/...`); ver `docs/FONTES_CANONICAS_MATRIZ_LOJAS.md` §1.0. **Estado-alvo:** quando a pasta `delivery/` for removida do repo, este mapa define as **mesmas** rotas, implementadas **só** no hospedeiro (§1.0a).

**Onde editar conteúdo (Sala vs lojas):** `docs/FONTES_CANONICAS_MATRIZ_LOJAS.md`. Este ficheiro é o **mapeamento de URLs** legado na matriz → URL oficial na loja.

## Regras de mapeamento
- Rota base de produto: /delivery/{produto}/ -> https://{subdominio}/
- Download: /delivery/{produto}/download*.html -> https://{subdominio}/download.html
- Canal de feedback: /delivery/{produto}/canal-feedback.html -> https://{subdominio}/canal-feedback.html
- Licenca/termos: /delivery/{produto}/licenca-uso.html -> pagina equivalente no subdominio

## Mapa base por produto

| Produto | Rota legado base | Destino oficial | Status |
|---|---|---|---|
| PDV | /delivery/pdv/ | https://pdv.caracore.com.br/ | mapeado |
| PDV Rust | /delivery/pdv-rust/ | https://pdv-rust.caracore.com.br/ | mapeado (stub HTML + _redirects) |
| Hub | /delivery/hub/ | https://hub.caracore.com.br/ | mapeado |
| Circuito Ferradura | /delivery/circuito/ | https://circuito.caracore.com.br/ | mapeado |
| Reino OIDC | /delivery/oidc/ | https://oidc.caracore.com.br/ | mapeado |
| Seed | /delivery/seed/ | https://seed.caracore.com.br/ | mapeado |
| Rota aposentada | /delivery/area51/ | — (sem destino) | desativada 16/12/2026; stub serve aviso genérico, sem redirect |
| RU | /delivery/ru/ | https://ru.caracore.com.br/ | mapeado |
| CSO | /delivery/cso/ | https://cso.caracore.com.br/ | mapeado (aplicação) |
| Ink | /delivery/ink/ | https://ink.caracore.com.br/ | mapeado |
| ETE | /delivery/ete/ | https://ete.caracore.com.br/ | mapeado |
| MKT | /delivery/mkt/ | https://mkt.caracore.com.br/ | vitrine restaurada 10/10/2026; Sala: tools.caracore.com.br/sala/ |
| Helianto | /delivery/helianto/ | https://helianto.caracore.com.br/ | vitrine restaurada 10/10/2026; GA 30/12/2029 |

O destino oficial acima é a vitrine. Em 10/10/2026 o arquivo `_redirects` da matriz ainda envia `/delivery/mkt/` para a Sala e `/delivery/helianto/` para o portfólio. Esse apontamento legado fica para a camada da matriz.

**Exceção aposentada:** a frente que ocupava esta rota deixou de existir como produto e não tem loja no ar — o subdomínio antigo não resolve no DNS (NXDOMAIN, medido 16/12/2026). As rotas `/delivery/area51...` respondem o aviso estático local e não têm regra em `_redirects`; a identidade da frente segue no portfólio (`portfolio.html#area-51`) e na wiki local (`area51/wiki/`).

## Prioridade por impacto (baseline 2026-04-04)
Referencias fora de delivery para cada rota legado, usadas para ordenar a migracao.

| Produto | Referencias | Prioridade |
|---|---:|---|
| PDV | 14 | P0 |
| Hub | 8 | P0 |
| Ink | 8 | P0 |
| Seed | 7 | P1 |
| ETE | 6 | P1 |
| Reino OIDC | 5 | P1 |
| Circuito Ferradura | 4 | P2 |
| Area 51 | 1 | P3 |
| RU | 0 | P3 |
| CSO | 0 | P3 |
| MKT | 0 | P3 |

## Mapa de rotas criticas por produto

| Produto | Rota legado critica | Destino oficial |
|---|---|---|
| PDV | /delivery/pdv/ | https://pdv.caracore.com.br/ |
| PDV | /delivery/pdv/index.html | https://pdv.caracore.com.br/ |
| PDV | /delivery/pdv/download.html | https://pdv.caracore.com.br/download.html |
| PDV | /delivery/pdv/download-oficial.html | https://pdv.caracore.com.br/download.html |
| PDV Rust | /delivery/pdv-rust/ | https://pdv-rust.caracore.com.br/ |
| PDV Rust | /delivery/pdv-rust/index.html | https://pdv-rust.caracore.com.br/ |
| PDV Rust | /delivery/pdv-rust/download.html | https://pdv-rust.caracore.com.br/download.html |
| Hub | /delivery/hub/ | https://hub.caracore.com.br/ |
| Hub | /delivery/hub/index.html | https://hub.caracore.com.br/ |
| Hub | /delivery/hub/download.html | https://hub.caracore.com.br/download.html |
| Hub | /delivery/hub/canal-feedback.html | https://hub.caracore.com.br/canal-feedback.html |
| Ink | /delivery/ink/ | https://ink.caracore.com.br/ |
| Ink | /delivery/ink/index.html | https://ink.caracore.com.br/ |
| Ink | /delivery/ink/download.html | https://ink.caracore.com.br/download.html |
| Ink | /delivery/ink/canal-feedback.html | https://ink.caracore.com.br/canal-feedback.html |
| Seed | /delivery/seed/ | https://seed.caracore.com.br/ |
| Seed | /delivery/seed/index.html | https://seed.caracore.com.br/ |
| Seed | /delivery/seed/download.html | https://seed.caracore.com.br/download.html |
| Seed | /delivery/seed/canal-feedback.html | https://seed.caracore.com.br/canal-feedback.html |
| ETE | /delivery/ete/ | https://ete.caracore.com.br/ |
| ETE | /delivery/ete/index.html | https://ete.caracore.com.br/ |
| ETE | /delivery/ete/download.html | https://ete.caracore.com.br/download.html |
| ETE | /delivery/ete/download-oficial.html | https://ete.caracore.com.br/download.html |
| ETE | /delivery/ete/canal-feedback.html | https://ete.caracore.com.br/canal-feedback.html |
| ETE | /delivery/ete/licenca-uso.html | https://ete.caracore.com.br/licenca-uso.html |
| Reino OIDC | /delivery/oidc/ | https://oidc.caracore.com.br/ |
| Reino OIDC | /delivery/oidc/index.html | https://oidc.caracore.com.br/ |
| Reino OIDC | /delivery/oidc/download.html | https://oidc.caracore.com.br/download.html |
| Reino OIDC | /delivery/oidc/canal-feedback.html | https://oidc.caracore.com.br/canal-feedback.html |
| Reino OIDC | /delivery/oidc/licenca-uso.html | https://oidc.caracore.com.br/licenca-uso.html |
| Circuito Ferradura | /delivery/circuito/ | https://circuito.caracore.com.br/ |
| Circuito Ferradura | /delivery/circuito/index.html | https://circuito.caracore.com.br/ |
| Circuito Ferradura | /delivery/circuito/canal-feedback.html | https://circuito.caracore.com.br/canal-feedback.html |
| Circuito Ferradura | /delivery/circuito/licenca-uso.html | https://circuito.caracore.com.br/licenca-uso.html |
| Rota aposentada | /delivery/area51/ | aviso estático em `delivery/area51/index.html` (sem loja) |
| Rota aposentada | /delivery/area51/index.html | aviso estático em `delivery/area51/index.html` (sem loja) |
| Rota aposentada | /delivery/area51/download.html | aviso estático em `delivery/area51/download.html` (sem loja) |
| Rota aposentada | /delivery/area51/canal-feedback.html | aviso estático em `delivery/area51/canal-feedback.html` (sem loja) |
| Rota aposentada | /delivery/area51/licenca-uso.html | aviso estático em `delivery/area51/licenca-uso.html` (sem loja) |
| RU | /delivery/ru/ | https://ru.caracore.com.br/ |
| RU | /delivery/ru/index.html | https://ru.caracore.com.br/ |
| RU | /delivery/ru/canal-feedback.html | https://ru.caracore.com.br/canal-feedback.html |
| RU | /delivery/ru/email_pos_venda.html | https://ru.caracore.com.br/email_pos_venda.html |
| CSO | /delivery/cso/ | https://cso.caracore.com.br/ |
| CSO | /delivery/cso/index.html | https://cso.caracore.com.br/ |
| CSO | /delivery/cso/download.html | https://cso.caracore.com.br/ |
| CSO | /delivery/cso/canal-feedback.html | https://cso.caracore.com.br/ |
| MKT | /delivery/mkt/ | https://mkt.caracore.com.br/ |
| MKT | /delivery/mkt/index.html | https://mkt.caracore.com.br/ |
| MKT | /delivery/mkt/canal-feedback.html | https://mkt.caracore.com.br/canal-feedback.html |
| Helianto | /delivery/helianto/ | https://helianto.caracore.com.br/ |
| Helianto | /delivery/helianto/index.html | https://helianto.caracore.com.br/ |
| Helianto | /delivery/helianto/download.html | https://helianto.caracore.com.br/download.html |

## Entradas especiais para tratar no Ciclo 0
- /delivery/publications/
- /delivery/sala/ (legado — só redirect HTTP / CDN; pasta removida do repo)
- /delivery/assets/

## Decisao proposta para entradas especiais
- publications: manter na matriz (nao produto unico de subdominio); stubs em `delivery/publications/` apontam para `/publications/` e `/sala/` conforme o caso
- sala: acervo canónico em `https://tools.caracore.com.br/sala/`. Redirect `/delivery/sala/*` no `_redirects`.
- assets: migrar para raiz da matriz quando aplicável; histórico em `docs/archive/delivery-migracao/`

## Edge / hospedeiro (implementado no repo)

- **`_redirects`** (Netlify e compatíveis): na raiz do `caracore-site` — redirects 301 para `/delivery/{produto}/...` → lojas, `/delivery/pdv-rust/*` → pdv-rust, `/delivery/sala/*` → Sala canónica, etc. É o mapa declarado; o Pages não aplica o ficheiro.
- **GitHub Pages** (produção actual): stubs HTML mínimos em `delivery/{produto}/` (meta refresh + `location.replace`); ver `delivery/README.md`. Produto aposentado foge da regra: o stub serve aviso com `noindex`, sem redirect e sem ligação absoluta para a loja morta.
