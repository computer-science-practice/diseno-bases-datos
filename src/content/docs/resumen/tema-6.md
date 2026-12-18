---
title: 'Tema 6. Revisar el diagrama'
description: Resumen del tema 6 de Diseño de Bases de Datos para repasar.
sidebar:
  label: '6. Revisar el diagrama'
  order: 6
---

## Cómo se revisa

[[probar-un-diagrama|Con preguntas y datos inventados]]: se contestan siguiendo solo los enlaces. Si no hay respuesta, o salen dos, el diagrama está mal.

## Qué buscar

| Error | Se reconoce por | Se arregla |
|---|---|---|
| [[trampa-del-abanico\|Abanico]] | Un centro con `1` a cada lado y varios en los extremos | Dibujando la relación que falta |
| [[trampa-del-corte\|Corte]] | Un mínimo 0 en mitad del camino | Dibujando la relación directa |
| [[relacion-derivada\|Relación derivada]] | Otro camino llega siempre, a uno solo y con el mismo significado | Quitándola |
| [[ternaria-partida\|Ternaria partida]] | Tres entidades unidas por parejas | Con la ternaria |
| [[ternaria-que-sobra\|Ternaria que sobra]] | Un máximo de 1 que depende solo de una de las otras | Con dos relaciones de dos |
| [[dato-fuera-de-su-sitio\|Dato fuera de su sitio]] | "¿Cuál es?" "Depende" | Llevándolo a lo que sí lo determina |

- [[relacion-que-falta|Dos hechos distintos]] se dibujan los dos. Si tienen que coincidir, se escribe la restricción.
- Un ciclo no es un error: es una señal para preguntar.
- Puede haber varios diagramas correctos. A igualdad, el más sencillo.

## Errores típicos

- Revisar solo el dibujo, sin probarlo con datos.
- Quitar una relación porque hay otro camino, sin ver si ese camino puede faltar.
- Guardar el precio solo en el producto, y no el que se cobró.
