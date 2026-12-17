// @ts-check
// Cálculo con dependencias funcionales: clausura, claves, forma normal, recubrimiento mínimo y
// descomposición. Un conjunto de columnas es una lista de nombres, sin repetir.

/** @typedef {{ izq: string[]; der: string[] }} Dependencia */

/** Las formas normales que se calculan, de menos a más exigente. */
export const FORMAS = /** @type {const} */ (['1FN', '2FN', '3FN', 'FNBC']);

/** @param {string[]} a @param {string[]} b */
export const contenido = (a, b) => a.every((x) => b.includes(x));
/** @param {string[]} a @param {string[]} b */
export const mismo = (a, b) => contenido(a, b) && contenido(b, a);

/** Todo lo que determina `x`, en el orden en que se llega. @param {string[]} x @param {Dependencia[]} deps */
export function clausura(x, deps) {
	const lista = [...new Set(x)];
	for (let crece = true; crece; ) {
		crece = false;
		for (const { izq, der } of deps) {
			if (!contenido(izq, lista)) continue;
			for (const c of der) {
				if (lista.includes(c)) continue;
				lista.push(c);
				crece = true;
			}
		}
	}
	return lista;
}

/** Los subconjuntos de una lista, de menor a mayor tamaño. @param {string[]} lista */
function subconjuntos(lista) {
	const todos = Array.from({ length: 2 ** lista.length }, (_, n) => lista.filter((_c, i) => n & (1 << i)));
	return todos.sort((a, b) => a.length - b.length);
}

/** Todas las claves candidatas. @param {string[]} columnas @param {Dependencia[]} deps */
export function claves(columnas, deps) {
	/** @type {string[][]} */
	const lista = [];
	for (const s of subconjuntos(columnas)) {
		if (lista.some((k) => contenido(k, s))) continue;
		if (contenido(columnas, clausura(s, deps))) lista.push(s);
	}
	return lista;
}

/** Si la dependencia se deduce de las demás. @param {Dependencia} d @param {Dependencia[]} deps */
export const seDeduce = ({ izq, der }, deps) => contenido(der, clausura(izq, deps));

/** Las dependencias que quedan dentro de una tabla con parte de las columnas. @param {string[]} columnas @param {Dependencia[]} deps @returns {Dependencia[]} */
export function dentro(columnas, deps) {
	return subconjuntos(columnas)
		.map((izq) => ({ izq, der: clausura(izq, deps).filter((c) => columnas.includes(c) && !izq.includes(c)) }))
		.filter(({ der }) => der.length);
}

/**
 * Si una dependencia de la tabla incumple una forma normal, sabiendo que cumple las anteriores.
 * @param {Dependencia} d @param {string} forma @param {string[][]} ks Las claves candidatas.
 */
export function incumple({ izq, der }, forma, ks) {
	const nuevas = der.filter((c) => !izq.includes(c));
	const noPrimas = nuevas.filter((c) => !ks.some((k) => k.includes(c)));
	if (!nuevas.length || ks.some((k) => contenido(k, izq))) return false;
	if (forma === '2FN') return noPrimas.length > 0 && ks.some((k) => contenido(izq, k));
	if (forma === '3FN') return noPrimas.length > 0;
	return true;
}

/** La forma normal más alta que cumple, de 1FN a FNBC. @param {string[]} columnas @param {Dependencia[]} deps */
export function formaNormal(columnas, deps) {
	const todas = dentro(columnas, deps);
	const ks = claves(columnas, todas);
	const falla = FORMAS.slice(1).findIndex((forma) => todas.some((d) => incumple(d, forma, ks)));
	return falla < 0 ? 'FNBC' : FORMAS[falla];
}

/** @param {Dependencia[]} deps @returns {Dependencia[]} */
export function recubrimientoMinimo(deps) {
	let lista = deps.flatMap(({ izq, der }) => der.filter((c) => !izq.includes(c)).map((c) => ({ izq, der: [c] })));
	lista = lista.map(({ izq, der }) => {
		for (const c of izq) {
			const menos = izq.filter((x) => x !== c);
			if (contenido(der, clausura(menos, lista))) izq = menos;
		}
		return { izq, der };
	});
	for (const d of [...lista]) {
		const resto = lista.filter((x) => x !== d);
		if (seDeduce(d, resto)) lista = resto;
	}
	return lista;
}

/** Si al unir las tablas salen siempre las filas del principio. @param {string[]} columnas @param {string[][]} tablas @param {Dependencia[]} deps */
export function sinPerdida(columnas, tablas, deps) {
	// Una fila por tabla: 0 en lo que comparte con la fila buscada y, si no, un valor propio.
	const filas = tablas.map((t, i) => Object.fromEntries(columnas.map((c) => [c, t.includes(c) ? 0 : i + 1])));
	for (let cambia = true; cambia; ) {
		cambia = false;
		for (const { izq, der } of deps) {
			for (const a of filas) {
				for (const b of filas) {
					if (!izq.every((c) => a[c] === b[c])) continue;
					for (const c of der) {
						if (a[c] === b[c]) continue;
						const [queda, sobra] = [Math.min(a[c], b[c]), Math.max(a[c], b[c])];
						for (const f of filas) if (f[c] === sobra) f[c] = queda;
						cambia = true;
					}
				}
			}
		}
	}
	return filas.some((f) => columnas.every((c) => f[c] === 0));
}

/** La primera dependencia que ninguna clave de las tablas nuevas vigila, si la hay. @param {string[][]} tablas @param {Dependencia[]} deps */
export function perdida(tablas, deps) {
	const quedan = tablas.flatMap((t) => dentro(t, deps));
	return deps.find((d) => !seDeduce(d, quedan));
}

const sinContenidas = (/** @type {string[][]} */ tablas) => tablas.filter((t, i) => !tablas.some((o, j) => i !== j && contenido(t, o) && (!contenido(o, t) || j < i)));

/** Método de síntesis: 3FN, sin pérdida y con todas las dependencias. @param {string[]} columnas @param {Dependencia[]} deps */
export function sintesis(columnas, deps) {
	/** @type {{ izq: string[]; tabla: string[] }[]} */
	const grupos = [];
	for (const { izq, der } of recubrimientoMinimo(deps)) {
		const grupo = grupos.find((g) => mismo(g.izq, izq));
		if (grupo) grupo.tabla.push(...der);
		else grupos.push({ izq, tabla: [...izq, ...der] });
	}
	const tablas = grupos.map((g) => g.tabla);
	const ks = claves(columnas, deps);
	if (!tablas.some((t) => ks.some((k) => contenido(k, t)))) tablas.push(ks[0]);
	return sinContenidas(tablas);
}

/** Método de análisis: FNBC y sin pérdida. @param {string[]} columnas @param {Dependencia[]} deps @returns {string[][]} */
export function analisis(columnas, deps) {
	const todas = dentro(columnas, deps);
	const ks = claves(columnas, todas);
	const falla = todas.find((d) => incumple(d, 'FNBC', ks));
	if (!falla) return [columnas];
	const junto = [...falla.izq, ...falla.der];
	return sinContenidas([...analisis(junto, deps), ...analisis(columnas.filter((c) => falla.izq.includes(c) || !junto.includes(c)), deps)]);
}
