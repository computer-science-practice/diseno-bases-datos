---
title: 'Tema 1. Cómo se diseña una base de datos'
description: Resumen del tema 1 de Diseño de Bases de Datos para repasar.
sidebar:
  label: '1. Cómo se diseña una base de datos'
  order: 1
---

## Para qué se diseña

- [[redundancia|Redundancia]]: el mismo dato en varios sitios. Da problemas al cambiar, al añadir y al borrar.
- La causa suele ser mezclar en una fila datos de cosas distintas.
- La idea: guardar cada dato una vez y juntarlos al consultar.

## Las piezas

- [[base-de-datos|Base de datos]]: datos relacionados, organizados para que los usen varios a la vez.
- [[sistema-gestor-de-bases-de-datos|SGBD]]: el programa que la gestiona, como PostgreSQL u Oracle.
- [[base-de-datos-relacional|Relacional]]: todo en tablas, unidas por sus valores.
- [[esquema-de-una-base-de-datos|Esquema]]: la estructura, sin los datos.

## Tablas y claves

- [[tabla-relacional|Tabla]]: filas sin orden, columnas con nombre y tipo, un valor en cada casilla.
- [[clave-primaria|Clave primaria]]: identifica cada fila. No se repite ni vale `NULL`.
- [[clave-foranea|Clave foránea]]: señala una fila de otra tabla, y el SGBD comprueba que exista. Se puede repetir.
- [[valor-nulo|`NULL`]]: no hay dato. Se busca con `IS NULL`, nunca con `= NULL`.

## Las etapas

| [[etapas-del-diseno\|Etapa]] | Pregunta | Resultado | Depende de |
|---|---|---|---|
| [[requisitos\|Requisitos]] | ¿Qué hace falta? | Lista escrita | Nada |
| [[diseno-conceptual\|Conceptual]] | ¿Qué cosas hay y cómo se relacionan? | Diagrama | Nada |
| [[diseno-logico\|Lógico]] | ¿Qué tablas salen? | Esquema | El tipo de base de datos |
| [[diseno-fisico\|Físico]] | ¿Cómo va rápido? | Órdenes SQL | El SGBD concreto |
| [[puesta-en-marcha\|Puesta en marcha]] | ¿Funciona con datos de verdad? | En uso | Todo |

- Los requisitos son datos, reglas, operaciones, rendimiento y seguridad. Lo que se supone, se escribe.
- Si aparece un error, [[volver-a-una-etapa-anterior|se vuelve]] a la etapa donde nació.

## Independencia de los datos

- [[independencia-de-los-datos|Física]]: cambiar cómo se guardan sin tocar las consultas.
- Lógica: ampliar el esquema sin tocar los programas que no usan lo nuevo. Solo se consigue en parte.

## Errores típicos

- Llamar base de datos al SGBD.
- Contar con que las filas salen en orden sin pedirlo.
- Usar el nombre como clave primaria.
- Poner claves foráneas en el diseño conceptual.
- Elegir índices sin saber qué consultas se harán.
- Arreglar las tablas y dejar el diagrama sin corregir.
