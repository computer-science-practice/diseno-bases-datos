// @ts-check
import { defineSubject } from '@computer-science-practice/toolkit';

export default defineSubject({
	slug: 'diseno-bases-datos',
	parts: [
		{ label: { es: 'Del problema al diagrama', en: 'From the problem to the diagram' }, topics: [1, 2, 3, 4, 5] },
		{ label: { es: 'Del diagrama a las tablas', en: 'From the diagram to the tables' }, topics: [6, 7, 8] },
		{ label: { es: 'Normalización', en: 'Normalisation' }, topics: [9, 10, 11] },
		{ label: { es: 'La base de datos en marcha', en: 'The database at work' }, topics: [12, 13, 14] },
	],
	name: { es: 'Diseño de Bases de Datos', en: 'Database Design' },
	exerciseTypes: {
		diagrama: './src/components/exercises/Constructor.astro',
		normalizacion: './src/components/exercises/Normalizacion.astro',
		tablas: './src/components/exercises/Tablas.astro',
	},
	figures: './src/uml/figura.js',
	starlight: { customCss: ['./src/styles/diseno-bases-datos.css', './src/styles/figuras.css'] },
	description: {
		es: 'Del problema a una base de datos que funciona: diagramas UML, paso a tablas, normalización, índices, consultas, vistas y permisos.',
		en: 'From the problem to a working database: UML diagrams, turning them into tables, normalisation, indexes, queries, views and permissions.',
	},
});
