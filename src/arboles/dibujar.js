// Dibuja un árbol: un índice (cada nodo, una fila de casillas) o una consulta (cada nodo, un texto).
// Los textos van en los dos idiomas, "español|inglés"; un salto de línea parte el texto en dos.
import { escape, pick, textWidth } from '@computer-science-practice/toolkit/figures/uml/text.js';

const LINE = 19;
const PAD = 12;
const GAP = 24;
const LEVEL = 52;
const MARGIN = 6;

/**
 * @typedef {{ casillas?: (string | number)[]; texto?: string; marcado?: boolean; hijos?: Nodo[] }} Nodo
 * @param {{ raiz: Nodo; hojasEnlazadas?: boolean }} tree
 * @param {string} lang
 * @returns {{ svg: string; text: string; width: number; height: number }}
 */
export function drawTree(tree, lang) {
	/** @param {Nodo} node @returns {any} */
	const measure = (node) => {
		const lines = node.texto ? pick(node.texto, lang).split('\n') : [];
		const cells = (node.casillas ?? []).map((c) => ({ text: String(c), w: Math.max(34, textWidth(String(c)) + 16) }));
		const children = (node.hijos ?? []).map(measure);
		const w = cells.length ? cells.reduce((a, c) => a + c.w, 0) : Math.max(...lines.map((l) => textWidth(l))) + 2 * PAD;
		const h = cells.length ? 32 : lines.length * LINE + 14;
		const below = children.reduce((/** @type {number} */ a, /** @type {any} */ c) => a + c.span, 0) + GAP * Math.max(0, children.length - 1);
		return { ...node, lines, cells, children, w, h, below, span: Math.max(w, below) };
	};
	const root = measure(tree.raiz);

	/** @type {any[][]} */
	const levels = [];
	const place = (/** @type {any} */ node, /** @type {number} */ x, /** @type {number} */ depth) => {
		(levels[depth] ??= []).push(node);
		let left = x + (node.span - node.below) / 2;
		for (const child of node.children) {
			place(child, left, depth + 1);
			left += child.span + GAP;
		}
		const ends = [node.children[0], node.children.at(-1)];
		node.cx = ends[0] ? (ends[0].cx + ends[1].cx) / 2 : x + node.span / 2;
		node.x = node.cx - node.w / 2;
	};
	place(root, MARGIN, 0);

	let y = MARGIN;
	for (const level of levels) {
		for (const node of level) node.y = y;
		y += Math.max(...level.map((n) => n.h)) + LEVEL;
	}
	const height = y - LEVEL + MARGIN;
	// Un nodo más ancho que sus hijos puede quedar descentrado: se ajusta el dibujo a lo que ocupa.
	const all = levels.flat();
	const shift = MARGIN - Math.min(...all.map((n) => n.x));
	for (const n of all) [n.x, n.cx] = [n.x + shift, n.cx + shift];
	const width = Math.ceil(Math.max(...all.map((n) => n.x + n.w)) + MARGIN);

	const under = [];
	const over = [];
	const r = (/** @type {number} */ n) => Math.round(n * 10) / 10;
	for (const node of levels.flat()) {
		const mark = node.marcado ? ' arbol-marcado' : '';
		over.push(`<rect class="uml-box${mark}" x="${r(node.x)}" y="${node.y}" width="${node.w}" height="${node.h}" rx="4"/>`);
		// Los bordes de las casillas: de cada uno sale un hijo.
		const edges = [node.x];
		for (const cell of node.cells) {
			const x = /** @type {number} */ (edges.at(-1));
			over.push(`<text class="uml-attribute" x="${r(x + cell.w / 2)}" y="${node.y + 21}" text-anchor="middle">${escape(cell.text)}</text>`);
			edges.push(x + cell.w);
		}
		for (const x of edges.slice(1, -1)) over.push(`<path class="uml-line" d="M${r(x)} ${node.y}v${node.h}"/>`);
		node.lines.forEach((/** @type {string} */ l, /** @type {number} */ i) => over.push(`<text class="uml-attribute" x="${r(node.cx)}" y="${node.y + 21 + i * LINE}" text-anchor="middle">${escape(l)}</text>`));
		node.children.forEach((/** @type {any} */ child, /** @type {number} */ i) => {
			const from = node.cells.length ? edges[i] : node.cx;
			under.push(`<path class="uml-line${child.marcado ? ' arbol-marcado' : ''}" d="M${r(from)} ${node.y + node.h}L${r(child.cx)} ${child.y}"/>`);
		});
	}
	if (tree.hojasEnlazadas) {
		const leaves = levels.at(-1) ?? [];
		leaves.slice(1).forEach((leaf, i) => {
			const a = leaves[i].x + leaves[i].w;
			const mid = leaf.y + leaf.h / 2;
			under.push(`<path class="uml-line" d="M${r(a)} ${mid}H${r(leaf.x - 1)}m-6 -4l6 4l-6 4"/>`);
		});
	}

	const en = lang === 'en';
	const name = (/** @type {any} */ n) => (n.cells.length ? `[${n.cells.map((/** @type {any} */ c) => c.text).join(', ')}]` : n.lines.join(' '));
	const sentences = levels.flat().filter((n) => n.children.length).map((n) => `${name(n)}: ${n.children.map(name).join(en ? ' and ' : ' y ')}.`);
	const text = [`${en ? 'Tree. Root' : 'Árbol. Raíz'}: ${name(root)}.`, sentences.length ? (en ? 'Children of each node.' : 'Hijos de cada nodo.') : '', ...sentences, tree.hojasEnlazadas ? (en ? 'Each leaf is linked to the next one.' : 'Cada hoja enlaza con la siguiente.') : ''].filter(Boolean).join(' ');
	const svg = `<svg class="arbol" role="img" aria-label="${escape(text)}" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">${under.join('')}${over.join('')}</svg>`;
	return { svg, text, width, height };
}
