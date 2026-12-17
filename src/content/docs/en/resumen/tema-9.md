---
title: 'Topic 9. Dependencies and keys'
description: Summary of topic 9 of Database Design for revision.
sidebar:
  label: '9. Dependencies and keys'
  order: 9
---

## The problem

A table that talks about several things repeats data and causes three [[anomalias|anomalies]]: update, insertion and deletion.

## Dependencies

- [[dependencia-funcional|X → Y]]: two rows with the same X always have the same Y.
- [[dependencias-y-datos|They come from the requirements]]. Data can only disprove them.
- [[dependencia-trivial|Trivial]]: the right-hand side is in the left-hand side.
- [[dependencia-completa|Full]]: nothing is superfluous on the left. If something is, it is partial.

## Armstrong's rules

| [[reglas-de-armstrong\|Rule]] | |
|---|---|
| Reflexivity | If Y is in X, X → Y |
| Augmentation | If X → Y, then X, Z → Y, Z |
| Transitivity | If X → Y and Y → Z, then X → Z |
| Union and decomposition | The right-hand side is joined and split; the left-hand side is not |

## Closure and keys

1. [[clausura|X⁺]]: start with X and add the right-hand side of each dependency whose whole left-hand side is in.
2. X → Y is deduced if Y is in X⁺.
3. [[clave-con-dependencias|X is a superkey]] if X⁺ is all the columns. It is a candidate key if none is superfluous.
4. [[buscar-todas-las-claves|To find them all]], start with the columns that are not on the right of anything: they go in all of them.
5. [[columna-prima|Prime]]: a column that is in some candidate key.

## Typical mistakes

- Getting dependencies from looking at the rows.
- Splitting the left-hand side of a dependency.
- Stopping when the first key is found.
