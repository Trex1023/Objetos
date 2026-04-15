const productos = [
    { nombre: "Mouse", categoria: "tecnologia", precio: 1000, stock: 10 },
    { nombre: "Teclado", categoria: "tecnologia", precio: 2000, stock: 5 },
    { nombre: "Monitor", categoria: "tecnologia", precio: 50000, stock: 0 },
    { nombre: "Silla", categoria: "hogar", precio: 15000, stock: 2 }
];

let cat = prompt("Elegir una categoria: ")

console.log(retorno(cat))

function retorno(categoria){
    let a = 0
    let prod = []
    for (let i = 0; i < productos.length; i++) {
        if (productos[i].categoria == categoria) {
            prod[a] = productos[i].nombre
            a++
        }
    }
    return prod
}