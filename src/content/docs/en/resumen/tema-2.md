---
title: 'Topic 2. Entities, attributes and keys'
description: Summary of topic 2 of Database Design for revision.
sidebar:
  label: '2. Entities, attributes and keys'
  order: 2
---

## The pieces

- [[entidad|Entity]]: class of things whose data are stored. In the singular. Each particular thing is an instance.
- [[atributo|Attribute]]: a piece of data about each instance.
- [[dominio|Domain]]: which values it admits. If they are few and known, an enumeration.

## Marks on attributes

| Mark | Means |
|---|---|
| Nothing | Exactly one value |
| `[0..1]` | [[atributo-opcional\|Optional]] |
| `[1..*]`, `[0..*]` | [[atributo-multivalor\|Multivalued]] |
| `/age` | [[atributo-derivado\|Derived]]: it is calculated |
| `{id}` | Chosen key |
| `{alt}` | [[clave-alternativa\|Alternative key]] |

A [[atributo-compuesto|composite]] attribute, such as an address, is divided if its parts are going to be used separately.

## Keys

- [[clave-candidata|Candidate]]: unique and minimal. It is a rule, not something seen in the data.
- [[clave-compuesta|Composite]]: what does not repeat is the combination.
- A good primary key does not change, is always known, is short and says nothing sensitive.
- If there is none, [[clave-inventada|one is invented]], but the alternatives are marked too.

## Entity or attribute?

[[entidad-o-atributo|Entity]] if it has its own data, exists on its own or is related to other things. Otherwise, attribute.

## From a description

[[leer-un-enunciado|Underline the nouns]]: entity, attribute of something else, repeated or unrelated to the data.

## Typical mistakes

- A box for the company that commissions the database.
- A key with superfluous attributes.
- Believing something is unique because it does not repeat in the example.
- Adding an `id` and forgetting the real keys.
- Storing what can be calculated.
