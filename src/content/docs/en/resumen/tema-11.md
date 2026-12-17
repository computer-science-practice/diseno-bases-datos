---
title: 'Topic 11. Decomposing without losing anything'
description: Summary of topic 11 of Database Design for revision.
sidebar:
  label: '11. Decomposing without losing anything'
  order: 11
---

## Two checks

- [[descomposicion-sin-perdida|Lossless]]: joining the tables gives the same rows, not one more. With two tables, [[criterio-sin-perdida|what is shared]] is a superkey of one of them.
- [[conservar-dependencias|It preserves the dependencies]]: those that remain within each table are enough to deduce them all.

## Minimal cover

[[recubrimiento-minimo|Three steps]]: split the right-hand sides, remove what is superfluous on the left, remove the superfluous dependencies.

## Methods

| | [[metodo-de-analisis\|Analysis]] | [[metodo-de-sintesis\|Synthesis]] |
|---|---|---|
| Starts from | The table | A minimal cover |
| Does | If X → Y fails, takes out X⁺ and leaves X with the rest | One table for each left-hand side, and another with the key if missing |
| Reaches | BCNF | 3NF |
| Lossless | Always | Always |
| Preserves the dependencies | Not always | Always |

[[fnbc-o-3fn|If you cannot have both]], 3NF is usually preferred.

## In practice

- [[desnormalizar|Denormalising]] is decided afterwards, by measuring, and with somebody who keeps the copies equal.
- [[normalizar-y-uml|With a good diagram]], normalising is useful for reviewing.

## Typical mistakes

- Believing that more rows is more information.
- Forgetting the table with the key in synthesis.
- Not calculating the minimal cover first.
- Forgetting the deduced dependencies when splitting further.
