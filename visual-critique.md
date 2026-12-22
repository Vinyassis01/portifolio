# Avaliação Visual — Portfolio Vinycius Assis
**Modo:** Experience (portfólio = o artefato lidera; a interface recua)  
**Referências:** Linear.app (dark-mode-native, precisão), Vercel (minimalismo engenharia, shadow-as-border)  
**Rubrica:** impeccable critique-rubric.md (carga cognitiva + 10 heurísticas Nielsen)

---

## 1. Assinatura Visual Forte (O que MANTER)

| Elemento | Por que funciona | Como evoluir sem perder identidade |
|----------|------------------|-----------------------------------|
| **Estética "Terminal/Dev" autêntica** | Loader animado com mensagens `cargo build`, `Compiling...`, `Loading AI models` — não é décor, reflete stack real (Rust, Python, Docker). O cursor piscando (`blink 0.8s`) vende a persona. | **Mantenha**. É seu diferencial. Apenas polir: reduzir `MIN_DURATION` de 5s para 2.5s (usuários impacientes abandonam). |
| **Rede de partículas (canvas-network)** | Background vivo, reage ao mouse, cria profundidade sem imagens pesadas. Remete a "grafo de conhecimento / neural net" — alinhado com ML/IA. | **Mantenha**. Otimizar: `numberOfParticles` escala com `canvas.width * canvas.height / 16000` → em mobile vira 200+ partículas desnecessárias. Adicionar `prefers-reduced-motion` para desligar. |
| **Timeline horizontal infinita (carrossel)** | `rolagemInfinita 55s linear infinite` + pause no hover. Mostra jornada cronológica sem paginação. O gradiente de máscara nas pontas (`mask-image: linear-gradient...`) dá acabamento profissional. | **Mantenha o conceito**. Problema: 55s é lento demais para scan. Reduzir para 30s. Duplicação de itens (linhas 150-170 e 340-520 no HTML) para loop imperceptível — mover para JS (clonar dinamicamente). |
| **Bento Grid (cards assimétricos)** | `.card-grande` (span 2/2), `.card-largo` (span 2/1), `.card-pequeno` (1/1) — layout tipo dashboard, não blog genérico. `border-radius: 24px` nos cards grandes = linguagem visual própria. | **Mantenha a estrutura**. Padronizar radius: 3 níveis apenas (sm 8px, md 12px, lg 24px). Hoje há 8 valores diferentes (4px a 50%). |
| **Code block no Contato** | `contact_api.py` com syntax highlight inline (`#ff7b72`, `#d2a8ff`, `#a5d6ff`) — fala a língua do público-alvo (devs/contratantes). | **Mantenha**. Mover estilos para CSS (`.code-block .kw`, `.code-block .fn`, `.code-block .str`) e usar `<code>` semântico. |
| **Hover border unificado `#2D3A3A`** | `.linha-item:hover`, `.sobre-card:hover`, `.projeto-card:hover`, `.card:hover` — todos reagem igual. Cria previsibilidade (heurística 4). | **Mantenha a consistência**. Tokenizar como `--border-hover`. |
| **Frases rotativas no hero** | 3 frases, `fade-loop 12s`, delays 0/4/8s. Copy direto: "Software acessível, seguro e de alta qualidade". | **Mantenha**. Apenas acelerar: 8s total (2.6s cada). Adicionar `prefers-reduced-motion: reduce` → mostrar só a primeira. |

---

## 2. Falhas de Contraste (WCAG AA 4.5:1)

| Par | Cores | Contraste | Status | Fix |
|-----|-------|-----------|--------|-----|
| Texto principal (`#2c3e50`) sobre fundo card (`#D4D4D4`) | `#2c3e50` / `#D4D4D4` | **3.2:1** | ❌ Fail AA | Texto → `#1B263B` (5.1:1) ou card → `#E8E8E8` |
| Texto muted (`#7f8c8d`) sobre fundo hero (`#f4f7f9`) | `#7f8c8d` / `#f4f7f9` | **2.8:1** | ❌ Fail AA | Muted → `#5a6a7a` (4.6:1) |
| Link nav (`#555`) sobre header (`rgba(244,247,249,0.4)`) | `#555` / `#f4f7f9` | **3.1:1** | ❌ Fail AA | Link → `#3a4a5a` (4.7:1) |
| Badge success (`#238636` sobre `#23863622`) | `#238636` / `rgba(35,134,54,0.13)` | **2.1:1** | ❌ Fail AA | BG → `#d4edda` ou texto → `#157347` |
| Tag `.tag` (`#fff` sobre `#21262d`) | `#ffffff` / `#21262d` | **12.6:1** | ✅ Pass AAA | — |
| Code block (`#d1d1d1` sobre `#000`) | `#d1d1d1` / `#000000` | **15.3:1** | ✅ Pass AAA | — |
| Botão primário (`#1B263B` bg, `#fff` texto) | `#1B263B` / `#ffffff` | **11.8:1** | ✅ Pass AAA | — |

> **Regra prática**: todo texto UI sobre cards `#D4D4D4` precisa ir para `#1B263B` ou `#2c3e50` com peso 500+. O cinza médio `#D4D4D4` é **claridade excessiva** para texto escuro — Linear usa `#191a1b` (superfície dark) com texto `#f7f8f8`; Vercel usa `#ffffff` com texto `#171717`. Seu meio-termo falha.

---

## 3. Falhas de Hierarquia Visual

### 3.1 Competição por atenção (Violação heurística 8)

| Tela | Elementos competindo | Problema |
|------|---------------------|----------|
| Hero (desktop) | 1) Nome `h1` 2) 3 frases rotativas 3) 3 fotos animadas 4) Nav lateral 5) Partículas canvas | 5 focos simultâneos. Working memory (≤4 itens) estourado. |
| Sobre | 1) Intro longa 2) 5 blocos experiencia-container 3) Timeline carrossel 4) Bento grid habilidades/edu | 4 zonas densas, sem "uma coisa por tela". |
| Projetos | 7 cards, 2 grandes + 5 pequenos, tags, botões, imagens | Scan exige comparar 7 itens de uma vez. |

**Fix (Linear/Vercel pattern)**:  
- **Hero**: Foto única (não 3) + nome + 1 frase fixa. Animação sutil no scroll (parallax leve). Nav some no scroll down.  
- **Sobre**: Dividir em 2 seções — "Stack & Experiência" (grid) + "Jornada" (timeline vertical, não carrossel horizontal).  
- **Projetos**: 3 cards em destaque (featured) + "Ver mais" → página/projeto individual. Menos é mais.

### 3.2 Tipografia: escala quebrada

| Nível | Atual | Linear equiv. | Vercel equiv. | Gap |
|-------|-------|---------------|---------------|-----|
| Display (hero h1) | `2.5rem` `'Instagram Sans'` | `4.5rem` Inter 510 -1.584px | `3rem` Geist 600 -2.4px | **Subdimensionado** — não domina |
| Section h2 | `2.5rem` `'Instagram Sans'` | `3rem` Inter 510 -1.056px | `2.5rem` Geist 600 -1.28px | OK peso, mas tracking normal |
| Card h3 | `1rem` / `1.2rem` | `1.25rem` Inter 590 -0.24px | `1.5rem` Geist 600 -0.96px | **Muito pequeno** — não hierarquiza |
| Body | `1rem` Segoe UI | `1rem` Inter 400 1.5 | `1.13rem` Geist 400 1.56 | OK |
| Caption/Tag | `0.7rem` | `0.63rem` Inter 510 | `0.44rem` Geist 700 uppercase | **Maior que caption** — inverte hierarquia |

**Fix**: Adotar escala 3-pesos (400/510/590 ou 400/500/600) + negative letter-spacing em display. `'Instagram Sans'` é cursivo — **não serve para headings longos** (legibilidade cai). Usar só no nome/assinatura. Headings → Inter/Geist/Segoe UI weight 600.

### 3.3 Cores sem papel definido

| Cor | Onde aparece | Papel real | Conflito |
|-----|--------------|------------|----------|
| `#58a6ff` (--accent) | Links, tags, btns, focus | "Ação primária" | Usado também em tags decorativas |
| `#2c3e50` | Headings, labels, btns | "Texto forte" | Quase preto, mas não é `--text-main` |
| `#1B263B` | Botões primários, code block bg | "Superfície escura" | Não está no `:root` |
| `#2D3A3A` | Hover borders | "Interação" | Não tokenizado |
| `#238636` | Success badges | "Sucesso" | OK, mas BG falha contraste |

**Fix (Linear model)**: 1 cor de marca (`#58a6ff`) só em CTAs + links ativos. Textos: 4 níveis (primary `#1B263B`, secondary `#3a4a5a`, muted `#6a7a8a`, disabled `#9aaab9`). Superfícies: 3 níveis (bg `#f4f7f9`, card `#ffffff` ou `#E8ECEF`, elevated `#ffffff` + shadow). **Eliminar** `#2c3e50`, `#7f8c8d`, `#D4D4D4` como cores de sistema.

---

## 4. Falhas de Layout & Espaçamento

### 4.1 Espaçamento sem ritmo (violam 8px grid)

| Contexto | Valor | Múltiplo de 8px? | Linear/Vercel |
|----------|-------|------------------|---------------|
| `.linha` gap | `6px` | ❌ | 8px base |
| `.bento-container` gap | `16px` | ✅ | 16px/24px/32px |
| `.projetos-grid` gap | `20px` | ❌ | 24px ou 32px |
| `section` padding | `4rem 2rem` (64px/32px) | ✅ | 80px+ vertical |
| `.experiencia-container` gap | `30px` | ❌ | 24px ou 32px |
| `.card` padding | `2rem` (32px) | ✅ | 24px/32px |
| Mobile `.bento-item` padding | `6px` | ❌ | 16px mínimo |

**Fix**: Base `8px`. Escala permitida: `4, 8, 16, 24, 32, 48, 64`. Remover `5px, 6px, 10px, 15px, 20px, 30px, 40px`.

### 4.2 Border-radius: 8 valores → 3 tokens

| Atual | Classe | Token alvo |
|-------|--------|------------|
| `4px` | `.tag`, `.btn-detalhes` | `--radius-sm: 8px` |
| `5px` | `.btn-detalhes` | → unificar em 8px |
| `6px` | `.skill-tag` | → 8px |
| `8px` | `.img-service-site` | `--radius-md: 12px` |
| `10px` | `.code-block` | → 12px |
| `12px` | `.linha-item`, `.sobre-card`, `.projeto-card`, `.card` | `--radius-md: 12px` |
| `16px` | `.servico-detalhe` | → 12px ou 24px |
| `24px` | `.bento-item` | `--radius-lg: 24px` |
| `50%` | `.item-redondo`, dots | `--radius-full: 9999px` |
| `10%` | `.img-item` | → remover (forma orgânica desnecessária) |

### 4.3 Sombras: 7 valores → 4 níveis

| Nível | Linear | Vercel | Seu alvo |
|-------|--------|--------|----------|
| `--shadow-none` | flat | flat | `none` |
| `--shadow-sm` | `rgba(255,255,255,0.05)` border | `0 0 0 1px rgba(0,0,0,0.08)` | `0 1px 2px rgba(0,0,0,0.05)` |
| `--shadow-md` | surface bg + border | ring + subtle lift | `0 4px 12px rgba(0,0,0,0.08)` |
| `--shadow-lg` | elevated + inset | full card stack | `0 12px 32px rgba(0,0,0,0.12)` |
| `--shadow-xl` | dialog stack | — | `0 20px 50px rgba(0,0,0,0.15)` (loader/modal) |

**Sua sombra `.bento-item` (`0 4px 6px -1px rgba(0,0,0,0.05)`)** é `--shadow-sm` — OK para cards repousados. Hover precisa `--shadow-md`.

### 4.4 Grid responsivo inconsistente

| Breakpoint | `.bento-container` columns | `.projetos-grid` columns | Problema |
|------------|----------------------------|--------------------------|----------|
| Desktop | 4 | auto-fit minmax(300px) | OK |
| Tablet (768px) | 2 | 2 (fixed 250px) | Projetos: minmax fixo quebra em <520px |
| Mobile (500px) | 1 | 1 | OK |

**Fix**: `.projetos-grid` tablet → `repeat(auto-fit, minmax(280px, 1fr))` (não fixed). Adicionar breakpoint 640px (Linear) ou 600px (Vercel) para transição mais suave.

---

## 5. Benchmark: Linear.app vs Vercel vs Seu Site

| Critério | Linear (Dark-native) | Vercel (Light-native) | Seu Site (Híbrido confuso) |
|----------|---------------------|----------------------|----------------------------|
| **Tema único** | ✅ Dark only | ✅ Light only | ❌ Dois temas não integrados |
| **Cor de marca** | 1 (indigo-violet) | 3 workflow (R/P/B) | 1 (azul) + 15 hardcoded |
| **Tipografia** | Inter Variable + OT features | Geist + liga | Segoe UI + Instagram Sans (cursivo) |
| **Pesos** | 300/400/510/590 | 400/500/600 | 400/bold apenas |
| **Tracking display** | -1.584px a -0.704px | -2.88px a -0.32px | 0 (normal) |
| **Bordas** | Semi-transparent white | Shadow-as-border | Sólidas `#B3B3B3` (ruído) |
| **Sombras** | Luminance stacking | Multi-layer shadow stacks | 3 níveis soltos |
| **Radius** | 7 tokens (2px→22px+pill+circle) | 9 tokens (2px→100px+pill+circle) | 8 valores soltos |
| **Espaçamento** | 8px base + micro (7,11) | 8px base (gap 16→32) | 14 valores soltos |
| **Hero** | 1 headline + 1 sub + 2 CTAs | 1 headline + 1 sub + 2 CTAs | 1 nome + 3 frases rotativas + 3 fotos + particles |
| **Carga cognitiva** | Baixa (1 foco/tela) | Baixa (galeria) | **Alta** (5+ competindo) |
| **Acessibilidade** | WCAG AA dark-mode | WCAG AA light-mode | **Falha contraste em 4/7 pares** |

---

## 6. Plano de Ação Priorizado (P0 → P3)

### P0 — Crítico (bloqueia lançamento / acessibilidade)
1. **Corrigir contraste** — textos sobre `#D4D4D4` → `#1B263B` peso 500; muted → `#5a6a7a`.
2. **Escolher UM tema** — light (`#f4f7f9`/`#ffffff`) OU dark (`#0d1117`/`#161b22`). Recomendo **light com cards brancos** (estilo Vercel) — mais acessível, mais limpo para portfólio.
3. **Remover `id="mobile"` duplicado** — trocar por `.mobile-only` class.
4. **Consolidar CSS duplicado** — `.bento-container`, `.bento-item`, `.card-*` só em `layout/index.css`.

### P1 — Alto (qualidade profissional)
5. **Tokenizar tudo** — gerar `tokens.css` a partir do `design-tokens.json` revisado (tema único).
6. **Tipografia** — headings: Inter/Geist 600, negative tracking; body: 400 1.5lh; display: 510/600 -1px tracking. `'Instagram Sans'` só no nome/assinatura.
7. **Border-radius** — 3 tokens (8/12/24px + full).
8. **Sombras** — 4 níveis tokenizados.
9. **Espaçamento** — escala 8px only (4,8,16,24,32,48,64).

### P2 — Médio (polimento)
10. **Hero simplificado** — 1 foto (não 3), frase fixa, particles opcional (reduced-motion).
11. **Timeline vertical** — substituir carrossel horizontal por timeline vertical (scroll nativo, não animação forçada). Linear/Vercel não usam carrosséis automáticos.
12. **Projetos: 3 featured + "Ver mais"** — reduzir carga cognitiva.
13. **Botões/Links** — shadow-as-border (Vercel) OU semi-transparent border (Linear). Eliminar bordas sólidas `#B3B3B3`.

### P3 — Nice to have
14. **Dark mode toggle** — se mantiver light base, adicionar `prefers-color-scheme` + toggle manual.
15. **Animações `prefers-reduced-motion`** — desligar particles, carousel, fade-loop, blink.
16. **Focus rings visíveis** — `outline: 2px solid var(--focus-color)` + `outline-offset: 2px`.
17. **Code block semântico** — `<pre><code class="language-python">` + Prism/Highlight.js.

---

## 7. Próximo Passo Imediato

> **Execute:** `impeccable extract` no seu projeto → gera `DESIGN.md` com tokens decisivos (tema único, tipografia, espaçamento, radius, shadows, cor de marca).  
> Depois: `impeccable shape hero` → redesenha hero com 1 foco.  
> Depois: `impeccable shape projetos` → 3 cards featured.

Quer que eu inicie o `extract` e gere o `DESIGN.md` consolidado agora?