---
title: 'Tema 3. Relaciones'
description: Resumen del tema 3 de Diseño de Bases de Datos para repasar.
sidebar:
  label: '3. Relaciones'
  order: 3
---

## Las piezas

- [[relacion|Relación]]: une ocurrencias de unas entidades con las de otras. Se nombra con un verbo.
- [[papel-en-una-relacion|Papel]]: lo que hace cada entidad en la relación. Se escribe en su extremo.
- En la caja no se repite con un atributo lo que ya dice la línea.

## Multiplicidades

| Se escribe | Significa |
|---|---|
| `1` | Exactamente uno |
| `0..1` | Uno o ninguno |
| `0..*` | Los que sean |
| `1..*` | Uno o más |

- [[leer-las-multiplicidades|Para leerlas]]: una ocurrencia de un lado, el número del otro extremo.
- [[participacion-obligatoria|Mínimo]] 1, participación obligatoria; 0, opcional.

## Clases

- [[clases-de-relacion|Por los máximos]]: uno a uno, uno a varios y varios a varios.
- [[relacion-reflexiva|Reflexiva]]: de una entidad consigo misma. Necesita papeles.
- [[relacion-ternaria|Ternaria]]: une tres a la vez, con un rombo.

## Ternarias

- [[multiplicidad-de-una-ternaria|Cada número]] se lee fijando una ocurrencia de cada una de las otras dos.
- El mínimo es casi siempre 0.
- [[ternaria-o-binarias|Hace falta]] si al quitar una de las tres la frase queda a medias.
- Si se separa en parejas, se pierde quién iba con qué.

## Errores típicos

- Poner las multiplicidades en el extremo contrario.
- Exigir un mínimo de 1 que el primer día no se puede cumplir.
- Poner en la caja la clave de la otra entidad.
- Una sola línea cuando hay dos relaciones con sentidos distintos.
- Una ternaria para algo que depende solo de una de las entidades.
