# Estrutura de Assets - Cara Core Informática

Esta pasta centraliza todos os recursos estáticos (CSS, JavaScript e imagens) do site.

## 📁 Estrutura de Diretórios

```
assets/
├── css/
│   ├── main.css           # Estilos principais compartilhados
│   ├── portfolio.css      # Estilos específicos do portfólio
│   └── catalog.css        # Grade do catálogo canônico (portfolio e ecossistema)
├── js/
│   ├── main.js           # Stub de compatibilidade (planos em sites.html)
│   ├── catalog-data.js   # Catálogo canônico de produtos (fonte única)
│   ├── catalog.js        # Renderiza o catálogo em portfolio e ecossistema
│   └── analytics.js      # Tag GA4 do ecossistema (Consent Mode v2)
└── images/
    ├── favicon.ico       # Ícone do site
    ├── logo.png          # Logotipo principal
    ├── logo_p.png        # Logotipo pequeno
    ├── security.png      # Imagem de segurança
    └── portfolio/        # Imagens e diagramas do portfólio
        ├── area51-architecture.mmd      # Diagrama do sistema de acesso
        ├── caracore-hub-architecture.mmd  # Diagrama Hub
        ├── caracore-seed-architecture.mmd # Diagrama Seed
        └── reino-oidc-journey.mmd        # Diagrama Reino OIDC
```

## 🎨 CSS

### main.css
Contém todos os estilos principais do site:
- Background gradiente
- Seções (#servicos, #diferenciais, #sobre, #contato)
- Links de contato
- Navbar
- Cards
- Botões
- Tabela de horários
- Media queries responsivas

**Usado em:**
- index.html
- portfolio.html

### portfolio.css
Estilos específicos da página de portfólio:
- Cards de projetos (.project-card)
- Headers de projetos (.project-header.hub/.seed/.reino)
- Badges de tecnologia (.tech-badge)
- Containers de diagramas (.diagram-container)
- Botões de projeto (.btn-project)
- Lista de features (.feature-list)

**Usado em:**
- portfolio.html

### catalog.css
Estilos da tabela canônica do ecossistema renderizada por `catalog.js`:
- Tabela (`.cc-cat-table`) e legenda dos estágios
- Coluna de produto (`.cc-cat-produto`) e links de loja
- Ajustes de leitura em telas estreitas

**Usado em:**
- portfolio.html
- ecosistema.html

## 📜 JavaScript

### main.js
Script de compatibilidade: permanece carregado pelas páginas públicas, mas não
controla mais a seção de planos. Os planos de desenvolvimento de sites têm
página fixa em `sites.html`; a home apenas linka para ela.

**Usado em:**
- index.html
- sites.html
- demais páginas públicas que já referenciavam o arquivo

### catalog-data.js
Catálogo canônico do ecossistema (`window.CARACORE_CATALOG`): nome público,
categoria, estágio de maturidade, edição gratuita, oferta paga, preço e loja de
cada produto. É a fonte única lida por `catalog.js` em `portfolio.html` e
`ecosistema.html`. Os planos de desenvolvimento de sites **não** entram aqui:
vivem em `sites.html`.

**Usado em:**
- portfolio.html
- ecosistema.html

### catalog.js
Renderizador do catálogo canônico. Preenche os contêineres marcados na página
(`[data-cc-catalog]`, `[data-cc-catalog-legend]`, `[data-cc-catalog-count]`,
`[data-cc-catalog-notes]`). Sem dados ou sem contêiner, permanece inerte.

**Usado em:**
- portfolio.html
- ecosistema.html

### analytics.js
Tag padrão do Google Analytics 4 para todo o ecossistema (um stream, `G-MKFC9G3CL0`):
- Consent Mode v2 com `analytics_storage` negado até o aceite
- `gtag.js` só baixa após interação ou ociosidade (LCP/TBT)
- Cookie em `.caracore.com.br` e `linker` para os subdomínios do ecossistema
- Banner injetado nas páginas que não têm `#lgpd-banner`
- Evento-chave `contato` em links de WhatsApp, e-mail e telefone

**Usado em:** todas as páginas públicas da matriz (raiz, 404 e `publications/livros/`).

## 🖼️ Imagens

### Imagens Principais
Recursos visuais do site:
- **favicon.ico**: Ícone do site exibido na aba do navegador
- **logo.png**: Logotipo principal da Cara Core Informática
- **logo_p.png**: Versão pequena do logotipo
- **security.png**: Imagem relacionada à segurança

### portfolio/
Contém recursos visuais do portfólio:
- **Arquivos .mmd**: Diagramas fonte em Mermaid (versionados)
- **Arquivos .png**: Imagens geradas opcionalmente

#### Diagramas Disponíveis

1. **area51-architecture.mmd**
   - Arquitetura do sistema de acesso da casa
   - Componentes: Frontend, Backend, Provedores OIDC, Armazenamento
   - Fluxo completo de autenticação OAuth 2.1 + OIDC

2. **caracore-hub-architecture.mmd**
   - Arquitetura do sistema CaraCore Hub
   - Camadas: Apresentação, Aplicação, Integrações, Dados, Infraestrutura

3. **caracore-seed-architecture.mmd**
   - Arquitetura do sistema de licenciamento
   - Componentes: API, Segurança, Dados, Docker

4. **reino-oidc-journey.mmd**
   - Jornada de aprendizagem do Reino OIDC
   - Fluxo: Entrada → Narrativa → Aprendizagem → Recursos

## 🔗 Como Usar

### Incluir CSS em HTML
```html
<head>
  <!-- Bootstrap (CDN) -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  
  <!-- CSS Local -->
  <link rel="stylesheet" href="css/additional-styles.css">
  
  <!-- Assets Centralizados -->
  <link rel="stylesheet" href="assets/css/main.css">
  <link rel="stylesheet" href="assets/css/portfolio.css"> <!-- Apenas em portfolio.html -->
</head>
```

### Incluir JavaScript em HTML
```html
<body>
  <!-- Conteúdo -->
  
  <!-- Scripts (antes de fechar </body>) -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <script src="assets/js/main.js"></script> <!-- index.html -->
  
  <!-- Google Analytics (Consent Mode v2) -->
  <script defer src="assets/js/analytics.js"></script>
</body>
```

## 🎯 Benefícios da Centralização

### ✅ Organização
- Todos os assets em um único local
- Estrutura clara e previsível
- Fácil localização de recursos

### ✅ Manutenção
- Alterações CSS/JS em um só lugar
- Sem duplicação de código
- Versionamento simplificado

### ✅ Performance
- CSS/JS externos podem ser cacheados pelo navegador
- Reduz tamanho dos arquivos HTML
- Melhor separação de responsabilidades

### ✅ Reutilização
- Estilos compartilhados entre páginas
- Scripts comuns centralizados
- DRY (Don't Repeat Yourself)

## 🔧 Manutenção

### Adicionar Novo Estilo
1. Editar `assets/css/main.css` (estilos globais)
2. Ou criar novo arquivo CSS específico
3. Incluir no HTML com `<link rel="stylesheet" href="assets/css/nome.css">`

### Adicionar Novo Script
1. Criar arquivo em `assets/js/nome.js`
2. Usar padrão IIFE para encapsulamento:
```javascript
(function() {
  'use strict';
  // Seu código aqui
})();
```
3. Incluir no HTML antes de `</body>`

### Adicionar Nova Imagem
1. Salvar em `assets/images/` ou subpasta apropriada
2. Referenciar com caminho relativo: `assets/images/nome.png`

## 📊 Compatibilidade

- ✅ **Browsers**: Chrome, Firefox, Safari, Edge (versões modernas)
- ✅ **Mobile**: Totalmente responsivo
- ✅ **SEO**: Estrutura otimizada para motores de busca
- ✅ **Performance**: Assets otimizados para carregamento rápido

## 🔒 Segurança

- CSP (Content Security Policy) configurado
- Assets carregados apenas de domínios confiáveis
- Sem inline styles ou scripts (exceto onde necessário)
- rel="noopener" em links externos

## 📝 Notas

- Os arquivos CSS/JS antigos em `/css` e `/js` ainda existem para compatibilidade
- `css/additional-styles.css` é mantido por compatibilidade com código legado
- Gradualmente, migrar todo código para a pasta `assets/`

---

**Última atualização:** 08/11/2025  
**Mantido por:** Cara Core Informática
