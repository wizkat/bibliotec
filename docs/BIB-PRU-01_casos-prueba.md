# BIB-PRU-01 · Casos de prueba de la interfaz

| Campo | Valor |
|---|---|
| Identificador | BIB-PRU-01 |
| Tipo de CI | Pruebas |
| Versión del documento | 1.1 |

Pruebas manuales ejecutadas en Firefox y Chrome sobre la versión indicada.

| ID | Requisito | Pasos | Resultado esperado | v1.0 | v1.1 |
|---|---|---|---|---|---|
| CP-01 | RF-01 | Abrir Inicio | Se muestran 4 indicadores y el aviso de vencidos | ✔ | ✔ |
| CP-02 | RF-02 | Catálogo → escribir "rulfo" | Solo aparece *Pedro Páramo* | ✔ | ✔ |
| CP-03 | RF-03 | Catálogo | Libros prestados con insignia amarilla "Prestado" | ✔ | ✔ |
| CP-04 | RF-04 | Nuevo préstamo → abrir lista de libros | Solo aparecen libros disponibles | ✔ | ✔ |
| CP-05 | RF-05 | Capturar matrícula "123" y guardar | Mensaje de error; no se guarda. *(v1.1: el mensaje aparece bajo el campo Matrícula)* | ✔ | ✔ |
| CP-06 | RF-06 | Fecha de devolución a 20 días y guardar | Mensaje de error; no se guarda | ✔ | ✔ |
| CP-07 | RF-04, RF-09 | Datos válidos y guardar | Mensaje verde y redirección a Préstamos | ✔ | ✔ |
| CP-08 | RF-07 | Préstamos → Devolver *(v1.1: → Sí, registrar devolución)* | Mensaje verde; el libro vuelve a estar disponible | ✔ | ✔ |
| CP-09 | RF-08 | Abrir Préstamos | El préstamo vencido aparece primero y en rojo | ✔ | ✔ |
| CP-10 | RF-10 | Pulsar "? Ayuda" desde cualquier vista | Se abre la vista Ayuda | ✔ | ✔ |
| CP-11 | RNF-03 | Recorrer las 5 vistas | El menú y el pie son idénticos; la opción activa se resalta | ✔ | ✔ |
| CP-12 | RNF-04 | Ventana de 700 px de ancho | El formulario pasa a una columna | ✔ | ✔ |
| CP-13 | CR-002 | Guardar con nombre "Jo", matrícula "2023" y sin libro | Los 3 campos se marcan en rojo con su mensaje; el cursor va a *Nombre* | — | ✔ |
| CP-14 | CR-002 | Corregir la matrícula a 8 dígitos | El mensaje del campo desaparece al escribir | — | ✔ |
| CP-15 | CR-001 | Préstamos → Devolver → Cancelar | Aviso amarillo "Devolución cancelada"; el préstamo sigue en la lista | — | ✔ |
| CP-16 | CR-003 | Catálogo → Estado: Prestados | Solo libros prestados; "Mostrando 3 de 12 libros" | — | ✔ |
| CP-17 | CR-003 | Buscar "harry potter" → Limpiar filtros | Mensaje "No se encontraron libros…"; al limpiar se muestran los 12 | — | ✔ |
