---
title: 'Topic 12. Tables and indexes'
description: Summary of topic 12 of Database Design for revision.
sidebar:
  label: '12. Tables and indexes'
  order: 12
---

## On disk

- [[pagina|Page]]: the minimum that is read or written. The cost is counted in pages.
- [[memoria-intermedia|Buffer]]: recent pages, in memory.
- [[espacio-de-tablas|Tablespace]]: a place on the disk with a name.
- [[recorrido-completo|Full scan]]: reading all the pages of the table.

## Indexes

| [[indice\|Index]] | Useful for | Mind |
|---|---|---|
| [[arbol-b-mas\|B+ tree]] | `=`, ranges and order | It is the default one |
| [[indice-hash\|Hash]] | Only `=` | Oracle does not have it |
| [[indice-de-mapa-de-bits\|Bitmap]] | Few different values, several conditions | Only in Oracle. Slow to modify |
| [[indice-agrupado\|Clustered]] | Ranges | One per table |
| [[indice-compuesto\|Composite]] | Starting with its first column | The order matters |

In a B+ tree, [[altura-del-arbol|three levels]] are enough for millions of rows. When [[insertar-en-un-arbol-b-mas|inserting]] in a full node, it is split, and the tree grows from the top.

## When

[[cuando-poner-un-indice|Add an index]] where you search often and few rows come out, and on foreign keys used for joining. Keys already have one. Each index makes writing slower.

[[particion|Partitioning]] a huge table, by dates for example, lets you read only a piece.

## Types

- [[elegir-los-tipos|Money]] in `numeric`; dates in `date`; codes in text.
- [[clave-inventada-en-sql|Invented key]]: `GENERATED ALWAYS AS IDENTITY`. It may have gaps.

## Typical mistakes

- Believing that a foreign key already has an index.
- Adding an index for each column.
- Expecting (a, b) to help to search only by b.
