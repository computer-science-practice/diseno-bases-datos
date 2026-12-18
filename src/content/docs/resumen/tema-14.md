---
title: 'Tema 14. Vistas y permisos'
description: Resumen del tema 14 de Diseño de Bases de Datos para repasar.
sidebar:
  label: '14. Vistas y permisos'
  order: 14
---

## Vistas

- [[vista|Vista]]: una consulta con nombre. No guarda datos.
- [[para-que-sirve-una-vista|Sirve]] para simplificar, ocultar, aislar los programas de los cambios y calcular lo derivado.
- [[vista-actualizable|Se puede modificar]], en PostgreSQL, si sale de una sola tabla, sin agrupar, sin `DISTINCT` y sin totales.
- [[with-check-option|`WITH CHECK OPTION`]]: lo que se cambia por la vista tiene que seguir viéndose en ella.
- [[vistas-sobre-vistas|Borrar una vista]] que otra usa: PostgreSQL pide `CASCADE`; Oracle deja la otra inválida.
- [[vista-materializada|Materializada]]: guarda el resultado hasta el siguiente `REFRESH`.

## Permisos

| Orden | Hace |
|---|---|
| [[rol\|`CREATE ROLE`]] | Crea un usuario o un grupo |
| [[grant-y-revoke\|`GRANT ... ON ... TO`]] | Da un permiso |
| [[grant-y-revoke\|`REVOKE ... ON ... FROM`]] | Lo quita |
| [[with-grant-option\|`WITH GRANT OPTION`]] | Deja que quien lo recibe lo dé a otros |

- [[vista-para-dar-permisos|Para dar permiso sobre algunas filas]], una vista.
- [[minimo-privilegio|Mínimo privilegio]]: solo lo necesario, y a grupos.

## Errores típicos

- Esperar que una vista normal acelere una consulta.
- Intentar modificar una vista con `GROUP BY`.
- Quitar un permiso y olvidar que también se tiene por un grupo.
