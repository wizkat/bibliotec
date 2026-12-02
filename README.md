# BiblioTec · Sistema de Préstamos de Biblioteca Escolar

Prototipo web para registrar préstamos y devoluciones de libros en una biblioteca escolar.
Desarrollado para la actividad **Administración de la Configuración del Software**.

> Versión actual: **v1.1** · ver [CHANGELOG](CHANGELOG.md)

## Ejecución

No requiere instalación ni base de datos. Basta con abrir `index.html` en el navegador.

Opcionalmente, con un servidor local:

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Funcionalidad

| Vista | Operaciones |
|---|---|
| Inicio | Indicadores (libros, disponibles, préstamos activos y vencidos) y acciones rápidas |
| Catálogo | Búsqueda por título o autor, filtro por estado, contador de resultados, botón *Prestar* |
| Nuevo préstamo | Formulario con validación y mensajes de error por campo |
| Préstamos | Préstamos activos y vencidos, devoluciones con confirmación |
| Ayuda | Guía rápida, significado de mensajes y preguntas frecuentes |

Los datos de ejemplo se guardan en el `localStorage` del navegador.

## Estructura del repositorio

```
bibliotec/
├── index.html            BIB-COD-01  Vistas de la interfaz
├── css/estilos.css       BIB-COD-02  Estilos
├── js/datos.js           BIB-COD-03  Datos de ejemplo
├── js/app.js             BIB-COD-04  Lógica de la interfaz
├── docs/                 Documentación sujeta a control de configuración
├── CHANGELOG.md          BIB-DOC-03  Historial de versiones
└── README.md             BIB-DOC-02  Este archivo
```

## Administración de la configuración

- Rama principal: `main` (solo recibe cambios integrados mediante Pull Request).
- Ramas de trabajo: `feature/<descripcion>`.
- Mensajes de commit: `tipo: descripción` (`feat`, `fix`, `docs`, `style`, `refactor`).
- Versiones marcadas con etiquetas `vX.Y` (líneas base).
- Inventario de objetos de configuración: [`docs/BIB-CFG-01_inventario-ci.md`](docs/BIB-CFG-01_inventario-ci.md).
