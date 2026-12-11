// Carga asíncrona del catálogo compartido por las vistas.
export async function cargarProductos(fetcher = fetch) {
    const respuesta = await fetcher(new URL('../data/productos.json', import.meta.url));
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    const datos = await respuesta.json();
    if (!Array.isArray(datos) || !datos.every(p => Number.isInteger(p.id) && ['nombre','marca','genero','categoria','familia','descripcion','imagen'].every(k => typeof p[k] === 'string'))) throw new Error('Catálogo inválido');
    return datos;
}
export function filtrar(lista, texto='', marca='', familia='') {
    const normalizar = s => s.toLowerCase().trim();
    return lista.filter(p => (normalizar(p.nombre).includes(normalizar(texto)) || normalizar(p.marca).includes(normalizar(texto))) && (!marca || normalizar(p.marca) === normalizar(marca)) && (!familia || normalizar(p.familia) === normalizar(familia)));
}
