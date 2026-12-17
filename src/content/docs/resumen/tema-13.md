---
title: 'Tema 13. Cómo se ejecuta una consulta'
description: Resumen del tema 13 de Diseño de Bases de Datos para repasar.
sidebar:
  label: '13. Cómo se ejecuta una consulta'
  order: 13
---

[[pasos-de-una-consulta|Los pasos]]: analizar, traducir, optimizar y ejecutar.

## Álgebra relacional

| [[algebra-relacional\|Operación]] | Hace |
|---|---|
| σ, selección | Elige filas (`WHERE`) |
| π, proyección | Elige columnas (`SELECT`) |
| ×, producto | Todas las parejas |
| ⋈, reunión | Las parejas que cumplen la condición |

[[arbol-de-una-consulta|En el árbol]], las tablas están abajo y el resultado, arriba.

## Optimizar

- [[optimizacion-heuristica|Por reglas]]: selecciones abajo, reuniones en vez de productos, proyecciones pronto, empezar por lo que deja menos filas.
- [[optimizacion-por-costes|Por costes]]: estima las páginas y las filas de cada plan con las [[estadisticas|estadísticas]], y elige el más barato.

## Unir dos tablas

| Método | Mejor si |
|---|---|
| [[bucle-anidado\|Bucle anidado]] | Pocas filas en una, índice en la otra |
| [[reunion-por-hash\|Hash]] | Muchas filas, la pequeña cabe en memoria. Solo `=` |
| [[reunion-por-mezcla\|Mezcla]] | Las dos ordenadas |

## En la práctica

- [[plan-de-ejecucion|`EXPLAIN`]] enseña el plan; `EXPLAIN ANALYZE`, además, ejecuta la consulta.
- [[condicion-que-no-usa-el-indice|Para que se use un índice]], la columna tiene que estar sola a un lado.
- [[elegir-indices-para-las-consultas|Los índices]] se eligen a partir de las consultas, y se mide.

## Errores típicos

- Confundir la selección del álgebra con el `SELECT`.
- Leer el `cost` como si fuera tiempo.
- Probar índices con una tabla de 20 filas.
