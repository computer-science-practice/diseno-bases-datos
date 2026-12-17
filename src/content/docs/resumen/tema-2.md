---
title: 'Tema 2. Entidades, atributos y claves'
description: Resumen del tema 2 de Diseño de Bases de Datos para repasar.
sidebar:
  label: '2. Entidades, atributos y claves'
  order: 2
---

## Las piezas

- [[entidad|Entidad]]: clase de cosas de las que se guardan datos. En singular. Cada cosa concreta es una ocurrencia.
- [[atributo|Atributo]]: dato de cada ocurrencia.
- [[dominio|Dominio]]: qué valores admite. Si son pocos y conocidos, una enumeración.

## Marcas de los atributos

| Marca | Significa |
|---|---|
| Nada | Exactamente un valor |
| `[0..1]` | [[atributo-opcional\|Opcional]] |
| `[1..*]`, `[0..*]` | [[atributo-multivalor\|Multivalor]] |
| `/edad` | [[atributo-derivado\|Derivado]]: se calcula |
| `{id}` | Clave elegida |
| `{alt}` | [[clave-alternativa\|Clave alternativa]] |

Un atributo [[atributo-compuesto|compuesto]], como una dirección, se divide si sus partes se van a usar por separado.

## Claves

- [[clave-candidata|Candidata]]: única y mínima. Es una regla, no algo que se vea en los datos.
- [[clave-compuesta|Compuesta]]: lo que no se repite es la combinación.
- Una buena clave primaria no cambia, se conoce siempre, es corta y no dice nada delicado.
- Si no hay ninguna, [[clave-inventada|se inventa]], pero se marcan también las alternativas.

## ¿Entidad o atributo?

[[entidad-o-atributo|Entidad]] si tiene datos propios, existe por su cuenta o se relaciona con otras cosas. Si no, atributo.

## De un enunciado

[[leer-un-enunciado|Subraya los nombres]]: entidad, atributo de otra cosa, repetido o ajeno a los datos.

## Errores típicos

- Una caja para la empresa que encarga la base de datos.
- Una clave con atributos que sobran.
- Creer que algo es único porque no se repite en el ejemplo.
- Añadir un `id` y olvidar las claves de verdad.
- Guardar lo que se puede calcular.
