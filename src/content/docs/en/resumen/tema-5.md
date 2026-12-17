---
title: 'Topic 5. Hierarchies and constraints'
description: Summary of topic 5 of Database Design for revision.
sidebar:
  label: '5. Hierarchies and constraints'
  order: 5
---

## Hierarchies

- [[jerarquia|Hierarchy]]: a general entity with what is common and several specific ones with what is their own. It reads "is a".
- [[herencia|Inheritance]]: the specific ones have the attributes, the key and the relationships of the general one.

| | Complete: all are in one | Incomplete |
|---|---|---|
| [[disjunta-o-solapada\|Disjoint]] | Exactly one | One or none |
| Overlapping | One or more | Any number |

- [[completa-o-incompleta|If it is complete]], the general one is abstract and goes in italics.
- [[cuando-hacer-una-jerarquia|It is worth it]] if a specific one has its own attributes or relationships. Otherwise, an attribute.
- [[jerarquia-multiple|There can be]] two classifications of the same entity, or a specific one with two general ones.

## Constraints that are drawn

| Mark | Says |
|---|---|
| [[restriccion-xor\|`{xor}`]] | Exactly one of the two relationships |
| [[restriccion-de-subconjunto\|`{subset}`]] | The links of one are also in the other |
| [[restriccion-de-orden\|`{ordered}`]] | The order is a piece of data to be stored |
| [[atributo-de-solo-lectura\|`{readOnly}`]] | It does not change once written |

## Constraints that are written

[[restriccion-escrita|In a note or in a list]]: possible values, comparisons between attributes, rules between several instances, paths that match, and "not with itself" in reflexive ones.

## Typical mistakes

- Not saying whether the hierarchy is disjoint and complete.
- Giving the specific ones their own primary key.
- A hierarchy for what is only a label.
- Using a hierarchy for a whole and its parts.
- Writing vague rules, such as "dates are correct".
