# Google Analytics 4 no ecossistema Cara Core

Fonte única da medição de audiência. Estado de **09/11/2026**, com as cópias e as superfícies
re-medidas no `HEAD` de cada casa em **01/01/2027**.

## Decisão de arquitetura

**Uma propriedade, um stream.** O ID `G-MKFC9G3CL0` vale para todo `*.caracore.com.br`;
a separação entre matriz, wiki, central e lojas é feita pela dimensão `hostname`, e o
cruzamento entre subdomínios usa cookie em `.caracore.com.br` mais `linker`.
Alternativas descartadas em 09/11/2026: um stream por subdomínio (15 IDs para manter) e
uma propriedade por produto (perde o funil matriz → loja → download).

**Decisão de 01/01/2027 — o Caracol Lab entra.** A exclusão de `caracol.caracore.com.br` é
revogada: a vitrine e a wiki dos apps do Caracol Lab passam a reportar no mesmo stream
`G-MKFC9G3CL0`, separadas do núcleo só pela dimensão `hostname`. A exclusão de 09/11/2026 nunca
grafou o nome — a vitrine caía na cláusula «e afins» da lista *Fora da medição* — então este
parágrafo é a primeira vez que a casa aparece nomeada neste documento.

## Onde a tag está

**Cópias medidas, não um arquivo único.** Cada casa publica a própria cópia em
`assets/js/analytics.js` da raiz do site, e as cópias **não** são idênticas: o que a casa
mantém é a família. As do núcleo diferem entre si só no array `LINKER_DOMAINS` — 0 linha fora dele
muda em qualquer uma. Digestos do blob cru de cada `HEAD` (`git cat-file blob`), com bytes e linhas
LF, lidos em 01/01/2027:

| Casa | Caminho no repositório | SHA-256 | Bytes | LF |
|---|---|---|---|---|
| Matriz (`caracore-site`) | `assets/js/analytics.js` | `6db5dc6a87cfb82afeac8d53eed53093a3d6a61d4768059435741e52b5ae544b` | 10.000 | 324 |
| Caracol Lab (`caracore-caracol-releases`) | `docs/assets/js/analytics.js` | `6db5dc6a87cfb82afeac8d53eed53093a3d6a61d4768059435741e52b5ae544b` — igual ao da matriz | 10.000 | 324 |
| Central (`caracore-loja`) | `docs/assets/js/analytics.js` | `9dc93a667e980b725d58ac7bb1ae7ed78c5130d631809e717431baec9a4f81e8` | 10.091 | 327 |
| Wiki (`caracore-wiki`) | `docs/assets/js/analytics.js` | `9a8b5a54b0950d216ec1146122fba3f8fa5c3f30fe29d06689b929383d729ae5` | 9.887 | 320 |
| PDV, Ink e CSO (`caracore-{pdv,ink,cso}-releases`) e o back-end (`caracore-cso-quarkus`) | `docs/assets/js/analytics.js` e `src/main/resources/META-INF/resources/js/analytics.js` | `a3b40799b746b40db1ed2228ecd156265eb7a9e2ae3773941e451392772dc909` | 10.030 | 325 |
| Hub (`caracore-hub-releases`) | `docs/assets/js/analytics.js` | `6df63aeeab02d476dfac0739ff8c9a489829cefae10e6b5c3dfa005fc6f9d22f` | 10.033 | 325 |
| Blog pessoal (`caracore-personal`) | `docs/articles/assets/js/analytics.js` | `6e10b031fa5b7f401693311c72e3849432c10813dfd45611f23344139cda095e` | 8.409 | 260 |
| Legado na matriz (`caracore-site`) | `js/analytics.js` | `bfddd33942e39903899def421ecf7bbbb004a62610b1f0fbc199f2f713561358` | 2.407 | 81 |

Diferenças medidas contra a cópia da matriz, todas dentro de `LINKER_DOMAINS`: a Central soma
`gaspar`, `caracol` e `area51` (+3); a Wiki retira `oidc`, `circuito`, `ete` e `ru` (−4); PDV, Ink,
CSO e o back-end do CSO somam `area51` (+1); o Hub troca `courier` por `cso-transp` e soma
`area51`. O `caracol.caracore.com.br` já estava listado na Central antes de a vitrine entrar na
medição. Fora do núcleo, a cópia do blog pessoal é outro arquivo: 178 linhas diferem, 147 delas
fora do array.

O checksum `5539dfbb4c40be7686e67787409cf7f7fb6d5f18417f4d790474144185155f30` que este documento
grafava como «referência» é o blob do commit `cee9e79` (09/11/2026, 9.229 B): já não é a cópia de
nenhuma superfície. A régua que o rastreou percorreu os 4 blobs da história do caminho na matriz e
achou 1 — o próprio `cee9e79` — com controle positivo no blob atual `6db5dc6a…`. O `js/analytics.js`
da matriz é outro arquivo (2.407 B, 81 linhas) herdado da fase de aplicação: nenhuma página o
referencia.

| Superfície | Host | Páginas com a tag |
|---|---|---|
| Matriz | `caracore.com.br` / `www` | 13 (raiz e `publications/livros/`) + 14 em `aligned/` |
| Wiki | `wiki.caracore.com.br` | 53 de 53 |
| Central de Downloads | `download.caracore.com.br` | 5 de 5 |
| PDV | `pdv.caracore.com.br` | 56 de 56 |
| Hub | `hub.caracore.com.br` | 7 de 7 |
| Ink | `ink.caracore.com.br` | 17 de 17 |
| CSO | `courier.caracore.com.br` | 9 de 9 |
| Caracol Lab | `caracol.caracore.com.br` | 20 de 20 (10 da vitrine + 10 da wiki dos apps) |

Leituras de 01/01/2027 sobre os `.html` rastreados de cada casa, descontados os fragmentos de
`assets/inc/`, pela régua `<script … src="…analytics.js">`. Duas linhas mudaram contra 09/11/2026:
a Wiki tinha 63 e a Central, 4. A matriz fecha em 27 páginas (13 + 14), como grafava a leitura
antiga.

Todas as páginas carregam `<script defer src="/assets/js/analytics.js"></script>` antes de
`</body>` (na matriz, com caminho relativo `assets/js/analytics.js`; no Caracol Lab, na linha
imediatamente acima do `</body>` das 20 páginas, com indentação própria de cada uma).

**Fora da medição, de propósito:** `secure/` (área autenticada, bloqueada no `robots.txt`), as
lojas fora do núcleo (OIDC, Circuito, Seed, RU, Helianto, ETE e MKT) e `404.html`
(o teste `404 remains an error page without automatic navigation or heavy resources` exige página
sem `<script>`; e `aligned/index.html`, que é só o seletor de idioma que redireciona em 2 s).
O Caracol Lab estava coberto pelo «e afins» dessa lista e saiu dela em 01/01/2027; a cláusula
deixa de ser usada para não esconder casa nenhuma.

## Como a tag funciona

1. **Consent Mode v2.** Antes de qualquer comando, publica `consent default` com
   `analytics_storage`, `ad_storage`, `ad_user_data` e `ad_personalization` negados.
2. **Sem aceite, sem download.** O `gtag.js` só é baixado depois de `analytics_storage`
   concedido; interação e ociosidade apenas antecipam a carga quando o aceite já existe.
   Quem recusa não gera cookie nem requisição ao Google.
3. **Carga adiada.** A tag não compete com o LCP: o `dataLayer` enfileira e o script entra
   após interação ou ~3 s de ociosidade.
4. **Banner.** Páginas com `#lgpd-banner` usam o banner próprio (`assets/js/lgpd.js`, que
   agora só delega para `CaraCoreAnalytics.grant()`/`deny()`); as demais recebem um banner
   injetado com o mesmo texto e as mesmas cores do site. O Caracol Lab não tem `#lgpd-banner`
   em nenhuma das 20 páginas: todas recebem o injetado (`#cc-consent`), que traz o próprio
   `<style>` e os dois botões com alvo de toque de 44 px.
5. **Cookies.** `cookie_domain: '.caracore.com.br'`, padrão do GA4 no restante. Recusar
   apaga `_ga`, `_gid` e `_gat` do domínio e do host.
6. **Evento-chave `contato`.** Clique em `wa.me`, `t.me`, `mailto:` ou `tel:` envia
   `contato` com `metodo` (`whatsapp`, `email`, `telefone`), `link_url` e `link_text`.
   Download de arquivo e clique externo continuam vindo da medição aprimorada.
7. **CSP.** As páginas da matriz liberam `https://*.google-analytics.com`,
   `https://*.analytics.google.com` e `https://www.googletagmanager.com` em `connect-src`.
   Antes disso o `region1.google-analytics.com` era bloqueado e parte dos hits se perdia. Na
   vitrine do Caracol Lab só `docs/index.html` tem CSP em `<meta>`: em 01/01/2027 entraram
   `https://www.googletagmanager.com` em `script-src` e `connect-src`,
   `https://*.google-analytics.com` e `https://*.analytics.google.com` em `connect-src`, e
   `https://*.google-analytics.com` em `img-src`; as outras 19 páginas não publicam CSP, então
   nada ali é bloqueado. Medido no Chrome real: 0 violações de CSP e 0 erros de console.
8. **Service worker.** O único `sw.js` da vitrine do Caracol Lab é o do widget do Gasparzinho
   (`gasparzinho-v1`): devolve cedo para requisição de outra origem e só intercepta GET dos 3
   caminhos da lista de precache. 0 ocorrência de «google» no arquivo, então nenhuma URL do GA
   entra no cache — o serviço segue intocado.

## O que só o dono faz (portal)

GA4 → Administrador:

1. **Fluxos de dados → stream do `caracore.com.br` → Configurar seus domínios**: incluir
   todos os subdomínios acima, com `caracol.caracore.com.br` desde 01/01/2027 (mede o cruzamento
   matriz → loja → vitrine do Caracol Lab).
2. **Coleta de dados → Medição aprimorada**: manter ativa (page view, rolagem, clique
   externo, download de arquivo, interação com formulário).
3. **Exibição de dados → Retenção**: 14 meses (máximo do plano gratuito).
4. **Vínculos de produto → Search Console**: vincular a propriedade de domínio
   `caracore.com.br` para habilitar os relatórios de Consulta e o canal orgânico.
5. **Eventos → Eventos principais**: marcar `contato` e `file_download` como conversões.
6. **Definições personalizadas**: registrar `metodo` (escopo de evento) para relatar canal
   de contato.
7. **Filtros de dados → Tráfego interno**: definir a regra por IP (casa, escritório e as
   máquinas usadas em verificação) e marcar como `traffic_type`.
8. **Configurações da propriedade**: fuso `America/Sao_Paulo`, moeda `BRL`.
9. **Anotações**: registrar 06/11/2026 (release pública da PDV v4.0.0) e 08/11/2026 (GA).

Search Console:

1. A **propriedade de domínio** `caracore.com.br` está verificada por registro TXT e cobre
   todos os subdomínios; a meta tag de verificação continua só na home (`index.html`).
2. Os **sete sitemaps** (matriz, wiki, central, PDV, Hub, Ink e CSO) foram enviados em
   09/11/2026 e processados pelo Google com 114 páginas no total. Regras, inventário e lista de
   URLs em `INDEXACAO_SEO.md`.

## Leitura do insight de 06/11/2026

O "total de usuários em 1 dia" deu 81 contra a faixa prevista de 16–61 no mesmo dia em que a
PDV v4.0.0 teve a release pública. O pico tem duas origens conhecidas — lançamento mais
acesso de verificação às páginas publicadas — e nenhuma delas era separável antes deste
ajuste, porque não havia filtro de tráfego interno. Depois do item 7 da lista do portal,
picos passam a ter causa atribuível.

## Pendências conhecidas

- Vitrines fora do núcleo sem tag: as 8 lojas `*-releases` que não entraram (circuito, ETE,
  Helianto, MKT, OIDC, PDV Rust, RU e Seed) mais a loja do Gaspar (`caracore-mascote`). Medido em
  01/01/2027: 27 repositórios da bancada têm HTML rastreado e nenhuma cópia do `analytics.js` — a
  leitura de 09/11/2026 grafava 10.
- Blog pessoal (`caracore-personal`) com arquivo próprio de 8.409 B (260 linhas LF), que ainda
  carrega o `gtag.js` sem consultar o consentimento. É o único caso medido em que a diferença não
  se limita ao `LINKER_DOMAINS`.
- Lojas fora do núcleo sem `robots.txt` e sem `sitemap.xml` próprios; o núcleo (matriz, wiki,
  central e quatro lojas) está coberto — ver `INDEXACAO_SEO.md`.
- `assets/js/analytics.js` é copiado por repositório e as cópias divergem: a tabela de digestos
  desta página é a fonte. Propagar uma alteração é reaplicar o corpo, revisar o `LINKER_DOMAINS`
  de cada casa e reler os digestos depois — não conferir «o checksum».
- Entrada do Caracol Lab na medição (01/01/2027): a perna do *zero beacon* sem aceite foi provada
  fora do repositório, no Chrome real com o nome `caracol.caracore.com.br` resolvido para
  `127.0.0.1` e a árvore `docs/` servida local — 0 pedidos ao Google e 0 cookies sem aceite e na
  recusa; 2 pedidos (`gtag.js` e `g/collect`) e os cookies `_ga` e `_ga_MKFC9G3CL0` só depois do
  aceite, na vitrine e na wiki dos apps. O instrumento não é ativo versionado: o Site Validator
  tem de reexecutar a régua antes de dar a entrada por fechada.
- Dívida anterior a este ajuste: `scripts/tests/cdn-assets.test.cjs` reprova dois casos
  (`404 remains an error page…` e `local preview…`) porque `404.html` carrega seis
  folhas de estilo e o bundle do Bootstrap desde antes — o teste exige uma página de erro sem
  recursos externos. Não é consequência da tag: o arquivo está igual ao `HEAD`.
