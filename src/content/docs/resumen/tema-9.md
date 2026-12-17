---
title: 'Tema 9. Dependencias y claves'
description: Resumen del tema 9 de Diseño de Bases de Datos para repasar.
sidebar:
  label: '9. Dependencias y claves'
  order: 9
---

## El problema

Una tabla que habla de varias cosas repite datos y da tres [[anomalias|anomalías]]: de modificación, de inserción y de borrado.

## Dependencias

- [[dependencia-funcional|X → Y]]: dos filas con el mismo X tienen siempre el mismo Y.
- [[dependencias-y-datos|Salen de los requisitos]]. Los datos solo pueden desmentirlas.
- [[dependencia-trivial|Trivial]]: la derecha está en la izquierda.
- [[dependencia-completa|Completa]]: no sobra nada a la izquierda. Si sobra, es parcial.

## Reglas de Armstrong

| [[reglas-de-armstrong\|Regla]] | |
|---|---|
| Reflexividad | Si Y está en X, X → Y |
| Aumento | Si X → Y, entonces X, Z → Y, Z |
| Transitividad | Si X → Y e Y → Z, entonces X → Z |
| Unión y descomposición | La derecha se junta y se separa; la izquierda, no |

## Clausura y claves

1. [[clausura|X⁺]]: empieza con X y añade la derecha de cada dependencia que tenga toda la izquierda dentro.
2. X → Y se deduce si Y está en X⁺.
3. [[clave-con-dependencias|X es superclave]] si X⁺ son todas las columnas. Es candidata si no le sobra ninguna.
4. [[buscar-todas-las-claves|Para encontrarlas todas]], empieza por las columnas que no están a la derecha de nada: van en todas.
5. [[columna-prima|Prima]]: la columna que está en alguna clave candidata.

## Errores típicos

- Sacar dependencias de mirar las filas.
- Separar la izquierda de una dependencia.
- Parar al encontrar la primera clave.
