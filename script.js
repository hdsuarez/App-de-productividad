/**************************************************
 * SELECCIÓN DE ELEMENTOS DEL HTML
 **************************************************/

// Input donde el usuario escribe la tarea
const inputTarea = document.querySelector("#input-tarea");

// Botón para agregar la tarea
const botonAgregar = document.querySelector("#agregar-tarea");

// Lista donde se muestran las tareas
const listaTareas = document.querySelector("#lista-tareas");


/**************************************************
 * LÓGICA DE LA LISTA DE TAREAS
 **************************************************/

botonAgregar.addEventListener("click", function () {

    // Obtenemos el texto escrito por el usuario
    let textoTarea = inputTarea.value;

    // Validamos que el input no esté vacío
    if (textoTarea === "") {
        alert("Escribe una tarea primero");
        return;
    }

    // Creamos el elemento <li> (una tarea)
    let nuevaTarea = document.createElement("li");

    // Creamos un <span> para el texto de la tarea
    let texto = document.createElement("span");
    texto.textContent = textoTarea;

    // Permite marcar la tarea como hecha al hacer clic
    texto.addEventListener("click", function () {
        texto.style.textDecoration = "line-through";
    });

    // Creamos el botón para eliminar la tarea
    let botonEliminar = document.createElement("button");
    botonEliminar.textContent = "❌";
    botonEliminar.classList.add("boton-eliminar");

    // Evento para eliminar la tarea
    botonEliminar.addEventListener("click", function () {
        listaTareas.removeChild(nuevaTarea);
    });

    // Agregamos el texto y el botón al <li>
    nuevaTarea.appendChild(texto);
    nuevaTarea.appendChild(botonEliminar);

    // Agregamos la tarea a la lista
    listaTareas.appendChild(nuevaTarea);

    // Limpiamos el input
    inputTarea.value = "";
});
