---
title: 'Tema 4. Entidades asociativas y débiles'
description: Resumen del tema 4 de Diseño de Bases de Datos para repasar.
sidebar:
  label: '4. Entidades asociativas y débiles'
  order: 4
---

## Datos de la relación

- [[atributo-de-una-relacion|Es de la relación]] si hay un valor para cada pareja.
- [[entidad-asociativa|Entidad asociativa]]: la caja de esos datos, unida a la línea con trazos discontinuos. La identifica la pareja.
- [[donde-poner-el-atributo|Si un máximo es 1]], el dato cabe en una de las dos entidades.

## ¿Se repite la pareja?

- [[una-vez-por-pareja|No]]: entidad asociativa.
- [[relacion-convertida-en-entidad|Sí]]: entidad propia, con su clave y dos relaciones de uno a varios.

## Débiles

- [[entidad-debil|Entidad débil]]: necesita la clave de otra para identificarse. Está unida a exactamente una fuerte.
- [[clave-parcial|Clave parcial]]: distingue las débiles de una misma fuerte. Clave completa: la de la fuerte más la parcial.
- Depender de otra no la hace débil: lo que cuenta es la clave.

## Todo y partes

| | Partes de | Al borrar el todo |
|---|---|---|
| [[composicion\|Composición]], rombo relleno | Un solo todo | Se borran |
| [[agregacion\|Agregación]], rombo hueco | Los que sean | Siguen |

## Historia

[[guardar-la-historia|Guardar lo que fue cambiando]] sube los máximos y añade fechas. Si la pareja puede volver, hace falta una entidad. La fecha de fin es opcional.

## Errores típicos

- Poner en una de las entidades un dato que es de la pareja.
- Usar una entidad asociativa para algo que se repite, como las reservas.
- Copiar la clave de la fuerte en la caja de la débil.
- Pegar el rombo a la parte en vez de al todo.
- Usar los máximos de hoy cuando se pide la historia.
