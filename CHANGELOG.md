# Historial de versiones (BIB-DOC-03)

Formato basado en *Keep a Changelog*. Versiones según `vMAYOR.MENOR`.

## [v1.1] – Mejoras de interfaz (LB-2)

Integra la rama `feature/mejora-interfaz` (Pull Request #1).

### Agregado
- Diálogo de confirmación antes de registrar una devolución (CR-001, Issue #1).
- Validación por campo con mensajes de error específicos (CR-002, Issue #2).
- Filtro por estado, contador de resultados y aviso de búsqueda sin resultados en el catálogo (CR-003, Issue #3).

### Cambiado
- *Restablecer datos de ejemplo* usa el diálogo propio en lugar del cuadro nativo del navegador.
- Los mensajes emergentes se muestran bajo la barra superior para no tapar el menú.
- Documentación actualizada: diseño de interfaz, manual de usuario, casos de prueba e inventario de CI.

### Pendiente
- Ayuda contextual en cada vista (CR-004, Issue #4) → v1.2.

## [v1.0] – Línea base inicial

### Agregado
- Vistas Inicio, Catálogo, Nuevo préstamo, Préstamos y Ayuda.
- Búsqueda de libros por título o autor.
- Registro de préstamos con validación y de devoluciones.
- Mensajes emergentes de confirmación, advertencia y error.
- Documentación: requisitos, diseño de interfaz, diagramas, manual de usuario,
  inventario de objetos de configuración y casos de prueba.
