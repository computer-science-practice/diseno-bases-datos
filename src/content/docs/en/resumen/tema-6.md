---
title: 'Topic 6. Reviewing the diagram'
description: Summary of topic 6 of Database Design for revision.
sidebar:
  label: '6. Reviewing the diagram'
  order: 6
---

## How it is reviewed

[[probar-un-diagrama|With questions and made-up data]]: they are answered by following only the links. If there is no answer, or two come out, the diagram is wrong.

## What to look for

| Error | Recognised by | Fixed |
|---|---|---|
| [[trampa-del-abanico\|Fan]] | A centre with `1` on each side and many at the ends | By drawing the missing relationship |
| [[trampa-del-corte\|Chasm]] | A minimum 0 in the middle of the path | By drawing the direct relationship |
| [[relacion-derivada\|Derived relationship]] | Another path always arrives, at a single one and with the same meaning | By removing it |
| [[ternaria-partida\|Split ternary]] | Three entities joined in pairs | With the ternary relationship |
| [[ternaria-que-sobra\|Unnecessary ternary]] | A maximum of 1 that depends on only one of the others | With two relationships of two |
| [[dato-fuera-de-su-sitio\|Data out of place]] | "Which is it?" "It depends" | By taking it to what does determine it |

- [[relacion-que-falta|Two different facts]] are both drawn. If they have to match, the constraint is written.
- A cycle is not an error: it is a sign to ask.
- There can be several correct diagrams. All else being equal, the simplest.

## Typical mistakes

- Reviewing only the drawing, without testing it with data.
- Removing a relationship because there is another path, without checking whether that path may be missing.
- Storing the price only in the product, and not the one charged.
