// =======================
// CLASE PRODUCTO
// =======================

class Producto{

constructor(nombre, precio){
this.nombre = nombre;
this.precio = precio;
}

mostrarHTML(){
return `
<div class="card">
<h3>${this.nombre}</h3>
<p>$${this.precio}</p>
</div>
`;
}

}



// =======================
// VARIABLES
// =======================

let productos = [];



// =======================
// AGREGAR PRODUCTO
// =======================

function agregarProducto(){

let nombre = document.getElementById("nombre").value;
let precio = document.getElementById("precio").value;

if(nombre === "" || precio === ""){
alert("Completa los campos");
return;
}

let producto = new Producto(nombre, precio);

productos.push(producto);

mostrarProductos(productos);

// limpiar
document.getElementById("nombre").value = "";
document.getElementById("precio").value = "";

}



// =======================
// MOSTRAR PRODUCTOS
// =======================

function mostrarProductos(lista){

let contenedor = document.getElementById("contenedor");

contenedor.innerHTML = "";

lista.forEach(p => {
contenedor.innerHTML += p.mostrarHTML();
});

}



// =======================
// BUSCADOR
// =======================

document.getElementById("buscador").addEventListener("input", function(){

let texto = this.value.toLowerCase();

let filtrados = productos.filter(p =>
p.nombre.toLowerCase().includes(texto)
);

mostrarProductos(filtrados);

});



// =======================
// FETCH API
// =======================

function cargarUsuarios(){

fetch("https://jsonplaceholder.typicode.com/users")

.then(res => res.json())

.then(data => {

let contenedor = document.getElementById("usuarios");

contenedor.innerHTML = "";

data.forEach(user => {

contenedor.innerHTML += `
<div class="card">
<h3>${user.name}</h3>
<p>${user.email}</p>
</div>
`;

});

})

.catch(err => console.log(err));

}