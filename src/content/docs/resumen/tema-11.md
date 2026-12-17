---
title: 'Tema 11. Descomponer sin perder nada'
description: Resumen del tema 11 de Diseño de Bases de Datos para repasar.
sidebar:
  label: '11. Descomponer sin perder nada'
  order: 11
---

## Dos comprobaciones

- [[descomposicion-sin-perdida|Sin pérdida]]: al unir las tablas salen las mismas filas, ni una más. En dos tablas, [[criterio-sin-perdida|lo compartido]] es superclave de una de ellas.
- [[conservar-dependencias|Conserva las dependencias]]: las que quedan dentro de cada tabla bastan para deducirlas todas.

## Recubrimiento mínimo

[[recubrimiento-minimo|Tres pasos]]: separar las derechas, quitar lo que sobre a la izquierda, quitar las dependencias que sobren.

## Métodos

| | [[metodo-de-analisis\|Análisis]] | [[metodo-de-sintesis\|Síntesis]] |
|---|---|---|
| Parte de | La tabla | Un recubrimiento mínimo |
| Hace | Si X → Y falla, separa X⁺ y deja X con el resto | Una tabla por cada izquierda, y otra con la clave si falta |
| Llega a | FNBC | 3FN |
| Sin pérdida | Siempre | Siempre |
| Conserva las dependencias | No siempre | Siempre |

[[fnbc-o-3fn|Si no se pueden tener las dos cosas]], suele preferirse la 3FN.

## En la práctica

- [[desnormalizar|Desnormalizar]] se decide después, midiendo, y con alguien que mantenga iguales las copias.
- [[normalizar-y-uml|Con un buen diagrama]], normalizar sirve para revisar.

## Errores típicos

- Creer que más filas es más información.
- Olvidar la tabla con la clave en la síntesis.
- No calcular antes el recubrimiento mínimo.
- Olvidar las dependencias deducidas al seguir partiendo.
