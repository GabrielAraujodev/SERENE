# Serene Wellness — Design System Specification

> **Plataforma de Origem:** [Aura.build](https://aura.build)
> **Template:** Serene Wellness
> **Versão do Documento:** 1.0
> **Data de Extração:** 2026-03-08
> **Framework CSS:** Tailwind CSS (compilado)
> **Renderização:** React + Vite + Supabase (backend dinâmico)

---

## 📋 Índice

1. [Visão Geral](#1-visão-geral)
2. [Design Tokens — Cores](#2-design-tokens--cores)
3. [Design Tokens — Tipografia](#3-design-tokens--tipografia)
4. [Design Tokens — Espaçamento](#4-design-tokens--espaçamento)
5. [Design Tokens — Bordas e Raios](#5-design-tokens--bordas-e-raios)
6. [Design Tokens — Sombras](#6-design-tokens--sombras)
7. [Design Tokens — Efeitos e Animações](#7-design-tokens--efeitos-e-animações)
8. [Componentes de Interface](#8-componentes-de-interface)
9. [Layout e Grid](#9-layout-e-grid)
10. [Responsividade](#10-responsividade)
11. [Acessibilidade](#11-acessibilidade)
12. [Glossário de Tokens JSON](#12-glossário-de-tokens-json)

---

## 1. Visão Geral

O **Serene Wellness** é um template de alta fidelidade voltado para clínicas, spas e negócios de bem-estar. Utiliza uma paleta orgânica e neutra que transmite **calma, natureza e sofisticação clínica**, combinando tipografia serifada editorial com sans-serif funcional.

### Filosofia Visual
| Atributo | Descrição |
|---|---|
| **Mood Board** | Naturalista, minimalista-premium, editorial zen |
| **Paleta Dominante** | Verde-oliva escuro + Creme/Bege + Branco quente |
| **Contraste** | Alto (fundo claro vs. texto escuro) com acentos em verde-musgo |
| **Densidade** | Espaçosa — muito whitespace intencional |
| **Movimento** | Sutil (fade-in, slide-up, parallax suave) |

### Estrutura de Seções da Página
```
┌─────────────────────────────────────────────┐
│  NAVIGATION (fixo, blur backdrop)            │
├─────────────────────────────────────────────┤
│  HERO — Filosofia + Citação Editorial        │
├─────────────────────────────────────────────┤
│  COMMUNITY IMPACT — Métricas + Progress Bars │
├─────────────────────────────────────────────┤
│  BRAND MARQUEE — Logos de Parceiros          │
├─────────────────────────────────────────────┤
│  CLINICAL CARE — Cards de Serviços           │
├─────────────────────────────────────────────┤
│  APOTHECARY — Grid de Produtos               │
├─────────────────────────────────────────────┤
│  FOOTER — Links + Newsletter                 │
└─────────────────────────────────────────────┘
```

---

## 2. Design Tokens — Cores

### 2.1 Modo Claro (`:root`)

| Token CSS | Valor (HSL) | Hex Equivalente | Uso |
|---|---|---|---|
| `--background` | `0 0% 100%` | `#FFFFFF` | Fundo principal |
| `--foreground` | `0 0% 9%` | `#171717` | Texto principal |
| `--card` | `0 0% 98%` | `#FAFAFA` | Superfícies de cards |
| `--card-foreground` | `0 0% 9%` | `#171717` | Texto em cards |
| `--popover` | `0 0% 98%` | `#FAFAFA` | Popover background |
| `--popover-foreground` | `0 0% 9%` | `#171717` | Popover texto |
| `--primary` | `0 0% 9%` | `#171717` | Ações primárias |
| `--primary-foreground` | `0 0% 98%` | `#FAFAFA` | Texto sobre primary |
| `--secondary` | `0 0% 96%` | `#F5F5F5` | Ações secundárias |
| `--secondary-foreground` | `0 0% 9%` | `#171717` | Texto sobre secondary |
| `--muted` | `0 0% 96%` | `#F5F5F5` | Elementos desabilitados |
| `--muted-foreground` | `0 0% 45%` | `#737373` | Texto muted |
| `--accent` | `0 0% 96%` | `#F5F5F5` | Destaques contextuais |
| `--accent-foreground` | `0 0% 9%` | `#171717` | Texto sobre accent |
| `--destructive` | `0 84% 60%` | `#EF4444` | Erros e ações destrutivas |
| `--destructive-foreground` | `0 0% 98%` | `#FAFAFA` | Texto destrutivo |
| `--border` | `0 0% 90%` | `#E5E5E5` | Bordas padrão |
| `--input` | `0 0% 90%` | `#E5E5E5` | Campos de input |
| `--ring` | `0 0% 20%` | `#333333` | Foco ring |
| `--radius` | `0.5rem` | `8px` | Border-radius global |

### 2.2 Modo Escuro (`.dark`)

| Token CSS | Valor (HSL) | Hex Equivalente | Uso |
|---|---|---|---|
| `--background` | `0 0% 9%` | `#171717` | Fundo principal |
| `--foreground` | `0 0% 98%` | `#FAFAFA` | Texto principal |
| `--card` | `0 0% 11%` | `#1C1C1C` | Superfícies de cards |
| `--primary` | `0 0% 98%` | `#FAFAFA` | Ações primárias |
| `--primary-foreground` | `0 0% 9%` | `#171717` | Texto sobre primary |
| `--secondary` | `0 0% 13%` | `#212121` | Ações secundárias |
| `--muted` | `0 0% 13%` | `#212121` | Elementos desabilitados |
| `--muted-foreground` | `0 0% 65%` | `#A6A6A6` | Texto muted |
| `--accent` | `0 0% 13%` | `#212121` | Destaques contextuais |
| `--border` | `0 0% 20%` | `#333333` | Bordas padrão |
| `--ring` | `0 0% 80%` | `#CCCCCC` | Foco ring |
| `--destructive` | `0 63% 31%` | `#811D1D` | Erros |

### 2.3 Paleta Semântica Identificada no Template

```
┌──────────────────────────────────────────────────────┐
│  PALETA SERENE WELLNESS                               │
│                                                       │
│  ■ Verde-Oliva Escuro   #2D3A2D  ← Hero bg, nav      │
│  ■ Verde-Musgo           #3A4A3A  ← Acentos           │
│  ■ Verde-Sage            #87977A  ← Badges             │
│  ■ Creme Quente          #F5F1EB  ← Fundo sections     │
│  ■ Bege Claro            #E8E4DD  ← Cards bg           │
│  ■ Branco Quente         #FAFAF7  ← Background base    │
│  ■ Carvão                #1A1A1A  ← Texto principal     │
│  ■ Grafite               #3D3D3D  ← Texto secondary     │
│  ■ Cinza Médio           #737373  ← Labels, captions    │
│  ■ Cinza Claro           #E5E5E5  ← Bordas, divisores   │
│  ■ Community Green       #22C55E  ← Progress bars       │
│  ■ Impact Green          #16A34A  ← Métricas destaque   │
└──────────────────────────────────────────────────────┘
```

### 2.4 Tokens em CSS Custom Properties (formato de uso)
```css
/* Uso via Tailwind */
.text-foreground     → color: hsl(var(--foreground));
.bg-background       → background-color: hsl(var(--background));
.border-border       → border-color: hsl(var(--border));
.bg-primary          → background-color: hsl(var(--primary));
.text-muted-foreground → color: hsl(var(--muted-foreground));
```

---

## 3. Design Tokens — Tipografia

### 3.1 Famílias Tipográficas

| Token | Família | Categoria | Uso no Template |
|---|---|---|---|
| `font-primary` | **Inter** | Sans-serif | Corpo de texto, UI, navegação |
| `font-serif-display` | **Newsreader** | Serif Itálico | Citações editoriais, headlines hero |
| `font-heading` | **Playfair Display** | Serif Display | Títulos de seção (H1/H2) |
| `font-accent` | **Instrument Serif** | Serif | Sub-headlines, destaques |
| `font-system` | **Plus Jakarta Sans** | Sans-serif | Alternativa ao Inter para UI densa |
| `font-mono` | **Geist Mono** | Monospace | Code blocks, dados técnicos |
| `font-brand` | **Manrope** | Sans-serif | Branding, logo type |

### 3.2 Imports do Google Fonts
```css
@import "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700";
@import "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;900";
@import "https://fonts.googleapis.com/css2?family=Instrument+Serif:wght@400;500;600;700";
@import "https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400..800";
@import "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800";
@import "https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800";
@import "https://fonts.googleapis.com/css2?family=Geist+Mono:wght@300;400;500;600;700";
```

### 3.3 Escala Tipográfica

| Nível | Classe TW | Font Size | Line Height | Letter Spacing | Peso |
|---|---|---|---|---|---|
| **Display** | `text-6xl`–`text-8xl` | 3.75rem–6rem | 1.0 | `-0.05em` | 300–400 |
| **H1** | `text-4xl`–`text-5xl` | 2.25rem–3rem | 1.1 | `-0.05em` | 600 |
| **H2** | `text-3xl`–`text-4xl` | 1.875rem–2.25rem | 1.2 | `-0.03em` | 600 |
| **H3** | `text-2xl` | 1.5rem | 1.3 | `-0.03em` | 600 |
| **H4** | `text-xl` | 1.25rem | 1.4 | `-0.03em` | 600 |
| **Body Large** | `text-lg` | 1.125rem | 1.75 | `-0.01em` | 400 |
| **Body** | `text-base` | 1rem | 1.5 | `-0.01em` | 400 |
| **Body Small** | `text-sm` | 0.875rem | 1.25 | `0` | 400 |
| **Caption** | `text-xs` | 0.75rem | 1.0 | `0.05em` | 500 |
| **Overline** | `text-xs` (uppercase) | 0.75rem | 1.0 | `0.1em` | 600 |

### 3.4 Estilos Especiais

```css
/* Citação editorial Serene */
.text-serif-display {
  font-family: Newsreader, serif !important;
  font-weight: 300;
  font-style: italic;
  letter-spacing: -0.02em;
}

/* Headings globais */
h1, h2, h3, h4, h5, h6 {
  font-weight: 600;
  letter-spacing: -0.03em;
}

/* H1 e H2 ganham tracking mais apertado */
h1, h2 {
  letter-spacing: -0.05em;
}

/* Body com OpenType features */
body {
  font-family: Inter, sans-serif;
  font-feature-settings: "salt", "ss01", "ss02", "rlig" 1, "calt" 1;
  letter-spacing: -0.01em;
}
```

---

## 4. Design Tokens — Espaçamento

### 4.1 Escala de Espaçamento (Tailwind Default)

| Token | Valor | rem | Uso Contextual |
|---|---|---|---|
| `space-0` | `0px` | 0 | Reset |
| `space-0.5` | `2px` | 0.125 | Ajuste fino de ícones |
| `space-1` | `4px` | 0.25 | Padding mínimo de badges |
| `space-1.5` | `6px` | 0.375 | Gap entre ícone e label |
| `space-2` | `8px` | 0.5 | Padding horizontal de tags |
| `space-3` | `12px` | 0.75 | Padding de inputs |
| `space-4` | `16px` | 1 | Gap padrão entre elementos |
| `space-5` | `20px` | 1.25 | Padding lateral de cards |
| `space-6` | `24px` | 1.5 | Gap entre blocos de conteúdo |
| `space-8` | `32px` | 2 | Padding de seções internas |
| `space-10` | `40px` | 2.5 | Margin entre seções menores |
| `space-12` | `48px` | 3 | Margin entre seções médias |
| `space-16` | `64px` | 4 | Padding vertical de seções |
| `space-20` | `80px` | 5 | Margin entre seções grandes |
| `space-24` | `96px` | 6 | Padding vertical hero |
| `space-32` | `128px` | 8 | Espaço máximo entre seções |

### 4.2 Container

```css
.container {
  width: 100%;
  margin-right: auto;
  margin-left: auto;
  padding-right: 2rem;   /* 32px */
  padding-left: 2rem;    /* 32px */
}

/* Acima de 1400px */
@media (min-width: 1400px) {
  .container {
    max-width: 1400px;
  }
}
```

> [!IMPORTANT]
> O container utiliza `max-width: 1400px` (não o padrão Tailwind de 1280px). Este é um customização da plataforma Aura.

---

## 5. Design Tokens — Bordas e Raios

### 5.1 Border Radius

| Token | Valor | Uso |
|---|---|---|
| `--radius` | `0.5rem` (8px) | Padrão global |
| `rounded-sm` | `calc(var(--radius) - 4px)` = 4px | Badges, tags |
| `rounded-md` | `calc(var(--radius) - 2px)` = 6px | Inputs, selects |
| `rounded-lg` | `var(--radius)` = 8px | Cards, modais |
| `rounded-xl` | `0.75rem` (12px) | Cards destaque |
| `rounded-2xl` | `1rem` (16px) | Seções internas |
| `rounded-3xl` | `1.5rem` (24px) | Imagens hero |
| `rounded-full` | `9999px` | Avatares, pills |

### 5.2 Border Width

| Classe | Valor | Uso |
|---|---|---|
| `border` | `1px` | Bordas padrão |
| `border-2` | `2px` | Botões áticos, destaque |
| `border-[1.5px]` | `1.5px` | Input focus state |

---

## 6. Design Tokens — Sombras

### 6.1 Sistema de Sombras

```css
/* Small — Usado em botões, dropdowns */
.shadow-beautiful-sm {
  box-shadow:
    0px 2px 3px -1px rgba(0,0,0,.1),
    0px 1px 0px 0px rgba(25,28,33,.02),
    0px 0px 0px 1px rgba(25,28,33,.08);
}

/* Medium — Usado em cards, popover */
.shadow-beautiful-md {
  box-shadow:
    0px 0px 0px 1px rgba(0,0,0,.06),
    0px 1px 1px -.5px rgba(0,0,0,.06),
    0px 3px 3px -1.5px rgba(0,0,0,.06),
    0px 6px 6px -3px rgba(0,0,0,.06),
    0px 12px 12px -6px rgba(0,0,0,.06),
    0px 24px 24px -12px rgba(0,0,0,.06);
}

/* Large — Usado em hero cards, modais */
.shadow-beautiful-lg {
  box-shadow:
    0 2.8px 2.2px rgba(0,0,0,.034),
    0 6.7px 5.3px rgba(0,0,0,.048),
    0 12.5px 10px rgba(0,0,0,.06),
    0 22.3px 17.9px rgba(0,0,0,.072),
    0 41.8px 33.4px rgba(0,0,0,.086),
    0 100px 80px rgba(0,0,0,.12);
}
```

> [!NOTE]
> As sombras utilizam o padrão de **layered shadows** com múltiplas camadas de blur progressivo, criando uma profundidade realista e orgânica alinhada com a estética wellness.

---

## 7. Design Tokens — Efeitos e Animações

### 7.1 Animações de Scroll (Intersection Observer)

```css
/* Estado inicial — elementos invisíveis */
.animate-on-scroll:not([style*=animation]) {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1),
              transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

/* Estado animado — revelação */
.animate-on-scroll:not([style*=animation]).animate {
  opacity: 1;
  transform: translateY(0);
}
```

### 7.2 Column Reveal

```css
@keyframes columnReveal {
  0%   { clip-path: inset(0 0 100% 0); opacity: 0; }
  100% { clip-path: inset(0 0 0% 0);   opacity: 1; }
}

.col-anim {
  animation: columnReveal 1.4s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  will-change: clip-path;
}

/* Delay Classes */
.delay-1 { animation-delay: 0.1s; }
.delay-2 { animation-delay: 0.2s; }
.delay-3 { animation-delay: 0.3s; }
/* ... até delay-7 */
```

### 7.3 Fade Slide In

```css
@keyframes fadeSlideIn {
  0%   { opacity: 0; transform: translateY(30px); filter: blur(8px); }
  100% { opacity: 1; transform: translateY(0);    filter: blur(0px); }
}
```

### 7.4 Marquee Scroll (Logo Carousel)

```css
.marquee-container {
  mask-image: linear-gradient(to right, transparent, black 20%, black 80%, transparent);
  overflow: hidden;
}

.marquee-content {
  display: flex;
  gap: 4rem;
  width: max-content;
  animation: marquee-scroll 40s linear infinite;
}

.marquee-content:hover {
  animation-play-state: paused;
}

@keyframes marquee-scroll {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
```

### 7.5 Float (Elementos Decorativos)

```css
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-10px); }
}
```

### 7.6 Gradient Blur (Navbar)

```css
.gradient-blur {
  position: fixed;
  z-index: 5;
  inset: 0 0 auto 0;
  height: 12%;
  pointer-events: none;
}
/* 6 camadas de blur progressivo: 0.5px → 64px */
```

### 7.7 Curva de Easing Padrão

```
cubic-bezier(0.16, 1, 0.3, 1)
```
> Curva de easing "spring" suave — início lento, aceleração rápida, fim desacelerado. Ideal para animações orgânicas.

---

## 8. Componentes de Interface

### 8.1 Botão Primário (`.button-primary`)

```css
.button-primary {
  border-radius: var(--radius);      /* 8px */
  border-width: 1px;
  padding: 0.25rem 0.75rem;          /* 4px 12px */
  font-size: 0.75rem;                /* 12px */
  line-height: 1rem;                 /* 16px */
  color: #FFFFFF;
  background: linear-gradient(to bottom, #3B82F6, #2563EB);
  border-color: #2563EB;
  box-shadow: /* layered shadow system */;
}

.button-primary:hover {
  background: linear-gradient(to bottom, #2563EB, #1D4ED8);
}

.button-primary:disabled {
  cursor: not-allowed;
  border-color: rgba(96, 165, 250, 0.5);
  background-color: #93C5FD;
}
```

### 8.2 Botão Secundário (`.button-secondary`)

```css
.button-secondary {
  border-radius: var(--radius);
  border: 1px solid transparent;
  background-color: #FFFFFF;
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
  color: hsl(var(--foreground));
  box-shadow: /* shadow-beautiful-sm */;
}

.button-secondary:hover {
  border-color: hsl(var(--border) / 0.7);
  background-color: rgba(115, 115, 115, 0.05);
}
```

### 8.3 Shiny CTA (Animação Premium)

```css
.shiny-cta {
  border-radius: 9999px;
  padding: 1.25rem 3rem;
  font-size: 1.125rem;
  font-weight: 500;
  color: #FFFFFF;
  background: linear-gradient(#000, #000) padding-box,
    conic-gradient(from var(--gradient-angle), 
      transparent 0%, #2563EB 5%, 
      var(--gradient-shine) 15%, 
      #2563EB 30%, transparent 40%
    ) border-box;
  border: 2px solid transparent;
  animation: border-spin 2.5s linear infinite;
}
```

### 8.4 Card de Impacto (Community Impact)

| Propriedade | Valor |
|---|---|
| Background | `hsl(var(--card))` / `#FAFAFA` |
| Border | `1px solid hsl(var(--border))` |
| Radius | `rounded-xl` (12px) |
| Padding | `space-6` (24px) |
| Shadow | `shadow-beautiful-md` |
| Progress Bar BG | Verde-sage com opacidade |
| Metric Font | `text-5xl font-semibold` (Newsreader) |

### 8.5 Card de Serviço (Clinic/Apothecary)

| Propriedade | Valor |
|---|---|
| Background | `#FAFAF7` (branco quente) |
| Border | `1px solid #E5E5E5` |
| Radius | `rounded-2xl` (16px) |
| Image Aspect | `aspect-[4/3]` |
| Image Radius | `rounded-xl` (12px) |
| Title | `text-xl font-semibold` |
| Description | `text-sm text-muted-foreground` |

### 8.6 Navbar

| Propriedade | Valor |
|---|---|
| Position | `fixed`, `z-index: 50` |
| Background | `backdrop-filter: blur(64px)` com gradiente |
| Height | ~64px |
| Logo | SVG + "SERENE" em `font-manrope font-bold` |
| CTA | "Member Login" — `button-secondary` |
| Links | `text-sm font-medium text-muted-foreground` |

### 8.7 Badge / Label

```css
/* COMMUNITY IMPACT badge */
{
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #16A34A; /* green-600 */
}
/* Com dot indicator */
::before {
  content: "";
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  background-color: #22C55E; /* green-500 */
}
```

---

## 9. Layout e Grid

### 9.1 Grid System

```css
/* Layouts principais */
.grid-cols-1   → 1 coluna (mobile)
.grid-cols-2   → 2 colunas (tablet)
.grid-cols-3   → 3 colunas (desktop cards)
.grid-cols-4   → 4 colunas (grid de produtos)
.grid-cols-12  → 12 colunas (layout flexível)

/* Gaps padrão */
gap-4  → 16px (entre cards)
gap-6  → 24px (entre seções internas)
gap-8  → 32px (entre blocos de conteúdo)
```

### 9.2 Flexbox Patterns

```css
/* Hero — Layout tripartido */
.flex .gap-6 → [Imagem | Conteúdo Central | Card Lateral]

/* Navbar */
.flex .items-center .justify-between

/* Card interno */
.flex .flex-col .gap-4
```

---

## 10. Responsividade

### 10.1 Breakpoints

| Breakpoint | Prefixo TW | Largura Mínima |
|---|---|---|
| Mobile | (default) | `0px` |
| Small | `sm:` | `640px` |
| Medium | `md:` | `768px` |
| Large | `lg:` | `1024px` |
| Extra Large | `xl:` | `1280px` |
| 2XL | `2xl:` | `1400px` (customizado) |

### 10.2 Estratégias Mobile

- **Tipografia:** Escala reduzida em ~30% (ex: `text-4xl` → `text-2xl`)
- **Grid:** Colapsa de multi-coluna para single-column
- **Imagens:** `aspect-ratio` mantido, `max-width: 100%`
- **Marquee:** Velocidade reduzida, logos menores
- **Navbar:** Hamburger menu
- **Padding:** Reduzido de `8rem` para `4rem` vertical

---

## 11. Acessibilidade

### 11.1 Padrões Identificados

| Recurso | Implementação |
|---|---|
| **Contrast Ratio** | Texto `#171717` sobre `#FFFFFF` → **12.6:1** (AAA) |
| **Focus Ring** | `--ring: hsl(0 0% 20%)` com `ring-offset` |
| **Screen Reader** | Classe `.sr-only` para conteúdo acessível |
| **Touch Target** | Mínimo `44px × 44px` para ações mobile |
| **Reduced Motion** | Não detectado no CSS (recomendação: adicionar) |
| **Semantic HTML** | `section`, `nav`, `header`, `footer`, `article` |

> [!WARNING]
> **Recomendação:** Adicionar `@media (prefers-reduced-motion: reduce)` para desabilitar animações para usuários com sensibilidade a movimento.

---

## 12. Glossário de Tokens JSON

```json
{
  "design-system": "Serene Wellness",
  "version": "1.0",
  "tokens": {
    "colors": {
      "background": { "light": "#FFFFFF", "dark": "#171717" },
      "foreground": { "light": "#171717", "dark": "#FAFAFA" },
      "card":       { "light": "#FAFAFA", "dark": "#1C1C1C" },
      "primary":    { "light": "#171717", "dark": "#FAFAFA" },
      "secondary":  { "light": "#F5F5F5", "dark": "#212121" },
      "muted":      { "light": "#F5F5F5", "dark": "#212121" },
      "muted-fg":   { "light": "#737373", "dark": "#A6A6A6" },
      "border":     { "light": "#E5E5E5", "dark": "#333333" },
      "destructive":{ "light": "#EF4444", "dark": "#811D1D" },
      "accent-green":    "#22C55E",
      "accent-creme":    "#F5F1EB",
      "accent-olive":    "#2D3A2D",
      "accent-sage":     "#87977A"
    },
    "typography": {
      "font-sans":   "Inter, sans-serif",
      "font-serif":  "Newsreader, serif",
      "font-display":"Playfair Display, serif",
      "font-mono":   "Geist Mono, monospace",
      "font-brand":  "Manrope, sans-serif",
      "base-size":   "1rem",
      "scale-ratio": 1.25,
      "body-weight": 400,
      "heading-weight": 600,
      "body-tracking": "-0.01em",
      "heading-tracking": "-0.03em"
    },
    "spacing": {
      "unit": "4px",
      "scale": [0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128],
      "container-padding": "32px",
      "container-max": "1400px"
    },
    "borders": {
      "radius-sm": "4px",
      "radius-md": "6px",
      "radius-lg": "8px",
      "radius-xl": "12px",
      "radius-2xl": "16px",
      "radius-3xl": "24px",
      "radius-full": "9999px",
      "width-default": "1px"
    },
    "shadows": {
      "sm": "layered-3-levels (max 3px blur)",
      "md": "layered-6-levels (max 24px blur)",
      "lg": "layered-6-levels (max 80px blur)"
    },
    "motion": {
      "easing-default": "cubic-bezier(0.16, 1, 0.3, 1)",
      "duration-fast": "0.3s",
      "duration-normal": "0.8s",
      "duration-slow": "1.4s",
      "scroll-reveal-offset": "30px",
      "scroll-blur-initial": "8px"
    }
  }
}
```

---

> [!TIP]
> ### Como usar este Design System
> 1. **Tokens JSON** → Importação direta em Figma, Style Dictionary ou Tokens Studio
> 2. **CSS Variables** → Copie a seção `:root` para qualquer projeto CSS/Tailwind
> 3. **Google Fonts** → Use os `@import` listados na seção de Tipografia
> 4. **Componentes** → Os estilos de botão, card e navegação podem ser copiados como classes CSS utilitárias
> 5. **Animações** → Os keyframes podem ser reutilizados em qualquer projeto — a curva de easing `cubic-bezier(0.16, 1, 0.3, 1)` é especialmente efetiva para interfaces orgânicas

---

*Documento gerado automaticamente a partir da análise do CSS compilado (`index-_psxYmzd.css`, 415KB) e renderização visual da página Serene Wellness hospedada em `serene-wellness.aura.build`.*
