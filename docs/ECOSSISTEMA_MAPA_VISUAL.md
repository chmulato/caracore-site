# Mapa visual do ecossistema — Cara Core Informática

Referência do **mapa em camadas** na matriz. **Implementado** em [ecosistema.html](../ecosistema.html) (`#mapa-visual`).

**Atualizado:** 2026-12-16

---

## 1. Onde está no site

| Local | Secção | Ficheiros |
|-------|--------|-----------|
| **Página dedicada (canónica)** | `#mapa-visual` | `ecosistema.html` · `assets/css/ecosistema.css` (`.eco-map*`) |
| Portfólio | Links por produto | `portfolio.html#{produto}` |
| Wiki | Visão expandida | wiki.caracore.com.br/ecosistema.html |

**Modelo de roteamento (2026):** matriz **apresenta e encaminha** → loja `*.caracore.com.br` é vitrine oficial. `/delivery/` = redirect legado apenas.

---

## 2. Camadas do mapa (`.eco-map`)

```text
              [ PDV 4 ]  [ CaraCore Hub ]  [ CSO Frotas ]  [ Ink Agenda ]
                  ─── Produtos Principais · caixa, encomendas, frota e agenda ───
     PDV Rust · CSO Transportes · Caracol Lab Escola e Aprendizado · Área 51  (complementos)
                    MKT gratuito · Seed piloto público
                    Helianto · Dez/2029  (Garagem — data futura)
```

| Camada | Classe CSS | Conteúdo |
|--------|------------|----------|
| Núcleo | `.eco-map-node--nucleo` | PDV 4, CaraCore Hub, CSO Frotas, Ink Agenda |
| Bunker | `.eco-map-core` | Faixa central: produtos principais |
| Complementos | `.eco-map-node--satelite` | PDV Rust, CSO Transportes, Caracol Lab Escola e Aprendizado, Área 51 |
| Gratuitos | `.eco-map-node--gratuito` | MKT, Seed |
| Garagem | `.eco-map-node--garagem` | Helianto (Dez/2029) |

Legenda: `.eco-map-legend` — Produtos principais (núcleo) · Complementos e frente educacional (Caracol Lab) · Gratuito / ferramentas base · Garagem / roadmap.

A frente educacional da casa é o guarda-chuva **Caracol Lab Escola e Aprendizado** (caracol.caracore.com.br); os antigos projetos educacionais avulsos não têm mais nó próprio na matriz.

Nós clicáveis apontam para `portfolio.html#{âncora}` ou URL da loja quando aplicável. O nó **Área 51** aponta para a âncora interna `portfolio.html#area-51`: a loja pública `area51.caracore.com.br` está fora do ar nesta data, e a linha dele saiu da tabela `#lojas-oficiais` (laudo P2 do Stress Validator, 16/12/2026).

---

## 3. Diagrama Mermaid (opcional / arquivo)

Existe um diagrama estático em:

`assets/images/portfolio/ecossistema-cara-core.mmd`

Pode ser incorporado no portfólio ou wiki se quiser **segunda representação** (Mermaid já usado em `#arquitetura` dentro de `ecosistema.html`). O mapa **interactivo em HTML** em `#mapa-visual` é a referência principal na matriz.

---

## 4. Tabela matriz ↔ loja

Na mesma página: secção `#lojas-oficiais` — uma linha por produto com subdomínio canónico.

Fonte viva de URLs: [ECOSYSTEM_LOJAS.md](ECOSYSTEM_LOJAS.md) · validação: [VALIDACAO_LOJAS_MATRIZ.md](VALIDACAO_LOJAS_MATRIZ.md).

---

## 5. Relação com posicionamento B2B

O mapa responde **“o que construímos?”** — produtos Bunker como prova de entrega.

A oferta comercial (**“contratar engenharia”**) fica na home (`#engenharia-b2b`) e nos cases (`portfolio.html#decisoes-engenharia`). O ecossistema liga-se a isso via hero, TOC, links finais e frase-guia no rodapé — ver [ECOSISTEMA.md](ECOSISTEMA.md).

---

## 6. Manutenção do mapa

Ao adicionar produto na Garagem ou Prateleira:

1. Novo nó em `.eco-map-row` (classe correcta por camada)
2. Entrada em `#lojas-oficiais` quando houver loja
3. Card em `#prateleira` ou `#garagem`
4. Actualizar `ECOSYSTEM_LOJAS.md`

Não duplicar vitrine longa na matriz — resumo + CTA para loja.
