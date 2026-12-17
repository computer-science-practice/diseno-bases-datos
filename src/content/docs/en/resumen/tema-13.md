---
title: 'Topic 13. How a query is executed'
description: Summary of topic 13 of Database Design for revision.
sidebar:
  label: '13. How a query is executed'
  order: 13
---

[[pasos-de-una-consulta|The steps]]: parse, translate, optimise and execute.

## Relational algebra

| [[algebra-relacional\|Operation]] | Does |
|---|---|
| σ, selection | Chooses rows (`WHERE`) |
| π, projection | Chooses columns (`SELECT`) |
| ×, product | All the pairs |
| ⋈, join | The pairs that meet the condition |

[[arbol-de-una-consulta|In the tree]], the tables are at the bottom and the result, at the top.

## Optimising

- [[optimizacion-heuristica|By rules]]: selections at the bottom, joins instead of products, projections early, start with what leaves fewest rows.
- [[optimizacion-por-costes|By costs]]: it estimates the pages and rows of each plan with the [[estadisticas|statistics]], and chooses the cheapest.

## Joining two tables

| Method | Best if |
|---|---|
| [[bucle-anidado\|Nested loop]] | Few rows in one, an index on the other |
| [[reunion-por-hash\|Hash]] | Many rows, the small one fits in memory. Only `=` |
| [[reunion-por-mezcla\|Merge]] | Both sorted |

## In practice

- [[plan-de-ejecucion|`EXPLAIN`]] shows the plan; `EXPLAIN ANALYZE` also executes the query.
- [[condicion-que-no-usa-el-indice|For an index to be used]], the column has to be alone on one side.
- [[elegir-indices-para-las-consultas|Indexes]] are chosen from the queries, and measured.

## Typical mistakes

- Confusing the selection of the algebra with `SELECT`.
- Reading `cost` as if it were time.
- Trying out indexes with a table of 20 rows.
