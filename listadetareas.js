const formulario = document.getElementById("formulario");

const input = document.getElementById("tareaInput");

const listaTareas = document.getElementById("listaTareas");


// Evento submit
formulario.addEventListener("submit", function(event){

    event.preventDefault();

    agregarTarea();

});


// Función agregar tarea
function agregarTarea(){

    const texto = input.value.trim();

    // Validar vacío
    if(texto === ""){

        alert("Escribe una tarea");

        return;
    }

    // Crear div tarea
    const tarea = document.createElement("div");

    tarea.classList.add("tarea");


    // Crear texto
    const textoTarea = document.createElement("p");

    textoTarea.textContent = texto;


    // Crear botón
    const btnEliminar = document.createElement("button");

    btnEliminar.textContent = "Eliminar";

    btnEliminar.classList.add("btnEliminar");


    // Evento eliminar
    btnEliminar.addEventListener("click", function(){

        tarea.remove();

    });


    // Agregar elementos al div
    tarea.appendChild(textoTarea);

    tarea.appendChild(btnEliminar);


    // Mostrar tarea en pantalla
    listaTareas.appendChild(tarea);


    // Limpiar input
    input.value = "";

}