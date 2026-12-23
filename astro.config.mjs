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
		diagrama: '@computer-science-practice/toolkit/builder/Builder.astro',
		normalizacion: './src/components/exercises/Normalizacion.astro',
		tablas: './src/components/exercises/Tablas.astro',
		sql: './src/components/exercises/Sql.astro',
	},
	// Hay que pulsar "Ejecutar", y descarga PostgreSQL: no sale en los exámenes.
	notInExams: ['sql'],
	// PGlite busca sus ficheros al lado del suyo: Vite no tiene que juntarlo.
	astro: { vite: { optimizeDeps: { exclude: ['@electric-sql/pglite'] } } },
	figures: './src/uml/figura.js',
	starlight: { customCss: ['./src/styles/diseno-bases-datos.css', '@computer-science-practice/toolkit/styles/uml.css', './src/styles/figuras.css'] },
	description: {
		es: 'Del problema a una base de datos que funciona: diagramas UML, paso a tablas, normalización, índices, consultas, vistas y permisos.',
		en: 'From the problem to a working database: UML diagrams, turning them into tables, normalisation, indexes, queries, views and permissions.',
	},
});
