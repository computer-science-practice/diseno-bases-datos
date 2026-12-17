// @ts-check
// Ejercicio de pasar un diagrama a tablas (`tipo: tablas`): añadir claves foráneas, datos sueltos y tablas
// nuevas, y marcar las columnas. Lo corrige `src/tablas/corregir.js`. Un error detiene la compilación.
import { z } from 'astro/zod';
import { exerciseFields } from '@computer-science-practice/toolkit/exercises';
import { problema } from '../tablas/corregir.js';

const id = z.string().regex(/^[a-zA-Z0-9]+$/);
/** Cada tabla, con sus columnas: `socio: ['numero*', '>club?']`. Las que se crean, en `nuevas`. */
const solucion = z.record(id, z.union([z.array(z.string()), z.array(z.array(z.string()))]));

export const tablas = z
	.object({
		tipo: z.literal('tablas'),
		...exerciseFields,
		/** Las tablas de partida, una por entidad, con los textos "español|inglés". */
		tablas: z.record(id, z.object({ nombre: z.string(), columnas: z.record(id, z.string()) }).strict()),
		/** Datos del diagrama que no van sin más en la tabla de su entidad: se ofrecen para ponerlos donde toque. */
		sueltos: z.record(id, z.string()).optional(),
		/** Nombres de las claves foráneas que no se llaman como la tabla a la que apuntan: `'socio>socio': ['padrino|godparent']`. */
		nombres: z.record(z.string(), z.array(z.string())).optional(),
		solucion,
		/** Otras soluciones igual de correctas. */
		alternativas: z.array(solucion).optional(),
	})
	.strict()
	.superRefine((ejercicio, contexto) => {
		const error = problema(/** @type {any} */ (ejercicio));
		if (error) contexto.addIssue({ code: 'custom', path: ['solucion'], message: error });
	});
