---
title: 'Topic 8. Hierarchies and constraints in tables'
description: Summary of topic 8 of Database Design for revision.
sidebar:
  label: '8. Hierarchies and constraints in tables'
  order: 8
---

## Hierarchies

| Way | For | Against |
|---|---|---|
| [[jerarquia-en-una-tabla\|One table for everything]], with the kind | Easy to query | Many `NULL`s |
| [[jerarquia-tabla-por-especifica\|One per specific entity]] | No gaps | Does not work if incomplete, repeats if overlapping and nothing can point to the general one |
| [[jerarquia-tabla-para-cada-una\|One for each entity]] | Always works | Tables have to be joined |

[[elegir-como-pasar-una-jerarquia|If in doubt]], one for each entity.

## Rules that are declared

- [[restriccion-check|`CHECK`]]: a condition on the row. It does not see other rows and, with `NULL`, it lets things through.
- [[disjunta-en-tablas|Disjoint]]: the kind in all the tables and a foreign key of two columns.
- [[xor-en-tablas|`{xor}`]]: two foreign keys with `NULL` and `CHECK ((a IS NULL) <> (b IS NULL))`.
- `{ordered}`: a column with the position.
- `{subset}`: a composite foreign key.

## Circular foreign keys

1. [[claves-foraneas-en-circulo|When creating]]: one is added later, with `ALTER TABLE`.
2. [[restriccion-diferida|When inserting]]: they are checked at the end of the transaction, with `DEFERRABLE INITIALLY DEFERRED`, or one admits `NULL`.

## What is lost

[[requisitos-que-se-pierden|Whatever requires looking at other rows]]: minimums of 1 on the many side, quantities, complete hierarchy, periods that do not overlap. Also what cannot change.

A list is handed over, and what is important is enforced with a [[disparador|trigger]], with the program or with reviews.

## Typical mistakes

- One table per specific entity when another table needs to point to the general one.
- Relying on a `CHECK` for a column that admits `NULL`.
- Saying that "each hut has a valley" is lost: it is a `NOT NULL`.
- Not writing down the requirements that are lost.
