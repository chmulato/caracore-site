# Delivery — compatibilidade de URL (GitHub Pages)

Stubs HTML mínimos para URLs legadas `/delivery/{produto}/...` na matriz.

- **Sem vitrine** — só redirect para a loja canónica (`*.caracore.com.br`). Exceção: a rota desativada `delivery/area51/` serve aviso estático genérico com `noindex`, sem redirect, sem nomear produto e sem ligação para loja morta.
- Mapa: `docs/MAPA_ROTAS_DELIVERY_SUBDOMINIOS.md`
- `_redirects` na raiz do repo: mapa declarado (o GitHub Pages serve os stubs).
