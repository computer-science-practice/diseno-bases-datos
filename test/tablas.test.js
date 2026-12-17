import assert from 'node:assert/strict';
import { test } from 'node:test';
import { comoRespuesta, corregir, enHtml, esquema, inicio, problema } from '../src/tablas/corregir.js';

const ej = {
	tablas: {
		refugio: { nombre: 'Refugio|Hut', columnas: { codigo: 'codigo|code', web: 'web|website' } },
		habitacion: { nombre: 'Habitacion|Room', columnas: { numero: 'numero|number' } },
		cama: { nombre: 'Cama|Bed', columnas: { letra: 'letra|letter' } },
		persona: { nombre: 'Persona|Person', columnas: { dni: 'dni|idCard' } },
	},
	sueltos: { telefono: 'telefono|phone' },
	nombres: { 'persona>persona': ['jefa|boss'] },
	solucion: {
		refugio: ['codigo*', 'web?'],
		habitacion: ['>refugio*', 'numero*'],
		cama: ['>habitacion*', 'letra*'],
		persona: ['dni*', '>persona?', '>refugio!'],
		nuevas: [['>refugio*', 'telefono*'], ['>persona*', '>cama*']],
	},
};
const con = (cambia, base = ej) => {
	const r = comoRespuesta(base);
	cambia(r);
	return corregir(base, r);
};

test('acepta la solución, con las tablas nuevas en cualquier orden', () => {
	assert.equal(problema(ej), null);
	assert.equal(con(() => {}).correcta, true);
	assert.equal(con((r) => r.nuevas.reverse()).correcta, true);
	assert.equal(con((r) => r.tablas.persona.reverse()).correcta, true);
	assert.equal(corregir(ej, inicio(ej)), null);
});

test('dice qué falla, y con las columnas bien da la mitad', () => {
	const falla = (f) => {
		const { motivo, nota, detalle } = con(f);
		return [motivo, detalle, nota];
	};
	assert.deepEqual(falla((r) => r.nuevas.pop()), ['falta-tabla', '', 0]);
	assert.deepEqual(falla((r) => r.nuevas.push([{ que: 'telefono', pk: true }])), ['sobra-tabla', '', 0]);
	assert.deepEqual(falla((r) => r.nuevas.push([])), ['vacia', 'nueva3', 0]);
	assert.deepEqual(falla((r) => r.tablas.persona.pop()), ['falta-foranea', 'persona', 0]);
	assert.deepEqual(falla((r) => r.tablas.refugio.push({ que: '>persona' })), ['sobra-foranea', 'refugio', 0]);
	assert.deepEqual(falla((r) => r.nuevas[0].pop()), ['falta-dato', 'nueva1', 0]);
	assert.deepEqual(falla((r) => (r.tablas.habitacion[0].pk = false)), ['clave', 'habitacion', 0.5]);
	assert.deepEqual(falla((r) => (r.tablas.persona[2].alt = false)), ['alternativa', 'persona', 0.5]);
	assert.deepEqual(falla((r) => (r.tablas.refugio[1].nulo = false)), ['nulo', 'refugio', 0.5]);
});

test('el esquema pone nombre a las claves foráneas, también a las de varias columnas', () => {
	const tablas = esquema(ej, comoRespuesta(ej), 'es');
	const cols = (n) => tablas[n].columnas.map((c) => c.texto + (c.pk ? '*' : '')).join(' ');
	assert.equal(cols(1), 'refugio* numero*');
	assert.equal(cols(2), 'refugio* habitacion* letra*');
	assert.equal(cols(3), 'dni* jefa refugio');
	assert.equal(cols(5), 'persona* refugio* habitacion* cama*');
	assert.match(enHtml(tablas, 'es'), /refugio y habitacion, juntas, apuntan a Habitacion/);
	assert.match(enHtml(esquema(ej, comoRespuesta(ej), 'en'), 'en'), /Person\(<u>idCard<\/u>, boss, hut\)/);
});

test('avisa de los ejercicios mal escritos', () => {
	assert.match(problema({ ...ej, solucion: { ...ej.solucion, refugio: ['codigo', 'web?'] } }), /clave primaria/);
	assert.match(problema({ ...ej, solucion: { ...ej.solucion, refugio: ['codigo*'] } }), /falta web/);
	assert.match(problema({ ...ej, solucion: { ...ej.solucion, persona: ['dni*', '>nada'] } }), /no existe/);
});
