---
title: 'Topic 3. Relationships'
description: Summary of topic 3 of Database Design for revision.
sidebar:
  label: '3. Relationships'
  order: 3
---

## The pieces

- [[relacion|Relationship]]: joins instances of some entities with those of others. It is named with a verb.
- [[papel-en-una-relacion|Role]]: what each entity does in the relationship. It is written at its end.
- The box does not repeat with an attribute what the line already says.

## Multiplicities

| Written | Means |
|---|---|
| `1` | Exactly one |
| `0..1` | One or none |
| `0..*` | Any number |
| `1..*` | One or more |

- [[leer-las-multiplicidades|To read them]]: one instance on one side, the number at the other end.
- [[participacion-obligatoria|Minimum]] 1, mandatory participation; 0, optional.

## Kinds

- [[clases-de-relacion|By the maximums]]: one to one, one to many and many to many.
- [[relacion-reflexiva|Reflexive]]: of an entity with itself. It needs roles.
- [[relacion-ternaria|Ternary]]: joins three at once, with a diamond.

## Ternary relationships

- [[multiplicidad-de-una-ternaria|Each number]] is read by fixing one instance of each of the other two.
- The minimum is almost always 0.
- [[ternaria-o-binarias|It is needed]] if removing one of the three leaves the sentence incomplete.
- If it is separated into pairs, we lose who went with what.

## Typical mistakes

- Putting the multiplicities at the wrong end.
- Requiring a minimum of 1 that cannot be met on the first day.
- Putting the key of the other entity in the box.
- A single line when there are two relationships with different meanings.
- A ternary relationship for something that depends on only one of the entities.
