---
title: 'Tema 5. Jerarquías y restricciones'
description: Resumen del tema 5 de Diseño de Bases de Datos para repasar.
sidebar:
  label: '5. Jerarquías y restricciones'
  order: 5
---

## Jerarquías

- [[jerarquia|Jerarquía]]: una entidad general con lo común y varias específicas con lo propio. Se lee "es un".
- [[herencia|Herencia]]: las específicas tienen los atributos, la clave y las relaciones de la general.

| | Completa: todas están en alguna | Incompleta |
|---|---|---|
| [[disjunta-o-solapada\|Disjunta]] | Exactamente una | Una o ninguna |
| Solapada | Una o más | Las que sean |

- [[completa-o-incompleta|Si es completa]], la general es abstracta y va en cursiva.
- [[cuando-hacer-una-jerarquia|Merece la pena]] si alguna específica tiene atributos o relaciones propios. Si no, un atributo.
- [[jerarquia-multiple|Puede haber]] dos clasificaciones de la misma entidad, o una específica con dos generales.

## Restricciones que se dibujan

| Marca | Dice |
|---|---|
| [[restriccion-xor\|`{xor}`]] | Exactamente una de las dos relaciones |
| [[restriccion-de-subconjunto\|`{subconjunto}`]] | Los enlaces de una están también en la otra |
| [[restriccion-de-orden\|`{ordenada}`]] | El orden es un dato que hay que guardar |
| [[atributo-de-solo-lectura\|`{soloLectura}`]] | No cambia una vez escrito |

## Restricciones que se escriben

[[restriccion-escrita|En una nota o en una lista]]: valores posibles, comparaciones entre atributos, reglas entre varias ocurrencias, caminos que coinciden y "no consigo mismo" en las reflexivas.

## Errores típicos

- No decir si la jerarquía es disjunta y completa.
- Dar a las específicas su propia clave primaria.
- Una jerarquía para lo que solo es una etiqueta.
- Usar una jerarquía para un todo y sus partes.
- Escribir reglas vagas, como "las fechas son correctas".
