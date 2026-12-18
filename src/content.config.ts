import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';
import { conceptSchema, conceptsLoader } from '@computer-science-practice/toolkit/concepts';
import {
	exerciseSchema,
	exercisesLoader,
	topicSchema,
	topicsLoader,
} from '@computer-science-practice/toolkit/exercises';
import { diagrama } from './exercises/diagrama.js';
import { normalizacion } from './exercises/normalizacion.js';
import { sql } from './exercises/sql.js';
import { tablas } from './exercises/tablas.js';

// Los textos de un diagrama van en los dos idiomas, "español|inglés"; sin barra, valen para los dos.
const place = z.tuple([z.number(), z.number()]);
const diagramSchema = z.strictObject({
	// Cada entidad, con su sitio en la cuadrícula: [columna, fila].
	entidades: z.record(z.string(), z.strictObject({ nombre: z.string(), en: place, atributos: z.array(z.string()).optional(), abstracta: z.boolean().optional() })),
	relaciones: z
		.array(
			z.union([
				// De dos entidades, o de una consigo misma. `m`: las multiplicidades, en el orden de `de` y `a`.
				z.strictObject({ de: z.string(), a: z.string(), m: z.tuple([z.string(), z.string()]), nombre: z.string().optional(), roles: z.tuple([z.string(), z.string()]).optional(), tipo: z.enum(['composicion', 'agregacion']).optional(), asociativa: z.string().optional(), codo: z.literal('v').optional() }),
				// De tres o más, con un rombo en `en`.
				z.strictObject({ entre: z.array(z.strictObject({ entidad: z.string(), m: z.string(), rol: z.string().optional(), codo: z.literal('v').optional() })), en: place, nombre: z.string().optional(), asociativa: z.string().optional() }),
			]),
		)
		.optional(),
	jerarquias: z.array(z.strictObject({ general: z.string(), especificas: z.array(z.string()), restriccion: z.string().optional(), desvio: z.number().optional() })).optional(),
	// Restricción entre dos relaciones, por su posición en la lista.
	vinculos: z.array(z.strictObject({ entre: z.tuple([z.number(), z.number()]), texto: z.string(), flecha: z.boolean().optional() })).optional(),
	notas: z.array(z.strictObject({ texto: z.string(), en: place, a: z.string().optional() })).optional(),
});

// Un árbol: cada nodo es una fila de casillas (un índice) o un texto (una consulta).
interface Nodo {
	casillas?: (string | number)[];
	texto?: string;
	marcado?: boolean;
	hijos?: Nodo[];
}
const nodeSchema: z.ZodType<Nodo> = z.lazy(() =>
	z.strictObject({ casillas: z.array(z.union([z.string(), z.number()])).optional(), texto: z.string().optional(), marcado: z.boolean().optional(), hijos: z.array(nodeSchema).optional() }),
);
const treeSchema = z.strictObject({ raiz: nodeSchema, hojasEnlazadas: z.boolean().optional() });

export const collections = {
	docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
	// Textos propios de la interfaz (respuesta de los ejercicios).
	i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
	// Fichas de concepto: un YAML por concepto en src/content/conceptos/.
	conceptos: defineCollection({ loader: conceptsLoader(), schema: conceptSchema }),
	// Diagramas UML del temario: src/content/diagramas/<tema>/<nombre>.yaml.
	diagramas: defineCollection({ loader: glob({ pattern: '**/*.yaml', base: './src/content/diagramas' }), schema: diagramSchema }),
	// Árboles de índices y de consultas: src/content/arboles/<tema>/<nombre>.yaml.
	arboles: defineCollection({ loader: glob({ pattern: '**/*.yaml', base: './src/content/arboles' }), schema: treeSchema }),
	// Ejercicios: un YAML por ejercicio en src/content/ejercicios/<tema>/. Además de los tipos comunes, los de construir un diagrama, pasarlo a tablas, normalizar y escribir SQL.
	ejercicios: defineCollection({ loader: exercisesLoader(), schema: exerciseSchema([diagrama, normalizacion, tablas, sql]) }),
	// Configuración de cada tema (cuántos ejercicios de cada nivel se sortean): src/content/temas/.
	temas: defineCollection({ loader: topicsLoader(), schema: topicSchema }),
};
