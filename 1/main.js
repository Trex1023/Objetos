const productos = [
    { nombre: "Mouse", categoria: "tecnologia", precio: 1000, stock: 10 },
    { nombre: "Teclado", categoria: "tecnologia", precio: 2000, stock: 5 },
    { nombre: "Monitor", categoria: "tecnologia", precio: 50000, stock: 0 },
    { nombre: "Silla", categoria: "hogar", precio: 15000, stock: 2 }
];

let nombre = []
nombre = nombres()

console.log(nombre)

function nombres(){
    let nombres = []
    for (let i = 0; i < productos.length; i++) {
        nombres[i] = productos[i].nombre
    }
    return nombres
}