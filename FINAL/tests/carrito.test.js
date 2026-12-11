import {test} from 'node:test';
import assert from 'node:assert/strict';
import {agregarAlCarrito,obtenerCarrito,cambiarCantidad,eliminarDelCarrito,vaciarCarrito} from '../js/gestionCarrito.js';
const memoria = new Map(); globalThis.localStorage = {getItem:k=>memoria.get(k),setItem:(k,v)=>memoria.set(k,v)};
test('agregar, modificar, recuperar y eliminar',()=>{vaciarCarrito(); agregarAlCarrito(1); agregarAlCarrito(1); assert.deepEqual(obtenerCarrito(),[{id:1,cantidad:2}]); cambiarCantidad(1,4); assert.equal(obtenerCarrito()[0].cantidad,4); eliminarDelCarrito(1); assert.deepEqual(obtenerCarrito(),[]);});
test('cantidad inválida',()=>assert.throws(()=>cambiarCantidad(1,100)));
