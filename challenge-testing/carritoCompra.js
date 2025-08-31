class CarritoCompra {
    constructor() {
        this.productos = [];
    }

    agregarProducto(producto) {
        if (!producto || typeof producto !== 'object') {
            throw new Error('Producto invalido'); 
        }
        this.productos.push(producto);
    }

    calcularTotal() {
        return this.productos.reduce((total, producto) => total + producto.precio, 0);
    }

    aplicarDescuento(porcentaje) {
        if (typeof porcentaje !== 'number' || porcentaje < 0) {
            throw new Error('Porcentaje de descuento invalido');
        }

        if(porcentaje !== Math.floor(porcentaje) ){
            throw new Error("Porcentaje debe ser un numero entero");
        }


        const total = this.calcularTotal();
        const descuento = total * (porcentaje / 100);
        return total - descuento;
    }

    
}

module.exports = CarritoCompra;