---
description: Regla obligatoria del sistema de diseño visual LinguaLife UI v2.0 para todas las nuevas features, componentes y rediseños.
---

# Regla Obligatoria: Sistema de Diseño Visual LinguaLife (v2.0)

**Fuente única de verdad (Single Source of Truth):** `docs/LINGUALIFE_DESIGN_SYSTEM.md`

Esta regla es un **requerimiento obligatorio** para **todas las nuevas features, páginas, flujos, componentes y rediseños visuales** en todo el proyecto LinguaLife (`apps/web`, `apps/curator`, `/student`, `/classroom`, Pocket Coach web, landings y piezas de producto).

---

## 1. Flujo obligatorio antes de diseñar o programar UI

1. **Lee `docs/LINGUALIFE_DESIGN_SYSTEM.md` completo** antes de diseñar o implementar cualquier pantalla, componente o cambio visual, para consultar los tokens CSS exactos, el catálogo de componentes (Sección 6) y el protocolo para componentes nuevos (Sección 7).
2. **Ignora el sistema legado:** el archivo archivado `docs/archive/DESIGN_SYSTEM_LEGACY_CELADON.md` y los estilos Claymorphism legados (`apps/web/styles/celadon.css`, variables `--clay`, `--well`, `--gloss`, `--lip`, sombras 3D o brillos `::before`) están **obsoletos** y **prohibidos** en cualquier feature nueva o rediseño. No los copies ni extiendas (y no alteres vistas legadas fuera de alcance salvo que el usuario pida refactorizarlas).
3. **Si creas un componente que no existe aún en el catálogo**, sigue los **6 pasos del Protocolo para nuevos componentes** (Sección 7 de `docs/LINGUALIFE_DESIGN_SYSTEM.md`) y sus recetas de referencia (modales, tablas, reproductor de audio, dropdowns, skeletons, tabs).

---

## 2. Directivas inviolables (siempre activas)

### Tokens semánticos y color (WCAG AA ≥ 4.5:1)
- **Usa siempre tokens semánticos CSS** (`--canvas`, `--card`, `--surface-2`, `--line`, `--line-strong`, `--ink`, `--ink-2`, `--ink-3`, `--action-primary`, `--action-guide`, `--action-ai`, `--feedback-success`, `--feedback-danger`, `*-bg`, `*-ink`). Si usas Tailwind o CSS-in-JS, enlaza las clases a estas variables (`bg-[var(--card)]`, `text-[var(--ink)]`, etc.).
- **Prohibido hardcodear colores HEX sueltos** en componentes o usar primitivos de marca directamente sobre texto sin validar contraste.
- **Contraste obligatorio en modo claro Y modo oscuro** (`prefers-color-scheme` y `[data-theme="light"|"dark"]`):
  - **NUNCA** pongas texto blanco sobre `#FDBA3B`, `#1AC1E7`, `#7CCFB0`, `#34D399` ni `#FF5076`. Para acciones destructivas/error con texto blanco usa siempre `--feedback-danger` (`#D62853`).
  - **NUNCA** uses `--yellow`, `--cyan` o `--pink` directamente como color de texto sobre `--card` blanco; usa siempre `--feedback-warn-ink`, `--guide-ink` o `--feedback-danger-ink`.
  - Si una pieza editorial usa fondo claro fijo (`--cream`), aísla localmente su texto en `#26292E`.
- **Máximo 1 CTA primario lleno (amarillo `--action-primary`) por pantalla.**

### Física visual: 100% plano + proporción 85 / 15
- **Botones 100% planos:** prohibido sombras duras 3D (`box-shadow: 0 4px 0 ...`), brillos plásticos `::before` o estilos Claymorphism (`--clay`, `--well`).
- **Proporción 85 / 15:**
  - **85% — Nivel 1 (Superficie plana):** contenido en flujo (tarjetas `.tile`, formularios, tablas, reproductores, calendarios) usa `--card` o `--surface-2` con borde `1.5px solid var(--line)` y **cero `box-shadow`**.
  - **15% — Nivel 2 (Vidrio líquido `.glass`):** reservado **solo para capas flotantes** (header fijo, drawers, popovers, toasts). **Máximo 2 capas `.glass` visibles simultáneamente por viewport.** Prohibido usar `.glass` en botones, inputs, quizzes, tarjetas de lectura larga o vidrio sobre vidrio.

### Tipografía, geometría y movimiento
- **Máximo 3 familias tipográficas:** `Plus Jakarta Sans` (`--f-ui`), `Inter` (`--f-body`) y `JetBrains Mono` (`--f-mono`).
- **Espaciado en múltiplos de `4px`** (`--s-1` a `--s-7`) y **radios del sistema** (`--r-sm: 8px`, `--r-md: 12px`, `--r-lg: 20px`, `--r-xl: 28px`, `--r-pill: 999px`).
- **Curvas de transición:** `--t-fast` (`120ms ease`), `--t-base` (`200ms ease`), `--t-sheet` (`320ms cubic-bezier(.2, .85, .25, 1)`). Respeta siempre `prefers-reduced-motion: reduce` y `prefers-reduced-transparency: reduce`.

### Iconografía, marca y copy (UX Writing)
- **Iconografía SVG unificada:** usa únicamente iconos SVG de trazo (`viewBox="0 0 24 24"`, `stroke-width="2.1"`, estilo Lucide/Tabler). **Prohibido usar emojis del sistema operativo** en botones, insignias, navegación o títulos de UI.
- **Logotipo oficial:** usa siempre el SVG oficial (`#logo` / `#iso`); prohibido recrear `LinguaLife` con fuentes del sistema o alterarlo.
- **Regla de Oro de Marca (Inviolable):** nunca muestres `LDS`, `The Logic Decoder System` ni `Matemáticas del Lenguaje` en ninguna interfaz, copy, tooltip o `alt` visible al alumno. Usa siempre **bloques de sentido** (*Protagonista + Momento + Acción*).
- **Posicionamiento premium y tono:** español cercano, directo y accionable; sin gamificación infantil/punitiva (*"3 vidas"*, corazones punitivos, confeti excesivo).

### Accesibilidad, HTML semántico y estados
- **HTML semántico real:** `<button type="button">`, `<a href="...">`, `<dialog>`, `<input>`, `<select>`; nunca `<div>` ni `<span>` como botones.
- **6 estados obligatorios** en todo componente interactivo: Default, Hover, Active (`scale(.982)` en botones), Focus-visible (`outline: 2.5px solid var(--cyan); outline-offset: 2px`), Disabled y Loading/Empty/Error cuando dependa de datos remotos.
- **Teclado y responsive:** navegación completa por teclado (`Tab`, `Enter`/`Space`, `Escape` en overlays), áreas táctiles mínimas de `38px` (compacto) / `46px` (estándar), y soporte sin desbordamiento desde `360px` hasta `1280px+`.

---

## 3. Validación obligatoria antes de entregar

Antes de dar por terminada cualquier feature, diseño o componente de UI, verifica los **10 puntos del Checklist final** de la Sección 8 de `docs/LINGUALIFE_DESIGN_SYSTEM.md` (botones planos, solo tokens semánticos, contraste WCAG AA claro/oscuro, máx. 1 CTA primario y 2 capas `.glass`, SVG `2.1px` sin emojis, logo SVG oficial, cero jerga interna prohibida, HTML semántico + teclado, responsive `360px–1280px+`, y media queries de preferencia del usuario).
