---
title: Database Design
description: Study material for designing databases (UML diagrams, tables, normalisation, indexes and views) for Computer Science degree students.
tableOfContents: false
---

A shop, a hospital or a library stores thousands of pieces of related data. This subject is about how to
organise them: understanding what needs to be stored, drawing it in a diagram, turning it into tables that
do not repeat data needlessly, and getting queries to answer quickly.

Basic SQL is taken as known: creating a table, adding data and querying it. If yours is rusty, there is
something to revise with in [Resources](recursos/). Diagrams are drawn in UML and
the SQL is PostgreSQL's, with a note whenever something is different in Oracle.

Depending on the university, this material does not always have a subject of its own: it may be part of
others, called "Bases de Datos" or "Administración de Bases de Datos" in Spanish. The content may also vary:
compare it with the syllabus of your own course.

## What you will find

- **Lessons**: the full explanation of each topic, with original examples.
- **Concepts**: one card per definition, technique or method. Linked terms in the text open a small
  window with the definition, without leaving the page.
- **Summary**: each topic on one page, for revision.
- **[Exercises](ejercicios/)**: easy, medium and hard, with hints and instant feedback. Diagrams draw
  themselves, tables are normalised against a calculated solution, and SQL really runs, on a PostgreSQL
  inside your browser. Each topic has its own exam.
- **[Quick practice](practica-rapida/)**: random exercises one at a time, for when you have a
  moment. You choose the topics and the level, and stop whenever you want.
- **[Final exam](examen-final/)**: ten medium and hard questions from the topics you choose, without
  knowing which topic each one comes from.
- **[Resources](recursos/)**: videos, open notes, the PostgreSQL documentation and tools to revise SQL,
  draw diagrams and see how indexes and queries work.
- **[References](referencias/)**: where the material comes from, with the subject's bibliography.

Each topic builds on the previous ones, so it is best to follow the order.

## The topics

### From the problem to the diagram

1. [How a database is designed](temario/tema-1/) · [summary](resumen/tema-1/) · [exercises](ejercicios/tema-1/) · [exam](ejercicios/tema-1/examen/)
2. [Entities, attributes and keys](temario/tema-2/) · [summary](resumen/tema-2/) · [exercises](ejercicios/tema-2/) · [exam](ejercicios/tema-2/examen/)
3. [Relationships](temario/tema-3/) · [summary](resumen/tema-3/) · [exercises](ejercicios/tema-3/) · [exam](ejercicios/tema-3/examen/)
4. [Associative and weak entities](temario/tema-4/) · [summary](resumen/tema-4/) · [exercises](ejercicios/tema-4/) · [exam](ejercicios/tema-4/examen/)
5. [Hierarchies and constraints](temario/tema-5/) · [summary](resumen/tema-5/) · [exercises](ejercicios/tema-5/) · [exam](ejercicios/tema-5/examen/)

### From the diagram to the tables

6. [Reviewing the diagram](temario/tema-6/) · [summary](resumen/tema-6/) · [exercises](ejercicios/tema-6/) · [exam](ejercicios/tema-6/examen/)
7. [Turning it into tables](temario/tema-7/) · [summary](resumen/tema-7/) · [exercises](ejercicios/tema-7/) · [exam](ejercicios/tema-7/examen/)
8. [Hierarchies and constraints in tables](temario/tema-8/) · [summary](resumen/tema-8/) · [exercises](ejercicios/tema-8/) · [exam](ejercicios/tema-8/examen/)

### Normalisation

9. [Dependencies and keys](temario/tema-9/) · [summary](resumen/tema-9/) · [exercises](ejercicios/tema-9/) · [exam](ejercicios/tema-9/examen/)
10. [Normal forms](temario/tema-10/) · [summary](resumen/tema-10/) · [exercises](ejercicios/tema-10/) · [exam](ejercicios/tema-10/examen/)
11. [Decomposing without losing anything](temario/tema-11/) · [summary](resumen/tema-11/) · [exercises](ejercicios/tema-11/) · [exam](ejercicios/tema-11/examen/)

### The database at work

12. [Tables and indexes](temario/tema-12/) · [summary](resumen/tema-12/) · [exercises](ejercicios/tema-12/) · [exam](ejercicios/tema-12/examen/)
13. [How a query is executed](temario/tema-13/) · [summary](resumen/tema-13/) · [exercises](ejercicios/tema-13/) · [exam](ejercicios/tema-13/examen/)
14. [Views and permissions](temario/tema-14/) · [summary](resumen/tema-14/) · [exercises](ejercicios/tema-14/) · [exam](ejercicios/tema-14/examen/)

Once you have finished the topics in your exam, take the [final exam](examen-final/): tick those
topics and check whether you can recognise what each question asks for.
