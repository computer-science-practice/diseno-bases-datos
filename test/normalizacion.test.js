import assert from 'node:assert/strict';
import { test } from 'node:test';
import { corregir, impiden, problema, solucion } from '../src/normalizacion/corregir.js';
import { analisis, claves, formaNormal, perdida, recubrimientoMinimo, sinPerdida, sintesis } from '../src/normalizacion/dependencias.js';

const deps = (/** @type {string} */ t) => t.split(';').map((d) => d.split('->').map((l) => l.trim().split(' '))).map(([izq, der]) => ({ izq, der }));
const cols = (/** @type {string} */ t) => [...t];
const ej = (pide, columnas, dependencias, mas = {}) => ({ pide, tabla: { nombre: 'R', columnas: cols(columnas), dependencias }, ...mas });
const filas = (...f) => ({ filas: f.map((t) => ({ izq: cols(t) })) });
const flechas = (...f) => ({ filas: f.map((t) => t.split('>').map(cols)).map(([izq, der]) => ({ izq, der })) });

test('claves y formas normales', () => {
	assert.deepEqual(claves(cols('ABCDE'), deps('A->B;B C->D;D->A')).map((k) => k.join('')).sort(), ['ACE', 'BCE', 'CDE']);
	assert.equal(formaNormal(cols('ABC'), deps('A B->C')), 'FNBC');
	assert.equal(formaNormal(cols('ABC'), deps('A B->C;C->B')), '3FN');
	assert.equal(formaNormal(cols('ABC'), deps('A->B;B->C')), '2FN');
	assert.equal(formaNormal(cols('ABCD'), deps('A B->C;A->D')), '1FN');
});

test('los dos métodos, con tablas al azar', () => {
	let semilla = 7;
	const azar = (/** @type {number} */ n) => (semilla = (semilla * 48271) % 2147483647) % n;
	for (let i = 0; i < 300; i++) {
		const c = cols('ABCDEF').slice(0, 3 + azar(4));
		const f = Array.from({ length: 1 + azar(5) }, () => {
			const izq = c.filter(() => azar(3) === 0);
			return { izq: izq.length ? izq : [c[0]], der: [c[azar(c.length)]] };
		});
		const s = sintesis(c, f);
		assert.ok(sinPerdida(c, s, f) && !perdida(s, f) && s.every((t) => ['3FN', 'FNBC'].includes(formaNormal(t, f))));
		const a = analisis(c, f);
		assert.ok(sinPerdida(c, a, f) && a.every((t) => formaNormal(t, f) === 'FNBC'));
		const m = recubrimientoMinimo(f);
		assert.deepEqual(claves(c, m), claves(c, f));
	}
});

test('clausura y claves dicen qué falla', () => {
	const c = ej('clausura', 'ABCD', ['A -> B', 'B -> C'], { de: ['A'] });
	assert.equal(corregir(c, filas('ABC'))?.correcta, true);
	assert.equal(corregir(c, filas('AB'))?.motivo, 'faltan-columnas');
	assert.equal(corregir(c, filas('ABCD'))?.detalle, 'D');
	assert.equal(corregir(c, filas('')), null);
	const k = ej('claves', 'ABCDE', ['A -> B', 'B, C -> D', 'D -> A']);
	assert.equal(corregir(k, filas('ACE', 'BCE', 'CDE'))?.correcta, true);
	assert.equal(corregir(k, filas('ACE', '', 'BCE'))?.motivo, 'faltan-claves');
	assert.deepEqual([corregir(k, filas('ACE', 'CE'))?.motivo, corregir(k, filas('ACE', 'CE'))?.detalle], ['no-determina', '2']);
	assert.equal(corregir(k, filas('ABCE'))?.motivo, 'sobra-en-clave');
});

test('la forma normal pide también la dependencia que la frena', () => {
	const f = ej('forma', 'ABCD', ['A, B -> C', 'A -> D']);
	assert.deepEqual(impiden(f), [1]);
	assert.equal(corregir(f, { forma: '1FN', impide: 1 })?.correcta, true);
	assert.equal(corregir(f, { forma: '1FN', impide: 0 })?.nota, 0.5);
	assert.equal(corregir(f, { forma: '2FN', impide: 1 })?.motivo, 'forma');
});

test('dependencias y recubrimiento mínimo valen por lo que dicen', () => {
	const d = ej('dependencias', 'ABC', ['A -> B, C']);
	assert.equal(corregir(d, flechas('A>B', 'A>C'))?.correcta, true);
	assert.equal(corregir(d, flechas('A>B'))?.motivo, 'faltan-dependencias');
	assert.equal(corregir(d, flechas('A>BC', 'B>C'))?.detalle, '2');
	const r = ej('recubrimiento', 'ABCD', ['A -> B, C', 'B -> C', 'A, B -> D']);
	assert.equal(corregir(r, flechas('A>BD', 'B>C'))?.correcta, true);
	assert.equal(corregir(r, flechas('A>BCD', 'B>C'))?.motivo, 'redundante');
	assert.equal(corregir(r, flechas('A>B', 'B>C', 'AB>D'))?.motivo, 'sobra-izquierda');
	assert.equal(corregir(r, flechas('A>B', 'A>A'))?.motivo, 'trivial');
});

test('vale cualquier división correcta', () => {
	const f = ej('dividir', 'ABC', ['A -> B', 'B -> C'], { hasta: 'FNBC', conservar: true });
	assert.equal(corregir(f, filas('AB', 'BC'))?.correcta, true);
	assert.equal(corregir(f, filas('AB', 'AC'))?.motivo, 'no-conserva');
	assert.equal(corregir({ ...f, conservar: undefined }, filas('AB', 'AC'))?.correcta, true);
	assert.equal(corregir(f, filas('AC', 'BC'))?.motivo, 'perdida');
	assert.equal(corregir(f, filas('ABC'))?.motivo, 'forma-baja');
	assert.equal(corregir(f, filas('AB'))?.detalle, 'C');
	assert.equal(corregir(f, filas('AB', 'BC', 'B'))?.motivo, 'tabla-de-mas');
});

test('un ejercicio mal definido se detecta', () => {
	assert.equal(problema(ej('claves', 'ABC', ['A -> B'])), null);
	assert.match(problema(ej('claves', 'ABC', ['A -> Z'])) ?? '', /"Z"/);
	assert.match(problema(ej('dividir', 'ABC', ['A, B -> C', 'C -> B'], { hasta: 'FNBC', conservar: true })) ?? '', /no-conserva/);
	assert.deepEqual(solucion(ej('claves', 'ABC', ['A -> B'])), { filas: [{ izq: ['A', 'C'] }] });
});
