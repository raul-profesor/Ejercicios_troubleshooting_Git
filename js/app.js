const PRODUCTOS = [
    { nombre: "Zapatillas running", precio: 59.9 },
    { nombre: "Camiseta de algodón", precio: 19.5 },
    { nombre: "Mochila urbana", precio: 79.0 },
    { nombre: "Gorra de lona", precio: 15.0 },
    { nombre: "Botella térmica", precio: 24.9 }
];

function formatearPrecio(valor) {
    return valor.toFixed(2).replace(".", ",") + " EUR";
}

function pintarCatalogo(productos) {
    const contenedor = document.getElementById("catalogo");
    if (!contenedor) {
        return;
    }

    contenedor.innerHTML = "";

    for (const producto of productos) {
        const articulo = document.createElement("article");
        articulo.className = "producto";

        const titulo = document.createElement("h3");
        titulo.textContent = producto.nombre;

        const precio = document.createElement("p");
        precio.className = "precio";
        precio.textContent = formatearPrecio(producto.precio);

        articulo.appendChild(titulo);
        articulo.appendChild(precio);
        contenedor.appendChild(articulo);
    }
}


function filtrarDisponibles(productos) {
    return productos.filter(function (producto) {
        return producto.precio < 100;
    });
}

function ordenarPorPrecio(productos) {
    return productos.slice().sort(function (a, b) {
        return a.precio - b.precio;
    });
}

document.addEventListener("DOMContentLoaded", function () {
    pintarCatalogo(ordenarPorPrecio(filtrarDisponibles(PRODUCTOS)));
});
