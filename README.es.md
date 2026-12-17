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
| Ejercicios | Con corrección al momento, pistas y solución razonada, y un examen por tema. De momento, temas 3 (unos pocos) y 9 a 11. |
| Recursos | Herramientas externas para repasar SQL y dibujar diagramas. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia. Los ejercicios de los
demás temas están en preparación.

## Temario

Catorce temas en cuatro bloques:

**Del problema al diagrama**

1. Cómo se diseña una base de datos
2. Entidades, atributos y claves
3. Relaciones
4. Entidades asociativas y débiles
5. Jerarquías y restricciones

**Del diagrama a las tablas**

6. Revisar el diagrama
7. Pasar a tablas
8. Jerarquías y restricciones en tablas

**Normalización**

9. Dependencias y claves
10. Formas normales
11. Descomponer sin perder nada

**La base de datos en marcha**

12. Tablas e índices
13. Cómo se ejecuta una consulta
14. Vistas y permisos

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
src/content/ejercicios/  ← banco de ejercicios (uno por archivo YAML, en los dos idiomas)
src/constructor/         ← corrección de los ejercicios de construir diagramas
src/normalizacion/       ← cálculo y corrección de los ejercicios de normalización
astro.config.mjs         ← configuración de la asignatura
```

La configuración común, el encabezado, el pie, las fórmulas y el despliegue vienen del repositorio
compartido [toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Cada cambio que llega a `main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
