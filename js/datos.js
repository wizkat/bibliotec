/* BIB-COD-03 · Datos de ejemplo del prototipo (sin base de datos). */

const VERSION = "v1.1";

const LIBROS_EJEMPLO = [
  { codigo: "L-001", titulo: "Cien años de soledad", autor: "Gabriel García Márquez", categoria: "Novela" },
  { codigo: "L-002", titulo: "El principito", autor: "Antoine de Saint-Exupéry", categoria: "Infantil" },
  { codigo: "L-003", titulo: "Pedro Páramo", autor: "Juan Rulfo", categoria: "Novela" },
  { codigo: "L-004", titulo: "El laberinto de la soledad", autor: "Octavio Paz", categoria: "Ensayo" },
  { codigo: "L-005", titulo: "Don Quijote de la Mancha", autor: "Miguel de Cervantes", categoria: "Clásico" },
  { codigo: "L-006", titulo: "Breve historia del tiempo", autor: "Stephen Hawking", categoria: "Ciencia" },
  { codigo: "L-007", titulo: "Álgebra", autor: "Aurelio Baldor", categoria: "Matemáticas" },
  { codigo: "L-008", titulo: "La tregua", autor: "Mario Benedetti", categoria: "Novela" },
  { codigo: "L-009", titulo: "Ficciones", autor: "Jorge Luis Borges", categoria: "Cuento" },
  { codigo: "L-010", titulo: "El origen de las especies", autor: "Charles Darwin", categoria: "Ciencia" },
  { codigo: "L-011", titulo: "Como agua para chocolate", autor: "Laura Esquivel", categoria: "Novela" },
  { codigo: "L-012", titulo: "Física conceptual", autor: "Paul G. Hewitt", categoria: "Ciencia" }
];

/* Fechas relativas a hoy para que siempre exista un préstamo vigente y uno vencido. */
function fechaRelativa(dias) {
  const d = new Date();
  d.setDate(d.getDate() + dias);
  return aISO(d);
}

/* Fecha local en formato AAAA-MM-DD (evita desfases por zona horaria). */
function aISO(d) {
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
}

const PRESTAMOS_EJEMPLO = [
  { id: 1, nombre: "Ana Sofía Ramírez", matricula: "20231045", codigo: "L-002", prestado: fechaRelativa(-3), devolucion: fechaRelativa(4) },
  { id: 2, nombre: "Luis Fernando Ortega", matricula: "20220187", codigo: "L-006", prestado: fechaRelativa(-12), devolucion: fechaRelativa(-2) },
  { id: 3, nombre: "Mariana López Cruz", matricula: "20240311", codigo: "L-009", prestado: fechaRelativa(-1), devolucion: fechaRelativa(10) }
];
