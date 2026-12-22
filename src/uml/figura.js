// @ts-check
// Figura de un ejercicio: `figura: { diagrama: … }` o `figura: { arbol: … }`, escritos igual que los del temario.
// Si las entidades de un diagrama no llevan su sitio (`en`), se reparten solas.
import { drawTree } from '../arboles/dibujar.js';
import { colocar, drawDiagram } from '@computer-science-practice/toolkit/figures/uml';

// Para los generadores, que no ven los paquetes de la asignatura.
export { drawDiagram };

/** @param {any} diagrama */
export function conSitio(diagrama) {
	const ids = Object.keys(diagrama.entidades);
	if (ids.every((id) => diagrama.entidades[id].en)) return diagrama;
	const { en, codos } = colocar(ids, diagrama.relaciones ?? []);
	return {
		...diagrama,
		entidades: Object.fromEntries(ids.map((id) => [id, { ...diagrama.entidades[id], en: en[id] }])),
		relaciones: (diagrama.relaciones ?? []).map((/** @type {any} */ r, /** @type {number} */ i) => ({ ...r, ...(codos[i] ? { codo: codos[i] } : {}) })),
	};
}

/** @param {any} figura @param {{ lang: 'es' | 'en'; where: string }} contexto */
export default function figura({ diagrama, arbol }, { lang, where }) {
	if (!diagrama && !arbol) throw new Error(`${where}: la figura no es un diagrama ni un árbol.`);
	const nombre = arbol ? (lang === 'en' ? 'Tree' : 'Árbol') : lang === 'en' ? 'Diagram' : 'Diagrama';
	const { svg } = arbol ? drawTree(arbol, lang) : drawDiagram(conSitio(diagrama), lang);
	return `<div class="figura" tabindex="0" role="group" aria-label="${nombre}">${svg}</div>`;
}
