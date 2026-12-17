---
title: 'Topic 4. Associative and weak entities'
description: Summary of topic 4 of Database Design for revision.
sidebar:
  label: '4. Associative and weak entities'
  order: 4
---

## Data of the relationship

- [[atributo-de-una-relacion|It belongs to the relationship]] if there is one value for each pair.
- [[entidad-asociativa|Associative entity]]: the box for those data, joined to the line with dashes. The pair identifies it.
- [[donde-poner-el-atributo|If a maximum is 1]], the data fit in one of the two entities.

## Does the pair repeat?

- [[una-vez-por-pareja|No]]: associative entity.
- [[relacion-convertida-en-entidad|Yes]]: an entity of its own, with its key and two one-to-many relationships.

## Weak entities

- [[entidad-debil|Weak entity]]: needs the key of another to be identified. It is joined to exactly one strong one.
- [[clave-parcial|Partial key]]: tells apart the weak ones of the same strong one. Full key: that of the strong one plus the partial one.
- Depending on another does not make it weak: what counts is the key.

## Whole and parts

| | Parts of | When the whole is deleted |
|---|---|---|
| [[composicion\|Composition]], filled diamond | A single whole | They are deleted |
| [[agregacion\|Aggregation]], hollow diamond | Any number | They remain |

## History

[[guardar-la-historia|Storing what has changed]] raises the maximums and adds dates. If the pair can come back, an entity is needed. The end date is optional.

## Typical mistakes

- Putting in one of the entities a piece of data that belongs to the pair.
- Using an associative entity for something that repeats, such as bookings.
- Copying the strong entity's key into the weak one's box.
- Attaching the diamond to the part instead of the whole.
- Using today's maximums when history is required.
