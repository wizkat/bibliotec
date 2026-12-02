# BIB-DOC-01 · Manual de usuario

| Campo | Valor |
|---|---|
| Identificador | BIB-DOC-01 |
| Tipo de CI | Documentación |
| Versión del documento | 1.0 |

## 1. Acceso

Abra el archivo `index.html` en un navegador moderno (Chrome, Firefox o Edge).
No se requiere instalación ni conexión a internet.

## 2. Menú principal

En la parte superior de todas las pantallas está el menú:

- **Inicio**: resumen con totales y acciones rápidas.
- **Catálogo**: lista de libros y buscador.
- **Nuevo préstamo**: formulario para prestar un libro.
- **Préstamos**: préstamos activos y devoluciones.
- **? Ayuda**: esta guía resumida y preguntas frecuentes.

La opción en la que se encuentra aparece resaltada en blanco.

## 3. Buscar un libro

1. Entre a **Catálogo**.
2. Escriba parte del título o del autor en **Buscar**. La lista se filtra mientras escribe.
3. Use la lista **Estado** para ver solo los libros *Disponibles* o solo los *Prestados*.
4. Arriba de la tabla se indica cuántos libros se muestran ("Mostrando 3 de 12 libros").
5. La columna **Estado** indica si el libro está *Disponible* (verde) o *Prestado* (amarillo).
6. Si ningún libro coincide, aparece el mensaje "No se encontraron libros…" y el botón
   **Limpiar filtros** para volver a ver el catálogo completo.

## 4. Registrar un préstamo

1. Desde el Catálogo presione **Prestar** junto al libro (queda preseleccionado), o entre a **Nuevo préstamo**.
2. Capture el **nombre** y la **matrícula** (8 dígitos) del alumno.
3. Verifique el **libro** y la **fecha de devolución** (por defecto, 7 días; máximo 15).
4. Presione **Guardar préstamo**.
   - Si todo es correcto aparece un mensaje **verde** y se abre la lista de préstamos.
   - Si falta un dato o es incorrecto, el campo se marca en **rojo** y debajo aparece qué debe
     corregir (por ejemplo, "La matrícula debe tener exactamente 8 dígitos"). El cursor se coloca
     en el primer campo con error. Los mensajes desaparecen en cuanto el dato es correcto.

## 5. Registrar una devolución

1. Entre a **Préstamos**.
2. Localice al alumno; los préstamos vencidos aparecen primero y en rojo.
3. Presione **Devolver**. Se abre un cuadro con los datos del préstamo para que los verifique.
4. Presione **Sí, registrar devolución**. Aparece un mensaje verde y el libro vuelve a estar disponible.
   Si presiona **Cancelar** no se modifica nada.

## 6. Mensajes del sistema

| Color | Significado | Ejemplo |
|---|---|---|
| Verde | Acción realizada | "Préstamo registrado: «El principito» para Ana…" |
| Amarillo | Advertencia | "Hay 1 préstamo(s) vencido(s)." |
| Rojo | Error | "No se pudo guardar: hay 2 campos por corregir (marcados en rojo)." |

## 7. Restablecer datos

En **Ayuda** → **Restablecer datos de ejemplo**. El sistema muestra un cuadro de confirmación antes de borrar.
