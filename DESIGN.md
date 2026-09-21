---
name: ReposCool
description: Directorio editorial y archivo curado de software independiente y herramientas destacadas.
colors:
  primary: "#f59e0b"
  primary-hover: "#d97706"
  accent-secondary: "#fbbf24"
  neutral-bg: "#0c0d10"
  neutral-surface: "#14161c"
  neutral-surface-hover: "#191c24"
  neutral-elevated: "#1e222c"
  border-subtle: "#222630"
  border-medium: "#2c3240"
  border-strong: "#3d4558"
  text-primary: "#f3f4f7"
  text-secondary: "#9aa0aa"
  text-tertiary: "#636b78"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "clamp(2.2rem, 4.8vw, 3.8rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "clamp(1.5rem, 3vw, 2.2rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "1.12rem"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.04em"
rounded:
  xs: "4px"
  sm: "6px"
  md: "10px"
  lg: "14px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral-bg}"
    rounded: "{rounded.sm}"
    padding: "9px 18px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    backgroundColor: "{colors.neutral-surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.sm}"
    padding: "9px 18px"
  card-specimen:
    backgroundColor: "{colors.neutral-surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
    padding: "18px"
---

# Design System: ReposCool

## Overview

**Creative North Star: "Atelier Specimen / The Curated Index"**

ReposCool trata cada proyecto de software como un espécimen notable en un catálogo editorial de alta calidad. Rechaza las cuadrículas genéricas de tarjetas monocromáticas y los feeds ruidosos de redes sociales; en su lugar, ofrece una composición con ritmo, fondo carbón cálido y profundo (`#0c0d10`), superficies grafito calibradas (`#14161c`) y un acento ámbar/dorado de precisión (`#f59e0b`) que guía la atención sin saturar.

La experiencia prioriza la dignidad de cada proyecto: imágenes enmarcadas con sutil respuesta al hover, jerarquía tipográfica legible sin artefactos decorativos vacíos, etiquetas técnicas con estética de archivo (`JetBrains Mono`) y acceso directo a la acción (código, producto y origen legítimo).

**Key Characteristics:**
- **Atmósfera Atelier**: Fondo oscuro cálido con profundidad real, evitando el negro plano artificial (#000000) o el gris genérico.
- **Acento de Precisión**: Ámbar dorado como señal de valor, reservado para focos, elementos activos e interacción primaria.
- **Tipografía Asertiva**: Titulares que hablan por sí mismos, combinados con micro-etiquetas monoespaciadas para metadatos y contadores.
- **Superficies Thematizadas**: Selección, barras de scroll, caret y focus-visible completamente integrados en la identidad.

## Colors

Paleta restrained de carbón oscuro cálido con contraste estricto AA (≥4.5:1) y acento dorado ámbar funcional.

### Primary
- **Precision Amber** (`#f59e0b`): Utilizado en el botón primario de acción, badges activos, bordes de foco y detalles de marca.
- **Amber Glow / Hover** (`#d97706` / `#fbbf24`): Transición activa para interacciones y títulos al pasar el cursor.

### Neutral
- **Deep Carbon Canvas** (`#0c0d10`): Lienzo global de la aplicación.
- **Specimen Slate Surface** (`#14161c`): Superficie de tarjetas, paneles y contenedores.
- **Surface Hover** (`#191c24`): Estado hover de tarjetas y botones secundarios.
- **Elevated Docket** (`#1e222c`): Superficie elevada para dockets numéricos, barras y modales.
- **Graphite Border Subtle** (`#222630`): Divisores de 1px y marcos de tarjetas en reposo.
- **Graphite Border Medium** (`#2c3240`): Bordes en estado interactivo o activo.
- **Ivory Main Text** (`#f3f4f7`): Tipografía principal para titulares y lectura destacada.
- **Muted Gray Text** (`#9aa0aa`): Descripciones y texto secundario con contraste comprobado.
- **Dim Technical Text** (`#636b78`): Etiquetas monoespaciadas, fechas y metadatos complementarios.

### Named Rules
**The Rarity Rule.** El ámbar primario (`#f59e0b`) ocupa menos del 10% del área visual de cualquier vista. Su escasez es lo que le otorga autoridad.

## Typography

**Display Font:** Plus Jakarta Sans (con fallback a sistema moderno `-apple-system, BlinkMacSystemFont, Segoe UI, Roboto`)
**Body Font:** Plus Jakarta Sans
**Label/Mono Font:** JetBrains Mono, monospace

**Character:** Tipografía geométrica humanista con tracking ajustado (-0.025em a -0.035em) para titulares de gran presencia, balanceada con una monoespaciada técnica para metadatos de archivo y contadores numéricos tabulares.

### Hierarchy
- **Display** (800 weight, `clamp(2.2rem, 4.8vw, 3.8rem)`, line-height 1.05): Título del Hero editorial.
- **Headline** (700 weight, `clamp(1.8rem, 4vw, 2.6rem)`, line-height 1.2): Encabezados de detalle y panel.
- **Title** (700 weight, `1.12rem`, line-height 1.35): Títulos de tarjetas de proyectos.
- **Body** (400/500 weight, `0.95rem`, line-height 1.6-1.75, max 72ch): Descripciones y sinopsis de proyectos.
- **Label** (500/600 weight, `0.75rem`, letter-spacing 0.04em, monospace): Categorías, tags técnicos, metadatos y fechas.

### Named Rules
**The Self-Carrying Heading Rule.** Ningún titular lleva kicker o eyebrow encima. El titular lleva su propio peso y declara la intención directamente.

## Layout

- **Ancho del contenedor**: `min(1240px, calc(100% - 48px))` para la superficie principal; `min(960px, calc(100% - 48px))` para la ficha de detalle editorial.
- **Cuadrícula responsive**: `repeat(auto-fill, minmax(330px, 1fr))` con separación generosa de `22px`. Adaptable a 1 columna en teléfonos (<640px) y 2 columnas en tablet (<860px).
- **Ritmo vertical**: Separación de 48px a 80px entre secciones principales, con mayor espacio antes de los títulos que después de ellos.

## Elevation & Depth

ReposCool combina bordes nítidos de grafito (`1px solid var(--border-subtle)`) con elevaciones sutiles de desenfoque suave. No se utilizan sombras duras de bloque sin blur ni halos de color sin offset.

### Shadow Vocabulary
- **Shadow Small** (`0 2px 8px rgba(0, 0, 0, 0.25)`): Tarjetas de proyectos en estado de reposo.
- **Shadow Medium** (`0 6px 20px rgba(0, 0, 0, 0.35)`): Tarjetas al elevarse en hover (`transform: translateY(-3px)`).
- **Shadow Large** (`0 16px 48px rgba(0, 0, 0, 0.5)`): Modales y fichas de detalle en gran formato.

### Named Rules
**The Elevation Lift Rule.** La elevación acompaña al movimiento táctil: las tarjetas reposan planas con borde sutil y ganan elevación suave de 3px al interactuar con el puntero.

## Shapes

- **Esquinas**: Lenguaje coherente de bordes suavemente redondeados: `14px` para tarjetas y paneles (`--radius-lg`), `10px` para inputs y previews (`--radius-md`), `6px` para botones (`--radius-sm`), y `4px` para micro-etiquetas de archivo (`--radius-xs`).
- **Encuadre de imagen**: Las imágenes de proyectos van enmarcadas con borde inferior de 1px y ligero zoom interno `scale(1.03)` al hover sin desbordar el contenedor.

## Components

### Buttons
- **Shape**: Bordes precisos de 6px (`--radius-sm`) con tipografía semibold (600/700).
- **Primary**: Fondo ámbar (`#f59e0b`), texto carbón oscuro (`#0c0d10`), sombra sutil ámbar al hover.
- **Secondary**: Superficie carbón (`#14161c`), borde de 1px grafito (`#222630`), texto blanco marfil.
- **Hover / Focus**: Transición suave (150ms cubic-bezier), anillo de foco doble contrastado.

### Category & Tag Pills
- **Style**: Botones tipo píldora de archivo (`specimen-pill`) con fondo de superficie, borde de 1px y tipografía nítida.
- **Active State**: Fondo ámbar sólido con tipografía negra para la categoría activa.

### Project Cards
- **Structure**: Contenedor vertical con encuadre de imagen superior, cabecera con categorías, título con transición ámbar en hover, sinopsis de 3 líneas con `-webkit-line-clamp`, tags técnicos monoespaciados, metadatos y botones de acción rápida ("Abrir Proyecto", "Fuente", "Compartir").

### Inputs & Search
- **Style**: Fondo de superficie (`#14161c`), borde grafito, icono de búsqueda alineado y badge de atajo de teclado (`⌘K`) integrado.
- **Focus**: Resplandor suave ámbar de 3px (`rgba(245, 158, 11, 0.12)`) y borde ámbar nítido.

### Modales & Diálogos
- **Backdrop**: Desenfoque suave (12px blur) con opacidad oscura del 80%.
- **Container**: Contenedor centrado con elevación grande, botón de cierre estilizado con tecla `Escape` vinculada.

## Do's and Don'ts

### Do:
- **Do** preservar el balance del fondo carbón cálido (`#0c0d10`) para mantener la elegancia editorial.
- **Do** usar `tabular-nums` en contadores y fechas para garantizar alineación limpia.
- **Do** proporcionar enlaces directos visibles tanto al repositorio/código como a la fuente original de descubrimiento.
- **Do** mantener el contraste de texto secundario y placeholders por encima de 4.5:1.

### Don't:
- **Don't** agregar texto con gradientes o efectos metálicos.
- **Don't** colocar etiquetas o eyebrows decorativos ("HERRAMIENTAS", "NOVEDAD") arriba de los titulares principales.
- **Don't** usar fondos negros puros desprovistos de profundidad (#000000) ni efectos de cristal falso exagerados.
- **Don't** aplicar sombras duras con blur cero (`box-shadow: 4px 4px 0`).
