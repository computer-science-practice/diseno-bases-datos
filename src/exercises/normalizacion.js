// @ts-check
// Ejercicio de normalización (`tipo: normalizacion`): una tabla con sus dependencias y algo que calcular.
// La solución no se escribe: sale de `src/normalizacion/`. Un error detiene la compilación.
import { z } from 'astro/zod';
import { exerciseFields } from '@computer-science-practice/toolkit/exercises';
import { PIDE, problema } from '../normalizacion/corregir.js';

export const normalizacion = z
	.object({
		tipo: z.literal('normalizacion'),
		...exerciseFields,
		pide: z.enum(PIDE),
		/** Los nombres, "español|inglés" (o uno solo). Las dependencias usan los españoles: "tique, producto -> cantidad". */
		tabla: z.object({ nombre: z.string().min(1), columnas: z.array(z.string().min(1)).min(2), dependencias: z.array(z.string().regex(/^[^>]+ -> [^>]+$/)) }).strict(),
		/** En `clausura`: de qué columnas. */
		de: z.array(z.string()).optional(),
		/** En `dividir`: la forma normal a la que hay que llegar y si hay que conservar las dependencias. */
		hasta: z.enum(['3FN', 'FNBC']).optional(),
		conservar: z.boolean().optional(),
	})
	.strict()
	.superRefine((ejercicio, contexto) => {
		const error = problema(/** @type {any} */ (ejercicio));
		if (error) contexto.addIssue({ code: 'custom', path: ['tabla'], message: error });
	});
