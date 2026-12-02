# BIB-REQ-01 · Descripción y requisitos del sistema

| Campo | Valor |
|---|---|
| Identificador | BIB-REQ-01 |
| Tipo de CI | Requisitos |
| Versión del documento | 1.0 |
| Proyecto | BiblioTec – Sistema de Préstamos de Biblioteca Escolar |

## 1. Propósito del sistema

BiblioTec es un sistema web que permite al personal de la biblioteca de una escuela
consultar el catálogo de libros, registrar préstamos a estudiantes, controlar las
devoluciones y detectar préstamos vencidos. Sustituye la libreta de préstamos en papel
por una interfaz sencilla que se usa desde el navegador del mostrador.

## 2. Usuarios principales

| Usuario | Descripción | Necesidades |
|---|---|---|
| Bibliotecario(a) | Persona que atiende el mostrador. Usuario principal. | Registrar préstamos y devoluciones rápido y sin errores. |
| Auxiliar / prestador de servicio social | Apoya en horarios de alta demanda; poca experiencia. | Interfaz clara, ayuda visible, mensajes que expliquen qué hacer. |
| Coordinación académica | Consulta ocasional. | Ver de un vistazo cuántos libros están prestados o vencidos. |

## 3. Operaciones principales

| ID | Operación | Vista |
|---|---|---|
| OP-01 | Consultar resumen general (libros, disponibles, préstamos activos, vencidos) | Inicio |
| OP-02 | Buscar libros por título o autor y ver su disponibilidad | Catálogo |
| OP-03 | Registrar un préstamo (alumno, matrícula, libro, fecha de devolución) | Nuevo préstamo |
| OP-04 | Consultar préstamos activos y vencidos | Préstamos |
| OP-05 | Registrar la devolución de un libro | Préstamos |
| OP-06 | Consultar la ayuda y preguntas frecuentes | Ayuda |

## 4. Requisitos funcionales

- **RF-01** El sistema mostrará un panel de inicio con totales de libros, libros disponibles, préstamos activos y préstamos vencidos.
- **RF-02** El sistema permitirá buscar libros por título o autor.
- **RF-03** El sistema indicará el estado de cada libro (Disponible / Prestado).
- **RF-04** El sistema permitirá registrar un préstamo solo de libros disponibles.
- **RF-05** La matrícula deberá tener exactamente 8 dígitos.
- **RF-06** La fecha de devolución deberá ser posterior a hoy y no exceder 15 días.
- **RF-07** El sistema permitirá registrar la devolución de un préstamo activo.
- **RF-08** El sistema marcará como *vencido* todo préstamo cuya fecha de devolución ya pasó.
- **RF-09** El sistema mostrará mensajes de confirmación, advertencia y error ante las acciones del usuario.
- **RF-10** El sistema contará con una sección de ayuda accesible desde cualquier pantalla.

## 5. Requisitos no funcionales

- **RNF-01** Funciona en navegadores modernos sin instalar nada (HTML, CSS y JavaScript).
- **RNF-02** No requiere base de datos; la información se guarda en el almacenamiento local del navegador (prototipo).
- **RNF-03** Navegación consistente: el menú principal aparece igual en todas las vistas.
- **RNF-04** Diseño adaptable a pantallas de escritorio y tabletas.
- **RNF-05** Textos en español claros, sin tecnicismos.

## 6. Alcance y limitaciones

Es un **prototipo**: no hay inicio de sesión, ni base de datos, ni alta/baja de libros.
Los datos de ejemplo se cargan automáticamente y pueden restablecerse desde la vista de Ayuda.
