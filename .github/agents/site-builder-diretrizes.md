# Diretriz Site Builder — tese, portfólio e regras de execução

**Origem:** decisão escrita do dono em 05/12/2026.
**Escopo:** matriz (`caracore-site`), Central de Downloads (`caracore-loja`) e vitrines do ecossistema, no que diz respeito a copy, CTA e promessa pública.
**Para quem:** IAs e agentes do ecossistema (PDV, Ink, Hub, CSO e demais frentes) que escrevam ou revisem texto de superfície.
**Por que este caminho:** `.github/` não é servido pelo GitHub Pages da matriz — medido em 05/12/2026: `https://caracore.com.br/.github/config/production.yml` e `/.github/workflows/site-validation.yml` respondem **404**, enquanto `/.gitignore` e `/.cursor/rules/project-memory.mdc` respondem **200**. Ou seja, diretório de ponto **não** é exclusão automática; o que fica fora do ar é especificamente `.github/`.

## Tese central (o que o site afirma)

- **Local-first / offline-first:** o software roda na máquina do cliente, com banco local, controle real dos dados, sem dependência obrigatória de nuvem nem aluguel abusivo. Estabilidade e longevidade são o argumento de venda.
- **Realismo de custo e cadência:** tíquete comercial de referência **R$ 79,90** (média das assinaturas publicadas). **Nunca** prometer suporte humano em tempo real nem hotfix imediato para ajuste de página ou texto. O modelo é **janela programada de release/manutenção (MR)**: o feedback coletado no período é agrupado e entregue com previsibilidade.
- **Átomo × bit:** comunicar valor operacional concreto (menos retrabalho, roda em máquina modesta, menos dependência de terceiros). O rótulo «feudalismo» **não** é termo técnico oficial da marca — traduzir independência tecnológica em benefício prático.
- **Tom:** direto, sóbrio, técnico na medida certa, pé no chão. Sem promessa milagrosa nem linguagem inflada de startup.

## Portfólio e marcos

| Produto | Como o dono nomeia | Estado medido (05/12/2026) |
|---|---|---|
| PDV | v4.0.0 lançada 08/11/2026 · v4.1.0 24/03/2027 (Mercado Pago/PIX) · v4.2.0 futura: performance extrema em máquina fraca | v4.0.0 e v4.1.0 conferem com a copy canônica. **`4.2.0`: 0 ocorrências** em `caracore-pdv-releases/docs/` — só interno, não publicar |
| Ink Agenda | Individual gratuito · Equipe publicada em 24/12/2026 a R$ 79,90 com suporte remunerado, equipes de até 10 pessoas | Individual grátis e Equipe (2.3.0 publicada em 24/12/2026) **R$ 79,90/mês por estabelecimento** conferem. **Teto de 10 pessoas: 0 ocorrências** na loja, e a copy publicada diz o contrário em espírito — «um único valor cobre a equipe», «sem cobrança por profissional ou cadeira» |
| Hub | Final 06/04/2027 · Hub Condomínio gratuito (local no condomínio) · Hub Clássico (PUDO) pago com ML/Shopee/Temu e suporte remunerado | GA 06/04/2027 e PUDO pago conferem. **«Hub Condomínio»: 0 ocorrências** em `caracore-hub-releases/docs/` — o produto condominial publicado chama-se **Helianto Condominium** (vitrine no ar, GA 30/12/2029, roda na VPS do condomínio, multi-tenant PostgreSQL). A loja do Hub também publica um degrau **Free (Starter)**, não só o pago |
| CSO Frota | já ativo / em produção online | confere (`cso.caracore.com.br` desde 06/10) |
| CSO Courier | **no ar em 23/12/2026**: componente do computador `1.0.2` publicado (só Windows) + jornada do motorista por QR; RC planejada para 30/12/2026; posse pelo celular na **Amarelinha**, integração às entregas com meta planejada em 08/11/2027 | medido em 05/12/2026: a oficina `caracore-cso-transportes` tinha **0** etiquetas (HEAD `90ca4a1`) e a loja apresentava «em desenvolvimento» com CTA de conversa — superado pela matriz e pela vitrine em 23/12/2026 |
| Utilitários / vitrines educativas | Gaspar, Gasparzinho, portais educativos = porta de entrada, prova técnica e base de feedback | confere com o posicionamento vigente (fora do núcleo de quatro produtos) |

*A coluna «medido» acima é o registro da auditoria de 05/12/2026. O que pode ou não virar copy
pública é a seção **«Classificação fechada pelo dono»**, e é ela que vale.*

## Classificação fechada pelo dono — 05/12/2026, item por item (o item 5 foi reaberto pelo dono em 23/12/2026)

| # | Assunto | Classificação vigente | O que a copy pública pode dizer |
|---|---|---|---|
| 1 | Banco local | **FECHADO** | **SQLite local** para PDV, Hub e Ink · **PostgreSQL na nuvem da Cara Core** para CSO Frotas. **H2 nunca** em texto público — é só ambiente de teste |
| 2 | PDV **v4.2.0** (performance em máquina fraca) | **Direção interna de roadmap** | Nada. Só entra na vitrine quando abrir branch/tag ou publicar a página oficial **depois** da v4.1.0 (24/03/2027) |
| 3 | Ink Equipe «até 10 pessoas» | **Referência interna de perfil típico** (estúdios, clínicas e salões pequenos/médios) — **não** é teto técnico de licença | Mantém o texto publicado da loja do Ink: «R$ 79,90/mês **por estabelecimento**… um único valor cobre a equipe», sem cobrança por profissional ou cadeira. O número **10** não entra como limite em página nenhuma |
| 4 | «Hub Condomínio» gratuito | **Não existe como promessa pública** | Vitrine fiel ao publicado hoje: Hub com **Free (Starter)** + **Pro pago** com webhooks/PUDO, GA **06/04/2027** · **Helianto Condominium** com GA **30/12/2029** e infraestrutura local do condomínio. Uma edição gratuita do Hub para portaria de condomínio em 2027 abre **pedido próprio com escopo fechado**, por decisão dele |
| 5 | CSO Courier | **No ar** — reaberto pelo dono em 23/12/2026; a classificação de 05/12/2026 dizia «Em desenvolvimento» com CTA de conversa | **CSO Courier** com a jornada do motorista no ar como PWA, somente online, e o componente do computador na **1.0.2** publicada em 23/12/2026 (só Windows). A **Amarelinha** registra a posse pelo celular por etapas, sem GPS contínuo; integrá-la às entregas é capacidade futura, com meta planejada em 08/11/2027, sem preço definido e sem contratação antecipada. **Nenhuma** menção a RC pública enquanto não existir tag/release oficial |

## Regras de execução

1. Copy e CTA alinhados ao modelo real do produto (gratuito × R$ 79,90, local × online, data de release × MR).
2. Não inventar datas, preços nem promessa de suporte 24/7 contra este documento.
3. Priorizar leveza e clareza, sobretudo no celular: caminho visível para baixar, testar ou entender o plano no computador.
4. Dúvida de escopo ou texto em arquivo crítico = perguntar antes de alterar.

## Regra de ouro do dono

**Nada sobe para HTML, JSON ou arte pública sem evidência medida no repositório ou decisão
explícita dele.** Esta cláusula manda acima de qualquer diretriz de tom ou de portfólio.

## Como isto convive com o contrato de promessas honestas

Os cinco itens classificados acima deixaram de ser «alegações não medidas» e passaram a
**classificação decidida**: três ficam travados fora da copy até haver artefato (v4.2.0, RC do
Transportes, edição gratuita condominial do Hub), um fica travado por ser retrato de cliente e não
limite de produto (o «até 10 pessoas» do Ink) e um foi resolvido por redação (SQLite/PostgreSQL,
sem H2). Qualquer mudança nessa classificação é pedido próprio do dono, com evidência.

## Onde isto vive e como se atualiza

- **Cópia versionada (este arquivo):** `caracore-site/.github/agents/site-builder-diretrizes.md` — lida por qualquer agente com acesso ao repositório, **não** publicada como página no domínio.
- **Espelho local de trabalho:** `.qoder/projects/D--onedrive-dev-caracore-site/memory/site-builder-diretrizes.md` (memória do projeto, fora da árvore versionada).
- **Estado das superfícies e evidências por produto:** `docs/ECOSYSTEM_MEMORIA.md` e o `AGENTS.md` desta matriz continuam sendo a fonte de estado; este documento fixa **critério de copy**, não cronograma.
- Alterar uma classificação aqui é mudança de política: exige pedido do dono. Ajuste de evidência (versão que saiu, etiqueta que passou a existir) se faz nesta tabela com data e medição, sem mexer na classificação.
