---
title: Resources
description: External resources for Database Design.
sidebar:
  order: 0
tableOfContents: false
---

Videos, open notes, documentation and tools from outside this site that are useful for the subject.
They are all free and none needs an account. Each one says its language and the topics it helps with
most.

## Videos

- **[Intro to Database Systems, Carnegie Mellon University](https://www.youtube.com/playlist?list=PLSE8ODhjZXjYMAgsGH-GtY5rJYZ6zjsd5)**
  · English. The recorded lectures of a well-known course, with the slides on
  [its website](https://15445.courses.cs.cmu.edu/fall2025/schedule.html). Lecture 7, on hash tables;
  8 and 9, on indexes; 12, on the methods for joining tables; and 13 to 16, on how a query is executed
  and optimised, are the useful ones. It goes far beyond this subject. Topics 12 and 13.

## Open notes and books

- **[Normalización en bases de datos relacionales, University of Seville](https://www.cs.us.es/cursos/bd-2025/temas/BD-Tema-6.pdf)**
  · Spanish. Slides from 2025 on functional dependencies, normal forms and how to normalise step by
  step. Topics 9 to 11.
- **[Diseño conceptual y normalización de datos, University of the Basque Country](https://ocw.ehu.eus/file.php/129/herrami_gestion/normalizacion.pdf)**
  · Spanish. Short, simple notes written for students who are not studying computing: the life cycle
  of a database, why we normalise and the normal forms. Good as a first read. Topics 1 and 10.
- **[Use The Index, Luke](https://use-the-index-luke.com/sql/table-of-contents)** · English, also in
  Spanish. An online book on indexes written for programmers: what an index looks like inside, which
  `WHERE` conditions can use it (with functions, ranges and `LIKE`), the three methods for joining
  tables and how to read execution plans. The examples include PostgreSQL and Oracle. Topics 12 and 13.

## PostgreSQL documentation

The official documentation. It is the reference when you need to know exactly what PostgreSQL
supports.

- **[Indexes](https://www.postgresql.org/docs/current/indexes.html)**: index types, multicolumn
  indexes and when they are used. Topic 12.
- **[Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)**: how to read an
  execution plan, with examples. Topic 13.
- **[CREATE VIEW](https://www.postgresql.org/docs/current/sql-createview.html)**: views, which ones
  can be modified and `WITH CHECK OPTION`. Topic 14.
- **[Materialized Views](https://www.postgresql.org/docs/current/rules-materializedviews.html)**:
  materialized views and their `REFRESH`. Topic 14.
- **[Privileges](https://www.postgresql.org/docs/current/ddl-priv.html)**: permissions, `GRANT` and
  `REVOKE`. Topic 14.

## Tools

- **[SQL Detective](https://raulesteveza.github.io/games/SQL_Detective/)** · Spanish and English. A crime
  novel solved by writing real queries: 24 cases, from the simplest `SELECT` to `JOIN`, `GROUP BY` and
  subqueries, with a handbook inside the game. It practises the SQL this subject takes as known. It uses SQLite, so some
  details differ from PostgreSQL: in SQLite, `LIKE` ignores case, and the date functions are different.
- **[Apollon, Technical University of Munich](https://apollon.aet.cit.tum.de/)** · English. An open-source
  UML diagram editor. Choose "New diagram" and the class diagram. It does not mark your work, but you can use it to draw the
  "To practise" exercises and save the result as an image. Topics 2 to 6.
- **[B+ Tree Visualization, University of San Francisco](https://www.cs.usfca.edu/~galles/visualization/BPlusTree.html)**
  · English. Insert and delete keys in a B+ tree and watch, step by step, how the pages fill up and
  split. You can choose how many keys fit in each one. Topic 12.
- **[explain.dalibo.com](https://explain.dalibo.com/)** · English. Paste the output of PostgreSQL's
  `EXPLAIN` or `EXPLAIN ANALYZE` and it draws it as a tree, highlighting what costs most. Careful: the
  plan is stored on their server, so do not paste private data. Topic 13.
