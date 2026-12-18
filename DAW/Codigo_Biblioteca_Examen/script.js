const catalogo = document.getElementById("catalogo");
const buscador = document.getElementById("buscador");
const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");

let libros = [];

function mostrarLibros(lista) {

    catalogo.innerHTML = "";

    libros.forEach(libro => {
        catalogo.innerHTML += `
            <article>
                <h3>${libro.titulo}</h3>
                <p>${libro.autor}</p>
            </article>
        `;
    });
}

async function cargarLibros() {
    
    try {
        
        const respuesta = await fetch("/libros");
        
        if (!respuesta.ok) {
            console.log("Error al cargar los libros");
            return;
        }
        
        libros = await respuesta.json();
        filtrarLibros();
        console.log("sdjfk udshfvjhbdfsjvkcj");

} catch (error) {
    mensaje.textContent = "Sin libros";
    console.log(error);
    
}

}

function filtrarLibros() {
    const texto = buscador.value;
    const resultado = libros.filter(libro =>
        libro.titulo === texto
    );
    mostrarLibros(resultado);
}

buscador.addEventListener("input", filtrarLibros);

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const titulo = document.getElementById("titulo").textContent;
    const autor = document.getElementById("autor").value;
    mensaje.textContent = `Libro recibido: ${titulo} - ${autor}`;
});

cargarLibros();
