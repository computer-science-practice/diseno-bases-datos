---
title: Diseño de Bases de Datos
description: Material de refuerzo para diseñar bases de datos (diagramas UML, tablas, normalización, índices y vistas) para el Grado en Ingeniería Informática.
tableOfContents: false
---

Una tienda, un hospital o una biblioteca guardan miles de datos relacionados entre sí. Esta asignatura
trata de cómo organizarlos: entender qué hace falta guardar, dibujarlo en un diagrama, convertirlo en
tablas que no repitan datos sin necesidad y conseguir que las consultas respondan rápido.

Se da por sabido lo básico de SQL: crear una tabla, meter datos y consultarlos. Si lo tienes olvidado, en
[Recursos](recursos/) hay con qué repasarlo. Los diagramas se dibujan en
UML y el SQL es el de PostgreSQL, con un aviso cuando en Oracle cambie algo.

Según la universidad, esta materia no siempre tiene asignatura propia: puede formar parte de otras, como
"Bases de Datos" o "Administración de Bases de Datos". El contenido también puede variar: compáralo con la
guía docente de tu asignatura.

## Qué vas a encontrar

- **Temario**: la explicación completa de cada tema, con ejemplos propios.
- **Conceptos**: una ficha por definición, técnica o método. Los términos enlazados del texto abren una
  ventanita con la definición, sin salir de la página.
- **Resumen**: cada tema en una página, para repasar.
- **[Ejercicios](ejercicios/)**: de nivel fácil, medio y difícil, con pistas y corrección al momento. Los
  diagramas se dibujan solos, las tablas se normalizan con la solución calculada y el SQL se ejecuta de
  verdad, en un PostgreSQL dentro de tu navegador. Cada tema tiene su examen.
- **[Práctica rápida](practica-rapida/)**: ejercicios al azar de uno en uno, para un rato suelto.
  Eliges los temas y el nivel, y lo dejas cuando quieras.
- **[Examen final](examen-final/)**: diez preguntas de nivel medio y difícil de los temas que
  elijas, sin saber de cuál es cada una.
- **[Recursos](recursos/)**: vídeos, apuntes abiertos, la documentación de PostgreSQL y herramientas para
  repasar SQL, dibujar diagramas y ver cómo trabajan los índices y las consultas.
- **[Referencias](referencias/)**: de dónde sale el material, con la bibliografía de la asignatura.

Cada tema se apoya en los anteriores, así que lo mejor es seguir el orden.

## Los temas

### Del problema al diagrama

1. [Cómo se diseña una base de datos](temario/tema-1/) · [resumen](resumen/tema-1/) · [ejercicios](ejercicios/tema-1/) · [examen](ejercicios/tema-1/examen/)
2. [Entidades, atributos y claves](temario/tema-2/) · [resumen](resumen/tema-2/) · [ejercicios](ejercicios/tema-2/) · [examen](ejercicios/tema-2/examen/)
3. [Relaciones](temario/tema-3/) · [resumen](resumen/tema-3/) · [ejercicios](ejercicios/tema-3/) · [examen](ejercicios/tema-3/examen/)
4. [Entidades asociativas y débiles](temario/tema-4/) · [resumen](resumen/tema-4/) · [ejercicios](ejercicios/tema-4/) · [examen](ejercicios/tema-4/examen/)
5. [Jerarquías y restricciones](temario/tema-5/) · [resumen](resumen/tema-5/) · [ejercicios](ejercicios/tema-5/) · [examen](ejercicios/tema-5/examen/)

### Del diagrama a las tablas

6. [Revisar el diagrama](temario/tema-6/) · [resumen](resumen/tema-6/) · [ejercicios](ejercicios/tema-6/) · [examen](ejercicios/tema-6/examen/)
7. [Pasar a tablas](temario/tema-7/) · [resumen](resumen/tema-7/) · [ejercicios](ejercicios/tema-7/) · [examen](ejercicios/tema-7/examen/)
8. [Jerarquías y restricciones en tablas](temario/tema-8/) · [resumen](resumen/tema-8/) · [ejercicios](ejercicios/tema-8/) · [examen](ejercicios/tema-8/examen/)

### Normalización

9. [Dependencias y claves](temario/tema-9/) · [resumen](resumen/tema-9/) · [ejercicios](ejercicios/tema-9/) · [examen](ejercicios/tema-9/examen/)
10. [Formas normales](temario/tema-10/) · [resumen](resumen/tema-10/) · [ejercicios](ejercicios/tema-10/) · [examen](ejercicios/tema-10/examen/)
11. [Descomponer sin perder nada](temario/tema-11/) · [resumen](resumen/tema-11/) · [ejercicios](ejercicios/tema-11/) · [examen](ejercicios/tema-11/examen/)

### La base de datos en marcha

12. [Tablas e índices](temario/tema-12/) · [resumen](resumen/tema-12/) · [ejercicios](ejercicios/tema-12/) · [examen](ejercicios/tema-12/examen/)
13. [Cómo se ejecuta una consulta](temario/tema-13/) · [resumen](resumen/tema-13/) · [ejercicios](ejercicios/tema-13/) · [examen](ejercicios/tema-13/examen/)
14. [Vistas y permisos](temario/tema-14/) · [resumen](resumen/tema-14/) · [ejercicios](ejercicios/tema-14/) · [examen](ejercicios/tema-14/examen/)

Cuando hayas terminado los temas que entran en tu examen, haz el [examen final](examen-final/):
marca esos temas y comprueba si sabes reconocer qué pide cada pregunta.
