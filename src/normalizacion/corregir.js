// @ts-check
// Corrige los ejercicios de normalización. El ejercicio solo lleva la tabla, sus dependencias y lo que
// se pide: la solución se calcula, así que no puede contradecir al enunciado. Lo usan el navegador, el
// esquema de los ejercicios y los generadores.
//
// Lo que se pide (`pide`) y lo que se responde:
//   clausura       { filas: [{ izq }] }          las columnas que determinan las de `de`
//   claves         { filas: [{ izq }, …] }       todas las claves candidatas
//   forma          { forma, impide }             la forma normal y qué dependencia impide pasar a la siguiente
//   dependencias   { filas: [{ izq, der }, …] }  las que salen del enunciado; valen todas las listas equivalentes
//   recubrimiento  { filas: [{ izq, der }, …] }  vale cualquier recubrimiento mínimo
//   dividir        { filas: [{ izq }, …] }       tablas en `hasta` (3FN o FNBC); valen todas las divisiones correctas
import { analisis, clausura, claves, contenido, FORMAS, formaNormal, incumple, mismo, perdida, recubrimientoMinimo, seDeduce, sinPerdida, sintesis } from './dependencias.js';

/** @typedef {import('./dependencias.js').Dependencia} Dependencia */
/** @typedef {{ pide: string; tabla: { nombre: string; columnas: string[]; dependencias: string[] }; de?: string[]; hasta?: string; conservar?: boolean }} Ejercicio */
/** @typedef {{ izq: string[]; der?: string[] }} Fila */
/** @typedef {{ filas?: Fila[]; forma?: string; impide?: number }} Respuesta */
/** @typedef {{ correcta: boolean; nota?: number; motivo?: string; detalle?: string }} Correccion */

export const PIDE = /** @type {const} */ (['clausura', 'claves', 'forma', 'dependencias', 'recubrimiento', 'dividir']);

const lista = (/** @type {string} */ t) => t.split(',').map((x) => x.trim()).filter(Boolean);

/**
 * La tabla preparada para calcular. Las columnas se nombran con su parte española ("español|inglés").
 * @param {Ejercicio} ejercicio
 */
export function lee({ tabla }) {
	const columnas = tabla.columnas.map((c) => c.split('|')[0]);
	const deps = tabla.dependencias.map((d) => {
		const [izq, der] = d.split('->');
		return { izq: lista(izq), der: lista(der ?? '') };
	});
	return { columnas, deps };
}

const correcta = { correcta: true, nota: 1 };
const mal = (/** @type {string} */ motivo, /** @type {string | number} */ detalle = '', nota = 0) => ({ correcta: false, nota, motivo, detalle: String(detalle) });

/**
 * `null` si no hay respuesta.
 * @param {Ejercicio} ejercicio @param {Respuesta} respuesta @returns {Correccion | null}
 */
export function corregir(ejercicio, respuesta) {
	const { columnas, deps } = lee(ejercicio);
	const { pide } = ejercicio;

	if (pide === 'forma') {
		if (!respuesta.forma) return null;
		const forma = formaNormal(columnas, deps);
		if (respuesta.forma !== forma) return mal('forma');
		if (forma === 'FNBC') return correcta;
		if (respuesta.impide === undefined) return mal('sin-impide', '', 0.5);
		return impiden(ejercicio).includes(respuesta.impide) ? correcta : mal('impide', '', 0.5);
	}

	// Las filas vacías no cuentan, pero el número que se enseña es el de la pantalla.
	const filas = (respuesta.filas ?? []).map((f, i) => ({ izq: f.izq, der: f.der ?? [], n: i + 1 })).filter((f) => f.izq.length || f.der.length);
	if (!filas.length) return null;

	if (pide === 'clausura') {
		const bien = clausura(/** @type {string[]} */ (ejercicio.de), deps);
		const sobra = filas[0].izq.find((c) => !bien.includes(c));
		if (sobra) return mal('sobra', sobra);
		return contenido(bien, filas[0].izq) ? correcta : mal('faltan-columnas');
	}

	if (pide === 'claves') {
		for (const { izq, n } of filas) {
			if (!contenido(columnas, clausura(izq, deps))) return mal('no-determina', n);
			if (izq.some((c) => contenido(columnas, clausura(izq.filter((x) => x !== c), deps)))) return mal('sobra-en-clave', n);
		}
		return claves(columnas, deps).every((k) => filas.some((f) => mismo(f.izq, k))) ? correcta : mal('faltan-claves');
	}

	if (pide === 'dependencias' || pide === 'recubrimiento') {
		for (const { izq, der, n } of filas) {
			if (!izq.length || !der.length) return mal('incompleta', n);
			if (contenido(der, izq)) return mal('trivial', n);
			if (!seDeduce({ izq, der }, deps)) return mal('falsa', n);
		}
		if (deps.some((d) => !seDeduce(d, filas))) return mal('faltan-dependencias');
		if (pide === 'dependencias') return correcta;
		for (const { izq, der, n } of filas) {
			if (izq.some((c) => seDeduce({ izq: izq.filter((x) => x !== c), der }, deps))) return mal('sobra-izquierda', n);
		}
		// Cada fila puede llevar varias columnas a la derecha; sobra si sobra alguna de ellas.
		const sueltas = filas.flatMap(({ izq, der, n }) => der.map((c) => ({ izq, der: [c], n })));
		const repetida = sueltas.find((d) => d.izq.includes(d.der[0]) || seDeduce(d, sueltas.filter((x) => x !== d)));
		return repetida ? mal('redundante', repetida.n) : correcta;
	}

	const tablas = filas.map((f) => f.izq);
	const falta = columnas.find((c) => !tablas.some((t) => t.includes(c)));
	if (falta) return mal('falta-columna', falta);
	if (!sinPerdida(columnas, tablas, deps)) return mal('perdida');
	const baja = filas.find((f) => FORMAS.indexOf(formaNormal(f.izq, deps)) < FORMAS.indexOf(/** @type {any} */ (ejercicio.hasta)));
	if (baja) return mal('forma-baja', baja.n);
	if (ejercicio.conservar) {
		const d = perdida(tablas, deps);
		if (d) return mal('no-conserva', escribe(d));
	}
	const sobra = filas.find((f) => filas.some((o) => o !== f && contenido(f.izq, o.izq)));
	return sobra ? mal('tabla-de-mas', sobra.n) : correcta;
}

/** Las dependencias del enunciado que impiden pasar a la forma siguiente, por su posición. @param {Ejercicio} ejercicio */
export function impiden(ejercicio) {
	const { columnas, deps } = lee(ejercicio);
	const siguiente = FORMAS[FORMAS.indexOf(formaNormal(columnas, deps)) + 1];
	const ks = claves(columnas, deps);
	return siguiente ? deps.flatMap((d, i) => (incumple(d, siguiente, ks) ? [i] : [])) : [];
}

/** @param {Dependencia} d */
export const escribe = ({ izq, der }) => `${izq.join(', ')} → ${der.join(', ')}`;

/** Una respuesta correcta. @param {Ejercicio} ejercicio @returns {Respuesta} */
export function solucion(ejercicio) {
	const { columnas, deps } = lee(ejercicio);
	const orden = (/** @type {string[]} */ t) => columnas.filter((c) => t.includes(c));
	switch (ejercicio.pide) {
		case 'forma':
			return { forma: formaNormal(columnas, deps), impide: impiden(ejercicio)[0] };
		case 'clausura':
			return { filas: [{ izq: orden(clausura(/** @type {string[]} */ (ejercicio.de), deps)) }] };
		case 'claves':
			return { filas: claves(columnas, deps).map((izq) => ({ izq })) };
		case 'dependencias':
			return { filas: deps };
		case 'recubrimiento':
			return { filas: recubrimientoMinimo(deps) };
		default: {
			const porSintesis = sintesis(columnas, deps);
			const sirve = ejercicio.hasta === '3FN' || porSintesis.every((t) => formaNormal(t, deps) === 'FNBC');
			return { filas: (sirve ? porSintesis : analisis(columnas, deps)).map((t) => ({ izq: orden(t) })) };
		}
	}
}

/** Qué falla en la definición de un ejercicio, o `null`. @param {Ejercicio} ejercicio */
export function problema(ejercicio) {
	const { columnas, deps } = lee(ejercicio);
	const { pide, de, hasta, conservar } = ejercicio;
	if (new Set(columnas).size !== columnas.length) return 'hay columnas repetidas';
	if (columnas.length > 10) return 'demasiadas columnas';
	const rara = [...deps.flatMap((d) => [...d.izq, ...d.der]), ...(de ?? [])].find((c) => !columnas.includes(c));
	if (rara) return `la columna "${rara}" no está en la tabla`;
	if (deps.some((d) => !d.izq.length || !d.der.length)) return 'una dependencia no tiene los dos lados';
	if ((pide === 'clausura') !== Boolean(de?.length)) return 'solo la clausura lleva "de", y siempre';
	if ((pide === 'dividir') !== Boolean(hasta)) return 'solo al dividir se dice "hasta", y siempre';
	if (conservar && pide !== 'dividir') return 'solo se puede "conservar" al dividir';
	if (pide === 'forma' && formaNormal(columnas, deps) !== 'FNBC' && !impiden(ejercicio).length) return 'ninguna dependencia del enunciado impide pasar a la forma siguiente';
	const correccion = corregir(ejercicio, solucion(ejercicio));
	return correccion?.correcta ? null : `la propia solución no se acepta (${correccion?.motivo ?? 'vacía'})`;
}

