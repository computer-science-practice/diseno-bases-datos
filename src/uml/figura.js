// @ts-check
// Figura de un ejercicio: `figura: { diagrama: … }`, escrito igual que los del temario. Si las entidades no
// llevan su sitio (`en`), se reparten solas.
import { colocar } from './colocar.js';
import { drawDiagram } from './dibujar.js';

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
export default function figura({ diagrama }, { lang, where }) {
	if (!diagrama) throw new Error(`${where}: la figura no es un diagrama.`);
	return `<div class="figura" tabindex="0" role="group" aria-label="${lang === 'en' ? 'Diagram' : 'Diagrama'}">${drawDiagram(conSitio(diagrama), lang).svg}</div>`;
}
