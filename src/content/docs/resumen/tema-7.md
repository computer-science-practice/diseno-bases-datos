---
title: 'Tema 7. Pasar a tablas'
description: Resumen del tema 7 de Diseño de Bases de Datos para repasar.
sidebar:
  label: '7. Pasar a tablas'
  order: 7
---

## Las reglas

| En el diagrama | En las tablas |
|---|---|
| [[entidad-a-tabla\|Entidad]] | Una tabla. `{id}` es la primaria y `{alt}`, `UNIQUE` y `NOT NULL` |
| [[multivalor-a-tabla\|Multivalor]] | Una tabla con la clave y el valor |
| [[uno-a-varios-a-tablas\|Uno a varios]] | Clave foránea en el lado de varios |
| [[uno-a-uno-a-tablas\|Uno a uno]] | Clave foránea en un lado, y además alternativa |
| [[varios-a-varios-a-tabla\|Varios a varios]] | Una tabla. Clave: las dos juntas |
| [[asociativa-a-tabla\|Asociativa]] | Esa misma tabla, con sus atributos |
| [[debil-a-tabla\|Débil]] | Una tabla. Clave: la de la fuerte más la parcial |
| [[ternaria-a-tabla\|Tres o más]] | Una tabla. Clave: todas menos una de máximo 1 |
| [[reflexiva-a-tablas\|Reflexiva]] | Las mismas reglas, apuntando a su propia tabla |

## Detalles

- [[cuando-admite-null|Admite `NULL`]] si el extremo al que apunta tiene mínimo 0.
- [[clave-foranea-compuesta|Si la clave señalada tiene varias columnas]], la foránea también, y es una sola.
- [[que-pasa-al-borrar|Al borrar]]: rechazar, `CASCADE` o `SET NULL`. En las composiciones, `CASCADE`.
- [[tabla-que-sobra|Una tabla solo con su clave]] se quita si cualquier valor es válido.
- Los atributos derivados no se guardan.

## Errores típicos

- Poner la clave foránea en el lado de uno.
- Olvidar el `UNIQUE` en una relación de uno a uno.
- Dos claves foráneas donde hacía falta una de dos columnas.
- En una ternaria, meter en la clave la columna que tiene máximo 1.
- `telefono1`, `telefono2`, `telefono3`.
