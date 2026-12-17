---
title: 'Tema 10. Formas normales'
description: Resumen del tema 10 de Diseño de Bases de Datos para repasar.
sidebar:
  label: '10. Formas normales'
  order: 10
---

[[forma-normal|Cada forma normal]] incluye a las anteriores.

| Forma | Exige | Falla si |
|---|---|---|
| [[primera-forma-normal\|1FN]] | Un valor por casilla | Hay listas |
| [[segunda-forma-normal\|2FN]] | Nada no primo depende de una parte de una clave | Parte de la clave → no prima |
| [[tercera-forma-normal\|3FN]] | En X → A, X es superclave o A es prima | No clave → no prima |
| [[forma-normal-de-boyce-codd\|FNBC]] | En X → A, X es superclave | No clave → cualquiera |
| [[cuarta-forma-normal\|4FN]] | En X →→ Y, X es superclave | Dos listas [[dependencia-multivaluada\|independientes]] en una tabla |
| [[quinta-forma-normal\|5FN]] | No se puede repartir en tres o más sin perder nada, salvo por las claves | Hay una regla en triángulo |

## Averiguar la forma normal

[[averiguar-la-forma-normal|Los pasos]]:

1. Todas las claves y las columnas primas.
2. Si todas las izquierdas son superclave, FNBC.
3. Si las que no lo son tienen la derecha prima, 3FN.
4. Si ninguna parte de una clave determina una columna no prima, 2FN.
5. Si no, 1FN.

## Datos útiles

- Con todas las claves de una columna, hay 2FN.
- Con dos columnas, hay FNBC.
- Para estar en 3FN y no en FNBC hacen falta varias claves compuestas que compartan columnas.

## Errores típicos

- Mirar solo la clave primaria y olvidar las demás candidatas.
- Partir una tabla de tres columnas que guarda una relación ternaria de verdad.
- Confundir 1FN con "tener clave".
