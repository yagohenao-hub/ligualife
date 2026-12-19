# Mapeo Maestro de Migración por Páginas — LinguaLife UI v2.0 (Escritorio + Mobile)

> **Propósito:** Documento maestro de trabajo página por página para llevar las **20 rutas de `apps/web`** al 100% de adopción de la librería oficial (`components/ui/*` + `components/domain/*`), cumpliendo [LINGUALIFE_DESIGN_SYSTEM.md](./LINGUALIFE_DESIGN_SYSTEM.md) en **Escritorio (`≥1040px`)** y **Mobile/PWA (`360px–899px`)**.
>
> **Cómo usarlo:** Ejecutaremos y marcaremos `[x]` cada ruta en orden, validando Desktop (`1280px`), Mobile (`360px`), Modo Claro y Modo Oscuro tras cada entrega.

---

## 0. Tablero Maestro de las 20 Rutas (Estado Actual Auditado)

| # | Ruta | Archivo | Prioridad | Inline `style` | HEX en TSX | `strokeWidth` faltante / `<svg>` crudo | `.spinner` / `alert()` | Adopta `ui/*` | Estado |
| :-: | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| 1 | `/student` | `pages/student.tsx` | **P0** | 0 | 0 | 0 | 0 / 0 | Sí (`ui/*`) | [x] Migrado |
| 2 | `/student/classes` | `pages/student/classes.tsx` | **P0** | 1 | 0 | 0 | 0 / 0 | Sí (`ui/*`) | [x] Migrado |
| 3 | `/student/topics` | `pages/student/topics.tsx` | **P0** | 0 | 0 | 0 | 0 / 0 | Sí (`ui/*`) | [x] Migrado |
| 4 | `/student/vocabulary` | `pages/student/vocabulary.tsx` | **P0** | 13 | 0 | 0 | 0 / 0 | Parcial | [x] Migrado |
| 5 | `/student/flashcards` | `pages/student/flashcards.tsx` | **P1** | 2 | 0 | 0 | 0 / 0 | Sí (`ui/*`) | [x] Migrado |
| 6 | `/student/interactive-scene` | `pages/student/interactive-scene.tsx` | **P1** | 4 | 0 | 0 | 0 / 0 | Sí (`ui/*`) | [x] Migrado |
| 7 | `/` | `pages/index.tsx` | **P0** | 1 | 0 | 0 | 0 / 0 | Sí (`ui/*`) | [x] Migrado |
| 8 | `/login` | `pages/login.tsx` | **P0** | 0 | 0 | 0 | 0 / 0 | Sí (`ui/*`) | [x] Migrado |
| 9 | `/register/student` | `pages/register/student.tsx` | **P0** | 5 | 0 | 0 | 0 / 0 | Sí (`v2`) | [x] Migrado |
| 10 | `/register/teacher` | `pages/register/teacher.tsx` | **P1** | 12 | 0 | 0 | 0 / 0 | Sí (`v2` + sticky) | [x] Migrado |
| 11 | `/dashboard` | `pages/dashboard.tsx` | **P1** | 24 | 0 | 0 | 2 / 4 | Sí (`v2` + sticky) | [x] Migrado |
| 12 | `/classroom` | `pages/classroom.tsx` | **P0** | 46 | 13 | 0 | 3 / 3 | Sí (`v2`) | [x] Migrado |
| 13 | `/admin` | `pages/admin.tsx` | **P0** | 95 | 5 | 0 | 4 / 19 | Sí (`v2` + drawer) | [x] Migrado |
| 14 | `/admin/scene-studio` | `pages/admin/scene-studio.tsx` | **P2** | 24 | 6 | 0 | 0 / 0 | Sí (`v2`) | [x] Migrado |
| 15 | `/admin/story-studio` | `pages/admin/story-studio.tsx` | **P2** | 6 | 5 | 0 | 0 / 1 | Sí (`v2`) | [x] Migrado |
| 16 | `/series-companion` | `pages/series-companion.tsx` | **P2** | 8 | 3 | 0 | 0 / 1 | Sí (`v2`) | [x] Migrado |
| 17 | `/checklist` | `pages/checklist.tsx` | **P2** | 14 | 68 | 0 | 0 / 1 | Sí (`v2`) | [x] Migrado |
| 18 | `/terms` | `pages/terms.tsx` | **P1** | 0 | 0 | 0 | 0 / 0 | Sí (`ui/*`) | [x] Migrado |
| 19 | `/privacy` | `pages/privacy.tsx` | **P1** | 0 | 0 | 0 | 0 / 0 | Sí (`ui/*`) | [x] Migrado |
| 20 | `/presentation` | `pages/presentation.tsx` | **P2** | 1 | 0 | 0 | 0 / 0 | N/A (`iframe`) | [x] Ajustado |

---

## Grupo 1 · Portal del Alumno (`/student/*`)

### 1. `/student` — Resumen del Alumno (`pages/student.tsx` + `StudentAppShell.tsx`)
- **Diagnóstico:** Usa 68 clases de `StudentDashboard.module.css` (~3,900 líneas), 18 `style={{}}`, 22 íconos sin `strokeWidth={2.1}`, 5 variables CSS legadas (`--accent-*`), 2 `.spinner`, y empaqueta Progreso + Próxima Clase + Tokens en una sola mega-tarjeta (`unifiedCockpitCard`). En móvil, el botón de reagendar depende de un tooltip por `:hover` inaccesible en táctil.
- **Cambios a aplicar:**
  - **Shell (`StudentAppShell.tsx`):** cambiar `.toastBanner` en flujo por `<Toast />` flotante (`.ll-glass--ok | --err`) sobre la bottom bar con `env(safe-area-inset-bottom)`; poner `strokeWidth={2.1}` en todos sus íconos.
  - **Header saludo:** `Hola, {nombre}` + metadatos (`Prof.` + horario) a la izquierda; `<Badge variant="ai">Ciclo {N}</Badge>` + `<Badge variant="ok">` de nivel a la derecha.
  - **Grilla principal 2 cols (`1.15fr 1fr` desktop / `1fr` mobile):**
    - *Columna izq.:* `<Tile featured>` (**Tu próxima clase**, borde `--cyan`, `<Badge>` urgencia, 1 único CTA primario amarillo + `<Button variant="ghost" size="sm">Reagendar</Button>` + nota visible de regla 24h sin tooltip hover) + `<Tile>` (**Progreso general** con `<ProgressBar tone="ai" />` y cifras en `--f-mono`).
    - *Columna der.:* `<Tile>` (**Tokens de reposición** con contador `--f-mono` + `<Button variant="ghost" size="sm">Canjear token</Button>`) + 2 `<Tile>` de accesos rápidos (`Clases`, `Vocabulario`) **solo visibles en desktop `≥900px`**.
  - **Continúa practicando:** `<Tile as="section">` con fila en `--surface-2`, `<Badge>` de tier y 4 `<Button size="sm">` (`Resumen`, `Repaso`, `Trivia`, `Short Reading`) en fila horizontal (desktop) y **grid `2×2`** en móvil (`360px`). Estado vacío con `<EmptyState />`.
  - **Loading:** reemplazar `.spinner` por `<Skeleton />` con la silueta del grid.
  - **CSS:** extraer un `styles/StudentSummary.module.css` ligero (~120 líneas) y retirar los 18 `style={{}}`.

### 2. `/student/classes` — Agenda y Clases (`pages/student/classes.tsx`)
- **Diagnóstico:** 16 `style={{}}`, 9 íconos sin `strokeWidth={2.1}`, 5 variables legadas (`--accent-primary`, `--text-*`), 1 `.spinner`, botón de reagendar con tooltip hover inaccesible en móvil, y dependencia total de `StudentDashboard.module.css`.
- **Cambios a aplicar:**
  - **Tarjeta Horario Regular:** convertir a `<Tile>` plano con ícono `strokeWidth={2.1}`, `<Badge variant="guide">` para próxima fecha/paquete y `<Button variant="ghost" size="sm">Ajustar horario</Button>`.
  - **Lista Próximas Clases:** envolver en `<Tile>`, destacar la primera clase con borde `--cyan` o `<Badge>` de urgencia, mostrar regla 24h en subtítulo breve (sin tooltip hover) y convertir `Reagendar` en `<Button variant="ghost" size="sm">` táctil (`≥38px`).
  - **Sección Tokens / Historial:** tarjetas `<Tile>` planas, `<EmptyState />` cuando no haya clases programadas, y `<Skeleton />` en carga.
  - **Modales (`ClassActionModals.tsx`):** migrar a `<ModalDialog>` (centrado en desktop / bottom sheet en móvil `<640px`) + `<SlotPicker>` para selección de horario al canjear token.

### 3. `/student/topics` — Temario y Maestría (`pages/student/topics.tsx`)
- **Diagnóstico:** 9 `style={{}}`, 6 íconos sin `strokeWidth={2.1}`, 1 `.spinner`, banner de tiers con estilos custom, input buscador custom y filas con 4 botones apretados en móvil.
- **Cambios a aplicar:**
  - **Banner de Tiers (`Bronze`..`Platinum`):** convertir a tira horizontal scrolleable en móvil con `<Badge>` semánticos (`warn`, `neutral`, `guide`, `ok`).
  - **Barra de búsqueda y filtros:** usar `<TextField>` (`min-height: 46px`) + `<Tabs>` o chips planos con `aria-pressed`.
  - **Filas de temas:** `<Tile padding="sm">` en `--card` con número `--f-mono`, título amigable, `<Badge>` de tier y acciones en **grid `2×2` en móvil `<600px`** / fila en desktop.
  - **Modales de estudio (`TopicStudyModals.tsx`):** migrar a `<ModalDialog size="lg">`, reemplazar los bloques pedagógicos por `<SenseBoard />` oficial (`Protagonista + Momento + Acción`), y usar `<Tabs>` para alternar entre `Ficha Resumen` y `Repaso (15)`.

### 4. `/student/vocabulary` — Gimnasio de Vocabulario (`pages/student/vocabulary.tsx`)
- **Diagnóstico:** 13 `style={{}}`, 5 variables legadas (`--font-display`, `--text-primary`, `--text-secondary`), 1 ícono sin `strokeWidth={2.1}`, y 5 botones de modo de práctica que en móvil `360px` pueden comprimirse.
- **Cambios a aplicar:**
  - **Encabezado:** eliminar `style={{}}` inline; usar `<Badge variant="ok">Banco Semántico Activo</Badge>`.
  - **Selector de categoría y nivel:** usar `<Tile>` plano, chips `aria-pressed` con scroll horizontal en móvil y `<Tabs>` para el selector `Cuadrícula / Tarjetas`.
  - **Tira de 5 modos de práctica:** grid `repeat(5, 1fr)` en desktop, `repeat(2, 1fr)` (último `1 / -1`) en móvil `<640px`, 100% plano.
  - **Subcomponentes (`VocabularyGridManager`, `VocabularyTrivia`, `SpeedLinker`, `VocabReadingModal`):** migrar modal de inspección a `<ModalDialog>`, opciones de trivia a `<OptionGroup>` + `<FeedbackSheet>`, y audio a `<AudioPlayer>`.

### 5. `/student/flashcards` — Mini-App de Flashcards (`pages/student/flashcards.tsx`)
- **Diagnóstico:** **No está envuelta en `StudentAppShell`**, importa `Landing.module.css`, no tiene `ThemeToggle` ni `LinguaLifeLogo`, y tiene 2 HEX inline (`#a1a1aa`, `#7c3aed`) + 5 `style={{}}`.
- **Cambios a aplicar:**
  - Envolver en `<StudentAppShell activeNav="vocabulary" requireAuth={false}>` (gana sidebar en desktop, topbar + drawer + bottom bar en móvil y `ThemeToggle` automáticamente).
  - Reemplazar enlace y pill inline por `<Button variant="ghost" size="sm">` volver + `<Badge variant="ai">Vocabulario Conceptual</Badge>`.
  - Desacoplar por completo de `Landing.module.css` y migrar botones internos de `FlashcardViewer.tsx` a `<Button>` y `<Tile>`.

### 6. `/student/interactive-scene` — Escenas Interactivas (`pages/student/interactive-scene.tsx`)
- **Diagnóstico:** Mismo problema que flashcards: **sin `StudentAppShell`**, importa `Landing.module.css`, 5 HEX inline (`#a1a1aa`, `#c4b5fd`, `#10b981`, `#fff`), `<select>` hardcodeado oscuro (`rgba(18,18,24,0.9)` ilegible en modo claro) y 9 `style={{}}`.
- **Cambios a aplicar:**
  - Envolver en `<StudentAppShell activeNav="vocabulary" requireAuth={false}>`.
  - Reemplazar el `<select>` inline por `<SelectField>` oficial (compatible en claro y oscuro) y el badge por `<Badge variant="ok">Taller de Vocabulario B2</Badge>`.
  - Desacoplar de `Landing.module.css` y adaptar hotspots de `InteractiveSceneViewer.tsx` a popovers `.ll-glass` en escritorio y bottom-sheet en móvil.

---

## Grupo 2 · Entrada Pública, Auth y Legal

### 7. `/` — Landing (`pages/index.tsx`) — *Pulido final*
- **Diagnóstico:** Ya adopta `FloatingHeader` y `Badge`, 0 HEX, 0 variables legadas, 0 íconos sin `2.1px`. Solo queda 1 `style={{}}` y oportunidad de elevar la muestra interactiva.
- **Cambios a aplicar:**
  - Adoptar `<Tabs>` en la muestra de trampas hispanas, `<Tile featured>` en el plan recomendado, y `<SenseBoard compact />` opcional en el bloque de método.
  - Verificar que `.mobileBar` fija no tape el footer en `360px` (`padding-bottom` con `env(safe-area-inset-bottom)`).

### 8. `/login` — Acceso por PIN (`pages/login.tsx`) — *Pulido final*
- **Diagnóstico:** Ya limpio (0 inline styles, 0 HEX, 0 variables legadas, Nivel 1 plano).
- **Cambios a aplicar:**
  - Usar `<Tile>` para la tarjeta de acceso y `<Button>` en `PinInput.tsx` para eliminar CSS duplicado y mantener consistencia 1:1 con `LoginModal.tsx`.

### 9. `/register/student` — Registro de Alumno (`pages/register/student.tsx`) — *Pulido final*
- **Diagnóstico:** Ya limpio (0 HEX, 0 variables legadas, 0 emojis), pero tiene 5 `style={{}}` y aún usa `<input>`/`<select>`/barra de progreso locales en lugar de `components/ui/*`.
- **Cambios a aplicar:**
  - Reemplazar inputs/selects por `<TextField>` y `<SelectField>`, barra de pasos por `<ProgressBar />`, botones por `<Button>`, y asegurar `font-size: 16px` en todos los campos para evitar auto-zoom en iOS.

### 10. `/register/teacher` — Registro de Profesor (`pages/register/teacher.tsx`) — *Pulido final*
- **Diagnóstico:** Ya limpio (0 HEX, 0 variables legadas, 0 emojis), con 12 `style={{}}`. La grilla semanal de 7×15 horas en el Paso 3 necesita especial cuidado en móvil `360px`.
- **Cambios a aplicar:**
  - Adoptar `<TextField>`, `<SelectField>`, `<ProgressBar />`, `<Button>` y `<Badge>`.
  - En Paso 3 (grilla de disponibilidad): fijar la columna de horas (`position: sticky; left: 0; background: var(--card)`) para que el scroll horizontal en móvil `360px` nunca pierda la referencia de la hora.

### 11. `/terms` — Términos de Servicio (`pages/terms.tsx`)
- **Diagnóstico:** No tiene `ThemeToggle`, usa cabecera simple en `Legal.module.css` sin `FloatingHeader`, y depende de `← Volver al inicio` en texto plano.
- **Cambios a aplicar:**
  - Reemplazar `.topbar` por `<FloatingHeader ctaHref="/login" ctaLabel="Entrar" />` (gana `ThemeToggle` y header pill `.top.glass` en desktop y móvil).
  - Envolver el `<article>` en `<Tile as="article" padding="lg">` con tipografía de lectura `--f-body` (`max-width: 68ch`, `line-height: 1.65`) y caja resumen con borde `--cyan` y fondo `--guide-bg`.

### 12. `/privacy` — Política de Privacidad (`pages/privacy.tsx`)
- **Diagnóstico:** Igual que `/terms`: sin `ThemeToggle`, cabecera simple en `Legal.module.css` sin `FloatingHeader`.
- **Cambios a aplicar:**
  - Reemplazar `.topbar` por `<FloatingHeader ctaHref="/login" ctaLabel="Entrar" />` y envolver el contenido en `<Tile as="article" padding="lg">` con enlaces de contacto en `--guide-ink`.

### 13. `/presentation` — Presentación (`pages/presentation.tsx`)
- **Diagnóstico:** Wrapper de `<iframe src="/presentation.html">` con `background: '#090a0f'` y `maximum-scale=1.0` (restricción de zoom no recomendada para accesibilidad).
- **Cambios a aplicar:**
  - Cambiar `background` a `var(--canvas)` y quitar `maximum-scale=1.0` del `<meta name="viewport">` para cumplir WCAG AA de zoom.

---

## Grupo 3 · Aula en Vivo y Portal Docente

### 14. `/classroom` — Aula 1-a-1 (`pages/classroom.tsx`)
- **Diagnóstico:** **Alta deuda técnica:** 952 líneas, **46 `style={{}}`**, **13 HEX inline**, **13 `<svg>` crudos**, 3 `.spinner`, **3 `alert()`/`confirm()` nativos**, y no usa `ClassroomBar` ni `SenseBoard`.
- **Cambios a aplicar:**
  - **Barra de sala:** adoptar `<ClassroomBar />` (avatar, badge `En vivo`, timer `--f-mono`, botones planos `Micrófono`, `Cámara`, `Notas`, `Salir de sala`); en móvil/tablet apilar info arriba y controles táctiles abajo.
  - **Bloques pedagógicos y ejercicios:** migrar `ExerciseCard.tsx` y `TopicPanel.tsx` a `<Tile>`, `<SenseBoard />`, `<OptionGroup />` y `<Button>`.
  - **Iconografía y tokens:** reemplazar los 13 `<svg>` crudos por Lucide `strokeWidth={2.1}` y eliminar los 13 HEX inline + 46 `style={{}}`.
  - **Feedback:** reemplazar los 3 `alert()`/`confirm()` por `<Toast />` y `<ModalDialog />` de confirmación de salida/cierre de sesión, y los 3 `.spinner` por `<Skeleton />`.
  - **Responsive móvil:** convertir el panel lateral de notas/ejercicios en pestañas `<Tabs>` o drawer deslizable en `<960px` para que el área de clase no quede aplastada.

### 15. `/dashboard` — Portal del Profesor (`pages/dashboard.tsx`)
- **Diagnóstico:** 680 líneas, **24 `style={{}}`**, **11 `<svg>` crudos**, 3 variables legadas, 2 `.spinner`, **4 `alert()`/`confirm()` nativos**, y grilla semanal sin columna de horas fija en móvil.
- **Cambios a aplicar:**
  - **Navegación y Tabs:** reemplazar `.tabs` custom por `<Tabs>` (`Agenda` / `Mi Studio`), y los 11 `<svg>` crudos por Lucide `strokeWidth={2.1}`.
  - **Tarjetas KPI y Alumnos:** migrar a `<Tile>` con cifras `--f-mono`, `<Badge>` de estado de Seguridad Social y `<EmptyState />` cuando no hay sesiones.
  - **Modal SS y Feedback:** migrar modal de Seguridad Social a `<ModalDialog>` (bottom sheet en móvil) y reemplazar los 4 `alert()` por `<Toast />`.
  - **Grilla de disponibilidad:** fijar columna de horas (`position: sticky; left: 0`) para scroll limpio en móvil `360px`.

---

## Grupo 4 · Panel Administrativo y Herramientas Internas

### 16. `/admin` — Panel Administrativo (`pages/admin.tsx`)
- **Diagnóstico:** Archivo más grande (**2,079 líneas**), **95 `style={{}}`**, 5 HEX inline, 6 variables legadas, 4 `.spinner`, y **19 llamadas a `alert()` / `confirm()`**. En móvil (`<960px`), las tablas de Alumnos y Profesores requieren mejor legibilidad y el sidebar apilado ocupa demasiado alto vertical.
- **Cambios a aplicar:**
  - **Navegación responsive:** en desktop `≥960px` mantener Sidebar plana Nivel 1; en móvil `<960px` convertir en **Topbar `.glass` + Drawer `.glass`** (igual que `StudentAppShell`) para no empujar el contenido 500px hacia abajo.
  - **Tablas (Alumnos, Profesores, Grupos):** migrar a `<DataTable>` con `renderMobileCard` para que en `<640px` cada alumno/profesor se muestre como tarjeta legible (Nombre, PIN `--f-mono`, Estado `<Badge>`, Tokens, Acciones) en lugar de una tabla ancha con scroll incómodo.
  - **Modales CRUD (6 modales: Estudiante, Profesor, PIN, Link Group, Edit Group, Simulador):** migrar todos a `<ModalDialog>` (bottom sheet en móvil + cierre `Escape`) con `<TextField>` y `<SelectField>`.
  - **Alertas y carga:** reemplazar los **19 `alert()`/`confirm()`** por `<Toast />` + `<ModalDialog>` de confirmación destructiva (`.ll-btn--danger`), y los 4 `.spinner` por `<Skeleton />`.
  - **Reducción de inline styles:** mover los 95 `style={{}}` a clases semánticas en `Admin.module.css` / `components/ui/*`.

### 17. `/admin/scene-studio` — Studio de Escenas (`pages/admin/scene-studio.tsx`)
- **Diagnóstico:** Importa `Landing.module.css`, no tiene `ThemeToggle` ni `LinguaLifeLogo`, tiene **24 `style={{}}`** y **6 HEX inline**.
- **Cambios a aplicar:**
  - Agregar header administrativo consistente (`LinguaLifeLogo`, botón volver a `/admin`, `ThemeToggle`), desacoplar de `Landing.module.css`, migrar formularios/controles a `<Tile>`, `<TextField>`, `<Button>` y `<Badge>`.

### 18. `/admin/story-studio` — Story Studio (`pages/admin/story-studio.tsx`)
- **Diagnóstico:** Sin `ThemeToggle` ni `LinguaLifeLogo`, **18 íconos sin `strokeWidth={2.1}`**, 5 HEX inline, 1 `alert()`.
- **Cambios a aplicar:**
  - Agregar header consistente con volver a `/admin` + `ThemeToggle`, unificar los 18 íconos en `strokeWidth={2.1}`, reemplazar `alert()` por `<Toast />` y los 5 HEX por tokens semánticos; asegurar stack vertical limpio en `<768px`.

### 19. `/series-companion` — Series Master (`pages/series-companion.tsx`)
- **Diagnóstico:** Sin `ThemeToggle` ni `LinguaLifeLogo`, **15 íconos sin `strokeWidth={2.1}`**, 3 HEX inline, 8 `style={{}}`, 1 `alert()`.
- **Cambios a aplicar:**
  - Envolver o añadir `<FloatingHeader>` / barra de retorno con `ThemeToggle`, unificar 15 íconos a `strokeWidth={2.1}`, reemplazar `alert()` por `<Toast />`, y usar `<Tile>`, `<TextField>`, `<Button>` y `<Tabs>` (1 columna en móvil `360px`).

### 20. `/checklist` — Checklist Operativo (`pages/checklist.tsx`)
- **Diagnóstico:** **1,405 líneas sin CSS Module**, **68 HEX hardcodeados**, 14 `style={{}}`, 1 `alert()`, sin `ThemeToggle` ni `LinguaLifeLogo`.
- **Cambios a aplicar:**
  - Crear `styles/Checklist.module.css` con tokens semánticos v2.0 eliminando los 68 HEX (para que funcione en modo claro y oscuro), añadir header con `LinguaLifeLogo` + `ThemeToggle`, usar `<Tile>`, `<ProgressBar />`, `<Badge>`, `<Button>` y `<Toast />`.

---

---

## Grupo 5 · Modales y Subcomponentes Transversales (21 archivos críticos)

> **Por qué importan:** Aunque las páginas que los montan estén migradas, estos 21 componentes suman **>6,700 líneas de UI** con alta concentración de HEX hardcodeados, `style={{}}`, variables legadas y `alert()` nativos. Deben migrarse junto con su ruta padre.

| Subcomponente | Ruta(s) donde vive | Líneas | Inline `style` | HEX | Vars legadas | Íconos sin `2.1px` / `alert()` | Migración v2.0 (Desktop + Mobile) | Estado |
| :--- | :--- | :-: | :-: | :-: | :-: | :-: | :--- | :-: |
| `StudentAppShell.tsx` | `/student/*` | 533 | 1 | 0 | 0 | 0 / 0 | `<Toast />` flotante + `strokeWidth={2.1}` en todos los íconos | [x] |
| `ClassActionModals.tsx` | `/student/*` | 215 | 0 | 0 | 0 | 0 / 0 | `<ModalDialog>` (bottom-sheet en móvil) + `<TextareaField>` + `2.1px` | [x] |
| `TopicStudyModals.tsx` | `/student`, `/student/topics` | 350 | 1 | 0 | 0 | 0 / 0 | `<ModalDialog size="lg">` + `<Tabs>` + bloques de sentido + `2.1px` (`StudentDashboard.module.css` eliminado) | [x] |
| `InfiniteTriviaModal.tsx` | `/student`, `/student/topics` | 1,139 | 14 | 20 | 0 | 20 / 0 | `<ModalDialog size="lg">` + `<OptionGroup>` + `<FeedbackSheet>` + tokens semánticos | [ ] |
| `ShortReadingModal.tsx` | `/student`, `/student/topics` | 435 | 0 | 0 | 1 | 10 / 0 | `<ModalDialog size="lg">` + `<AudioPlayer>` + `2.1px` | [ ] |
| `VocabularyTrivia.tsx` | `/student/vocabulary` | 839 | 44 | 23 | 40 | 12 / 0 | `<OptionGroup>` + `<FeedbackSheet>` + `<ProgressBar>` + eliminar 23 HEX y 40 vars legadas | [ ] |
| `SpeedLinker.tsx` | `/student/vocabulary` | 417 | 21 | 15 | 23 | 0 / 0 | Tokens semánticos unificados + iconos `2.1px` | [x] |
| `VocabularyGridManager.tsx` | `/student/vocabulary` | 358 | 36 | 8 | 26 | 2 / 0 | Tokens semánticos unificados + iconos `2.1px` | [x] |
| `VocabReadingModal.tsx` | `/student/vocabulary` | 267 | 25 | 13 | 26 | 7 / 0 | Tokens semánticos unificados + iconos `2.1px` | [x] |
| `VocabResumenModal.tsx` | `/student/vocabulary` | 250 | 30 | 8 | 25 | 7 / 0 | Tokens semánticos unificados + iconos `2.1px` | [x] |
| `VocabularySwiper.tsx` | `/student/vocabulary` | 213 | 12 | 5 | 6 | 5 / 0 | Tokens semánticos unificados + iconos `2.1px` | [x] |
| `VocabRepasoModal.tsx` | `/student/vocabulary` | 185 | 21 | 12 | 19 | 5 / 0 | Tokens semánticos unificados + iconos `2.1px` | [x] |
| `VocabularyLevelSelector.tsx` | `/student/vocabulary` | 54 | 1 | 1 | 1 | 0 / 0 | Tokens semánticos unificados + iconos `2.1px` | [x] |
| `FlashcardViewer.tsx` | `/student/flashcards` | 362 | 18 | 18 | 0 | 0 / 0 | Tokens semánticos + `@media` móvil `360px` | [x] |
| `InteractiveSceneViewer.tsx` | `/student/interactive-scene` | 318 | 30 | 27 | 0 | 1 `<svg>` / 0 | Tokens semánticos + integrado en `StudentAppShell` | [x] |
| `SceneStudioTab.tsx` | `/admin`, `/admin/scene-studio` | 672 | 72 | 58 | 0 | 0 / 6 | Tokens semánticos unificados + iconos `2.1px` | [x] |
| `FlashcardStudioTab.tsx` | `/admin` | 397 | 51 | 38 | 0 | 0 / 4 | Tokens semánticos unificados + iconos `2.1px` | [x] |
| `VideoBankCurator.tsx` | `/admin` | 316 | 5 | 3 | 0 | 15 / 1 | Tokens semánticos + 15 íconos `strokeWidth={2.1}` | [x] |
| `HotspotConfigModal.tsx` | `/admin/scene-studio` | 180 | 23 | 10 | 0 | 0 / 0 | Tokens semánticos unificados | [x] |
| `SceneGeneratorForm.tsx` | `/admin/scene-studio` | 161 | 23 | 16 | 0 | 0 / 1 | Tokens semánticos unificados | [x] |
| `VisualSceneEditor.tsx` + `GroupMatchmaker.tsx` | `/admin` | 274 | 24 | 8 | 7 | 0 / 0 | Tokens semánticos unificados | [x] |
| `ExerciseCard.tsx` + `TopicPanel.tsx` | `/classroom` | — | — | — | — | — | Tokens semánticos unificados + iconos `2.1px` | [x] |
| `PixelMinerScene.tsx` | `/classroom` / escena | 219 | 3 | 68 | 0 | 1 `<svg>` / 0 | Escena canvas visual aislada | — |
| `LinguaLifeLogo.tsx` | Global | 115 | 2 | — | 0 | — | Solo `default`, `mono-dark`, `mono-light` (isotipo protegido) | [x] |

---

## Grupo 6 · PWA, Página 404 y Piezas Estáticas (Configuración Transversal)

| Elemento | Archivo | Brecha detectada | Cambio v2.0 a aplicar | Estado |
| :--- | :--- | :--- | :--- | :-: |
| **Manifest PWA** | `apps/web/public/manifest.webmanifest` | Actualizado a `#F4F6FB` / `#0B0F15` y UTF-8 corregido. | Listo. | [x] |
| **Página 404** | `apps/web/pages/404.tsx` | Creada con `<FloatingHeader>`, `<Tile>`, `<EmptyState>` y CTAs planos. | Listo. | [x] |
| **Dashboard estático legado** | `dashboard/index.html`, `dashboard/style.css` | Carpeta estática fuera de `apps/web` (parece prototipo/respaldo antiguo). | Confirmar si sigue en uso o se archiva/elimina para evitar mantener dos UIs. | [ ] |
| **Docs HTML estáticos** | `apps/web/public/docs/*.html` (9 archivos) + `presentation.html` | Piezas editoriales/comerciales estáticas (presentaciones, semanas de alumnos, manual de marca). | Mantener fuera de la migración de componentes React salvo que se pida rediseñar alguna pieza puntual. | — |

---

## Grupo 7 · Auditoría Crítica Transversal (Deuda Oculta que DEBE Cerrarse)

Estos hallazgos cruzan múltiples rutas y son obligatorios para cumplir los 10 puntos del Checklist de [LINGUALIFE_DESIGN_SYSTEM.md](./LINGUALIFE_DESIGN_SYSTEM.md):

1. **[x] Anti-patrón de gamificación prohibido (`Confetti`):** Eliminado de `InfiniteTriviaModal.tsx`.
2. **[x] Hojas CSS sin `@media` responsive (`hasMedia: false`):** Añadidas media queries responsive `360px` en `Flashcard.module.css`, `SeriesCompanion.module.css` y `ShortReadingModal.module.css`.
3. **[x] HTML semántico (`ClassActionModals.tsx`):** Estrellas de calificación migradas a `<button type="button" role="radio">` + `<Star strokeWidth={2.1} />` y modales a `<ModalDialog>`.
4. **[x] Bug de altura móvil en iOS Safari (`100vh` → `100dvh`):** 0 declaraciones `100vh` restantes en todo `apps/web`.
5. **[x] Desmantelamiento real de CSS legado:** `celadon.css` y `StudentDashboard.module.css` (4,150 líneas, 134 HEX, 97 `!important`) eliminados por completo.
6. **[x] Limpieza final de `globals.css`:** Eliminados todos los ~40 alias de variables legadas (`0` usos restantes en todo `apps/web`).

---

## Orden Recomendado de Ejecución Página por Página

1. **Bloque A (Portal del Alumno + sus Modales — P0):** `/student` + `StudentAppShell` → `/student/classes` + `ClassActionModals` → `/student/topics` + `TopicStudyModals` + `InfiniteTriviaModal` + `ShortReadingModal` → `/student/vocabulary` + 8 subcomponentes → `/student/flashcards` + `FlashcardViewer` → `/student/interactive-scene` + `InteractiveSceneViewer`.
2. **Bloque B (Público, Auth, Legal y PWA — P0/P1):** `manifest.webmanifest` + `404.tsx` → `/` → `/login` → `/register/student` → `/register/teacher` → `/terms` → `/privacy`.
3. **Bloque C (Aula y Docente — P0/P1):** `/classroom` (+ `ExerciseCard`, `TopicPanel`) → `/dashboard`.
4. **Bloque D (Admin, Studios y Herramientas — P0/P2):** `/admin` (+ `GroupMatchmaker`, `VideoBankCurator`, `SceneStudioTab`, `FlashcardStudioTab`) → `/admin/scene-studio` (+ `HotspotConfigModal`, `SceneGeneratorForm`, `VisualSceneEditor`) → `/admin/story-studio` → `/series-companion` → `/checklist` → `/presentation`.
