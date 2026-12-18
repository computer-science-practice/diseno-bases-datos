---
title: 'Topic 14. Views and permissions'
description: Summary of topic 14 of Database Design for revision.
sidebar:
  label: '14. Views and permissions'
  order: 14
---

## Views

- [[vista|View]]: a query with a name. It does not store data.
- [[para-que-sirve-una-vista|It is useful]] for simplifying, hiding, isolating programs from changes and calculating what is derived.
- [[vista-actualizable|It can be modified]], in PostgreSQL, if it comes from a single table, without grouping, without `DISTINCT` and without totals.
- [[with-check-option|`WITH CHECK OPTION`]]: what is changed through the view has to remain visible in it.
- [[vistas-sobre-vistas|Deleting a view]] that another uses: PostgreSQL asks for `CASCADE`; Oracle leaves the other one invalid.
- [[vista-materializada|Materialised]]: it stores the result until the next `REFRESH`.

## Permissions

| Statement | Does |
|---|---|
| [[rol\|`CREATE ROLE`]] | Creates a user or a group |
| [[grant-y-revoke\|`GRANT ... ON ... TO`]] | Gives a permission |
| [[grant-y-revoke\|`REVOKE ... ON ... FROM`]] | Takes it away |
| [[with-grant-option\|`WITH GRANT OPTION`]] | Lets whoever receives it give it to others |

- [[vista-para-dar-permisos|To give permission on some rows]], a view.
- [[minimo-privilegio|Least privilege]]: only what is needed, and to groups.

## Typical mistakes

- Expecting a normal view to speed up a query.
- Trying to modify a view with `GROUP BY`.
- Taking away a permission and forgetting that it is also held through a group.
