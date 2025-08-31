// Tests con Jest

const CarritoCompra = require('../carritoCompra.js');

// pruebas constructor:
// - que retorne carrito vacio
// - que sea una instancia de carritoCompra

describe("probar constructor", ()=>{
test('debe retornar un carrito vacio', () => {
    const carrito = new CarritoCompra();
    expect(carrito.productos).toEqual([]);
});

test('debe ser una instancia de CarritoCompra', () => {
    const carrito = new CarritoCompra();
    expect(carrito).toBeInstanceOf(CarritoCompra);
});
});

// pruebas agregarProducto(producto)
// - agregar un producto y que el carrito incremente
// - agregar ningun producto y recibir un error
// - agregar un elemento que no sea un producto(null, undefined, string, number) y recibir un error

describe("agregar producto", ()=>{
test('debe agregar un producto y el carrito debe incrementar, y verificar que el producto este dentro del carrito', () => {
    const carrito = new CarritoCompra();
    const producto = { nombre: 'Laptop', precio: 1000 }; //creando un producto
    carrito.agregarProducto(producto);
    expect(carrito.productos.length).toBe(1);
    expect(carrito.productos[0]).toEqual(producto);
});

test('debe lanzar un error si no se agrega un producto', () => {
    const carrito = new CarritoCompra();
    expect(()=>carrito.agregarProducto()).toThrow('Producto invalido');
});

test('debe lanzar un error si el elemento no es un producto valido', () => {
    const carrito = new CarritoCompra();
    expect(() => carrito.agregarProducto(null)).toThrow('Producto invalido');
    expect(() => carrito.agregarProducto(undefined)).toThrow('Producto invalido');
    expect(() => carrito.agregarProducto('string')).toThrow('Producto invalido');
    expect(() => carrito.agregarProducto(123)).toThrow('Producto invalido');
});
});

// // pruebas calcularTotal()
// // - que el monto del carrito vacio sea 0
// // - que el monto coincida con un valor calculado previamente

describe("calcular total", ()=>{
test('debe retornar 0 para un carrito vacio', () => {
    const carrito = new CarritoCompra();
    expect(carrito.calcularTotal()).toBe(0);
});

test('debe retornar el monto correcto', () => {
    const carrito = new CarritoCompra();
    expect(carrito.calcularTotal()).toBe(0);
    carrito.agregarProducto({ nombre: 'Laptop', precio: 1000 });
    expect(carrito.calcularTotal()).toBe(1000);
    carrito.agregarProducto({ nombre: 'Mouse', precio: 50 });
    expect(carrito.calcularTotal()).toBe(1050);
});
});

// // pruebas aplicarDescuento(porcentaje)
// // - que el descuento del carrito vacio, sea 0
// // - que el descuento coincida con un valor calculado previamente(que de 100, un 10% de 90)
// // - que emita un error cuando se le pase un porcentaje negativo
// // - que emita un error cuando se le pase algo que no sea numero (null, undefined, string, etc)

describe("aplicar descuento", ()=>{
test('aplicarDescuento: debe retornar 0 para un carrito vacio con cualquier porcentaje', () => {
    const carrito = new CarritoCompra();
    expect(carrito.aplicarDescuento(10)).toBe(0);
});

test('aplicarDescuento: debe aplicar correctamente un descuento', () => {
    const carrito = new CarritoCompra();
    carrito.agregarProducto({ nombre: 'Laptop', precio: 100 });
    expect(carrito.aplicarDescuento(10)).toBe(90);
});

test('aplicarDescuento: debe lanzar un error si el porcentaje es negativo', () => {
    const carrito = new CarritoCompra();
    expect(() => carrito.aplicarDescuento(-10)).toThrow('Porcentaje de descuento invalido');
});

test('aplicarDescuento: debe lanzar un error si el porcentaje no es un numero valido', () => {
    const carrito = new CarritoCompra();
    expect(() => carrito.aplicarDescuento(null)).toThrow('Porcentaje de descuento invalido');
    expect(() => carrito.aplicarDescuento(undefined)).toThrow('Porcentaje de descuento invalido');
    expect(() => carrito.aplicarDescuento('string')).toThrow('Porcentaje de descuento invalido');
    expect(() => carrito.aplicarDescuento({})).toThrow('Porcentaje de descuento invalido');
    expect(() => carrito.aplicarDescuento(0.5)).toThrow('Porcentaje debe ser un numero entero');
});
});