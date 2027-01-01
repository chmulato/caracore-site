# Google Analytics 4 no ecossistema Cara Core

Fonte única da medição de audiência. Estado de **09/11/2026**, com as cópias e as superfícies
re-medidas no `HEAD` de cada casa em **01/01/2027**.

## Decisão de arquitetura

**Uma propriedade, um stream.** O ID `G-MKFC9G3CL0` vale para todo `*.caracore.com.br`;
a separação entre matriz, wiki, central e lojas é feita pela dimensão `hostname`, e o
cruzamento entre subdomínios usa cookie em `.caracore.com.br` mais `linker`.
Alternativas descartadas em 09/11/2026: um stream por subdomínio (15 IDs para manter) e
uma propriedade por produto (perde o funil matriz → loja → download).

**Decisão de 01/01/2027 — a medição sai do núcleo.** A exclusão de 09/11/2026 é revogada: Caracol
Lab, Reino OIDC, Circuito Ferradura (com o `/curso/`), ETE e a vitrine da Eng/Mecatrônica passam a
reportar no mesmo stream `G-MKFC9G3CL0`, separadas do núcleo só pela dimensão `hostname`. A
exclusão antiga nunca grafou nome — essas lojas caíam na cláusula «e afins» da lista *Fora da
medição* — então esta é a primeira vez que cada uma aparece nomeada neste documento.

Ficam fora, medida a 01/01/2027: Seed, RU, Helianto, MKT, PDV Rust e a loja do Gaspar
(`caracore-mascote`), mais 23 repositórios da bancada que têm HTML rastreado e nenhuma cópia do
`analytics.js` (a leitura anterior grafava 27). O **Guru não entrou porque não tem superfície**:
0 menção em `*.md` e `*.html` rastreados da matriz, com controle na mesma régua achando `oidc` em
65 arquivos; 0 pastas na bancada, controle `oidc` com 2; 0 dos 97 repositórios do remoto, controle
`oidc` com 1; e `Status: 3` (NXDOMAIN) no DoH do Cloudflare com o SOA da zona — `e.sec.dns.br`, as
autoridades do Registro.br — na `Authority`, enquanto `oidc.caracore.com.br` fecha a cadeia CNAME
até `chmulato.github.io` com 4 registros A. A segunda perna, o DoH do Google, devolveu HTTP 400 nas
duas sondas de hoje: essa perna é *não medida*, não é prova. Se houver um Guru, falta o dono dizer
qual superfície é.

## Onde a tag está

**Cópias medidas, não um arquivo único.** Cada casa publica a própria cópia em
`assets/js/analytics.js` da raiz do site, e a casa não garante que elas sejam iguais — garante a
família, e quem diz se uma cópia mudou é o digesto, não a intenção. As do núcleo diferem entre si só
no array `LINKER_DOMAINS` (0 linha fora dele muda em qualquer uma); as oito que entraram em
01/01/2027 são byte por byte o blob da matriz, e isso está na tabela como digesto igual, não como
afirmação. Digestos do blob cru de cada `HEAD` (`git cat-file blob`), com bytes e linhas LF, lidos em
01/01/2027:

| Casa | Caminho no repositório | SHA-256 | Bytes | LF |
|---|---|---|---|---|
| Matriz (`caracore-site`) | `assets/js/analytics.js` | `6db5dc6a87cfb82afeac8d53eed53093a3d6a61d4768059435741e52b5ae544b` | 10.000 | 324 |
| Caracol Lab (`caracore-caracol-releases`) | `docs/assets/js/analytics.js` | `6db5dc6a87cfb82afeac8d53eed53093a3d6a61d4768059435741e52b5ae544b` — igual ao da matriz | 10.000 | 324 |
| Reino OIDC (`caracore-oidc-releases`) | `docs/assets/js/analytics.js` | `6db5dc6a87cfb82afeac8d53eed53093a3d6a61d4768059435741e52b5ae544b` — igual ao da matriz | 10.000 | 324 |
| Circuito Ferradura (`caracore-circuito-releases`) | `docs/assets/js/analytics.js` | `6db5dc6a87cfb82afeac8d53eed53093a3d6a61d4768059435741e52b5ae544b` — igual ao da matriz | 10.000 | 324 |
| ETE (`caracore-ete-releases`) | `docs/assets/js/analytics.js` | `6db5dc6a87cfb82afeac8d53eed53093a3d6a61d4768059435741e52b5ae544b` — igual ao da matriz | 10.000 | 324 |
| Eng / Mecatrônica (`caracore-eng-mecatronica`) | `docs/assets/js/analytics.js`, `docs/app/assets/js/analytics.js`, `app/assets/js/analytics.js`, `docs/pwa-mecatronica/js/analytics.js`, `pwa-mecatronica/js/analytics.js` | `6db5dc6a87cfb82afeac8d53eed53093a3d6a61d4768059435741e52b5ae544b` — as cinco cópias iguais ao da matriz | 10.000 | 324 |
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

**As cinco casas que entraram em 01/01/2027 levaram a cópia da matriz sem mexer no array.** Recontado
caminho por caminho, as oito cópias novas (OIDC, Circuito, ETE e as cinco da Eng) têm os mesmos 18
domínios de `LINKER_DOMAINS` da matriz, e nenhum deles foi editado. Duas casas ficaram de fora dessa
lista por construção antiga, não por descuido deste lote: `eng.caracore.com.br` e
`caracol.caracore.com.br` não aparecem em `LINKER_DOMAINS` de núcleo nenhum — a matriz lista 18 e a
Central, 21 (soma `gaspar`, `caracol` e `area51`). O que isso deixa de configurar é só o `linker`
matriz ↔ essas duas casas; a separação por `hostname` e o cookie em `.caracore.com.br` seguem
valendo, então a medição não depende disso.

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
| Reino OIDC | `oidc.caracore.com.br` | 25 de 25 (23 da vitrine + 2 da wiki) |
| Circuito Ferradura | `circuito.caracore.com.br` | 23 de 23 (11 do `/curso/`, 6 da vitrine, 5 da wiki, 1 do `artifacts/`) |
| ETE | `ete.caracore.com.br` | 27 de 28 — falta `minerador40/index.html`, exceção nomeada abaixo |
| Eng / Mecatrônica | `eng.caracore.com.br` | 3 páginas únicas em 5 arquivos (livro, app e cerca; os outros 24 `.html` são fragmentos) |

Leituras de 01/01/2027 sobre os `.html` rastreados de cada casa, descontados os fragmentos de
`assets/inc/`, pela régua `<script … src="…analytics.js">`. Duas linhas do núcleo se moveram contra
09/11/2026 — a Wiki tinha 63 e a Central, 4 — e a matriz fecha em 27 páginas (13 + 14), como grafava
a leitura antiga. As quatro linhas novas vêm da decisão deste lote.

Na Eng a régua conta páginas únicas, não arquivos: a casa tem duas árvores espelhadas
(`app/` × `docs/app/` e `pwa-mecatronica/` × `docs/pwa-mecatronica/`) sob guarda de byte igual, então
o livro tem 1 arquivo, o app e a cerca têm 2 cada. Os outros 24 `.html` rastreados são páginas de
capítulo que o `app.js` injeta na casca — 0 ocorrência de `</body>` em cada um, e por isso 0 tag
própria: a tag única é a da casca.

Registro da entrada, um commit local por casa, nenhum empurrado: `caracore-oidc-releases` em
`6e4b850`, `caracore-circuito-releases` em `559faee` mais `ec82d5b` (a casca do curso),
`caracore-ete-releases` em `ddc5abf` e `caracore-eng-mecatronica` em `c7c29c1`. O Pages das quatro
publica no `legacy` a partir do `docs/` do `master`, então push é deploy — e nada aqui foi publicado
até o dono autorizar.

Todas as páginas carregam `<script defer src="…analytics.js"></script>` na linha imediatamente acima
do `</body>`, com a indentação de cada uma e o caminho relativo da própria pasta —
`assets/js/analytics.js` na raiz, `../assets/js/analytics.js` nas subpastas (o `/curso/` do Circuito,
as wikis das lojas e o `js/analytics.js` da cerca da Eng).

**Fora da medição, de propósito:** `secure/` (área autenticada, bloqueada no `robots.txt`) e
`aligned/index.html`, que é só o seletor de idioma que redireciona em 2 s. O `404.html` continua
fora só na matriz, por causa do teste `404 remains an error page without automatic navigation or
heavy resources`, que exige página sem `<script>`; nas casas que entraram em 01/01/2027 o
`404.html` das lojas levou a tag junto (OIDC e Circuito têm o deles, lido nos arquivos). Seed, RU,
Helianto, MKT, PDV Rust e a loja do Gaspar seguem fora. A cláusula «e afins» saiu da lista: era por
ela que o Caracol Lab, o OIDC, o Circuito, a ETE e a Eng estavam fora da medição sem que a exclusão
tivesse nomeado uma casa qualquer.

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
   `<style>` e os dois botões com alvo de toque de 44 px. Das casas que entraram em 01/01/2027,
   só o Circuito tem banner próprio — 10 páginas do curso, com a chave `lgpd_consent_ferradura` —
   e ali o banner foi reaproveitado, não duplicado: `docs/assets/js/scripts.js` e
   `docs/curso/assets/js/scripts.js` passaram a chamar `CaraCoreAnalytics.grant()` no aceite e
   `.deny()` na recusa (3 linhas em cada cópia), e o `analytics.js` não injeta a faixa dele nessas
   10 páginas. OIDC (25 páginas), ETE (27) e Eng (3) não têm `#lgpd-banner` nenhum: ficam com o
   injetado, medido no Chrome real a 73 px de altura com os dois botões presentes, gravando
   `cc-ga-consent` e se retirando na primeira resposta.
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
   nada ali é bloqueado. Nas casas novas, contado página por página: no **Circuito** as 23 publicam
   CSP e todas receberam 1 linha — `script-src` ganha `www.googletagmanager.com` nas 23,
   `connect-src` ganha os dois hosts do Google nas 23 (a diretiva nasce com `'self'` em 12 delas) e
   `img-src` ganha `*.google-analytics.com` nas 23. No **OIDC** 23 das 25 publicam CSP:
   `script-src` precisou do host em 15 (as outras 8 já soltavam o domínio por causa do AdSense),
   `connect-src` e `img-src` ganharam nas 23, e as 2 páginas da wiki não publicam CSP. Na **ETE** só
   `index.html` e `index_v2.html` publicam CSP — 1 linha em cada — e as outras 25 não publicam. Na
   **Eng** 0 dos 29 `.html` rastreados publicam CSP, então 0 diretiva foi aberta e 0 host ficou
   travado. Medido no Chrome real nas 16 aberturas do lote: 0 pedido de host do Google bloqueado por
   CSP; o único aviso que se repete é do OIDC — «The Content Security Policy directive
   'frame-ancestors' is ignored when delivered via a `<meta>` element», 1 por página — que é
   anterior à tag e não alcança o GA4.
8. **Service worker.** Nenhuma URL de `googletagmanager.com`, `google-analytics.com` ou `gstatic`
   entra em precache nem em rota de fetch em casa nenhuma, e todos os handlers devolvem cedo para
   requisição de fora da origem. Contado em `HEAD` e no índice de cada casa:

   - **Caracol Lab** — o único `sw.js` é o do widget do Gasparzinho (`gasparzinho-v1`), intocado:
     1.354 B e 0 ocorrência de «google». Só intercepta GET dos 3 caminhos da lista de precache.
   - **Reino OIDC** — `docs/sw.js`: `CACHE_NAME` sobe de `reino-oidc-pwa-v23` para `v24` e
     `./assets/js/analytics.js` entra no `SHELL_ASSETS` (111 → 112 ativos), porque o portão
     `scripts/verify-precache.py` exige que todo ativo referenciado esteja na casca; ele fecha OK.
     0 ocorrência de «google» e de «googletagmanager».
   - **Circuito** — `docs/curso/sw.js`: a navegação é atendida cache-first pela `CASCA`, e a
     `ARQUIVOS_CASCA` guarda as 11 páginas do curso mais o `../assets/js/scripts.js` — os dois
     grupos que o lote do GA4 tocou. Com `REVISAO_CASCA` parado em 23, igual ao que o ar devolvia,
     quem já tinha instalado seguiria recebendo o HTML sem a tag e o `scripts.js` sem o gancho do
     banner, então a revisão sobe para 24 em commit separado. O `analytics.js` fica fora do
     precache: sem rede ele não faz nada, e a casca não precisa dele. 0 «google», 0 «gstatic».
   - **ETE** — `docs/minerador40/sw.js` intocado (5.514 B, 0 «google», 0 «analytics») e o
     `sw-manifest.js` na revisão `4e0c7a32eb9f`, que é o motivo de `minerador40/index.html` estar
     fora do lote: o manifesto pina o SHA-256 da página
     (`2f0c512bb8c68b737fa677901b8a301f5604e1f67b42a6bb9baee2b8df724f65`, igual ao blob do `HEAD`) e o
     `precache()` vira divergência em «faltando», ou seja, a página editada faria o pacote instalado
     se declarar incompleto. Ligar o GA4 ali é lote próprio, com o gerador `scripts/gera_pwa.py`.
   - **Eng** — app: `CACHE_NAME` de v26 para v27 e casca de 28 para 29 entradas; cerca:
     `CACHE_VERSION` de v20 para v21, precache de 18 para 19 com `./js/analytics.js?v=21`, e as três
     queries próprias (`styles.css`, `js/app.js`, `js/cc-anuncio.js`) sobem juntas. Nas duas
     árvores, e com os pinos subidos no mesmo commit (`tests/test_pwa.py`, `selftest.mjs`,
     `smoke_pwa.py`), que é a regra grafada em `tests/test_pwa.py:21`.

## O que só o dono faz (portal)

GA4 → Administrador:

1. **Fluxos de dados → stream do `caracore.com.br` → Configurar seus domínios**: incluir
   todos os subdomínios da tabela acima. Desde 01/01/2027 entram aí `caracol`, `oidc`,
   `circuito`, `ete` e `eng`, que é o que separa essas vitrines por `hostname` dentro do mesmo
   stream e mede o cruzamento matriz → loja → vitrine.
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

- Vitrines fora do núcleo sem tag, depois deste lote: Helianto, MKT, PDV Rust, RU e Seed, mais a
  loja do Gaspar (`caracore-mascote`). Medido em 01/01/2027: 23 repositórios da bancada têm HTML
  rastreado e nenhuma cópia do `analytics.js` — eram 27 antes de OIDC, Circuito, ETE e Eng entrarem,
  e 10 na leitura de 09/11/2026.
- Blog pessoal (`caracore-personal`) com arquivo próprio de 8.409 B (260 linhas LF), que ainda
  carrega o `gtag.js` sem consultar o consentimento. É o único caso medido em que a diferença não
  se limita ao `LINKER_DOMAINS`.
- Lojas fora do núcleo sem `robots.txt` e sem `sitemap.xml` próprios; o núcleo (matriz, wiki,
  central e quatro lojas) está coberto — ver `INDEXACAO_SEO.md`.
- `assets/js/analytics.js` é copiado por repositório e as cópias divergem: a tabela de digestos
  desta página é a fonte. Propagar uma alteração é reaplicar o corpo, revisar o `LINKER_DOMAINS`
  de cada casa e reler os digestos depois — não conferir «o checksum».
- **A tag entrou nos espelhos publicados, não nas oficinas que os geram.** `caracore-oidc`,
  `caracore-ete` e `caracore-circuito` têm 34, 44 e 27 `.html` rastreados e 0 cópia do
  `analytics.js`, e cada um entrega na própria loja por script próprio
  (`scripts/sync_to_delivery_oidc.py` e `scripts/script_delivery_reino_oidc_to_releases.py`;
  `scripts/push_public_to_ete_releases.ps1` e a esteira `delivery_ete_releases.yml`;
  `scripts/script_delivery_circuito_ferradura_to_releases.py`). A próxima rodada de delivery
  re-copia o HTML por cima da tag, das CSPs abertas e do gancho do banner das duas cópias do
  `scripts.js` do Circuito. É a dívida maior deste lote e não foi consertada aqui: aplicar nas
  oficinas-fonte é lote por casa. A Eng é a única em que o gerador foi junto — `compile_html.py`
  recebeu as mesmas duas linhas dentro do literal `html_end`, porque ele escreve o
  `docs/index.html` inteiro.
- Eng/Mecatrônica tem espelho torto antes do lote e continua: `app/index.html` e
  `docs/app/index.html` divergem no `HEAD` (8.426 × 8.501 B, 43 linhas) e no índice (8.571 × 8.646 B,
  45 linhas), as duas cópias crescem os mesmos +145 B e a linha do GA4 é idêntica nas duas (147 e
  148). O teste `test_links_download_and_published_mirror` reprova igual dos dois lados, antes e
  depois — deriva pre-existente, e escolher a direção do espelho é decisão do dono.
- Payloads baixáveis do Circuito carregam casca própria: os `docs/artifacts/*.zip` e o
  `CircuitoFerradura.exe` têm `sw.js` interno com `REVISAO_CASCA` mais velho (a régua de `r23` acha
  os arquivos binários). Não são superfície Pages, mas quem baixar e servir local serve a casca
  anterior à tag.
- Entrada do Caracol Lab na medição (01/01/2027): a perna do *zero beacon* sem aceite foi provada
  fora do repositório, no Chrome real com o nome `caracol.caracore.com.br` resolvido para
  `127.0.0.1` e a árvore `docs/` servida local — 0 pedidos ao Google e 0 cookies sem aceite e na
  recusa; 2 pedidos (`gtag.js` e `g/collect`) e os cookies `_ga` e `_ga_MKFC9G3CL0` só depois do
  aceite, na vitrine e na wiki dos apps. O instrumento não é ativo versionado: o Site Validator
  tem de reexecutar a régua antes de dar a entrada por fechada.
- Prova de *zero beacon* das quatro casas novas, no mesmo formato e na mesma data: 16 casos em
  `oidc.caracore.com.br` (raiz, três pernas), `circuito.caracore.com.br` (raiz e `/curso/`, este com
  o banner próprio da casa), `ete.caracore.com.br` (raiz) e `eng.caracore.com.br` (livro, `/app/` e
  `/pwa-mecatronica/`). As 7 pernas sem aceite fecharam com 0 pedido a host do Google e 0 cookie; as
  7 de aceite com exatamente 1 tentativa, `https://www.googletagmanager.com/gtag/js?id=G-MKFC9G3CL0`,
  interceptada e abortada pelo instrumento — logo nada chegou à propriedade, e a régua continua
  contando a tentativa; as 2 recusas (OIDC e `/curso/`) seguiram em 0. Em todas, `CaraCoreAnalytics`
  presente com `measurementId = G-MKFC9G3CL0`, o `analytics.js` local carregado (200) e
  `cc-ga-consent` saindo de `null` para `granted` ou `denied` só depois do clique. Controle positivo
  na mesma passada: a régua casa `gtag/js?id=G-MKFC9G3CL0` e não casa o `analytics.js` local. A
  montagem é `--host-resolver-rules` mapeando os quatro nomes de produção para `127.0.0.1`, com o
  `docs/` de cada casa servido local e contexto de navegador novo por caso — o gate de host do
  `analytics.js` e o cookie em `.caracore.com.br` valem igual ao ar. Instrumento em `D:\tmp\ga42`,
  fora de todo repositório: o Site Validator tem de reexecutar antes de dar por fechada.
- Dívida anterior a este ajuste: `scripts/tests/cdn-assets.test.cjs` reprova dois casos
  (`404 remains an error page…` e `local preview…`) porque `404.html` carrega seis
  folhas de estilo e o bundle do Bootstrap desde antes — o teste exige uma página de erro sem
  recursos externos. Não é consequência da tag: o arquivo está igual ao `HEAD`.
