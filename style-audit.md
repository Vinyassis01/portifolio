# Auditoria de Estilo — Portfolio Vinycius Assis

> **Arquivos analisados:** `index.html`, `layout/index.css`, `layout/css/linha-do-tempo.css`, `layout/css/blocos experiencia.css`, `layout/servicos/servicos.css`, `layout/sobre/sobre.css`
>
> **Data:** 2026-11-27

---

## 1. Paleta de Cores

### 1.1 Cores Primárias (CSS Custom Properties — `:root`)

| Token | Hex / Valor | Uso Principal |
|-------|-------------|---------------|
| `--accent-color` | `#58a6ff` | Links, botões, tags, foco, hover states |
| `--bg-color` | `#0d1117` | Fundo escuro (tema dark alternativo) |
| `--card-bg` | `#161b22` | Cards em tema dark |
| `--text-main` | `#c9d1d9` | Texto principal tema dark |
| `--text-dim` | `#000000` | Texto escuro (aparentemente não usado) |
| `--border-color` | `#30363d` | Bordas tema dark |
| `--success` | `#238636` | Badges de sucesso, status "Online" |
| `--terminal-green` | `#00ff9d` | Loader terminal |
| `--glass-bg` | `rgba(255,255,255,0.05)` | Vidro fosco (loader) |
| `--glass-border` | `rgba(255,255,255,0.1)` | Borda vidro fosco |

### 1.2 Cores Hardcoded (não tokenizadas)

| Cor | Hex | Ocorrências | Contexto |
|-----|-----|-------------|----------|
| **Branco frio / fundo principal** | `#f4f7f9` | 12+ | `body`, `header`, `.main-section`, `#canvas-network` |
| **Cinza médio (cards)** | `rgba(212,212,212,1.0)` / `#D4D4D4` | 20+ | `.linha-item`, `.sobre-card`, `.projeto-card`, `.card`, `.bento-item`, `footer` |
| **Borda padrão** | `#B3B3B3` | 15+ | Quase todos os cards e containers |
| **Texto escuro principal** | `#2c3e50` / `#1a252f` / `#1B263B` | 15+ | Headings, labels, botões primários |
| **Texto cinza azulado** | `#7f8c8d` | 2 | Subtítulo do perfil |
| **Linha timeline** | `#dee2e6` | 1 | `.timeline::after` |
| **Hover border** | `#2D3A3A` | 6 | `.linha-item:hover`, `.sobre-card:hover`, `.projeto-card:hover`, `.card:hover` |
| **WhatsApp** | `#25d366` | 1 | Inline no HTML |
| **LinkedIn** | `#0a66c2` | 1 | Inline no HTML |
| **Map marker** | `#f85149` | 1 | Inline no HTML |
| **Terminal dots** | `#ff5f56`, `#ffbd2e`, `#27c93f` | 3 | Loader dots |
| **Code highlight** | `#ff7b72`, `#d2a8ff`, `#a5d6ff` | 3 | Inline no HTML (code block) |
| **Tag background** | `#21262d` | 1 | `.tag` |
| **Modal body** | `#525659` | 1 | `.modal-body` |

> **Observação:** A paleta **não é consistente** — coexistem dois temas (claro `#f4f7f9`/`#D4D4D4` e escuro `#0d1117`/`#161b22`) sem uma estratégia clara de troca. As custom properties definidas no `:root` (tema escuro) são **quase não utilizadas** no restante do CSS.

---

## 2. Tipografia

### 2.1 Famílias de Fonte

| Família | Definição | Uso |
|---------|-----------|-----|
| **Primária (UI)** | `'Segoe UI', Tahoma, Geneva, Verdana, sans-serif` | `body`, `.experiencia-container`, fallbacks |
| **Display / Headings** | `'Instagram Sans Local'` (via `@font-face`) | `.profile-info h1`, `section h2` |
| **Monoespaçada (código)** | `'Fira Code', monospace` | `.terminal-window` |
| **Monoespaçada (fallback)** | `'Courier New', Courier, monospace` | `.projeto-imagem`, `.code-block` |

> **Nota:** `@font-face` aponta para `fontes/InstagramSansScript-Regular.ttf` — verificar se o arquivo existe em `layout/fontes/`.

### 2.2 Escala de Tamanhos (valores observados)

| Contexto | Valor | Unidade |
|----------|-------|---------|
| `h1` (perfil) | `2.5rem` | rem |
| `h2` (sections) | `2.5rem` / `2rem` (mobile) | rem |
| `h3` (cards) | `1rem` / `1.2rem` | rem |
| `.phrase` (carousel) | `1.2rem` / `1.6rem` (serviços) | rem |
| `.date-item` | `1.1` (sem unidade!) | — |
| `.xp-itens`, `li` (timeline) | `0.85rem` | rem |
| `.experiencia-container p` | `14px` | px |
| `.experiencia-container li` | `13px` | px |
| `.tag` | `0.7rem` | rem |
| `.code-block` | `0.8rem` | rem |
| `.btn-download` | `0.9rem` | rem |
| Terminal text | `14px` | px |
| Terminal title | `12px` | px |
| Nav links | `1.2rem` | rem |

> **Inconsistências:** mistura de `rem`, `px` e valores sem unidade (`1.1`). A escala não segue uma progressão clara.

### 2.3 Pesos e Estilos

- `font-weight: bold` — headings, `.phrase`, `.date-item`
- `font-weight: 400` — corpo de texto
- `font-style: cursive` — apenas na `@font-face` do Instagram Sans

### 2.4 Line-height

- `1.6` — `body`, terminal
- `1.5` — `.experiencia-container p`
- `1.4` — `.projeto-conteudo p`
- `1.2` — mobile cards

---

## 3. Espaçamento

### 3.1 Valores Recorrentes (px / rem)

| Valor | Ocorrências | Contextos |
|-------|-------------|-----------|
| `4px` | 2 | `.linha-item` margin, gap |
| `5px` | 3 | `.linha` padding, `.experiencia-container` padding |
| `6px` | 6 | `.linha` gap, `.linha-item` padding, `.bento-item` padding (mobile) |
| `8px` | 4 | `.terminal-header` gap, `.bento-gap` (mobile), dot size |
| `10px` | 3 | `.experiencia-container` padding, `.timeline-label` padding |
| `12px` | 2 | `.linha-item` border-radius, `.bento-item` border-radius |
| `15px` | 2 | `.experiencia-container` gap, nav gap |
| `16px` | 4 | `.bento-container` gap/padding, `.skills-grid` gap |
| `20px` | 6 | `.experiencia-container` gap, `.projetos-grid` gap, section padding |
| `24px` | 2 | `.bento-item` padding (desktop), card padding |
| `30px` | 2 | `.experiencia-container` gap, `.linha` margin |
| `40px` | 2 | `.profile-info` margin-bottom, `.container` padding (sobre) |
| `2rem` | 4 | `section` padding, `.sobre-card` padding, `.card` padding |

### 3.2 Gaps de Grid / Flex

| Container | Gap |
|-----------|-----|
| `.bento-container` (desktop) | `16px` |
| `.bento-container` (tablet) | `8px` |
| `.bento-container` (mobile) | `8px` |
| `.projetos-grid` | `20px` |
| `.experiencia-container` | `30px` |
| `.linha` (timeline) | `6px` |
| `nav ul` | `1rem` / `20px` |
| `.social-links` | `1.5rem` |

### 3.3 Padding de Seções

- `section` → `4rem 2rem`
- `#contatos` → `40px 20px`
- `#servicos` → `0` (resetado)

---

## 4. Bordas

### 4.1 Border-Radius

| Valor | Classe / Contexto |
|-------|-------------------|
| `4px` | `.tag`, `.btn-detalhes`, `.btn-servicos`, `.highlight-box` |
| `5px` | `.btn-detalhes`, `.btn-servicos` |
| `6px` | `.skill-tag`, `.back-button` |
| `8px` | `.img-service-site`, `.doc-preview-container`, `.video-principal` |
| `10px` | `.code-block`, `.btn-download` |
| `12px` | `.linha-item`, `.sobre-card`, `.projeto-card`, `.card`, `.img-project`, `.video-principal` (overflow) |
| `16px` | `.servico-detalhe`, `.servico-vantagens` |
| `20px` | `.modal-content` |
| `24px` | `.bento-item` (estilo Bento) |
| `50%` | `.linha-item.item-redondo`, `.img-destaque`, `.dot`, `.timeline-dot` |
| `10%` | `.img-item` |

### 4.2 Border Width & Color

| Espessura | Cor | Contexto |
|-----------|-----|----------|
| `1px` | `#B3B3B3` | Padrão cards (linha-item, sobre-card, projeto-card, card, bento-item) |
| `1px` | `#30363d` | `.tag`, mobile projeto-card |
| `1px` | `#eee` | Mobile experiencia-container bottom border |
| `1px` | `#e5e5e5` | `.doc-preview-container` |
| `1px` | `rgba(255,255,255,0.1)` | `.terminal-window` (glass) |
| `2px` | `#ddd` | `header` (sobre.css) |
| `3px` | `#dee2e6` | `.timeline::after` (linha conector) |
| `3px` | `#0d1117` | `.timeline-line` (sobre.css) |
| `4px` | `#2c3e50` | `.highlight-box` left border |

### 4.3 Hover Border Color

- `#2D3A3A` — aplicado consistentemente em `.linha-item:hover`, `.sobre-card:hover`, `.projeto-card:hover`, `.card:hover`

---

## 5. Sombras (box-shadow)

| Sombra | Valor | Ocorrências |
|--------|-------|-------------|
| **Card padrão (Bento)** | `0 4px 6px -1px rgba(0,0,0,0.05)` | `.bento-item`, `.bento-item` (mobile) |
| **Card hover / imagem** | `0 20px 40px rgba(0,0,0,0.15)` | `.image-card`, `.linha-item` (implícito via transform) |
| **Terminal loader** | `0 20px 50px rgba(0,0,0,0.5)` | `.terminal-window` |
| **Modal** | `0 20px 40px rgba(0,0,0,0.3)` | `.modal-content` |
| **Vídeo** | `0 4px 20px rgba(0,0,0,0.15)` | `.video-principal` |
| **Timeline label** | `0 2px 8px rgba(0,0,0,0.1)` | `.timeline-label` |
| **Content area (sobre)** | `0 4px 16px rgba(0,0,0,0.1)` | `.content-area` |
| **Back button hover** | `0 4px 12px rgba(0,0,0,0.2)` | `.back-button:hover` |

> **Observação:** Existem **3 níveis de elevação** distintos (suave `~4px`, média `~16-20px`, forte `~40-50px`) mas não estão tokenizados.

---

## 6. Animações & Transições

### 6.1 Transições Recorrentes

| Propriedade | Duração | Easing | Classes |
|-------------|---------|--------|---------|
| `transform, border-color` | `0.3s` / `0.4s` | `ease` | `.linha-item`, `.sobre-card`, `.projeto-card`, `.card`, `.btn-detalhes` |
| `opacity, transform` | `0.1s` | `ease-out` | `.image-card` |
| `color` | `0.3s` | — | `nav a`, `.social-links a` |
| `background` | `0.2s` | — | `.btn-download` |
| `all` | `0.9s` | `ease-out` | `.hidden-section > *` (entrada) |
| `all` | `0.3s` | `ease` | `.timeline-item`, `.timeline-label`, `.back-button` |

### 6.2 Keyframes Definidos

| Nome | Duração | Uso |
|------|---------|-----|
| `rolagemInfinita` | `55s` (via `--velocidade`) | `.linha` (timeline carousel) |
| `fade-loop` | `12s` | `.phrase` (carousel frases) |
| `blink` | `0.8s` | `.cursor` (terminal) |
| `pulse` | `1.5s` | `.status-badge .dot` |
| `fadeIn` | `0.5s` | `.content-section` (sobre.css) |

---

## 7. Layout & Grid

### 7.1 Breakpoints

| Breakpoint | Valor | Arquivos |
|------------|-------|----------|
| Tablet | `768px` | `index.css`, `linha-do-tempo.css`, `blocos experiencia.css`, `servicos.css` |
| Mobile | `500px` | `index.css`, `servicos.css` |

### 7.2 Grid Templates

| Container | Desktop | Tablet (≤768px) | Mobile (≤500px) |
|-----------|---------|-----------------|-----------------|
| `.bento-container` | `repeat(4, 1fr)` / `180px` rows | `repeat(2, 1fr)` / `180px` | `1fr` / `220px` |
| `.projetos-grid` | `repeat(auto-fit, minmax(300px, 1fr))` | `repeat(2, minmax(250px, 1fr))` / `250px` rows | `repeat(1, minmax(250px, 1fr))` / `250px` rows |
| `.experiencia-container` | `flex-wrap: wrap` / `gap: 30px` | `flex-direction: column` | `flex-direction: column` |
| `#contatos .container` | `repeat(3, 1fr)` / `180px` rows | — | `flex-basis: 100%` |

### 7.3 Card Size Modifiers (Bento Grid)

| Classe | Desktop | Tablet | Mobile |
|--------|---------|--------|--------|
| `.card-grande` | `span 2 / span 2` | `span 1 / span 2` | `span 1 / span 2` |
| `.card-pequeno` | `span 1 / span 1` | `span 1 / span 1` | `span 1 / span 1` |
| `.card-largo` | `span 2 / span 1` | `span 1 / span 2` | `span 1 / span 1` |
| `.card-longo` | `span 1 / span 1` | `span 1 / span 2` | `span 1 / span 2` |
| `.card-large` | `span 2 / span 2` | `span 2 / span 2` | `span 1 / span 2` |

---

## 8. Inconsistências & Dívida Técnica

| # | Problema | Severidade | Sugestão |
|---|----------|------------|----------|
| 1 | **Dois temas de cor não integrados** (claro `#f4f7f9` vs escuro `#0d1117`) | 🔴 Crítica | Escolher um tema base e tokenizar tudo; remover variáveis não usadas |
| 2 | **Custom properties definidas mas não usadas** (`--bg-color`, `--card-bg`, `--text-main`, etc.) | 🟡 Alta | Substituir valores hardcoded pelos tokens ou remover tokens órfãos |
| 3 | **Unidades mistas sem sistema** (`rem`, `px`, sem unidade) | 🟡 Alta | Adotar escala de espaçamento baseada em `rem` (ex: 4px = 0.25rem) |
| 4 | **Border-radius inconsistente** (8 valores diferentes para cards similares) | 🟡 Alta | Padronizar em 3 níveis: `sm` (8px), `md` (12px), `lg` (24px) |
| 5 | **Sombras não tokenizadas** (3 níveis, valores repetidos) | 🟡 Alta | Criar tokens `--shadow-sm`, `--shadow-md`, `--shadow-lg` |
| 6 | **Font-size `.date-item: 1.1` sem unidade** | 🟠 Média | Corrigir para `1.1rem` ou `1.2rem` |
| 7 | **Duplicação de CSS** (`.bento-container`, `.bento-item` aparecem em 3 arquivos) | 🟠 Média | Centralizar em um arquivo base (`layout/index.css`) |
| 8 | **`#mobile` com `id` repetido** (inválido — IDs devem ser únicos) | 🟠 Média | Trocar para classe `.mobile-only` |
| 9 | **Inline styles no HTML** (cores, code-block, background-images) | 🟢 Baixa | Mover para CSS; usar variáveis para cores de sintaxe |
| 10 | **`overflow-x: show` inválido** (`.carousel-container` em servicos.css) | 🟢 Baixa | Corrigir para `overflow-x: auto` ou `visible` |

---

## 9. Tokens Recomendados (para design-tokens.json)

```json
{
  "color": {
    "background": { "primary": "#f4f7f9", "secondary": "#f5f5f5", "card": "#D4D4D4", "cardTransparent": "rgba(212,212,212,0.6)" },
    "border": { "default": "#B3B3B3", "hover": "#2D3A3A", "dark": "#30363d" },
    "text": { "primary": "#2c3e50", "secondary": "#7f8c8d", "muted": "#666", "inverse": "#ffffff", "codeKeyword": "#ff7b72", "codeFunction": "#d2a8ff", "codeString": "#a5d6ff" },
    "brand": { "accent": "#58a6ff", "success": "#238636", "whatsapp": "#25d366", "linkedin": "#0a66c2", "github": "#000000" },
    "terminal": { "green": "#00ff9d", "red": "#ff5f56", "yellow": "#ffbd2e", "greenDot": "#27c93f" }
  },
  "font": {
    "family": { "ui": "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", "display": "'Instagram Sans Local'", "mono": "'Fira Code', monospace", "monoFallback": "'Courier New', monospace" },
    "size": { "xs": "0.7rem", "sm": "0.85rem", "base": "1rem", "lg": "1.2rem", "xl": "1.6rem", "2xl": "2rem", "3xl": "2.5rem" },
    "weight": { "normal": 400, "bold": 700 },
    "lineHeight": { "tight": 1.2, "base": 1.5, "relaxed": 1.6 }
  },
  "spacing": { "base": "0.25rem", "scale": [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32] },
  "borderRadius": { "sm": "8px", "md": "12px", "lg": "24px", "full": "50%" },
  "shadow": { "sm": "0 2px 4px rgba(0,0,0,0.05)", "md": "0 4px 16px rgba(0,0,0,0.1)", "lg": "0 20px 40px rgba(0,0,0,0.15)", "xl": "0 20px 50px rgba(0,0,0,0.5)" },
  "transition": { "fast": "0.2s ease", "base": "0.3s ease", "medium": "0.4s ease", "slow": "0.9s ease-out" },
  "zIndex": { "canvas": -1, "content": 1, "sticky": 10, "nav": 100, "modal": 9999, "loader": 9999 },
  "breakpoint": { "tablet": "768px", "mobile": "500px" }
}
```

---

## 10. Próximos Passos Sugeridos

1. **Consolidar temas** — decidir entre claro/escuro ou implementar toggle com `prefers-color-scheme`
2. **Migrar todos valores hardcoded** para os tokens em `design-tokens.json`
3. **Criar arquivo `tokens.css`** com `:root { --token: value; }` gerado a partir do JSON
4. **Remover CSS duplicado** (bento-grid, cards) → manter apenas em `layout/index.css`
5. **Corrigir `id="mobile"` duplicado** → usar classe utilitária
6. **Validar `@font-face`** — confirmar existência de `layout/fontes/InstagramSansScript-Regular.ttf`
7. **Adicionar lint de CSS** (stylelint) com regras baseadas nos tokens

---

*Gerado automaticamente a partir da análise dos arquivos CSS/HTML do projeto.*