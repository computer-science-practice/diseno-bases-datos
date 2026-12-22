# Database Design

The Database Design subject of **Computer Science Practice**, a project with study material for the
Computer Engineering degree: from the problem to UML diagrams, from diagrams to tables, normalisation,
indexes, query execution, views and permissions. The SQL is PostgreSQL's. The content follows the curricula
of Spanish universities.

Website: https://computer-science-practice.github.io/diseno-bases-datos/en/

## Content

| Section | What it includes |
|---|---|
| Lessons | A full explanation of each topic, with original examples. |
| Concepts | One card per concept: definitions, techniques, methods… |
| Summary | A condensed version of each topic, for revision. |
| Exercises | Checked instantly, with hints and worked solutions, and an exam for each topic: building diagrams, turning them into tables, normalising and writing SQL, which runs on PostgreSQL inside the browser. |
| Quick practice | Random exercises one at a time, from the topics and levels you choose. |
| Final exam | Ten random questions from the topics you choose. |
| Resources | Videos, open notes, PostgreSQL documentation and external tools. |
| References | Where the material comes from, with the subject bibliography. |

Everything is in Spanish and English. Spanish is the reference version.

## Syllabus

Fourteen topics in four blocks:

**From the problem to the diagram**

1. [How a database is designed](https://computer-science-practice.github.io/diseno-bases-datos/en/temario/tema-1/)
2. [Entities, attributes and keys](https://computer-science-practice.github.io/diseno-bases-datos/en/temario/tema-2/)
3. [Relationships](https://computer-science-practice.github.io/diseno-bases-datos/en/temario/tema-3/)
4. [Associative and weak entities](https://computer-science-practice.github.io/diseno-bases-datos/en/temario/tema-4/)
5. [Hierarchies and constraints](https://computer-science-practice.github.io/diseno-bases-datos/en/temario/tema-5/)

**From the diagram to the tables**

6. [Reviewing the diagram](https://computer-science-practice.github.io/diseno-bases-datos/en/temario/tema-6/)
7. [Turning it into tables](https://computer-science-practice.github.io/diseno-bases-datos/en/temario/tema-7/)
8. [Hierarchies and constraints in tables](https://computer-science-practice.github.io/diseno-bases-datos/en/temario/tema-8/)

**Normalisation**

9. [Dependencies and keys](https://computer-science-practice.github.io/diseno-bases-datos/en/temario/tema-9/)
10. [Normal forms](https://computer-science-practice.github.io/diseno-bases-datos/en/temario/tema-10/)
11. [Decomposing without losing anything](https://computer-science-practice.github.io/diseno-bases-datos/en/temario/tema-11/)

**The database at work**

12. [Tables and indexes](https://computer-science-practice.github.io/diseno-bases-datos/en/temario/tema-12/)
13. [How a query is executed](https://computer-science-practice.github.io/diseno-bases-datos/en/temario/tema-13/)
14. [Views and permissions](https://computer-science-practice.github.io/diseno-bases-datos/en/temario/tema-14/)

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
src/content/ejercicios/  ← exercise bank (one YAML file each, in a folder per topic)
src/uml/, src/arboles/   ← exercise figures and tree drawing (toolkit draws the UML diagrams)
src/constructor/         ← checking of the diagram-building exercises
src/tablas/              ← checking of the turning-into-tables exercises
src/normalizacion/       ← calculation and checking of the normalisation exercises
src/sql/                 ← running and checking of the SQL exercises, with PGlite
test/                    ← tests
astro.config.mjs         ← subject configuration
```

The shared configuration, header, footer, formulas and deployment come from the shared
[toolkit](https://github.com/computer-science-practice/toolkit) repository.

## Deployment

Changes go in through pull requests: `main` is protected and only what passes the tests, the build
and the site checks, which run automatically on every pull request, can be merged. Every merge into
`main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
