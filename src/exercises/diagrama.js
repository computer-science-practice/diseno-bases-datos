// @ts-check
// Ejercicio de construir un diagrama (`tipo: diagrama`): decidir qué es cada palabra del enunciado y unir
// las entidades. Lo corrige `src/constructor/diagrama.js`. Un error detiene la compilación.
import { z } from 'astro/zod';
import { exerciseFields } from '@computer-science-practice/toolkit/exercises';
import { problema } from '../constructor/diagrama.js';

const diseno = z
	.object({
		/** Los atributos de cada entidad; la clave, con asterisco: `socio: [numero*, nombre]`. */
		entidades: z.record(z.string(), z.array(z.string())),
		/** "socio 0..* - 1 club"; con `<>-`, composición y la primera es el todo. Sin este campo, no se piden. */
		relaciones: z.array(z.string()).optional(),
	})
	.strict();

export const diagrama = z
	.object({
		tipo: z.literal('diagrama'),
		...exerciseFields,
		/** Las palabras entre las que se elige, con su texto "español|inglés". Las que no salen en la solución no se guardan. */
		palabras: z.record(z.string().regex(/^[a-zA-Z0-9]+$/), z.string().min(1)),
		solucion: diseno,
		/** Otros diseños igual de correctos. */
		alternativas: z.array(diseno).optional(),
		/** Las entidades ya están hechas: solo se piden las relaciones. */
		dado: z.boolean().optional(),
		/** Se puede marcar una relación como composición. */
		composicion: z.boolean().optional(),
	})
	.strict()
	.superRefine((ejercicio, contexto) => {
		const error = problema(/** @type {any} */ (ejercicio));
		if (error) contexto.addIssue({ code: 'custom', path: ['solucion'], message: error });
	});
