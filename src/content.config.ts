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
import { diagrama } from '@computer-science-practice/toolkit/builder';
import { diagramSchema } from '@computer-science-practice/toolkit/figures/uml';
import { normalizacion } from './exercises/normalizacion.js';
import { sql } from './exercises/sql.js';
import { tablas } from './exercises/tablas.js';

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
	// Diagramas UML del temario (cómo se escriben: figures/uml/schema.js de toolkit): src/content/diagramas/<tema>/<nombre>.yaml.
	diagramas: defineCollection({ loader: glob({ pattern: '**/*.yaml', base: './src/content/diagramas' }), schema: diagramSchema }),
	// Árboles de índices y de consultas: src/content/arboles/<tema>/<nombre>.yaml.
	arboles: defineCollection({ loader: glob({ pattern: '**/*.yaml', base: './src/content/arboles' }), schema: treeSchema }),
	// Ejercicios: un YAML por ejercicio en src/content/ejercicios/<tema>/. Además de los tipos comunes, los de construir un diagrama, pasarlo a tablas, normalizar y escribir SQL.
	ejercicios: defineCollection({ loader: exercisesLoader(), schema: exerciseSchema([diagrama, normalizacion, tablas, sql]) }),
	// Configuración de cada tema (cuántos ejercicios de cada nivel se sortean): src/content/temas/.
	temas: defineCollection({ loader: topicsLoader(), schema: topicSchema }),
};
