const productos = [
    { nombre: "Mouse", categoria: "tecnologia", precio: 1000, stock: 10 },
    { nombre: "Teclado", categoria: "tecnologia", precio: 2000, stock: 5 },
    { nombre: "Monitor", categoria: "tecnologia", precio: 50000, stock: 0 },
    { nombre: "Silla", categoria: "hogar", precio: 15000, stock: 2 }
];

let masCaro = []
masCaro = retorno() 
function retorno(){
    let caro = 0
    for (let i = 1; i < productos.length; i++) {
        if (productos[caro].precio < productos[i].precio) {
            caro = i
        }
    }
    return productos[caro]
}

console.log(masCaro)