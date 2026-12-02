# BIB-CFG-01 · Inventario de objetos de configuración

| Campo | Valor |
|---|---|
| Identificador | BIB-CFG-01 |
| Tipo de CI | Gestión de la configuración |
| Línea base vigente | v1.1 |

## 1. Convención de nombres

**Identificador de CI:** `BIB-<CAT>-<NN>`

| Parte | Significado | Valores |
|---|---|---|
| `BIB` | Proyecto BiblioTec | fijo |
| `<CAT>` | Categoría del objeto | `REQ` requisitos · `DIS` diseño · `MOD` modelos/diagramas · `COD` código · `PRU` pruebas · `DOC` documentación de usuario · `CFG` gestión de configuración · `CAM` cambios |
| `<NN>` | Consecutivo de dos dígitos | 01, 02, … |

**Archivos de documentación:** `docs/<ID>_<nombre-en-minusculas-con-guiones>.md`
(ej. `docs/BIB-REQ-01_descripcion-requisitos.md`).

**Archivos de código:** nombres en minúsculas y en español (`app.js`, `estilos.css`); su
identificador de CI se indica en el comentario de la primera línea del archivo.

**Versiones:** etiquetas Git `vMAYOR.MENOR` (`v1.0`, `v1.1`). Cada etiqueta es una línea base.

**Ramas:** `main` (estable) y `feature/<descripcion-corta>` para cambios.

**Solicitudes de cambio:** `CR-<NNN>` (ej. `CR-001`), registradas como Issues.

## 2. Clasificación por naturaleza

| Naturaleza | Objetos |
|---|---|
| Requisitos | BIB-REQ-01 |
| Diseño | BIB-DIS-01, BIB-MOD-01 |
| Código | BIB-COD-01 a BIB-COD-04 |
| Pruebas | BIB-PRU-01, BIB-EVA-01 |
| Documentación / soporte | BIB-DOC-01, BIB-DOC-02, BIB-DOC-03, BIB-CFG-01, BIB-CAM-01 |

## 3. Inventario

| ID | Objeto | Ubicación | Naturaleza | Responsable | v1.0 | v1.1 |
|---|---|---|---|---|---|---|
| BIB-REQ-01 | Descripción y requisitos del sistema | `docs/BIB-REQ-01_descripcion-requisitos.md` | Requisitos | Analista | 1.0 | 1.0 |
| BIB-DIS-01 | Diseño de interfaz | `docs/BIB-DIS-01_diseno-interfaz.md` | Diseño | Diseñador UI | 1.0 | 1.1 |
| BIB-MOD-01 | Diagramas y modelos | `docs/BIB-MOD-01_diagramas.md` | Diseño | Analista | 1.0 | 1.0 |
| BIB-COD-01 | Vistas de la interfaz | `index.html` | Código | Desarrollador | 1.0 | 1.1 |
| BIB-COD-02 | Hoja de estilos | `css/estilos.css` | Código | Desarrollador | 1.0 | 1.1 |
| BIB-COD-03 | Datos de ejemplo | `js/datos.js` | Código | Desarrollador | 1.0 | 1.1 |
| BIB-COD-04 | Lógica de la interfaz | `js/app.js` | Código | Desarrollador | 1.0 | 1.1 |
| BIB-PRU-01 | Casos de prueba | `docs/BIB-PRU-01_casos-prueba.md` | Pruebas | Tester | 1.0 | 1.1 |
| BIB-DOC-01 | Manual de usuario / ayuda | `docs/BIB-DOC-01_manual-usuario.md` | Documentación | Documentador | 1.0 | 1.1 |
| BIB-DOC-02 | README | `README.md` | Documentación | Responsable de configuración | 1.0 | 1.1 |
| BIB-DOC-03 | Historial de versiones | `CHANGELOG.md` | Documentación | Responsable de configuración | 1.0 | 1.1 |
| BIB-CFG-01 | Inventario de CI | `docs/BIB-CFG-01_inventario-ci.md` | Gestión de configuración | Responsable de configuración | 1.0 | 1.1 |
| BIB-EVA-01 | Evaluación de la interfaz | `docs/BIB-EVA-01_evaluacion-interfaz.md` | Pruebas | Tester | — | 1.0 |
| BIB-CAM-01 | Solicitudes de cambio | `docs/BIB-CAM-01_solicitudes-cambio.md` | Gestión de configuración | Responsable de configuración | — | 1.0 |

## 4. Líneas base

| Línea base | Etiqueta | Contenido |
|---|---|---|
| LB-1 · Funcional y de producto inicial | `v1.0` | CI en versión 1.0 (columna v1.0) |
| LB-2 · Producto con mejoras de interfaz | `v1.1` | CI de la columna v1.1; integra CR-001, CR-002 y CR-003 mediante el PR #1 |
