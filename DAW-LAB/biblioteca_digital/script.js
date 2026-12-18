// Seleccionamos los elementos del documento por su ID.
const lista = document.getElementById("listaLibros");
const contador = document.getElementById("contador");
const buscar =document.getElementById("buscar");
let catalogo =[];//conservamos todos los cambios recibidos
function filtrarLibros(){
    const texto = buscar.value.trim().toLowerCase();
    const resultados = catalogo.filter(function(libro){
        return libro.titulo.toLowerCase().includes(texto);
    });
    mostrarLibros(resultados);
    if(resultados.length ===0){
        contador.textContent = "sin coincidencias";
    }
}
//input se dispara cada vex que cambia el texto.
buscar.addEventListener("input",filtrarLibros)



// Recibimos un array; la función no depende de su origen.
function mostrarLibros (libros) {
lista.replaceChildren(); // Evita duplicar los artículos.
libros.forEach(function (libro) {

// Creamos un nodo HTML por cada objeto.
const articulo = document.createElement("article");
articulo.classList.add("libro");
const titulo = document.createElement("h3");
const descripcion = document.createElement("p");
// textContent inserta texto, no código HTML.

titulo.textContent = libro.titulo;
descripcion.textContent = libro.descripcion;
articulo.append(titulo, descripcion);
lista.appendChild(articulo);
});
contador.textContent = "Libros disponibles: " + libros.length;
}
//async permite usar el await para esperar promee
async function cargarLibros(){
    try {
        contador.textContent = "Cargar Libros";
        //get al mismo servidor; no necesitamos configurar cors.
        const respuesta =await fetch("/libros");
        //fetch no lanza error automaticamante ante un 404 o 500.
        if(!respuesta.ok){
            throw new Error(" HTTP "+ respuesta.status);
        }
        //convertimos JSON en datos JavaScript.
    catalogo = await respuesta.json();
    filtrarLibros()
    }catch(error){
        contador.textContent="No se pudieron cargar los libros";
        console.error(error);//detalle técnico en la consola
    }
    
}
cargarLibros();