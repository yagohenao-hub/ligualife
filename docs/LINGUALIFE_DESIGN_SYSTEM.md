# LinguaLife — UI Design System Specification (v2.0)

> **Propósito de este documento:** Fuente única de verdad (*Single Source of Truth*) diseñada para que **agentes de desarrollo (IA)** y **desarrolladores humanos** implementen interfaces consistentes en toda la plataforma de **LinguaLife** (`/student`, `/classroom`, Pocket Coach web y piezas de producto), y sepan exactamente **cómo diseñar y construir componentes nuevos** que aún no estén definidos.
>
> **Referencias visuales complementarias:**
> - Guía interactiva viva: `LinguaLife · Sistema de diseño UI.html`
> - Identidad corporativa base: `MANUAL_DE_MARCA_LINGUALIFE.html`

---

## 0. Directivas rápidas para agentes de desarrollo

Antes de escribir o modificar cualquier código de UI en LinguaLife, cumple estas reglas sin excepción:

1. **Consume siempre tokens semánticos CSS** (`--card`, `--ink`, `--action-primary`, `--feedback-danger-ink`). Nunca escribas colores HEX sueltos en componentes ni uses colores primitivos directo sobre texto sin validar contraste.
2. **Botones 100% planos:** prohibido usar sombras duras 3D (`box-shadow: 0 4px 0 ...`), brillos plásticos `::before` o estilos Claymorphism (`--clay`, `--well`).
3. **Proporción 85 / 15:** el 85% de la pantalla son superficies planas con bordes finos (`1.5px`); el 15% es vidrio líquido óptico (`.glass`) reservado **solo para capas flotantes** (máximo 2 capas de vidrio visibles simultáneamente por viewport).
4. **Contraste WCAG AA obligatorio (≥ 4.5:1)** en modo claro **y** modo oscuro.
5. **Iconografía vectorial unificada:** usa exclusivamente iconos SVG de trazo (`stroke-width: 2.1`, `viewBox="0 0 24 24"`, estilo Lucide/Tabler). Prohibido usar emojis del sistema operativo en botones, insignias, navegación o títulos de UI.
6. **Regla de Oro de Marca (Inviolable):** nunca muestres las siglas `LDS`, `The Logic Decoder System` ni `Matemáticas del Lenguaje` en ninguna interfaz, copy, tooltip o texto alternativo visible al alumno. Usa siempre **bloques de sentido** (*Protagonista + Momento + Acción*).
7. **HTML semántico real:** los botones son `<button type="button">` o `<a href="...">`, nunca `<div>` ni `<span>` con clase `.btn`.

---

## 1. Identidad, posicionamiento y voz

### Arquetipo y contexto de negocio
- **Arquetipo:** *El Sabio + El Entrenador de Élite (The Sage + Elite Coach)*.
- **Público y propuesta:** adultos profesionales, jóvenes y padres que pagan coaching privado 1-a-1 + entrenador IA 24/7 en WhatsApp (ticket premium desde `$450.000 COP/mes`).
- **Implicación visual:** la interfaz debe sentirse **clara, cálida, moderna y confiable** — nunca infantil, de juguete ni sobrecargada de gamificación agresiva.
- **Anti-patrones prohibidos:** no importar mecánicas ajenas al producto como *"3 vidas"*, corazones punitivos, confeti excesivo o botones gruesos tipo juego casual.

### Reglas del logotipo
- Usa siempre el **SVG oficial** (`#logo` para wordmark completo, `#iso` para avatar/favicon) respetando el área de resguardo mínima `1X`.
- **Prohibido:** recrear el texto `LinguaLife` con fuentes del sistema en el header, deformar proporciones, rotar, añadir sombras/halos neón o alterar los colores del isotipo.

### Tono y microcopy (UX Writing)
- Español cercano, directo, claro y accionable.
- **Avisos y errores:** di qué pasó y qué hacer a continuación. Evita disculpas vacías (*"Lo sentimos mucho..."*) y jerga gramatical académica (*"pretérito pluscuamperfecto"*).
  - Bien: `No pudimos guardar el cambio. Revisa tu conexión e inténtalo de nuevo.`
  - Mal: `Error 500: Lo sentimos, ocurrió un problema inesperado.`

---

## 2. Tokens CSS (Fuente única de verdad)

Copia e importa este bloque como base global del proyecto. Si usas **Tailwind CSS** o **CSS-in-JS**, mapea tus clases directamente a estas variables CSS (por ejemplo, `bg-[var(--card)]`, `text-[var(--ink)]`, `border-[var(--line)]`) para que el cambio de tema claro/oscuro funcione automáticamente sin duplicar estilos.

```css
:root {
  /* 1. Primitivos de marca (Manual Oficial v1.0) */
  --yellow: #FDBA3B;
  --yellow-hover: #F2AA24;
  --cyan: #1AC1E7;
  --cyan-hover: #10B0D6;
  --pink: #FF5076;
  --purple: #8C31C5;
  --purple-hover: #7926AE;
  --jade: #7CCFB0;
  --jade-hover: #68C1A0;
  --cream: #E7D7B3;      /* Uso exclusivo: campañas y piezas editoriales */
  --charcoal: #26292E;

  /* 2. Neutros y superficies (Modo claro) */
  --canvas: #F4F6FB;
  --card: #FFFFFF;
  --surface-2: #EAEFF8;
  --line: #DCE3EF;
  --line-strong: #C4CFE2;
  --ink: #1E242B;
  --ink-2: #4E596B;
  --ink-3: #647084;

  /* 3. Tokens semánticos WCAG AA (Modo claro) */
  --action-primary: var(--yellow);
  --action-primary-hover: var(--yellow-hover);
  --on-primary: var(--charcoal);

  --action-guide: var(--cyan);
  --action-guide-hover: var(--cyan-hover);
  --on-guide: var(--charcoal);
  --guide-ink: #076B88;
  --guide-bg: #E6F7FC;

  --action-ai: var(--purple);
  --action-ai-hover: var(--purple-hover);
  --on-ai: #FFFFFF;
  --ai-ink: #7223A5;
  --ai-bg: #F4EBFA;

  --feedback-success: var(--jade);
  --feedback-success-hover: var(--jade-hover);
  --on-success: var(--charcoal);
  --feedback-success-ink: #135340;
  --feedback-success-bg: #E7F7F0;

  --feedback-danger: #D62853;
  --feedback-danger-hover: #BE1F47;
  --on-danger: #FFFFFF;
  --feedback-danger-ink: #B91C47;
  --feedback-danger-bg: #FDECEF;

  --feedback-warn-ink: #8C5500;
  --feedback-warn-bg: #FEF6E4;

  /* 4. Vidrio líquido puro (15% — solo capas flotantes) */
  --glass-bg: rgba(255, 255, 255, .76);
  --glass-edge: rgba(255, 255, 255, .85);
  --glass-shadow: 0 12px 32px -8px rgba(15, 23, 42, .12), 0 2px 6px rgba(15, 23, 42, .05);
  --glass-blur: blur(20px) saturate(1.6);
  --glass-tint-ok: rgba(231, 247, 240, .86);
  --glass-tint-err: rgba(253, 236, 239, .88);

  /* 5. Tipografía (2 sans + 1 mono) */
  --f-ui: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  --f-body: 'Inter', system-ui, -apple-system, sans-serif;
  --f-mono: 'JetBrains Mono', ui-monospace, monospace;

  /* 6. Forma, espacio, movimiento y capas */
  --r-sm: 8px;
  --r-md: 12px;
  --r-lg: 20px;
  --r-xl: 28px;
  --r-pill: 999px;
  --bw: 1.5px;

  --s-1: 4px;
  --s-2: 8px;
  --s-3: 12px;
  --s-4: 16px;
  --s-5: 24px;
  --s-6: 32px;
  --s-7: 48px;

  --t-fast: 120ms ease;
  --t-base: 200ms ease;
  --t-sheet: 320ms cubic-bezier(.2, .85, .25, 1);

  --z-nav: 20;
  --z-drawer: 30;
  --z-sheet: 40;
  --z-toast: 50;

  color-scheme: light;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --jade: #34D399;
    --jade-hover: #26C089;
    --canvas: #0B0F15;
    --card: #141A24;
    --surface-2: #1C2432;
    --line: #273142;
    --line-strong: #3A475E;
    --ink: #F1F5F9;
    --ink-2: #9AA7BC;
    --ink-3: #7E8CA3;

    --guide-ink: #56D4F2;
    --guide-bg: rgba(26, 193, 231, .14);
    --ai-ink: #D49BFF;
    --ai-bg: rgba(140, 49, 197, .18);

    --feedback-success: var(--jade);
    --feedback-success-ink: #6EE7B7;
    --feedback-success-bg: rgba(52, 211, 153, .14);

    --feedback-danger: #D62853;
    --feedback-danger-hover: #E63560;
    --feedback-danger-ink: #FF7A97;
    --feedback-danger-bg: rgba(255, 80, 118, .16);

    --feedback-warn-ink: #FDC860;
    --feedback-warn-bg: rgba(253, 186, 59, .14);

    --glass-bg: rgba(20, 26, 36, .78);
    --glass-edge: rgba(255, 255, 255, .14);
    --glass-shadow: 0 16px 38px -8px rgba(0, 0, 0, .55), 0 2px 8px rgba(0, 0, 0, .35);
    --glass-tint-ok: rgba(16, 46, 38, .86);
    --glass-tint-err: rgba(56, 18, 29, .88);

    color-scheme: dark;
  }
}

/* Replicar el mismo bloque anterior bajo :root[data-theme="dark"] para toggle manual */
```

---

## 3. Reglas de color y matriz de contraste (WCAG AA)

Cada color tiene un trabajo único. **Nunca uses color de marca por decoración aleatoria.**

| Rol | Token de relleno | Texto sobre relleno | Tinta sobre fondo claro / oscuro | Uso permitido |
| :--- | :--- | :--- | :--- | :--- |
| **Acción principal** | `--action-primary` (`#FDBA3B`) | `#26292E` (**8.5:1 AAA**) | `#8C5500` / `#FDC860` | CTA principal (agendar, entrar a clase, iniciar). Máximo 1 por pantalla. |
| **Guía / Activo** | `--action-guide` (`#1AC1E7`) | `#26292E` (**6.8:1 AA**) | `#076B88` / `#56D4F2` | Avanzar flujo, foco, estado seleccionado, pestaña activa, enlaces. |
| **IA / Nivel** | `--action-ai` (`#8C31C5`) | `#FFFFFF` (**6.2:1 AA**) | `#7223A5` / `#D49BFF` | Pocket Coach IA, nivel CEFR (B1→B2), plan intensivo. |
| **Éxito / Progreso** | `--feedback-success` (`#7CCFB0` / `#34D399`) | `#26292E` (**7.9:1 AAA**) | `#135340` / `#6EE7B7` | Confirmaciones, aciertos, clases vistas, constancia. |
| **Error / Destructivo** | `--feedback-danger` (`#D62853`) | `#FFFFFF` (**4.9:1 AA**) | `#B91C47` / `#FF7A97` | Errores de validación, cancelar/salir de sala, alerta ventana 24h. |
| **Editorial / Campaña** | `--cream` (`#E7D7B3`) | `#26292E` | N/A | Exclusivo para anuncios, banners editoriales o certificados. Nunca fondo de app. |

### Restricciones críticas de contraste
- **NUNCA pongas texto blanco sobre `#FDBA3B`, `#1AC1E7`, `#7CCFB0` o `#34D399`.**
- **NUNCA pongas texto blanco sobre `#FF5076`** (contraste `3.15:1`, falla AA). Para botones rojos/rosa con texto blanco usa `--feedback-danger` (`#D62853`).
- **NUNCA uses `--yellow`, `--cyan` o `--pink` directamente como color de texto sobre `--card` blanco.** Usa siempre `--feedback-warn-ink`, `--guide-ink` o `--feedback-danger-ink`.
- Si una pieza editorial tiene fondo claro fijo (como un anuncio en `--cream`), **aísla sus colores de texto localmente** (`#26292E`) para que activar el modo oscuro no cambie el texto a blanco sobre fondo crema.

---

## 4. Tipografía, escala, forma y movimiento

### Familias tipográficas (máximo 3 en producto)
- **`Plus Jakarta Sans` (`--f-ui`, pesos `600, 700, 800`):** Display, encabezados, etiquetas, navegación y botones. Es el equivalente digital oficial de *Andes* (reservada para campañas/impresos).
- **`Inter` (`--f-body`, pesos `400, 500, 600`):** Prosa, lecturas cortas (<100 palabras), descripciones y campos de formulario.
- **`JetBrains Mono` (`--f-mono`, pesos `500, 700`):** Métricas, porcentajes, temporizadores de clase, PINs y código.

### Escala tipográfica

| Nivel | Familia / Peso | Tamaño / Interlineado | Tracking | Uso |
| :--- | :--- | :--- | :--- | :--- |
| Display / H1 | `--f-ui` · `800` | `clamp(2.15rem, 4.6vw, 3.35rem)` / `1.1` | `-0.03em` | Hero / pantallas de bienvenida |
| Título / H2 | `--f-ui` · `800` | `clamp(1.5rem, 2.6vw, 2rem)` / `1.15` | `-0.025em` | Encabezados de vista o sección |
| Subtítulo / H3 | `--f-ui` · `700` | `1.05rem` / `1.2` | `-0.02em` | Títulos de tarjeta y modal |
| UI / Botón | `--f-ui` · `700` | `0.94rem` (sm: `0.84rem`) / `1` | `-0.01em` | Botones, tabs, labels |
| Cuerpo | `--f-body` · `400` | `1rem` / `1.6` | `0` | Texto principal, párrafos, inputs |
| Secundario | `--f-body` · `400` | `0.88rem` / `1.5` | `0` | Ayudas, descripciones, metadata (`--ink-2`) |
| Datos | `--f-mono` · `700` | `0.82rem` / `1.4` | `0` | Timers, XP, porcentajes, PINs |

### Geometría y elevación
- **Espaciado:** estrictamente múltiplos de `4px` (`--s-1` a `--s-7`).
- **Radios:**
  - `8px` (`--r-sm`): chips pequeños, ítems de menú internos.
  - `12px` (`--r-md`): botones, inputs, opciones seleccionables, toasts.
  - `20px` (`--r-lg`): tarjetas (`.tile`), hojas flotantes (`.sheet`), paneles.
  - `28px` (`--r-xl`): contenedores de alto impacto o modales grandes.
  - `999px` (`--r-pill`): badges, barras de progreso, barra superior flotante.
- **3 únicos niveles de elevación:**
  - **Nivel 0 — Lienzo:** `--canvas`.
  - **Nivel 1 — Superficie plana:** `--card` o `--surface-2` + borde `1.5px solid var(--line)`, **sin `box-shadow`**.
  - **Nivel 2 — Vidrio flotante:** `.glass` con borde `1px solid var(--glass-edge)` + `--glass-shadow` + `backdrop-filter`.
- **Curvas de movimiento:**
  - Interacciones inmediatas (hover/active/toggles): `120ms ease` (`--t-fast`).
  - Apariciones / cambios de estado: `200ms ease` (`--t-base`).
  - Hojas flotantes / toasts / drawers: `320ms cubic-bezier(.2, .85, .25, 1)` (`--t-sheet`).
  - **Obligatorio:** respetar `@media (prefers-reduced-motion: reduce)` y `@media (prefers-reduced-transparency: reduce)`.

---

## 5. Iconografía

- **Formato:** SVG inline o sprite con `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="2.1"`, `stroke-linecap="round"`, `stroke-linejoin="round"`.
- **Tamaños estándar:** `16px` (`.ic.sm` dentro de badges/botones pequeños), `20px` (`.ic` default en botones y navegación), `24px` (`.ic.lg` en estados vacíos o encabezados).
- **Si necesitas un ícono nuevo:** usa un ícono compatible de **Lucide** con el mismo `stroke-width="2.1"`. Nunca mezcles íconos rellenos (*solid*) con íconos de contorno ni insertes emojis nativos.

---

## 6. Catálogo de componentes existentes

### 6.1 Botones planos (`.btn`)
- **Regla física:** completamente planos, sin sombra inferior 3D ni gradiente/brillo interno.
- **Tamaños:** default `min-height: 46px; padding: .78rem 1.3rem`, compacto `.sm` (`min-height: 38px`), bloque `.block` (`width: 100%`), circular `.icon-only` (`40×40px`).
- **Variantes:**
  - `.btn` — Primario (`--action-primary`, texto carbón). **Máximo 1 por pantalla.**
  - `.btn.cyan` — Guía / Avanzar (`--action-guide`, texto carbón).
  - `.btn.jade` — Confirmar éxito (`--feedback-success`, texto carbón).
  - `.btn.purple` — Plan intensivo / IA (`--action-ai`, texto blanco).
  - `.btn.danger` — Acción destructiva (`--feedback-danger`, texto blanco).
  - `.btn.ghost` — Secundario con borde (`--card`, borde `--line-strong`, texto `--ink`).
  - `.btn.soft` — Terciario suave (`--surface-2`, texto `--ink`).
- **Estados:** `:hover` cambia a `--btn-hover`; `:active` aplica `transform: scale(.982)`; `:focus-visible` muestra `outline: 2.5px solid var(--cyan); outline-offset: 2px`; `:disabled` pasa a `--surface-2`, texto `--ink-3`, borde `--line`, sin hover ni escala.

```html
<button type="button" class="btn">Agendar clase</button>
<button type="button" class="btn ghost">Más tarde</button>
<button type="button" class="btn danger sm">Cancelar clase</button>
```

### 6.2 Vidrio líquido (`.glass`)
- **Variantes:**
  - `.glass` — Regular (76%–78% opacidad). Header fijo, menú móvil, avisos neutros.
  - `.glass.tint-ok` / `.glass.tint-err` — Hojas de feedback y toasts de estado.
  - `.glass.scrim` — Fondo oscuro `rgba(15,20,29,.62)` + texto `#FFFFFF` para superponerse a fotos, videos o degradados intensos.
- **Prohibido usar `.glass` en:** botones, inputs, opciones de quiz, tarjetas de lectura larga, fondos de página o vidrio sobre vidrio.

### 6.3 Tarjetas (`.tile`)
- Superficie plana: `background: var(--card); border: 1.5px solid var(--line); border-radius: var(--r-lg); padding: 1.35rem;`.
- Para destacar una tarjeta prioritaria (ej. *Próxima clase 1-a-1*), cambia **solo el color del borde** (`border-color: var(--cyan)`) manteniendo fondo `--card`. Evita llenar tarjetas completas con colores saturados uno al lado del otro.

### 6.4 Insignias (`.badge`)
- Forma pill (`999px`), fondo suave semántico (`*-bg`), tinta semántica (`*-ink`), borde translúcido del mismo tono.
- Variantes: `.badge` (neutro), `.badge.warn`, `.badge.ok`, `.badge.guide`, `.badge.ai`, `.badge.err`.

### 6.5 Campos de formulario (`.field`, `.lb`, `.help`)
- Altura cómoda (`padding: .75rem .95rem`), borde `1.5px solid var(--line-strong)`, radio `--r-md`.
- **En foco:** borde `--cyan` + anillo suave `0 0 0 3px color-mix(in srgb, var(--cyan) 22%, transparent)`.
- **Error:** clase `.err` + `aria-invalid="true"` + mensaje `<div class="help err">` conectado por `aria-describedby`.
- **Correcto:** clase `.ok` + `<div class="help ok">`.

### 6.6 Progreso (`.bar`), opciones (`.opt`) y selector de horario (`.slot-btn`)
- **Progreso:** pista plana de `10px`, fondo `--line`, relleno `--feedback-success` o `--action-ai`, con `role="progressbar"` y `aria-valuenow`.
- **Opciones:** lista vertical con `role="radiogroup"` / `role="radio"`, estado seleccionado (`aria-checked="true"`) con borde `--cyan` y fondo `--guide-bg`; validación `.ok` / `.bad`.
- **Horarios:** grid de botones planos `.slot-btn` usando `aria-pressed="true|false"`.

### 6.7 Componentes específicos de dominio LinguaLife
- **Bloque de sentido (`.sense-board`):** grid de 3 columnas (`Protagonista` → `--guide-bg`/`--guide-ink`; `Momento` → `--feedback-warn-bg`/`--feedback-warn-ink`; `Acción` → `--ai-bg`/`--ai-ink`).
- **Barra de sala 1-a-1 (`/classroom`):** contenedor plano `--surface-2` con indicador `En vivo` (`.badge.err`), controles planos de micrófono/cámara (`aria-pressed`), botón `.soft` para notas y botón `.danger` para salir.
- **Portal del alumno (`/student`):** layout de escritorio con sidebar fija (`156px–220px`) + vista principal sobre `--canvas`, tarjeta de próxima clase, constancia semanal (`L–D`), tokens de reposición y tarjeta de resumen de Pocket Coach.
- **Navegación responsive:** en `<1040px` se oculta la barra horizontal y se habilita el botón de menú (`.menu-btn`) que controla el panel `.drawer.glass` con `aria-expanded` y cierre con tecla `Escape`.
- **Estados vacíos y avisos:** estado vacío centrado con contenedor de ícono `56×56px` en `--surface-2`, título claro, subtítulo corto y un CTA primario; toasts flotantes con `role="status"` y `aria-live="polite"`.

---

## 7. Protocolo para crear NUEVOS componentes (Guía para Agentes)

Cuando necesites implementar un componente **que no exista todavía en el catálogo** (por ejemplo: un modal, una tabla de pagos, un reproductor de audio de WhatsApp, un calendario mensual, un menú desplegable o un skeleton loader), sigue obligatoriamente estos **6 pasos**:

### Paso 1 · Clasifica la capa física
- ¿El componente vive **dentro del flujo de la página** (tablas, accordions, reproductores, filtros, formularios, calendarios inline)?
  → **Nivel 1 (Plano):** usa `background: var(--card)` o `var(--surface-2)`, `border: 1.5px solid var(--line)`, **cero sombra** y **cero blur**.
- ¿El componente **flota por encima del contenido** (dropdowns, popovers, tooltips, modales pequeños, toasts, barras fijas)?
  → **Nivel 2 (Vidrio líquido):** usa `.glass` (`1px solid var(--glass-edge)`, `--glass-blur`, `--glass-shadow`) y respeta el límite de **máximo 2 capas de vidrio** simultáneas. *(Nota: si el modal tiene contenido largo de lectura o formularios extensos, usa Nivel 1 `--card` sólido sobre un backdrop oscuro `rgba(11,15,21,.55)`, no vidrio).*

### Paso 2 · Aplica geometría y espaciado del sistema
- Radio según escala:
  - Elementos internos pequeños (tags, celdas activas, items de menú) → `var(--r-sm)` (`8px`).
  - Controles interactivos (botones, inputs, selects, tabs) → `var(--r-md)` (`12px`).
  - Contenedores y paneles (tarjetas, dropdowns, drawers) → `var(--r-lg)` (`20px`).
  - Modales principales → `var(--r-xl)` (`28px`).
- Padding y gaps estrictamente en `--s-1` (`4px`), `--s-2` (`8px`), `--s-3` (`12px`), `--s-4` (`16px`), `--s-5` (`24px`), `--s-6` (`32px`).
- Todo elemento clicable en móvil debe medir al menos `38px` (compacto) o `46px` (estándar).

### Paso 3 · Mapea color solo por función semántica
- Fondo de contenedor: `--card` sobre `--canvas`; sub-bloques internos en `--surface-2`.
- Separadores y bordes: `--line` (pasivo), `--line-strong` (controles interactivos), `--cyan` (seleccionado/foco).
- Texto: `--ink` (títulos y principal), `--ink-2` (secundario), `--ink-3` (placeholders/deshabilitado).
- Estados: usa únicamente parejas verificadas (`*-bg` + `*-ink` para fondos suaves; `--action-*` + `--on-*` para rellenos sólidos).
- **Prueba mental obligatoria en modo oscuro:** verifica que ningún color quede fijo en blanco/crema con texto `--ink` dinámico.

### Paso 4 · Diseña los 6 estados obligatorios
Ningún componente interactivo está terminado si le falta alguno de estos estados:
1. **Default** (reposo plano).
2. **Hover** (cambio sutil de fondo a `--surface-2` o `--btn-hover`; nunca saltos bruscos ni sombras 3D).
3. **Active / Pressed** (`transform: scale(.982)` en botones o cambio de fondo en ítems).
4. **Focus-visible** (`outline: 2.5px solid var(--cyan); outline-offset: 2px`).
5. **Disabled** (`background: var(--surface-2); color: var(--ink-3); border-color: var(--line); cursor: not-allowed`).
6. **Loading / Empty / Error** (cuando el componente depende de datos remotos).

### Paso 5 · Cumple accesibilidad y teclado
- Usa elementos HTML nativos (`<button>`, `<a>`, `<dialog>`, `<input>`, `<select>`, `<details>`).
- Agrega ARIA apropiado (`role="dialog" aria-modal="true"`, `aria-expanded`, `aria-pressed`, `aria-live="polite"`).
- Garantiza operación por teclado (`Tab`, `Enter`/`Space`, `Escape` para cerrar overlays, flechas en tabs/menús).

### Paso 6 · Recetas de referencia para componentes frecuentes no listados

Usa estos patrones como plantilla cuando debas construir alguno de los siguientes:

| Nuevo componente | Capa | Receta exacta siguiendo LinguaLife v2.0 |
| :--- | :--- | :--- |
| **Modal / Dialog** | Backdrop `rgba(11,15,21,.55)` + caja Nivel 1 (`--card`) | Radio `--r-xl`, borde `1.5px solid var(--line)`, padding `--s-6`, `z-index: 45`. Header con título H3 + `.btn.ghost.icon-only` con `#i-x`. Footer con `.btn.ghost` (cancelar) + máximo 1 `.btn` o `.btn.danger`. Cierra con `Escape`. |
| **Tabla de clases / pagos** | Nivel 1 (`--card`) | Envolver en contenedor `border: 1.5px solid var(--line); border-radius: var(--r-lg); overflow-x: auto`. `<th>` en `--surface-2`, `0.74rem` uppercase `--ink-2`. Filas con borde inferior `1px solid var(--line)`, hover suave en `--surface-2`, montos/fechas en `--f-mono`, estados con `.badge`. |
| **Reproductor de audio (Pocket Coach)** | Nivel 1 (`--surface-2`) | Contenedor `--r-md`, borde `1.5px solid var(--line)`, padding `--s-3`. Botón play circular `.btn.cyan.icon-only`, barra de progreso plana (`.bar`) de `8px`, duración en `--f-mono` (`0:18`), etiqueta opcional de feedback con `.badge.ok`. |
| **Dropdown / Popover** | Nivel 2 (`.glass`) | Radio `--r-lg`, padding `--s-2`, `z-index: var(--z-drawer)`. Ítems planos `<button>` con radio `--r-sm`, `min-height: 38px`, hover `--surface-2`, ítem destructivo en `--feedback-danger-ink`. |
| **Skeleton Loader** | Nivel 1 | Bloques planos en `--surface-2` con radio coincidente al contenido real (`--r-sm` texto, `--r-md` botones, `--r-lg` cards) y pulso sutil de opacidad (`0.55 → 1`, desactivado con `prefers-reduced-motion`). |
| **Tabs (Pestañas de vista)** | Nivel 1 (`--surface-2`) | Pista contenedora con `padding: 4px; border-radius: var(--r-md)`. Tab inactiva `--ink-2`; tab activa `background: var(--card); color: var(--ink); border: 1px solid var(--line)` (plana, sin sombra 3D). |

---

## 8. Checklist final de validación (antes de entregar código)

Todo agente o desarrollador debe verificar estos 10 puntos antes de dar por terminada una pantalla o componente:

- [ ] **¿Los botones son completamente planos?** (Sin `0 4px 0`, sin brillos `::before`, sin claymorphism).
- [ ] **¿Usé solo tokens CSS semánticos?** (Sin colores HEX hardcodeados en componentes).
- [ ] **¿El contraste cumple WCAG AA (≥ 4.5:1) en claro Y oscuro?** (Especialmente botones rosa `#D62853`, badges amarillas/cian y vidrio sobre color).
- [ ] **¿Hay máximo 1 botón primario lleno (amarillo) y máximo 2 capas `.glass` visibles?**
- [ ] **¿Todos los íconos son SVG de trazo `2.1px` y eliminé cualquier emoji del UI?**
- [ ] **¿El logotipo usa el SVG oficial y no texto plano simulado?**
- [ ] **¿El copy está libre de jerga interna (`LDS`, `Logic Decoder System`, `Matemáticas del Lenguaje`)?**
- [ ] **¿Todos los controles interactivos usan HTML semántico (`button`/`a`/`input`), foco visible y soporte de teclado?**
- [ ] **¿Funciona en móvil (`360px`) y escritorio (`1280px+`) sin romper navegación ni desbordar horizontalmente?**
- [ ] **¿Respeta `prefers-color-scheme`, `prefers-reduced-motion` y `prefers-reduced-transparency`?**
