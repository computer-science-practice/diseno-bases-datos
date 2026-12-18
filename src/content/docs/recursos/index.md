---
title: Recursos
description: Recursos externos de Diseño de Bases de Datos.
sidebar:
  order: 0
tableOfContents: false
---

Vídeos, apuntes abiertos, documentación y herramientas de fuera de esta web que sirven para la
asignatura. Todos son gratuitos y ninguno pide cuenta. Junto a cada uno se indica el idioma y los temas
en los que más ayuda.

## Vídeos

- **[Intro to Database Systems, Universidad Carnegie Mellon](https://www.youtube.com/playlist?list=PLSE8ODhjZXjYMAgsGH-GtY5rJYZ6zjsd5)**
  · inglés. Las clases grabadas de un curso muy conocido, con las diapositivas en
  [su web](https://15445.courses.cs.cmu.edu/fall2025/schedule.html). Interesan la 7, de tablas hash; la
  8 y la 9, de índices; la 12, de los métodos de unir tablas; y de la 13 a la 16, de cómo se ejecuta y se
  optimiza una consulta. Va mucho más allá de esta asignatura. Temas 12 y 13.

## Apuntes y libros abiertos

- **[Normalización en bases de datos relacionales, Universidad de Sevilla](https://www.cs.us.es/cursos/bd-2025/temas/BD-Tema-6.pdf)**
  · español. Diapositivas de 2025 sobre dependencias funcionales, formas normales y cómo normalizar
  paso a paso. Temas 9 a 11.
- **[Diseño conceptual y normalización de datos, Universidad del País Vasco](https://ocw.ehu.eus/file.php/129/herrami_gestion/normalizacion.pdf)**
  · español. Apuntes breves y sencillos, pensados para estudiantes que no son de informática: el ciclo
  de vida de una base de datos, para qué se normaliza y las formas normales. Sirven como primera
  lectura. Temas 1 y 10.
- **[Use The Index, Luke](https://use-the-index-luke.com/es/sql/tabla-de-contenido)** · español. Libro
  en línea sobre índices escrito para programadores: cómo es un índice por dentro, qué condiciones del
  `WHERE` lo pueden usar (con funciones, intervalos y `LIKE`), los tres métodos de unir tablas y cómo se
  leen los planes de ejecución. Los ejemplos incluyen PostgreSQL y Oracle. Temas 12 y 13.

## Documentación de PostgreSQL

La documentación oficial, en inglés. Es la referencia cuando haga falta saber exactamente qué admite
PostgreSQL.

- **[Índices](https://www.postgresql.org/docs/current/indexes.html)**: tipos de índice, índices de
  varias columnas y cuándo se usan. Tema 12.
- **[Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)**: cómo leer un plan
  de ejecución, con ejemplos. Tema 13.
- **[CREATE VIEW](https://www.postgresql.org/docs/current/sql-createview.html)**: las vistas, cuáles se
  pueden modificar y `WITH CHECK OPTION`. Tema 14.
- **[Materialized Views](https://www.postgresql.org/docs/current/rules-materializedviews.html)**: las
  vistas materializadas y su `REFRESH`. Tema 14.
- **[Privileges](https://www.postgresql.org/docs/current/ddl-priv.html)**: los permisos, `GRANT` y
  `REVOKE`. Tema 14.

## Herramientas

- **[SQL Detective](https://raulesteveza.github.io/games/SQL_Detective/)** · español e inglés. Una novela
  policíaca que se resuelve escribiendo consultas de verdad: 24 casos, del `SELECT` más sencillo a `JOIN`,
  `GROUP BY` y subconsultas, con un manual dentro del juego. Practica el SQL que esta asignatura da por sabido. Usa
  SQLite, así que algún detalle cambia respecto a PostgreSQL: en SQLite, `LIKE` no distingue mayúsculas, y
  las funciones de fechas son otras.
- **[Apollon, Universidad Técnica de Múnich](https://apollon.aet.cit.tum.de/)** · inglés. Un editor de
  diagramas UML de código abierto. Elige "New diagram" y el diagrama de clases. No corrige, pero sirve para dibujar los
  ejercicios de "Para practicar" y guardar el resultado como imagen. Temas 2 a 6.
- **[B+ Tree Visualization, Universidad de San Francisco](https://www.cs.usfca.edu/~galles/visualization/BPlusTree.html)**
  · inglés. Inserta y borra claves en un árbol B+ y mira, paso a paso, cómo se llenan y se parten las
  páginas. Se puede elegir cuántas claves caben en cada una. Tema 12.
- **[explain.dalibo.com](https://explain.dalibo.com/)** · inglés. Pega la salida de `EXPLAIN` o
  `EXPLAIN ANALYZE` de PostgreSQL y la dibuja como un árbol, con lo que más cuesta resaltado. Ojo: el
  plan se guarda en su servidor, así que no pegues datos privados. Tema 13.
