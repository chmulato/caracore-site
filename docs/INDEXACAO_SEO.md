# Indexação: host canônico, sitemaps e robots

Estado de **21/11/2026**. Complementa `GOOGLE_ANALYTICS.md`: ali está a medição, aqui está
como o Google descobre e escolhe a URL de cada página. Os sete sitemaps foram enviados no
Search Console em 09/11/2026 e o Google os processou com as contagens esperadas (§2). O que cada
página declara sobre si em JSON-LD está em §"Dados estruturados". A contagem vigente do blog
Retrô, medida no site ao vivo após a publicação do artigo 149, está na primeira seção abaixo.

## Retrô — 151 URLs desde 21/11/2026

O lote do artigo 149 foi publicado em 21/11/2026 no commit `3618764` de `caracore-retro`
(run de push `44951195298` verde nos dois jobs e GitHub Pages `built`). As contagens vigentes
do blog, conferidas no que está servindo:

| Item | Medido em 21/11/2026 | Onde se mede |
|---|---:|---|
| Entradas do `docs/sitemap.xml` | **151** — home, privacidade e 149 artigos | `retro.caracore.com.br/sitemap.xml` |
| Itens do `docs/feed.xml` | **149** | `retro.caracore.com.br/feed.xml` |
| Artigos catalogados | **149** (numeração 01–149 contínua; 32 em 2024, 33 em 2025, 51 em 2026, 33 em 2027) | `docs/index.html` |
| Validações do `tools/validate_site.py` | **945**, sem falha | local, no SHA publicado |
| JSON-LD (`tools/validate_social_metadata.py`) | 151 URLs · **149** `BlogPosting` · **151** `WebPage` | local, no SHA publicado |

As seções datadas de 19/11/2026 abaixo conservam **150 URLs / 148 artigos**: registram aquela
medição e não são o estado de hoje. Neste mesmo lote as três capas do artigo 148 passaram para
o nome com data (`2027_09_07_article_148_01.*`); os caminhos legados `article_148_01.png` e
`article_148_01_720.webp` respondem **404** e nenhum arquivo do repositório os referencia.

## Host canônico é o apex

`https://www.caracore.com.br/…` responde **301** para `https://caracore.com.br/…` (medido em
09/11/2026, na home e em página interna). Todo metadado que declara a URL de si mesmo passou a
citar o apex:

| Metadado | Onde |
|---|---|
| `rel="canonical"`, `og:url`, `og:image`, `twitter:image`, JSON-LD (`url`, `@id`, `logo`) | 21 páginas da matriz |
| JSON-LD (`@id`, `url`) | `download.html` e `index.html` da central |
| Redirecionamento e canonical dos espelhos | 2 páginas da wiki |
| `Sitemap:` no `robots.txt` | matriz (e os seis `robots.txt` novos) |

Motivo: canonical que aponta para uma URL que redireciona faz o buscador tratar a página como
duplicata de uma terceira URL e dividir os sinais entre as duas. Três páginas da matriz que
não tinham canonical ganharam o seu (`area51/wiki/`, `politica/politica-privacidade.html`,
`politica/termos-servico.html`). Os dois espelhos da wiki que redirecionam para a matriz
(`politica/politica-privacidade.html` e `portfolio.html`) deixaram de apontar para `www`.

## Regra do sitemap

Cada host tem o seu `sitemap.xml`, gerado a partir dos arquivos rastreados no git:

1. só entra URL **do próprio host** — entrada de outro domínio é ignorada pelo buscador (o
   `sitemap.xml` antigo da matriz listava wiki, blog pessoal e retrô);
2. fica fora página que redireciona (`meta refresh`), que tem `noindex` ou cujo canonical
   aponta para outro host;
3. `lastmod` é a data do último commit que tocou o arquivo — não a data da geração;
4. `changefreq` e `priority` existentes foram preservados; onde não havia, a raiz recebe
   `weekly`/`1.0`, o primeiro nível `monthly`/`0.9` e o resto `monthly`/`0.7`. O Google ignora
   os dois campos: eles ficam como documentação da intenção.

### Blogs Retrô e Personal — inventário e atualização de 19/11/2026

O inventário e o envio ao Search Console das sete superfícies abaixo continuam sendo o registro
de 09/11; os blogs têm sitemaps próprios e não fazem parte daqueles sete envios.

| Blog | Sitemap local | Entradas | Critério |
|---|---|---:|---|
| Retrô | `caracore-retro/docs/sitemap.xml` e `docs/robots.txt` | 150 | Home, privacidade e 148 artigos do índice; sem filtrar datas futuras |
| Personal | `caracore-personal/docs/sitemap.xml` e `docs/robots.txt` | 284 | Home, seis páginas editoriais e 277 artigos; quatro redirecionamentos e `articles.html` fora |

**Personal — conteúdo publicado em 19/11/2026:** 196 links “Sobre” passaram a apontar para a página do autor; quatro âncoras existentes foram preservadas. Os artigos sobre continuidade no balcão foram conectados entre os blogs, a série do PDV ganhou links entre capítulos e o RSS foi atualizado. Home, RSS e sitemap responderam HTTP 200; o RSS contém 277 artigos e o sitemap 284 URLs. O workflow de LinkedIn concluiu sem novos posts: os artigos selecionados já estavam no ledger. O artigo 130 e o RSS do Retrô não foram alterados por essa publicação.

As revisões dos artigos do Personal de 23/04 e 30/04 — separação entre estimativas de investimento, limites de IA local e custos, além do alinhamento do título e resumo da IA costurada — também foram publicadas em 19/11. A revisão do artigo 101 do Retrô é uma alteração separada e não fez parte desse deploy. Nenhuma dessas mudanças alterou as datas editoriais ou URLs dos artigos.

Nos dois mapas, `lastmod` foi omitido porque as datas de alteração efetiva não foram
comprovadas: a data editorial do artigo e a data de geração não demonstram uma alteração.
Também foram omitidos `changefreq` e `priority`, que o Google ignora. No Personal,
`ciclo-ativo.html` permanece fora porque não declara canonical próprio. Os mapas e suas
páginas são verificados localmente quanto a canonical, `noindex` e redirecionamento por
`meta refresh`; isso não comprova indexação. Os sitemaps dos blogs não foram enviados ao
Search Console.

#### Personal — alinhamento publicado do JSON-LD ao padrão de página

A auditoria do sitemap de 284 URLs encontrou 258 artigos com blocos JSON-LD repetidos:
255 conjuntos eram cópias idênticas e três continham descrições diferentes. Também havia
754 blocos e 754 metas `article:published_time` excedentes, além de seis páginas editoriais
sem dados estruturados. Canonicals, URLs do sitemap e o `Sitemap:` do `robots.txt` já estavam
corretos.

O alinhamento foi publicado em 19/11/2026 no commit `3a847a3`: cada URL indexável agora tem um
único grafo `schema.org` e um nó `WebPage` com `@id` `<canonical>#webpage`, URL canônica, título, meta
description e idioma da página. O grafo do blog usa `WebSite` e `Blog` na home, `BlogPosting`
nos 277 artigos e uma entidade `Person` na página “Sobre o Autor”; as referências usam IDs
estáveis e resolvidos. Nos três casos com descrições conflitantes, foi mantida a meta
description visível da própria página. O validador passou nas 284 URLs. O workflow do LinkedIn
(run `44611249599`) e o de saúde do site (`44611249753`) passaram sem novos posts; o Pages foi
reconstruído com sucesso no run `44611391102` após o bot atualizar o `lastBuildDate` do feed
(commit `3257f0e`). O sitemap publicado tem 284 URLs e o feed 277 artigos. O JSON-LD está no ar;
os sitemaps dos blogs ainda **não foram enviados ao Search Console**.

Como o Personal é um blog pessoal, `author` e `publisher` referenciam a entidade `Person`
da página “Sobre o Autor”, em vez de declarar a `Organization` usada nas páginas institucionais
e lojas. Essa diferença é intencional e evita atribuir a publicação a outra entidade.

#### Retrô — alinhamento publicado dos metadados sociais e JSON-LD

O sitemap contém 150 URLs: home, privacidade e 148 artigos, incluindo o artigo 148 de
07/09/2027. O gerador remove metadados e blocos JSON-LD anteriores antes de escrever um único
grafo coerente por página, preservando a imagem social válida. A home declara `WebSite`, `Blog`
e `WebPage`; cada artigo declara `BlogPosting` e `WebPage`, com IDs estáveis e referências
resolvidas à organização institucional.

O estado passou no validador das 150 URLs (148 `BlogPosting` e 150 `WebPage`), nas 939
verificações de integridade e nos testes dos arquivos ativos. Dois testes novos garantem que a
geração do artigo e da página de privacidade é idempotente, inclusive para entradas com CRLF;
o workflow de deploy executa esses testes antes da validação e da publicação. **As alterações
foram publicadas em 19/11/2026 no commit `7016f65`: o deploy (`44611247538`) e o build do Pages
(`44611247365`) passaram. No site ao vivo, o sitemap responde com 150 URLs; o artigo 148 responde
200, declara `datePublished` `2027-09-07` e sua imagem responde 200. Os dois jobs pós-deploy do
LinkedIn concluíram sem novas postagens.

#### Matriz institucional — alinhamento publicado de metadados e entidades

As 10 URLs do sitemap foram normalizadas para canonical único e metadados Open Graph/Twitter
com título, descrição e imagem consistentes. A home declara `Organization`, `WebSite` e
`WebPage`; `ecosistema.html` usa um único grafo. Desde 20/12/2026 a Rebeldia da Mecatrônica não é
destaque da matriz — vive dentro do guarda-chuva Caracol Lab —, então o nó `Book` saiu da home, do
`ecosistema.html` e das cópias alinhadas (`aligned/en/`, `aligned/it/`), e o teste passou a vedar o
retorno dessa entidade.

**Regra de 20/12/2026 (corte de casa):** o produto passou a ser da frente educacional, e a matriz
deixa de citar o título dele. Em `index.html`, `ecosistema.html`, `portfolio.html`, `planning.html`,
`assets/js/catalog-data.js`, `assets/css/natal-2026.css` e nas cópias alinhadas, onde havia o nome,
entra **«o livro da escola»** (em inglês *the school's book*, em italiano *il libro della scuola*) e,
onde havia o nome do app, entra **«o app de estudo»** (*study app* / *app di studio*). O guarda-chuva
passa a se escrever **Caracol Lab - Ensino e Aprendizagem** em todo o texto aberto. Os `href` para
`eng.caracore.com.br` continuam — a matriz aponta, não anuncia — e o `title` desses botões perdeu o
nome do produto. Ficam como registro datado, sem reescrita: esta seção, a linha do changelog em
`docs/ECOSYSTEM_MEMORIA.md` e a entrada do catálogo `docs/agentes_cc.txt:254`, que descreve o
repositório do livro e não a oferta da matriz.

O teste `scripts/tests/seo-structured-data.test.cjs` verifica as 10 URLs, os metadados,
canonicals, nós `WebPage` e referências; seus dois casos passaram. O workflow
`site-validation.yml` também executa `scripts/tests/cdn-assets.test.cjs`; os 10 casos combinados
passaram. A página `404.html` foi simplificada para preservar a resposta de erro sem JavaScript
ou folhas de estilo externas, mantendo navegação acessível e responsiva. A validação
institucional aprovou cinco etapas, sem links internos ausentes, erros de entrega ou problemas de
redirects. A publicação ocorreu em 19/11/2026 no commit `0e68d84`, junto com o commit documental
anterior `703ff3b`; o site validation (`44611247100`) e o Pages (`44611245808`) passaram. No ar,
as 10 URLs do sitemap e as páginas principais respondem 200; canonical e JSON-LD foram
verificados na home e em `ecosistema.html`.
Uma rota inexistente real responde HTTP 404 com a página personalizada, `noindex` e sem JavaScript
ou folha de estilo externa.

Ao atualizar o catálogo do Retrô, executar `python tools/validate_site.py --write-sitemap` e
`python tools/validate_site.py`; a validação existente recusa mapa desatualizado. No Personal,
executar `python update_sitemap.py` e `python update_sitemap.py --check`. Gerar o mapa do Retrô
não altera o RSS. Nenhum destes comandos publica conteúdo ou dispara redes sociais.

## Inventário

| Superfície | Arquivo publicado | URLs | Fora, por motivo |
|---|---|---|---|
| Matriz `caracore.com.br` | `sitemap.xml` (raiz do repo) | 10 | 40 stubs de `/delivery/`, 19 de `secure/`, 15 de `aligned/` (bloqueado no robots), 8 de `publications/`, 5 de `cv/` (noindex), 2 de `handbook/` (bloqueado), 1 de `folders/` (noindex), 1 `404.html` |
| Wiki `wiki.caracore.com.br` | `docs/sitemap.xml` | 51 | 12 redirecionamentos (espelhos de loja e trilhas) |
| Central `download.caracore.com.br` | `docs/sitemap.xml` | 4 | — |
| PDV `pdv.caracore.com.br` | `docs/sitemap.xml` | 24 | 32 stubs de wiki/release antiga |
| Hub `hub.caracore.com.br` | `docs/sitemap.xml` | 5 | 2 espelhos de wiki |
| Ink `ink.caracore.com.br` | `docs/sitemap.xml` | 15 | 2 espelhos de wiki |
| CSO `courier.caracore.com.br` | `docs/sitemap.xml` | 5 | 4 redirecionamentos (`download`, `feedback/`, espelhos de wiki) |

Total: **114 URLs**. Os `robots.txt` da wiki, da central e das quatro lojas são novos e só
declaram `Allow: /` mais a linha `Sitemap:`; o da matriz continua bloqueando `secure/`,
`wiki/`, `handbook/`, `folders/`, `aligned/`, `cv/`, `personal/`, `sala/`, `pdf/` e
`publications/`, com a exceção `Allow: /publications/livros/` para a listagem dos livros.

## Verificação de 09/11/2026

- Os sete arquivos são XML válido, sem URL duplicada e com todas as entradas resolvendo em
  **200 sem redirecionamento** no site publicado (114 de 114 conferidas por `curl`).
- Toda entrada corresponde a um arquivo rastreado no repositório daquele host.
- `scripts/tests/cdn-assets.test.cjs` passou a exigir o canonical e o `og:image` no apex.

## Dados estruturados

O JSON-LD diz ao Google o que a página **é** — empresa, produto, versão e preço — em vez de
deixar o buscador só interpretar o texto. Inventário em 09/11/2026: **as 114 URLs dos sete
sitemaps têm bloco**, somando 116 páginas e 117 blocos.

| Superfície | Com JSON-LD | Tipos declarados |
|---|---|---|
| Matriz | 10 de 101 (as 10 do sitemap; `aligned/` ficou sem JSON-LD na dobra de 20/12) | `Organization`, `WebPage`, `CollectionPage`, `ContactPage` |
| Central | 4 de 4 | `Organization` (com `@id` e `taxID`), `ItemList` de 14 produtos, `WebPage`, `CollectionPage` |
| Wiki | 51 de 63 (as outras 12 são redirect ou `noindex`) | `WebSite`, `WebPage`, `CollectionPage` |
| PDV | 24 de 56 | `SoftwareApplication`, `WebPage`, `CollectionPage`, `ContactPage` |
| Hub | 5 de 7 | `SoftwareApplication`, `WebPage`, `ContactPage` |
| Ink | 15 de 17 | `SoftwareApplication`, `WebPage`, `CollectionPage`, `ContactPage` |
| CSO | 5 de 9 | `SoftwareApplication`, `WebPage`, `ContactPage` |

Ficam sem bloco, de propósito, as páginas que não estão em sitemap nenhum: `/delivery/` (stubs),
`secure/`, `handbook/`, `cv/`, `personal/`, `sala/`, os livros com `noindex` e os redirects da
wiki. As duas homes de `aligned/` já tinham bloco e continuam bloqueadas no `robots.txt` — não
entram no índice, e ali o dado só serve se alguém abrir a página por fora do buscador.

### `SoftwareApplication` nas quatro lojas do núcleo

Aplicado em 09/11/2026 nas oito páginas do núcleo:

| Loja | Páginas | `softwareVersion` | `datePublished` | Ofertas |
|---|---|---|---|---|
| PDV | `index.html`, `download.html` | 4.0.0 | 2026-11-08 | Free 0 · Pro 79.90/mês |
| Hub | `index.html`, `download.html` | 2.1.0-rc1.10 | 2026-11-07 | Free (Starter) 0 · Pro 79.90/mês |
| Ink | `index.html`, `download.html` | 2.3.0 | 2026-12-24 | Assinatura 79.90/mês |
| CSO | `index.html`, `disponibilidade.html` | não declarada | não declarada | Grátis 0 · 5.00 · 10.00 · 49.00 por mês |

Cada bloco também declara `name`, `url` (a própria página), `description`,
`applicationCategory` `BusinessApplication`, `operatingSystem`, `inLanguage` e `publisher` (a
`Organization` da Cara Core). As ofertas cobradas por mês levam `priceSpecification`
`UnitPriceSpecification` com `billingDuration` `P1M`; a CSO acrescenta `browserRequirements`
porque a Frotas exige conexão e não tem fila offline.

Decisões que valem registro:

- **Sem `aggregateRating` nem `review`.** Nenhuma loja tem avaliação publicada, e nota inventada
  é justamente o dado que rende ação manual por dados estruturados. Sem nota o resultado
  enriquecido de aplicativo não aparece, mas o bloco continua válido e descreve o produto.
- **CSO sem versão e sem data.** A loja não publica número de versão nem data de lançamento da
  Frotas; o campo ficou fora em vez de preenchido por dedução.
- **CSO: markup na `disponibilidade.html`, não na `download.html`.** A `download.html` da CSO é um
  stub com `noindex` que redireciona para `disponibilidade.html`; dado estruturado ali não seria
  lido.
- **Preço e CTA copiados da própria página.** Cada `Offer.price` bate com o cartão visível, e cada
  `Offer.url` é o botão que aquela página usa no plano (checkout da CSO, WhatsApp do Hub,
  `canal-feedback.html` do PDV e do Ink). Dado estruturado que diverge do texto visível é
  violação de diretriz.
- **CSO Courier e a integração pelo celular não entram como oferta.** O Courier está no ar desde 23/12/2026
  (jornada por QR + componente 1.0.2), mas sem preço publicado; a Amarelinha integrada segue na fila, com meta planejada em 08/11/2027.

### Páginas secundárias do sitemap

Em 09/11/2026 as 49 páginas que estavam no sitemap sem bloco receberam um nó de página: **37
`WebPage`**, **6 `CollectionPage`** (portfólio, biblioteca de livros, mapa do ecossistema,
`area51/wiki` e as duas listas de versões) e **6 `ContactPage`** (os quatro `canal-feedback.html`,
`consultoria.html` e `suporte-local.html`). Com isso o sitemap passou a ter cobertura total.

Cada bloco declara `@id` `<canonical>#webpage`, `url` igual ao canonical da própria página, `name`
igual ao `<title>`, `description` copiada da meta description (omitida nas duas páginas que não
têm uma: `slides/apresentacao_tia_socia.html` e `tecnologia.html` do Ink), `inLanguage`,
`isPartOf` para `https://<host>/#website` e `publisher` com o `@id`
`https://caracore.com.br/#organization`. Nenhuma delas declara preço, versão ou data — essas
páginas não publicam isso, e preencher por dedução seria inventar.

### Validação

Um validador próprio, executado fora dos repositórios e ainda não versionado, varreu as 257
páginas HTML das sete superfícies e checou: `JSON.parse`, `@context` com schema.org, `@type`
presente, `@id` absoluto, `@id` repetido na mesma página e entre páginas, referência a `@id` que
não existe em nenhuma superfície, `@id#webpage` derivando do canonical, `url` do nó de página
igual ao canonical, campos de `SoftwareApplication` e `Offer` (preço numérico, moeda ISO 4217,
`billingDuration` ISO-8601), contagem de `ListItem` e presença de nota ou avaliação. Resultado:
**0 erros e 0 avisos**; os únicos informativos são as páginas bloqueadas e o `ecosistema.html`.

O script foi testado antes contra um repositório-semente com defeitos plantados — JSON inválido,
vírgula sobrando, `url` relativa, moeda `real`, preço `79,90`, `@id` repetido, `@id` fora do
canonical e página sem canonical — e acusou todos.

O teste institucional versionado `scripts/tests/seo-structured-data.test.cjs` cobre os
canonicals, metadados sociais, grafos JSON-LD e referências das URLs do sitemap. O validador
amplo das sete superfícies descrito acima continua sendo uma ferramenta local, fora dos
repositórios. O teste legado `cdn-assets.test.cjs` não substitui esse gate de SEO.

### Divergências encontradas, não corrigidas

- `artifacts/instalacao-macos.html` e `mirror-delivery.html` estão no sitemap do Ink e declaram
  `noindex` — o sitemap pede indexação e a página recusa. Hoje o Google descarta as duas; ou saem
  do sitemap, ou perdem o `noindex`.
- As duas homes de `aligned/` declaram JSON-LD e estão bloqueadas no `robots.txt`.

### Conferência depois da publicação

O Rich Results Test só valida por URL pública, então a prova final vem depois do deploy:

1. <https://search.google.com/test/rich-results> com `https://pdv.caracore.com.br/`,
   `https://hub.caracore.com.br/download.html` e `https://courier.caracore.com.br/` — os três
   devem acusar `SoftwareApplication` válido, sem campo obrigatório faltando.
2. Search Console → Inspeção de URL → **Testar URL ativa** → seção **Dados estruturados**: é o
   que o Google extraiu da página ao vivo, útil quando a dúvida é qual entidade ele escolheu.
3. "Nenhum resultado enriquecido detectado" com itens válidos é o esperado nas lojas sem nota —
   não é erro e não se resolve inventando avaliação.

## Passo a passo no Search Console (só o dono)

Só o dono entra no portal do Google. O resto — arquivos, URLs, canonical — já está publicado.

### 0. Pré-requisito

Os sete sitemaps estão no ar desde 09/11/2026, respondendo **200** e sem redirecionamento. Se
algum dia o envio falhar com "não foi possível buscar", confira antes no navegador:
`https://<host>/sitemap.xml` precisa abrir o XML, não uma página de erro.

### 1. Abrir a propriedade certa

1. Entre em <https://search.google.com/search-console> com a conta que já verifica o domínio.
2. No seletor do canto **superior esquerdo**, escolha `caracore.com.br` — aparece como
   `sc-domain:caracore.com.br`. É a **propriedade de domínio**, verificada por TXT no DNS.
3. Essa propriedade cobre **todos os subdomínios**. Não crie propriedade nova por host. Se na
   lista aparecer também uma de prefixo de URL (`https://www.caracore.com.br/`), ignore: ela é
   o resto da verificação antiga por meta tag e não enxerga wiki, central nem lojas.
4. Se a propriedade de domínio não estiver na lista: **Adicionar propriedade → Domínio**, digite
   `caracore.com.br`, copie o registro TXT que o Google mostrar, crie no DNS e volte para
   **Verificar**. A propagação costuma levar minutos, mas pode levar horas.

### 2. Enviar os sete sitemaps

1. No menu lateral, abra **Indexação → Sitemaps**.
2. No campo **Adicionar um novo sitemap**, cole a URL completa do host (ex.:
   `https://wiki.caracore.com.br/sitemap.xml`). Se o campo já exibir `caracore.com.br/` à
   esquerda, digite só `sitemap.xml` para a matriz e a URL completa para os subdomínios.
3. Clique em **Enviar**. Repita para os sete, um por vez.

| Host | Sitemap a enviar | URLs |
|---|---|---|
| Matriz | `https://caracore.com.br/sitemap.xml` | 10 |
| Wiki | `https://wiki.caracore.com.br/sitemap.xml` | 51 |
| Central | `https://download.caracore.com.br/sitemap.xml` | 4 |
| PDV | `https://pdv.caracore.com.br/sitemap.xml` | 24 |
| Hub | `https://hub.caracore.com.br/sitemap.xml` | 5 |
| Ink | `https://ink.caracore.com.br/sitemap.xml` | 15 |
| CSO | `https://courier.caracore.com.br/sitemap.xml` | 5 |

Não é preciso reenviar a cada deploy: o Google relê o mesmo endereço e usa o `lastmod` de cada
URL para decidir o que buscar de novo.

#### Resultado do envio de 09/11/2026

Os sete foram enviados na mesma sessão e, minutos depois, todos apareciam como **Processado**
com a contagem de páginas igual à do inventário local:

| Host | Enviado | Status | Páginas encontradas |
|---|---|---|---|
| Matriz | 09/11/2026 | Processado | 10 |
| Wiki | 09/11/2026 | Processado | 51 |
| Central | 09/11/2026 | Processado | 4 |
| PDV | 09/11/2026 | Processado | 24 |
| Hub | 09/11/2026 | Processado | 5 |
| Ink | 09/11/2026 | Processado | 15 |
| CSO | 09/11/2026 | Processado | 5 |

Soma 114, o mesmo total da verificação por `curl`. Três dos sete (matriz, PDV e Ink) exibiram
**"Não foi possível buscar"** na linha recém-criada e viraram **Processado** na leitura
seguinte — a primeira tentativa do Google corre antes de o resultado ser gravado, então esse
estado isolado nas primeiras horas não é falha: só vale a pena reenviar se persistir depois de
um dia.

### 3. Ler a coluna de status

| Status | O que significa | O que fazer |
|---|---|---|
| **Em processamento** | o Google ainda está lendo o arquivo | esperar; normal nas primeiras horas |
| **Processado** | arquivo lido; a contagem sai em "Páginas encontradas" | nada, é o estado final |
| **Não foi possível buscar** | a leitura não foi gravada | recarregar a página; se persistir mais de um dia, abrir a URL no navegador e clicar em **Enviar** de novo |
| **Sitemap com erros** | o arquivo foi lido e alguma URL foi recusada | abrir o detalhe; erro comum é URL que redireciona ou de outro host |
| **Tipo desconhecido** | formato não reconhecido | conferir se a URL é a do `.xml` e não a de uma pasta |

"Processado" costuma levar de minutos a algumas horas. Reenviar não acelera e não atrapalha.

### 4. Conferir a indexação de fato

1. **Indexação → Páginas**: acompanha quantas URLs do sitemap já estão em "Indexada". Isso leva
   dias e não depende de novo envio.
2. **Inspeção de URL** (barra superior, por URL): cole o endereço e veja se aparece
   "O URL está no Google" e **qual canonical o Google escolheu**. Use em três páginas de
   controle: `https://caracore.com.br/`, `https://caracore.com.br/ecosistema.html` e
   `https://pdv.caracore.com.br/download.html`.
3. **Solicitar indexação** acelera a primeira visita a uma página específica (cota de poucas
   por dia). Vale para a home e as páginas comerciais; não faz sentido para as 114.
4. **Inspeção de `https://www.caracore.com.br/`** deve devolver "Página com redirecionamento"
   para o apex — é o comportamento correto desde 09/11/2026.

### 5. Acompanhar a virada de www para o apex

- **Desempenho → filtro "Página"** passa a mostrar o apex; URLs `www` que ainda aparecerem são
  histórico e migram sozinhas em algumas semanas.
- **Indexação → Páginas** deve encolher a categoria "Página com redirecionamento" e crescer
  "Indexada" para o apex. Não mexa em nada enquanto isso: o canonical já declara a escolha.
- Se em 4 semanas o apex ainda não for o canônico escolhido em alguma página, o próximo passo é
  Inspeção de URL → **Testar URL ativa** e conferir o HTML que o Google recebe.

### 6. Erros conhecidos e a causa

- **"Não foi possível buscar" persistente**: GitHub Pages serve o último commit publicado; antes
  do build terminar o arquivo responde 404. Espere o build e reenvie.
- **"URL não permitida"**: o sitemap cita outro host. Era o defeito do sitemap antigo da matriz,
  que listava wiki, blog pessoal e retrô — entrada de outro domínio é ignorada.
- **Sitemap lido, poucas URLs descobertas**: é esperado — 91 das 101 páginas HTML da matriz
  ficam fora de propósito (stubs de `/delivery/`, `secure/`, `aligned/`, `cv/`, `handbook/`,
  livros com `noindex`). O motivo de cada exclusão está na tabela acima.

## Decisões abertas (fora deste ajuste)

- `/aligned/` continua bloqueado no `robots.txt`: 15 páginas trilíngues (EN/IT) fora do índice.
- A wiki não declara canonical próprio nas 51 páginas do sitemap nem JSON-LD em nenhuma delas
  (nem `Organization`, nem `WebSite` com `SearchAction`). É o maior bloco de conteúdo do domínio
  e hoje não diz ao buscador o que é.
- Os 40 stubs de `/delivery/` respondem 200 e redirecionam no cliente, em vez de 301 no servidor.
- Os livros (`publications/livros/*.html`) seguem com `noindex` deliberado; só a listagem é
  indexável.
- A home da matriz declara a `Organization` pelo `@id` canônico
  `https://caracore.com.br/#organization`, mas só com nome e URL: CNPJ e endereço estão definidos
  na central. As quatro lojas repetem a `Organization` inline (nome + URL) em vez de apontar
  para esse `@id`, o que impede o buscador de somar as declarações em uma entidade só.
- As lojas fora do núcleo (OIDC, Circuito, Seed, RU/BioReator, Helianto, ETE, MKT,
  Rust) continuam sem `robots.txt` e sem `sitemap.xml` próprios.

## Convenção de canonical, `og:url` e `lang` — unificada em 22/12/2026

Medida byte a byte nas sete superfícies publicadas (`caracore.com.br`, `circuito`,
`oidc`, `ru`, `ete`, `eng` e `download`). Nada daqui é presunção: cada número desta
seção sai de censo nos arquivos rastreados.

### Canonical e `og:url`

A URL canônica de uma página é a URL pública dela própria, absoluta e no mesmo host:

| Caso | Forma | Exemplo medido |
|---|---|---|
| raiz | `https://host/` | `https://caracore.com.br/` |
| diretório | `https://host/dir/` com barra no fim | `https://caracore.com.br/area51/wiki/` |
| arquivo | `https://host/caminho.html` | `https://caracore.com.br/ecosistema.html` |

Três regras que decorrem da tabela:

1. **a raiz nunca é `/index.html`**. Antes do lote, **5** das **7** superfícies já
   grafavam `/` no canonical da home; as **2** que grafavam `/index.html` foram
   unificadas nesta passada;
2. **`og:url` igual ao canonical** — os dois declaram o mesmo fato e não podem divergir;
3. **canonical só declara a si mesmo** — apontar para outro host é caso de stub, abaixo.

O que o lote trocou, com a contagem de ocorrências por arquivo:

| Arquivo | Ocorrências | O que mudou |
|---|---|---|
| `circuito/docs/index.html` | 2 | canonical e `og:url` |
| `circuito/docs/curso/index.html` | 3 | canonical, `og:url` e `url` do JSON-LD |
| `oidc/docs/index.html` | 1 | canonical |

Depois do lote as **7** homes canonicam `/`.

**Exceção declarada: stub de redirecionamento.** As **11** páginas `wiki/` das quatro
frentes (circuito 5, oidc 2, ru 2, ete 2) canonicam para o host da wiki de propósito —
o canonical aponta para o destino, não para o stub. Os **7** destinos distintos
respondem **404** com corpo de **9.379 B**, medidos em 22/12: `circuito/entregas.html`,
`circuito/faq.html`, `circuito/roteiro-pedagogico.html`, `projeto-minerador.html`,
`projeto-python.html`, `projeto-reino.html` e `projeto-ru.html`. Estão listadas em
«Decisões abertas» e não foram remanejadas aqui, porque trocar o destino é decisão de
política entre repositórios.

### `lang`

Forma da casa: `lang="pt-BR"`, com o BCP-47 respeitado (idioma minúsculo, país
maiúsculo). Censo da matriz rastreada (**101** HTML) depois do lote: **84** `pt-BR`,
**9** `en` e **8** `it`.

O que **não** é defeito e não foi tocado:

- `aligned/en/` (**7**) e `aligned/it/` (**7**) são traduções legítimas; o índice
  `aligned/index.html` também está em `en`;
- `cv/public/curriculo-en.html` e `cv/public/curriculo-it.html` são as traduções do
  currículo, e as outras **3** páginas de `cv/public/` estão em `pt-BR`;
- as **12** páginas `app/pages/*.html` do `caracore-book` (`eng`) **não têm tag
  `<html>`** — são fragmentos montados pelo app, não documentos. A árvore publicada é
  `docs/app/pages/`, com as mesmas **12**;
- `htmlcov/` (**150** páginas, todas `en`) é relatório de cobertura: `git ls-files
  htmlcov` devolve **0**, logo nunca é publicado;
- `node_modules/` não é rastreado (`.gitignore:64`) e nunca é publicado.

Corrigido nesta passada na matriz: **26** páginas com `lang="pt-br"` em minúsculo e
**2** do `handbook/` (`HANDBOOK.html` e `SERVICEGUIDE.html`) com `lang=""` e
`xml:lang=""`, ambas com conteúdo medido em português.

### `twitter:card`

O padrão já publicado pela casa é **uma tag só**, depois do bloco OG, com o valor
escolhido pela presença de imagem:

```html
<meta name="twitter:card" content="summary_large_image">
```

Medido em 22/12 nas sete superfícies: a tag existe **exatamente onde existe bloco OG**,
uma a uma — `download` **5**/5, `eng` **2** (das 15 páginas, 12 são os fragmentos
`app/pages/` sem `<html>` e `pwa-mecatronica/index.html` é `noindex` sem OG),
`circuito` **14**, `oidc` **1**, `ru` **20** e `ete` **25**.

O valor segue a imagem. `circuito` **14/14** páginas com OG têm `og:image` e recebem
`summary_large_image`; `oidc` **1/1** idem; `ru` **0/20** e `ete` **0/25** não têm
imagem nenhuma nas duas frentes e recebem `summary`, que sem imagem não renderiza.
`download` (5 páginas) e a vitrine do `eng` já publicavam o padrão antes do lote e
serviram de modelo.
