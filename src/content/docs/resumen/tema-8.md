---
title: 'Tema 8. Jerarquías y restricciones en tablas'
description: Resumen del tema 8 de Diseño de Bases de Datos para repasar.
sidebar:
  label: '8. Jerarquías y restricciones en tablas'
  order: 8
---

## Jerarquías

| Forma | A favor | En contra |
|---|---|---|
| [[jerarquia-en-una-tabla\|Una tabla para todo]], con el tipo | Fácil de consultar | Muchos `NULL` |
| [[jerarquia-tabla-por-especifica\|Una por específica]] | Sin huecos | No vale si es incompleta, repite si es solapada y nada puede apuntar a la general |
| [[jerarquia-tabla-para-cada-una\|Una para cada una]] | Vale siempre | Hay que unir tablas |

[[elegir-como-pasar-una-jerarquia|En caso de duda]], una para cada una.

## Reglas que se declaran

- [[restriccion-check|`CHECK`]]: una condición sobre la fila. No ve otras filas y, con `NULL`, deja pasar.
- [[disjunta-en-tablas|Disjunta]]: el tipo en todas las tablas y una clave foránea de dos columnas.
- [[xor-en-tablas|`{xor}`]]: dos claves foráneas con `NULL` y `CHECK ((a IS NULL) <> (b IS NULL))`.
- `{ordenada}`: una columna con la posición.
- `{subconjunto}`: una clave foránea compuesta.

## Claves foráneas en círculo

1. [[claves-foraneas-en-circulo|Al crear]]: una se añade después, con `ALTER TABLE`.
2. [[restriccion-diferida|Al insertar]]: se comprueban al final de la transacción, con `DEFERRABLE INITIALLY DEFERRED`, o una admite `NULL`.

## Lo que se pierde

[[requisitos-que-se-pierden|Lo que obliga a mirar otras filas]]: mínimos de 1 en el lado de varios, cantidades, jerarquía completa, periodos que no se solapan. También lo que no puede cambiar.

Se entrega una lista, y lo importante se vigila con un [[disparador|disparador]], con el programa o con revisiones.

## Errores típicos

- Una tabla por específica cuando otra tabla necesita apuntar a la general.
- Confiar en un `CHECK` para una columna que admite `NULL`.
- Decir que se pierde "cada refugio tiene un valle": es un `NOT NULL`.
- No escribir los requisitos que se pierden.
