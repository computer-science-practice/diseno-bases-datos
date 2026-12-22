# Diseño de Bases de Datos

Asignatura de Diseño de Bases de Datos de **Computer Science Practice**, un proyecto con material de
refuerzo para el Grado en Ingeniería Informática: del problema a los diagramas UML, de los diagramas a las
tablas, normalización, índices, ejecución de consultas, vistas y permisos. El SQL es el de PostgreSQL. El
contenido sigue los planes de estudio de las universidades españolas.

Web: https://computer-science-practice.github.io/diseno-bases-datos/

## Contenido

| Sección | Qué incluye |
|---|---|
| Temario | Explicación completa de cada tema, con ejemplos propios. |
| Conceptos | Una ficha por concepto: definiciones, técnicas, métodos… |
| Resumen | Versión condensada de cada tema, para repasar. |
| Ejercicios | Con corrección al momento, pistas y solución razonada, y un examen por tema: construir diagramas, pasarlos a tablas, normalizar y escribir SQL, que se ejecuta en PostgreSQL dentro del navegador. |
| Práctica rápida | Ejercicios al azar de uno en uno, de los temas y niveles que elijas. |
| Examen final | Diez preguntas al azar de los temas que elijas. |
| Recursos | Vídeos, apuntes abiertos, documentación de PostgreSQL y herramientas externas. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia.

## Temario

Catorce temas en cuatro bloques:

**Del problema al diagrama**

1. [Cómo se diseña una base de datos](https://computer-science-practice.github.io/diseno-bases-datos/temario/tema-1/)
2. [Entidades, atributos y claves](https://computer-science-practice.github.io/diseno-bases-datos/temario/tema-2/)
3. [Relaciones](https://computer-science-practice.github.io/diseno-bases-datos/temario/tema-3/)
4. [Entidades asociativas y débiles](https://computer-science-practice.github.io/diseno-bases-datos/temario/tema-4/)
5. [Jerarquías y restricciones](https://computer-science-practice.github.io/diseno-bases-datos/temario/tema-5/)

**Del diagrama a las tablas**

6. [Revisar el diagrama](https://computer-science-practice.github.io/diseno-bases-datos/temario/tema-6/)
7. [Pasar a tablas](https://computer-science-practice.github.io/diseno-bases-datos/temario/tema-7/)
8. [Jerarquías y restricciones en tablas](https://computer-science-practice.github.io/diseno-bases-datos/temario/tema-8/)

**Normalización**

9. [Dependencias y claves](https://computer-science-practice.github.io/diseno-bases-datos/temario/tema-9/)
10. [Formas normales](https://computer-science-practice.github.io/diseno-bases-datos/temario/tema-10/)
11. [Descomponer sin perder nada](https://computer-science-practice.github.io/diseno-bases-datos/temario/tema-11/)

**La base de datos en marcha**

12. [Tablas e índices](https://computer-science-practice.github.io/diseno-bases-datos/temario/tema-12/)
13. [Cómo se ejecuta una consulta](https://computer-science-practice.github.io/diseno-bases-datos/temario/tema-13/)
14. [Vistas y permisos](https://computer-science-practice.github.io/diseno-bases-datos/temario/tema-14/)

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
src/content/ejercicios/  ← banco de ejercicios (uno por archivo YAML, en una carpeta por tema)
src/uml/, src/arboles/   ← figuras de los ejercicios y dibujo de los árboles (los diagramas UML los dibuja toolkit)
src/constructor/         ← corrección de los ejercicios de construir diagramas
src/tablas/              ← corrección de los ejercicios de pasar a tablas
src/normalizacion/       ← cálculo y corrección de los ejercicios de normalización
src/sql/                 ← ejecución y corrección de los ejercicios de SQL, con PGlite
test/                    ← pruebas
astro.config.mjs         ← configuración de la asignatura
```

La configuración común, el encabezado, el pie, las fórmulas y el despliegue vienen del repositorio
compartido [toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Los cambios entran por pull request: `main` está protegida y solo se une lo que pasa las pruebas,
la compilación y las comprobaciones de la web, que se lanzan solas en cada pull request. Cada unión a
`main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
