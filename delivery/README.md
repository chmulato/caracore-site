# Delivery — compatibilidade de URL (GitHub Pages)

Stubs HTML mínimos para URLs legadas `/delivery/{produto}/...` na matriz.

- **Sem vitrine** — só redirect para a loja canónica (`*.caracore.com.br`). Exceção: produto com loja aposentada (Área 51) serve aviso estático com `noindex`, sem redirect e sem ligação para a loja morta.
- Mapa: `docs/MAPA_ROTAS_DELIVERY_SUBDOMINIOS.md`
- `_redirects` na raiz do repo: mapa declarado (o GitHub Pages serve os stubs).
