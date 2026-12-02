# BIB-CAM-01 · Solicitudes de cambio (Issues)

| Campo | Valor |
|---|---|
| Identificador | BIB-CAM-01 |
| Tipo de CI | Gestión de cambios |
| Línea base afectada | v1.0 |
| Rama de trabajo | `feature/mejora-interfaz` |

Cada solicitud corresponde a un *Issue* del repositorio (el texto de cada una puede copiarse
directamente al Issue).

> **Nota de trazabilidad:** en GitHub, Issues y Pull Requests comparten la misma numeración.
> El Pull Request se registró primero (#1), por lo que las solicitudes quedaron como Issues #2 a #5.
> Los commits de la rama citan `Refs #1`, `#2` y `#3` según la numeración planeada originalmente;
> la correspondencia válida es: CR-001 → #2, CR-002 → #3, CR-003 → #4, CR-004 → #5.
> La relación entre commit y solicitud se identifica sin ambigüedad por el código `CR-00N`
> incluido en el título de cada commit.

---

## CR-001 · Confirmar antes de registrar una devolución

- **Issue:** #2 · Etiquetas: `mejora`, `interfaz`
- **Estado:** Aprobado → Implementado en v1.1
- **Origen:** OBS-01 y OBS-05 (BIB-EVA-01)
- **Descripción del cambio:** al pulsar *Devolver* se mostrará un diálogo propio de la aplicación
  con alumno, libro y fecha, y los botones *Cancelar* y *Sí, registrar devolución*. El mismo
  diálogo sustituirá al cuadro nativo de *Restablecer datos de ejemplo*.
- **Motivo:** la devolución elimina el préstamo de forma irreversible; un clic accidental provoca
  pérdida de información. El cuadro nativo rompe la consistencia visual.
- **Elementos afectados:** BIB-COD-01 `index.html`, BIB-COD-02 `css/estilos.css`,
  BIB-COD-04 `js/app.js`, BIB-DOC-01 manual de usuario, BIB-DIS-01 diseño de interfaz.
- **Responsable:** Integrante 1 – Desarrollo de interfaz
- **Prioridad:** Alta

## CR-002 · Validación del formulario campo por campo

- **Issue:** #3 · Etiquetas: `mejora`, `interfaz`, `mensajes`
- **Estado:** Aprobado → Implementado en v1.1
- **Origen:** OBS-02 (BIB-EVA-01)
- **Descripción del cambio:** cada campo con error se marcará en rojo y mostrará debajo un mensaje
  específico (p. ej. "La matrícula debe tener exactamente 8 dígitos"). La validación se repite al
  salir de cada campo y al corregirlo; al enviar se enfoca el primer campo con error y el mensaje
  emergente indica cuántos campos corregir. Los mensajes emergentes se mostrarán debajo de la barra
  para no tapar el menú.
- **Motivo:** el mensaje genérico obliga al usuario a adivinar qué dato está mal.
- **Elementos afectados:** BIB-COD-01 `index.html`, BIB-COD-02 `css/estilos.css`,
  BIB-COD-04 `js/app.js`, BIB-DOC-01 manual de usuario, BIB-PRU-01 casos de prueba.
- **Responsable:** Integrante 2 – Desarrollo y pruebas
- **Prioridad:** Alta

## CR-003 · Filtro por estado y aviso de búsqueda sin resultados

- **Issue:** #4 · Etiquetas: `mejora`, `catálogo`
- **Estado:** Aprobado → Implementado en v1.1
- **Origen:** OBS-03 (BIB-EVA-01)
- **Descripción del cambio:** agregar al catálogo una lista *Estado* (Todos / Disponibles /
  Prestados), un contador "Mostrando X de Y libros" y, si no hay coincidencias, un mensaje
  "No se encontraron libros…" con un botón *Limpiar filtros*.
- **Motivo:** una tabla vacía sin explicación parece una falla del sistema; localizar libros
  prestados requería revisar toda la lista.
- **Elementos afectados:** BIB-COD-01 `index.html`, BIB-COD-02 `css/estilos.css`,
  BIB-COD-04 `js/app.js`, BIB-DOC-01 manual de usuario, BIB-DIS-01 diseño de interfaz.
- **Responsable:** Integrante 3 – Diseño de interfaz
- **Prioridad:** Media

## CR-004 · Ayuda contextual en cada vista

- **Issue:** #5 · Etiquetas: `mejora`, `ayuda`
- **Estado:** Registrado → Pospuesto para v1.2
- **Origen:** OBS-04 (BIB-EVA-01)
- **Descripción:** íconos "?" junto a los títulos de sección con una explicación breve.
- **Motivo:** orientar al usuario sin salir de la pantalla en la que trabaja.
- **Elementos afectados:** BIB-COD-01, BIB-COD-02, BIB-COD-04, BIB-DOC-01.
- **Responsable:** Integrante 3 – Diseño de interfaz
- **Prioridad:** Baja

---

## Pull Request #1 · `feature/mejora-interfaz` → `main`

- **Título:** Mejoras de interfaz derivadas de la evaluación del cliente (CR-001, CR-002, CR-003)
- **Cierra:** #2, #3, #4
- **Commits incluidos:** CR-001 (confirmación de devolución), CR-002 (validación por campo),
  CR-003 (filtro y aviso sin resultados) y actualización de documentación a v1.1.
- **Revisión:**
  - [x] Se ejecutaron los casos de prueba CP-01 a CP-17 (BIB-PRU-01) sin fallas.
  - [x] El menú, colores y botones se mantienen consistentes con BIB-DIS-01.
  - [x] El manual de usuario (BIB-DOC-01) describe el nuevo comportamiento.
  - [x] El inventario de CI (BIB-CFG-01) y el CHANGELOG reflejan las nuevas versiones.
- **Resultado:** Aprobado e integrado a `main` con *merge commit* (sin *fast-forward*, para
  conservar la rama en el historial). Se crea la etiqueta `v1.1` (línea base LB-2).
