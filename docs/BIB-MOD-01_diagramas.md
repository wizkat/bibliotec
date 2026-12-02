# BIB-MOD-01 · Diagramas y modelos del sistema

| Campo | Valor |
|---|---|
| Identificador | BIB-MOD-01 |
| Tipo de CI | Diseño (modelos) |
| Versión del documento | 1.0 |

Los diagramas están escritos en Mermaid (se visualizan directamente en GitHub/GitLab).

## 1. Diagrama de casos de uso

```mermaid
flowchart LR
  B((Bibliotecario))
  A((Auxiliar))
  C((Coordinación))
  B --> OP1[Consultar panel]
  B --> OP2[Buscar libro]
  B --> OP3[Registrar préstamo]
  B --> OP4[Consultar préstamos]
  B --> OP5[Registrar devolución]
  A --> OP3
  A --> OP5
  A --> OP6[Consultar ayuda]
  C --> OP1
  C --> OP4
```

## 2. Mapa de navegación

```mermaid
flowchart TD
  I[Inicio] -- menú --> CAT[Catálogo]
  I -- "+ Registrar préstamo" --> N[Nuevo préstamo]
  I -- "Registrar devolución" --> P[Préstamos]
  I -- "aviso de vencidos" --> P
  CAT -- "Prestar (libro preseleccionado)" --> N
  N -- "Guardar (éxito)" --> P
  P -- menú --> I
  AY[Ayuda] -. accesible desde todas .- I
```

## 3. Modelo de datos (sin base de datos)

```mermaid
classDiagram
  class Libro {
    codigo : texto  (L-000)
    titulo : texto
    autor : texto
    categoria : texto
  }
  class Prestamo {
    id : número
    nombre : texto
    matricula : texto (8 dígitos)
    codigo : texto
    prestado : fecha
    devolucion : fecha
  }
  Libro "1" -- "0..1" Prestamo : se presta en
```

El estado de un libro (Disponible / Prestado) se **deriva**: está prestado si existe un
préstamo activo con su código. Un préstamo está **vencido** si `devolucion < hoy`.

## 4. Diagrama de actividad: registrar préstamo

```mermaid
flowchart TD
  S([Inicio]) --> F[Capturar nombre, matrícula, libro y fecha]
  F --> V{¿Datos válidos?}
  V -- No --> E[Mostrar mensaje de error] --> F
  V -- Sí --> G[Guardar préstamo]
  G --> M[Mensaje de confirmación] --> L[Ir a Préstamos] --> X([Fin])
```

## 5. Arquitectura del prototipo

```mermaid
flowchart LR
  HTML[index.html<br/>vistas] --> APP[js/app.js<br/>navegación y lógica]
  CSS[css/estilos.css] --> HTML
  DATOS[js/datos.js<br/>datos de ejemplo] --> APP
  APP <--> LS[(localStorage<br/>del navegador)]
```
