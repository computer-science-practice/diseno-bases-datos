---
title: 'Topic 7. Turning it into tables'
description: Summary of topic 7 of Database Design for revision.
sidebar:
  label: '7. Turning it into tables'
  order: 7
---

## The rules

| In the diagram | In the tables |
|---|---|
| [[entidad-a-tabla\|Entity]] | A table. `{id}` is the primary key and `{alt}`, `UNIQUE` and `NOT NULL` |
| [[multivalor-a-tabla\|Multivalued]] | A table with the key and the value |
| [[uno-a-varios-a-tablas\|One to many]] | Foreign key on the many side |
| [[uno-a-uno-a-tablas\|One to one]] | Foreign key on one side, and also alternative |
| [[varios-a-varios-a-tabla\|Many to many]] | A table. Key: both together |
| [[asociativa-a-tabla\|Associative]] | That same table, with its attributes |
| [[debil-a-tabla\|Weak]] | A table. Key: the strong one's plus the partial one |
| [[ternaria-a-tabla\|Three or more]] | A table. Key: all except one with maximum 1 |
| [[reflexiva-a-tablas\|Reflexive]] | The same rules, pointing to its own table |

## Details

- [[cuando-admite-null|It admits `NULL`]] if the end it points to has minimum 0.
- [[clave-foranea-compuesta|If the key pointed to has several columns]], so does the foreign key, and it is a single one.
- [[que-pasa-al-borrar|When deleting]]: reject, `CASCADE` or `SET NULL`. In compositions, `CASCADE`.
- [[tabla-que-sobra|A table with only its key]] is removed if any value is valid.
- Derived attributes are not stored.

## Typical mistakes

- Putting the foreign key on the one side.
- Forgetting `UNIQUE` in a one-to-one relationship.
- Two foreign keys where one of two columns was needed.
- In a ternary relationship, putting in the key the column that has maximum 1.
- `phone1`, `phone2`, `phone3`.
