# BIB-EVA-01 · Evaluación de la interfaz (cliente simulado)

| Campo | Valor |
|---|---|
| Identificador | BIB-EVA-01 |
| Tipo de CI | Pruebas (evaluación de usabilidad) |
| Versión evaluada | v1.0 |
| Cliente simulado | Bibliotecaria del turno matutino y un auxiliar de servicio social |
| Método | Recorrido guiado por las 5 vistas realizando las operaciones OP-01 a OP-06 |

## 1. Navegación

El usuario se desplaza con el menú superior, que es idéntico en todas las vistas y resalta
la opción activa. También existen accesos directos: botones de *Acciones rápidas* en Inicio,
el enlace *Revisar préstamos* del aviso de vencidos y el botón *Prestar* del catálogo, que abre
el formulario con el libro ya seleccionado. Al guardar un préstamo el sistema lleva
automáticamente a la lista de préstamos.
**Valoración:** sencilla y lógica; el cliente encontró cada opción al primer intento.

## 2. Opciones y funciones

Las cinco opciones del menú usan verbos o sustantivos del trabajo diario
(Catálogo, Nuevo préstamo, Préstamos). Las insignias de color hacen evidente el estado de libros
y préstamos. **Valoración:** fáciles de identificar. El catálogo solo permite buscar por texto,
no filtrar por estado.

## 3. Mensajes del sistema

| Mensaje | Tipo | ¿Claro? | ¿Oportuno? |
|---|---|---|---|
| "Préstamo registrado: «…» para …" | Confirmación | Sí | Sí |
| "Devolución registrada: «…» ya está disponible." | Confirmación | Sí | Llega **después** de una acción irreversible |
| "Hay N préstamo(s) vencido(s)." | Advertencia | Sí | Sí |
| "No se pudo guardar. Revise los datos del formulario." | Error | **No**: no dice qué campo falla | Sí |
| "¿Restablecer los datos de ejemplo?…" | Advertencia (confirmación nativa) | Sí | Sí, pero con estilo distinto al resto |

Además, los mensajes emergentes aparecen sobre el menú y tapan las opciones *Nuevo préstamo*
y *Préstamos* durante unos segundos.

## 4. Interacción: dificultades observadas

- El auxiliar pulsó **Devolver** en la fila equivocada; el préstamo se eliminó sin posibilidad de deshacer.
- Al capturar una matrícula de 7 dígitos solo vio "Revise los datos" y tuvo que adivinar el error.
- Al buscar un título inexistente la tabla quedó vacía sin explicación; pensó que el sistema había fallado.
- Para saber qué libros están prestados tuvo que recorrer toda la tabla.

## 5. Registro de observaciones / áreas de oportunidad

| ID | Observación | Aspecto | Severidad | Propuesta | Decisión |
|---|---|---|---|---|---|
| OBS-01 | La devolución se aplica de inmediato, sin confirmación; un clic accidental elimina un préstamo. | Interacción / mensajes | Alta | Pedir confirmación con los datos del préstamo antes de registrar la devolución. | Se implementa (CR-001) |
| OBS-02 | El error del formulario es genérico; no indica qué campo corregir. Además el mensaje tapa el menú. | Mensajes | Alta | Validación por campo con mensaje específico bajo cada campo, resaltado en rojo, y reubicar los mensajes emergentes bajo la barra. | Se implementa (CR-002) |
| OBS-03 | El catálogo no permite filtrar por estado y no avisa cuando una búsqueda no tiene resultados. | Opciones / organización | Media | Filtro por estado, contador de resultados y mensaje "sin resultados" con opción para limpiar. | Se implementa (CR-003) |
| OBS-04 | La ayuda solo está en una vista aparte; no hay ayuda contextual dentro de cada pantalla. | Ayuda | Baja | Íconos "?" con explicación junto a cada sección. | Se pospone a v1.2 |
| OBS-05 | La confirmación de *Restablecer datos* usa el cuadro nativo del navegador, con estilo distinto. | Consistencia | Baja | Usar el mismo diálogo propio de la aplicación. | Se atiende junto con CR-001 |

## 6. Mejoras implementadas (ver BIB-CAM-01)

Se implementan **tres** mejoras (CR-001, CR-002 y CR-003) en la rama `feature/mejora-interfaz`,
integradas en la versión **v1.1**.
