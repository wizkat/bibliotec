# BIB-DIS-01 · Diseño de interfaz

| Campo | Valor |
|---|---|
| Identificador | BIB-DIS-01 |
| Tipo de CI | Diseño |
| Versión del documento | 1.1 |

## 1. Estructura general

Todas las vistas comparten la misma estructura de tres zonas:

```
+--------------------------------------------------------------------+
| [logo] BiblioTec          Inicio | Catálogo | Nuevo préstamo |     |
|        Préstamos de...    Préstamos | (? Ayuda)                    |  <- barra y menú fijos
+--------------------------------------------------------------------+
|  Título de la vista                                                |
|  Subtítulo con instrucción breve                                   |  <- contenido
|  [ contenido propio de la vista ]                                  |
+--------------------------------------------------------------------+
|                 BiblioTec · Prototipo académico · v1.0             |  <- pie con versión
+--------------------------------------------------------------------+
                                           [ mensajes emergentes ]  <- esquina superior derecha
```

## 2. Pantallas

### 2.1 Inicio (panel)
```
Panel de inicio
[ ⚠ Hay 1 préstamo vencido. Revisar préstamos ]
[ 12 Libros ] [ 9 Disponibles ] [ 3 Activos ] [ 1 Vencido ]
Acciones rápidas: [+ Registrar préstamo] [Registrar devolución] [Buscar un libro]
```

### 2.2 Catálogo
```
Catálogo de libros
Buscar: [______________________]   Estado: [ v Todos ]     (v1.1)
Mostrando 12 de 12 libros                                     (v1.1)
| Código | Título | Autor | Categoría | Estado      |          |
| L-001  | ...    | ...   | Novela    | (Disponible)| [Prestar]|
| L-002  | ...    | ...   | Infantil  | (Prestado)  |          |
```

Sin coincidencias (v1.1):
```
|        No se encontraron libros con «harry potter».          |
|  Revise la ortografía o busque solo por una palabra...       |
|                     [Limpiar filtros]                        |
```

### 2.3 Nuevo préstamo
```
Registrar préstamo
Nombre del alumno * [__________]   Matrícula * [________]
                                    pista: 8 dígitos
Libro *  [ v Seleccione ]           Fecha de devolución * [dd/mm/aaaa]
pista: solo disponibles             pista: máximo 15 días
[Guardar préstamo] [Limpiar]
```

Con errores (v1.1): el campo inválido se marca en rojo y debajo aparece
`× La matrícula debe tener exactamente 8 dígitos.`

### 2.4 Préstamos activos
```
| Alumno | Matrícula | Libro | Prestado | Devolver antes de | Estado  |           |
| ...    | ...       | ...   | ...      | ...               | Vencido | [Devolver]|
```

Diálogo de confirmación al pulsar *Devolver* (v1.1):
```
+---------------------------------------------+
| ¿Registrar devolución?                       |
| Alumno:  Luis Fernando Ortega (20220187)     |
| Libro:   Breve historia del tiempo           |
| Devolver antes de: 29/11/2026 · vencido      |
|              [Cancelar] [Sí, registrar...]   |
+---------------------------------------------+
```

### 2.5 Ayuda
Bloques: cómo registrar un préstamo, cómo registrar una devolución, significado de los
colores de los mensajes, preguntas frecuentes y botón para restablecer datos de ejemplo.

## 3. Principios de diseño aplicados

| Principio | Aplicación en BiblioTec |
|---|---|
| Consistencia | Mismo menú, encabezado, pie, tipografía, colores y estilo de botones en todas las vistas. La opción activa del menú se resalta. Verde = éxito, amarillo = advertencia, rojo = error, en mensajes e insignias. |
| Simplicidad | Cinco opciones en el menú. **v1.1:** filtro por estado para encontrar libros sin recorrer toda la tabla. Cada vista tiene un solo objetivo. El formulario tiene solo cuatro campos y propone una fecha de devolución por defecto. |
| Organización de la información | Panel con indicadores clave arriba y acciones abajo. Tablas con columnas ordenadas de lo general a lo particular. Préstamos ordenados por fecha de devolución (los más urgentes primero). |
| Retroalimentación | Mensajes emergentes de confirmación (verde), advertencia (amarillo) y error (rojo). Aviso de préstamos vencidos en el panel. Filas vencidas en rojo. **v1.1:** confirmación previa a acciones irreversibles, errores por campo y aviso de búsqueda sin resultados. |
| Ayuda | Vista de Ayuda accesible desde el menú en todo momento, subtítulos con instrucciones en cada vista y pistas bajo los campos del formulario. |

## 4. Paleta y tipografía

| Uso | Color |
|---|---|
| Primario (barra, botones) | `#1f4e79` |
| Éxito | `#1e7b4a` sobre `#e5f4ec` |
| Advertencia | `#8a5a00` sobre `#fff4d6` |
| Error | `#b42318` sobre `#fdecea` |

Tipografía del sistema (Segoe UI / Roboto), 16 px en el cuerpo.
