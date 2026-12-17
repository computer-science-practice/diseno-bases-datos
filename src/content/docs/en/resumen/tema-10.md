---
title: 'Topic 10. Normal forms'
description: Summary of topic 10 of Database Design for revision.
sidebar:
  label: '10. Normal forms'
  order: 10
---

[[forma-normal|Each normal form]] includes the previous ones.

| Form | Requires | Fails if |
|---|---|---|
| [[primera-forma-normal\|1NF]] | One value per cell | There are lists |
| [[segunda-forma-normal\|2NF]] | Nothing non-prime depends on a part of a key | Part of the key → non-prime |
| [[tercera-forma-normal\|3NF]] | In X → A, X is a superkey or A is prime | Non-key → non-prime |
| [[forma-normal-de-boyce-codd\|BCNF]] | In X → A, X is a superkey | Non-key → anything |
| [[cuarta-forma-normal\|4NF]] | In X →→ Y, X is a superkey | Two [[dependencia-multivaluada\|independent]] lists in one table |
| [[quinta-forma-normal\|5NF]] | It cannot be divided into three or more without losing anything, except through the keys | There is a triangular rule |

## Finding out the normal form

[[averiguar-la-forma-normal|The steps]]:

1. All the keys and the prime columns.
2. If all the left-hand sides are superkeys, BCNF.
3. If those that are not have a prime right-hand side, 3NF.
4. If no part of a key determines a non-prime column, 2NF.
5. Otherwise, 1NF.

## Useful facts

- With all the keys of one column, it is in 2NF.
- With two columns, it is in BCNF.
- To be in 3NF and not in BCNF, several composite keys that share columns are needed.

## Typical mistakes

- Looking only at the primary key and forgetting the other candidate keys.
- Splitting a three-column table that stores a genuine ternary relationship.
- Confusing 1NF with "having a key".
