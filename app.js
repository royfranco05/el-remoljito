let mesaActual = null;

const botanas = [
["Alitas Chicas",65],
["Alitas Grandes",120],
["Boneless Chicos",80],
["Boneless Grandes",150],
["Papas Francesa",40],
["Salchipapas",50],
["Maruchan",30],
["Nachos",40],
["Charola Botanera",350]
];

const sinAlcohol = [
["Refresco",30],
["Agua Natural",15],
["Agua de Sabor",35],
["Arizona",30],
["Jugos",30],
["Cafe",25],
["Soda Italiana",40]
];

const bebidas = [
["Caribe",40],
["Sky",40],
["Viña",40],
["Cerveza Cero",40],
["Cerveza Media",40],
["Cerveza Mega",70],
["Cerveza Barril",80],
["Cubana",90],
["Sabores",90],
["Con Camaron",150],
["Mojito Chico",50],
["Mojito Grande",90],
["Azulito Chico",40],
["Azulito Grande",70],
["Piña Colada Chica",70],
["Piña Colada Grande",130],
["Conga Chica",40],
["Conga Grande",70],
["Cantarito",50]
];

const extras = [
["Cigarro",10]
];

let mesas = {};

for(let i=1;i<=10;i++){
    mesas[i]=[];
}

function crearMesas(){

    let html="";

    for(let i=1;i<=10;i++){

        let clase =
        mesas[i].length > 0
        ? "mesa ocupada"
        : "mesa";

        html += `
        <div class="${clase}"
        onclick="abrirMesa(${i})">
        Mesa ${i}
        </div>
        `;
    }

    document.getElementById("mesas").innerHTML = html;
}

function cargarProductos(){

    cargarCategoria(botanas,"botanas");
    cargarCategoria(sinAlcohol,"sinAlcohol");
    cargarCategoria(bebidas,"bebidas");
    cargarCategoria(extras,"extras");
}

function cargarCategoria(lista,id){

    let html="";

    lista.forEach(p=>{

        html += `
        <button class="producto"
        onclick="agregarProducto('${p[0]}',${p[1]})">
        ${p[0]} $${p[1]}
        </button>
        `;
    });

    document.getElementById(id).innerHTML=html;
}

function abrirMesa(numero){

    mesaActual = numero;

    document.getElementById("mesaActual")
    .innerText = "Mesa " + numero;

    actualizarCuenta();
}

function agregarProducto(nombre,precio){

    if(!mesaActual){

        alert("Seleccione una mesa");
        return;
    }

    mesas[mesaActual].push({
        nombre,
        precio
    });

    actualizarCuenta();
    crearMesas();
}

function actualizarCuenta(){

    if(!mesaActual) return;

    let html="";
    let total=0;

    mesas[mesaActual].forEach(p=>{

        total += p.precio;

        html += `
        <tr>
            <td>${p.nombre}</td>
            <td>$${p.precio}</td>
        </tr>
        `;
    });

    document.getElementById("detalle").innerHTML = html;
    document.getElementById("total").innerText = total;
}

function cobrarMesa(){

    if(!mesaActual){

        alert("Seleccione una mesa");
        return;
    }

    let total =
    document.getElementById("total").innerText;

    alert(
`EL REMOLJITO

Mesa ${mesaActual}

Total: $${total}

Cobro realizado correctamente`
    );

    mesas[mesaActual]=[];

    actualizarCuenta();
    crearMesas();
}

crearMesas();
cargarProductos();