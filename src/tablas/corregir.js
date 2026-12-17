// @ts-check
// Corrige los ejercicios de pasar un diagrama a tablas y escribe el esquema que sale. Lo usan el navegador,
// el esquema de los ejercicios y los generadores.
//
// Cada entidad del diagrama ya es una tabla, con sus columnas. Se añaden las claves foráneas, los datos sueltos
// (los que no caben en su entidad) y las tablas nuevas, y se marca cada columna. Una solución se escribe así:
//   { socio: ['numero*', 'correo!', 'web?', '>club?'], nuevas: [['>socio*', '>taller*', 'nota']] }
// `>club` es una clave foránea que apunta a Club, con todas las columnas que haga falta. Detrás, las marcas:
// `*`, en la clave primaria; `!`, en la alternativa (si hay varias, juntas); `?`, admite NULL.
// La respuesta: { tablas: { socio: [{ que: 'numero', pk: true }, …] }, nuevas: [[…]] }

/** @typedef {{ que: string; pk?: boolean; alt?: boolean; nulo?: boolean }} Columna */
/** @typedef {{ tablas: Record<string, Columna[]>; nuevas: Columna[][] }} Respuesta */
/** @typedef {Record<string, any>} Solucion */
/** @typedef {{ tablas: Record<string, { nombre: string; columnas: Record<string, string> }>; sueltos?: Record<string, string>; nombres?: Record<string, string[]>; solucion: Solucion; alternativas?: Solucion[] }} Ejercicio */
/** @typedef {{ correcta: boolean; nota: number; motivo?: string; detalle?: string }} Correccion */

/** @param {string} texto @returns {Columna} */
export function leeColumna(texto) {
	const r = /^(>?[a-zA-Z0-9]+)([*!?]*)$/.exec(texto);
	if (!r) throw new Error(`columna mal escrita: "${texto}"`);
	return { que: r[1], pk: r[2].includes('*'), alt: r[2].includes('!'), nulo: r[2].includes('?') };
}

/** @param {Ejercicio} ejercicio @param {Solucion} [solucion] @returns {Respuesta} */
export function comoRespuesta(ejercicio, solucion = ejercicio.solucion) {
	return {
		tablas: Object.fromEntries(Object.keys(ejercicio.tablas).map((t) => [t, (solucion[t] ?? []).map(leeColumna)])),
		nuevas: (solucion.nuevas ?? []).map((/** @type {string[]} */ n) => n.map(leeColumna)),
	};
}

/** Cómo empieza el ejercicio: cada entidad con sus columnas, sin marcar. @param {Ejercicio} ejercicio @returns {Respuesta} */
export const inicio = (ejercicio) => ({ tablas: Object.fromEntries(Object.entries(ejercicio.tablas).map(([t, { columnas }]) => [t, Object.keys(columnas).map((que) => ({ que }))])), nuevas: [] });

const lista = (/** @type {Columna[]} */ t, /** @type {(c: Columna) => unknown} */ vale) => t.filter(vale).map((c) => c.que).sort().join();
// Lo que está en la clave primaria nunca admite NULL: marcarlo ahí es un error de la columna "NULL".
/** @type {[string, (c: Columna) => unknown][]} */
const PARTES = [
	['clave', (c) => c.pk],
	['alternativa', (c) => c.alt],
	['nulo', (c) => c.nulo],
];

/** Lo que falla en una tabla: primero sus columnas y después sus marcas. @param {Columna[]} bien @param {Columna[]} dada @param {string} tabla @returns {[string, string][]} */
function compara(bien, dada, tabla) {
	const cuenta = (/** @type {Columna[]} */ t, /** @type {string} */ que) => t.filter((c) => c.que === que).length;
	/** @type {[string, string][]} */
	const fallos = [];
	for (const que of new Set([...bien, ...dada].map((c) => c.que))) {
		const d = cuenta(dada, que) - cuenta(bien, que);
		if (d) fallos.push([`${d > 0 ? 'sobra' : 'falta'}-${que[0] === '>' ? 'foranea' : 'dato'}`, tabla]);
	}
	if (fallos.length) return fallos;
	for (const [motivo, f] of PARTES) if (lista(bien, f) !== lista(dada, f)) fallos.push([motivo, tabla]);
	return fallos;
}

const COLUMNAS = /^(sobra|falta)-/;

/** @param {Respuesta} bien @param {Respuesta} dada */
function fallos(bien, dada) {
	const res = Object.keys(bien.tablas).flatMap((t) => compara(bien.tablas[t], dada.tablas[t], t));
	if (bien.nuevas.length !== dada.nuevas.length) return [[bien.nuevas.length > dada.nuevas.length ? 'falta-tabla' : 'sobra-tabla', ''], ...res];
	// Las tablas nuevas no tienen nombre fijo: se empareja cada una con la que más se le parece.
	const quedan = dada.nuevas.map((tabla, i) => ({ tabla, i }));
	for (const n of bien.nuevas) {
		const casos = quedan.map((q) => ({ q, f: compara(n, q.tabla, `nueva${q.i + 1}`) })).sort((a, b) => a.f.filter((x) => COLUMNAS.test(x[0])).length - b.f.filter((x) => COLUMNAS.test(x[0])).length || a.f.length - b.f.length);
		res.push(...casos[0].f);
		quedan.splice(quedan.indexOf(casos[0].q), 1);
	}
	return res;
}

/** `null` si no se ha tocado nada. @param {Ejercicio} ejercicio @param {Respuesta} respuesta @returns {Correccion | null} */
export function corregir(ejercicio, respuesta) {
	const todas = [...Object.values(respuesta.tablas), ...respuesta.nuevas];
	const puestas = Object.keys(ejercicio.tablas).some((t) => respuesta.tablas[t].length !== Object.keys(ejercicio.tablas[t].columnas).length);
	if (!puestas && !respuesta.nuevas.length && !todas.flat().some((c) => c.pk || c.alt || c.nulo)) return null;
	const vacia = respuesta.nuevas.findIndex((n) => !n.length);
	if (vacia >= 0) return { correcta: false, nota: 0, motivo: 'vacia', detalle: `nueva${vacia + 1}` };
	const casos = [ejercicio.solucion, ...(ejercicio.alternativas ?? [])].map((s) => fallos(comoRespuesta(ejercicio, s), respuesta));
	const mejor = casos.reduce((a, b) => (b.length < a.length ? b : a));
	if (!mejor.length) return { correcta: true, nota: 1 };
	const columnas = mejor.find(([m]) => m.includes('-'));
	const [motivo, detalle] = columnas ?? mejor[0];
	// Con todas las columnas en su sitio, vale la mitad.
	return { correcta: false, nota: columnas ? 0 : 0.5, motivo, detalle };
}

const enIdioma = (/** @type {string} */ texto, /** @type {'es' | 'en'} */ lang) => texto.split('|')[lang === 'en' ? 1 : 0] ?? texto.split('|')[0];
const minuscula = (/** @type {string} */ t) => t[0].toLowerCase() + t.slice(1);

/** Nombre de la tabla `id` (o de la nueva número n, si es "nuevaN"). @param {Ejercicio} ejercicio @param {string} id @param {'es' | 'en'} lang */
export const nombreTabla = (ejercicio, id, lang) => (ejercicio.tablas[id] ? enIdioma(ejercicio.tablas[id].nombre, lang) : (lang === 'en' ? 'New' : 'Nueva') + id.slice(5));

/** El nombre que lleva la clave foránea número `n` de `tabla` a `destino`. @param {Ejercicio} ejercicio @param {string} tabla @param {string} destino @param {number} n @param {'es' | 'en'} lang */
function nombreForanea(ejercicio, tabla, destino, n, lang) {
	const propios = ejercicio.nombres?.[`${ejercicio.tablas[tabla] ? tabla : 'nueva'}>${destino}`];
	return propios?.[n] ? enIdioma(propios[n], lang) : minuscula(nombreTabla(ejercicio, destino, lang)) + (n ? n + 1 : '');
}

// Como en el temario: primero la clave primaria y, dentro de ella, lo que viene de otra tabla.
const puesto = (/** @type {Columna} */ c) => (c.pk ? (c.que[0] === '>' ? 0 : 1) : 2);
const ordena = (/** @type {Columna[]} */ t) => [...t].sort((a, b) => puesto(a) - puesto(b));

/**
 * El esquema de una respuesta: cada tabla, con sus columnas ya con nombre y lo que se escribe debajo.
 * Una clave foránea a una tabla con varias columnas en la clave las lleva todas.
 * @param {Ejercicio} ejercicio @param {Respuesta} respuesta @param {'es' | 'en'} lang
 */
export function esquema(ejercicio, respuesta, lang) {
	const dato = (/** @type {string} */ tabla, /** @type {string} */ que) => enIdioma(ejercicio.tablas[tabla]?.columnas[que] ?? ejercicio.sueltos?.[que] ?? que, lang);
	/** Los nombres de las columnas de cada elemento de la tabla. @param {string} id @param {Columna[]} cols @param {string[]} paso @returns {string[][]} */
	const nombres = (id, cols, paso) => {
		/** @type {Record<string, number>} */
		const veces = {};
		return cols.map(({ que }) => {
			if (que[0] !== '>') return [dato(id, que)];
			const destino = que.slice(1);
			const n = (veces[destino] = (veces[destino] ?? -1) + 1);
			const base = nombreForanea(ejercicio, id, destino, n, lang);
			const suyas = ordena(respuesta.tablas[destino].filter((c) => c.pk));
			if (suyas.length < 2 || paso.includes(destino)) return [base];
			const propias = suyas.filter((c) => c.que[0] !== '>').length;
			return nombres(destino, suyas, [...paso, destino]).flatMap((t, i) => (suyas[i].que[0] === '>' ? t : [propias === 1 ? base : t[0]]));
		});
	};
	return [...Object.entries(respuesta.tablas), ...respuesta.nuevas.map((n, i) => /** @type {[string, Columna[]]} */ ([`nueva${i + 1}`, n]))].map(([id, puestas]) => {
		const cols = ordena(puestas);
		const vistas = new Set();
		const trozos = nombres(id, cols, [id]).map((t) =>
			t.map((nombre) => {
				let unico = nombre;
				for (let n = 2; vistas.has(unico); n++) unico = `${nombre}${n}`;
				vistas.add(unico);
				return unico;
			}),
		);
		return {
			nombre: nombreTabla(ejercicio, id, lang),
			columnas: cols.flatMap((c, i) => trozos[i].map((texto) => ({ texto, pk: Boolean(c.pk) }))),
			alternativa: cols.flatMap((c, i) => (c.alt ? trozos[i] : [])),
			foraneas: cols.flatMap((c, i) => (c.que[0] === '>' ? [{ columnas: trozos[i], a: nombreTabla(ejercicio, c.que.slice(1), lang) }] : [])),
			nulas: cols.flatMap((c, i) => (c.nulo ? trozos[i] : [])),
		};
	});
}

/** El esquema, en HTML, como en el temario. @param {ReturnType<typeof esquema>} tablas @param {'es' | 'en'} lang */
export function enHtml(tablas, lang) {
	const en = lang === 'en';
	const junta = (/** @type {string[]} */ l) => l.reduce((a, b, i) => (i === 0 ? b : a + (i === l.length - 1 ? (en ? ' and ' : ' y ') : ', ') + b), '');
	const juntas = (/** @type {string[]} */ l) => junta(l) + (l.length > 1 ? (en ? ', together' : ', juntas') : '');
	return tablas
		.map((t) => {
			const notas = [
				...(t.alternativa.length ? [`${en ? 'alternative' : 'alternativa'}: ${juntas(t.alternativa)}`] : []),
				...t.foraneas.map((f) => `${juntas(f.columnas)}${f.columnas.length > 1 ? ',' : ''} ${f.columnas.length > 1 ? (en ? 'point to' : 'apuntan a') : en ? 'points to' : 'apunta a'} ${f.a}`),
				...(t.nulas.length ? [`${junta(t.nulas)} ${t.nulas.length > 1 ? (en ? 'allow' : 'admiten') : en ? 'allows' : 'admite'} NULL`] : []),
			];
			return `<li><p>${t.nombre}(${t.columnas.map((c) => (c.pk ? `<u>${c.texto}</u>` : c.texto)).join(', ')})</p>${notas.map((n) => `<p class="dbd-tab-nota">${n}</p>`).join('')}</li>`;
		})
		.join('');
}

/** Qué falla en la definición de un ejercicio, o `null`. @param {Ejercicio} ejercicio */
export function problema(ejercicio) {
	const { tablas, sueltos = {}, nombres = {}, solucion, alternativas = [] } = ejercicio;
	for (const k of Object.keys(nombres)) if (!/^\w+>\w+$/.test(k) || !tablas[k.split('>')[1]]) return `nombre de clave foránea mal escrito: ${k}`;
	for (const s of [solucion, ...alternativas]) {
		for (const k of Object.keys(s)) if (k !== 'nuevas' && !tablas[k]) return `la tabla ${k} no existe`;
		let r;
		try {
			r = comoRespuesta(ejercicio, s);
		} catch (e) {
			return /** @type {Error} */ (e).message;
		}
		for (const [id, cols] of [...Object.entries(r.tablas), ...r.nuevas.map((n) => /** @type {[string, Columna[]]} */ (['nueva', n]))]) {
			if (!cols.some((c) => c.pk)) return `${id} no tiene clave primaria`;
			const suyas = Object.keys(tablas[id]?.columnas ?? {});
			for (const c of suyas) if (cols.filter((x) => x.que === c).length !== 1) return `en la solución de ${id} falta ${c}`;
			for (const c of cols) {
				if (c.que[0] === '>' ? !tablas[c.que.slice(1)] : !suyas.includes(c.que) && !sueltos[c.que]) return `en ${id}, ${c.que} no existe`;
				if (c.pk && (c.nulo || c.alt)) return `en ${id}, ${c.que} es clave primaria y tiene otra marca`;
			}
			// Dos claves foráneas a la misma tabla no se distinguen: tienen que llevar las mismas marcas.
			for (const c of cols) if (cols.some((x) => x.que === c.que && (x.pk !== c.pk || x.alt !== c.alt || x.nulo !== c.nulo))) return `en ${id}, dos columnas ${c.que} con marcas distintas`;
		}
	}
	return null;
}
