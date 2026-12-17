import assert from 'node:assert/strict';
import { test } from 'node:test';
import { drawTree } from '../src/arboles/dibujar.js';

const tree = {
	raiz: { casillas: [12, 21], hijos: [{ casillas: [3, 7] }, { casillas: [12, 15] }, { casillas: [21, 24, 27], marcado: true }] },
	hojasEnlazadas: true,
};

test('el árbol se cuenta también con palabras', () => {
	const { text } = drawTree(tree, 'es');
	assert.match(text, /Raíz: \[12, 21\]/);
	assert.match(text, /\[12, 21\]: \[3, 7\] y \[12, 15\] y \[21, 24, 27\]/);
});

test('los nodos de un nivel no se pisan ni se salen', () => {
	const { svg, width } = drawTree(tree, 'en');
	const boxes = [...svg.matchAll(/<rect[^>]* x="([\d.]+)"[^>]* width="([\d.]+)"/g)].map((m) => [Number(m[1]), Number(m[1]) + Number(m[2])]);
	const leaves = boxes.slice(1);
	leaves.slice(1).forEach((b, i) => assert.ok(b[0] > leaves[i][1]));
	assert.ok(boxes.every((b) => b[0] >= 0 && b[1] <= width));
});

test('los textos salen en cada idioma', () => {
	const t = { raiz: { texto: 'unir\npor código|join\non code' } };
	assert.match(drawTree(t, 'es').svg, />por código</);
	assert.match(drawTree(t, 'en').svg, />on code</);
});

test('un nodo más ancho que sus hijos no se corta', () => {
	const t = { raiz: { texto: 'un texto mucho más ancho que los de abajo', hijos: [{ texto: 'a' }, { texto: 'algo más largo' }] } };
	const { svg, width } = drawTree(t, 'es');
	for (const m of svg.matchAll(/<rect[^>]* x="(-?[\d.]+)"[^>]* width="([\d.]+)"/g)) assert.ok(Number(m[1]) >= 0 && Number(m[1]) + Number(m[2]) <= width);
});
