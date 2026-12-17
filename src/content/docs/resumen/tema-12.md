---
title: 'Tema 12. Tablas e índices'
description: Resumen del tema 12 de Diseño de Bases de Datos para repasar.
sidebar:
  label: '12. Tablas e índices'
  order: 12
---

## En el disco

- [[pagina|Página]]: lo mínimo que se lee o se escribe. El coste se cuenta en páginas.
- [[memoria-intermedia|Memoria intermedia]]: páginas recientes, en memoria.
- [[espacio-de-tablas|Espacio de tablas]]: un lugar del disco con nombre.
- [[recorrido-completo|Recorrido completo]]: leer todas las páginas de la tabla.

## Índices

| [[indice\|Índice]] | Sirve para | Ojo |
|---|---|---|
| [[arbol-b-mas\|Árbol B+]] | `=`, intervalos y orden | Es el de por defecto |
| [[indice-hash\|Hash]] | Solo `=` | Oracle no lo tiene |
| [[indice-de-mapa-de-bits\|Mapa de bits]] | Pocos valores distintos, varias condiciones | Solo en Oracle. Lento al modificar |
| [[indice-agrupado\|Agrupado]] | Intervalos | Uno por tabla |
| [[indice-compuesto\|Compuesto]] | Empezar por su primera columna | El orden importa |

En un árbol B+, [[altura-del-arbol|tres niveles]] bastan para millones de filas. Al [[insertar-en-un-arbol-b-mas|insertar]] en un nodo lleno, se parte, y el árbol crece por arriba.

## Cuándo

[[cuando-poner-un-indice|Pon un índice]] donde se busca a menudo y salen pocas filas, y en las claves foráneas que se usan para unir. Las claves ya lo tienen. Cada índice hace más lento escribir.

[[particion|Partir]] una tabla enorme, por fechas por ejemplo, deja leer solo un trozo.

## Tipos

- [[elegir-los-tipos|Dinero]] en `numeric`; fechas en `date`; códigos en texto.
- [[clave-inventada-en-sql|Clave inventada]]: `GENERATED ALWAYS AS IDENTITY`. Puede tener huecos.

## Errores típicos

- Creer que una clave foránea ya tiene índice.
- Poner un índice por cada columna.
- Esperar que (a, b) ayude a buscar solo por b.
