---
title: 'Topic 1. How a database is designed'
description: Summary of topic 1 of Database Design for revision.
sidebar:
  label: '1. How a database is designed'
  order: 1
---

## What design is for

- [[redundancia|Redundancy]]: the same piece of data in several places. It causes problems when changing, adding and deleting.
- The cause is usually mixing data about different things in one row.
- The idea: store each piece of data once and put them together when querying.

## The pieces

- [[base-de-datos|Database]]: related data, organised so that several users can work with them at once.
- [[sistema-gestor-de-bases-de-datos|DBMS]]: the program that manages it, such as PostgreSQL or Oracle.
- [[base-de-datos-relacional|Relational]]: everything in tables, joined through their values.
- [[esquema-de-una-base-de-datos|Schema]]: the structure, without the data.

## Tables and keys

- [[tabla-relacional|Table]]: rows without order, columns with name and type, one value in each cell.
- [[clave-primaria|Primary key]]: identifies each row. It never repeats and is never `NULL`.
- [[clave-foranea|Foreign key]]: points to a row of another table, and the DBMS checks that it exists. It can repeat.
- [[valor-nulo|`NULL`]]: there is no data. It is searched for with `IS NULL`, never with `= NULL`.

## The stages

| [[etapas-del-diseno\|Stage]] | Question | Result | Depends on |
|---|---|---|---|
| [[requisitos\|Requirements]] | What is needed? | Written list | Nothing |
| [[diseno-conceptual\|Conceptual]] | What things are there and how do they relate? | Diagram | Nothing |
| [[diseno-logico\|Logical]] | Which tables come out? | Schema | The type of database |
| [[diseno-fisico\|Physical]] | How does it run fast? | SQL statements | The particular DBMS |
| [[puesta-en-marcha\|Going live]] | Does it work with real data? | In use | Everything |

- Requirements are data, rules, operations, performance and security. Whatever is assumed is written down.
- If an error appears, [[volver-a-una-etapa-anterior|you go back]] to the stage where it arose.

## Data independence

- [[independencia-de-los-datos|Physical]]: changing how data are stored without touching the queries.
- Logical: extending the schema without touching the programs that do not use the new parts. Only achieved in part.

## Typical mistakes

- Calling the DBMS a database.
- Relying on rows coming out in order without asking for it.
- Using the name as the primary key.
- Putting foreign keys in the conceptual design.
- Choosing indexes without knowing which queries will be run.
- Fixing the tables and leaving the diagram uncorrected.
