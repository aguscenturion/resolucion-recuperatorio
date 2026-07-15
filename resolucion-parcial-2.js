// Referencias a los elementos del HTML base
const inputPelicula = document.querySelector("#input-pelicula"); // <input id="input-pelicula">
const btnAgregar = document.querySelector("#btn-agregar"); // <button id="btn-agregar">
const listaPeliculas = document.querySelector("#lista-peliculas"); // <ul id="lista-peliculas">
const panelEdicion = document.querySelector("#panel-edicion"); // <p id="panel-edicion" class="oculto">

// Estado de la aplicación: fuente de verdad (ya arranca con 2 películas cargadas)
let peliculas = [
  { id: 1, titulo: "El Padrino" },
  { id: 2, titulo: "Matrix" },
];
let nextId = 3; // contador "auto-incremental" para los ids

// Única función que renderiza las películas
const renderPeliculas = () => {
  // Reemplazá el innerHTML de listaPeliculas por "" (vacío).
  listaPeliculas.innerHTML = "";
  // Recorré peliculas (con map() o forEach()) y construí el HTML de cada <li>:
  //   - el <li> debe tener data-id con el id de la película
  //   - adentro: <span class="titulo-pelicula">titulo</span> y un <div class="acciones"> con
  //     <button class="btn-editar">Editar</button> y <button class="btn-eliminar">Eliminar</button>
  // Asigná el HTML armado al innerHTML de listaPeliculas.
  peliculas.forEach((pelicula) => {
    return (listaPeliculas.innerHTML += `
      <li data-id=${pelicula.id}>
        <span class="titulo-pelicula">${pelicula.titulo}</span>
        <div class="acciones">
          <button class="btn-editar">Editar</button>
          <button class="btn-eliminar">Eliminar</button>
        </div>
      </li>
    `);
  });
};

// Busca una película en el arreglo por id, carga su título en el input y muestra el panel de edición
const editarPelicula = (id) => {
  // Buscá la película en peliculas con find() usando el id recibido.
  const peliculaEncontrada = peliculas.find((pelicula) => pelicula.id === id);
  // Asigná su titulo al value de inputPelicula.
  inputPelicula.value = peliculaEncontrada.titulo;
  // Escribí en panelEdicion.textContent algo como 'Editando: ' + titulo.
  // Quitale la clase 'oculto' a panelEdicion con classList.remove() para mostrarlo.
  panelEdicion.classList.remove("oculto");
  panelEdicion.textContent = "Editando: " + peliculaEncontrada.titulo;
};

// Elimina una película del arreglo por id y actualiza el DOM
const eliminarPelicula = (id) => {
  // Filtrá peliculas con filter() para quedarte con las que NO tienen ese id.
  // Reasigná peliculas con el resultado.
  peliculas = peliculas.filter((pelicula) => pelicula.id !== id);
  // Llamá a renderPeliculas() para reflejar el cambio.
  renderPeliculas();
};

// Un solo listener en listaPeliculas maneja los clics de todos los botones (event delegation)
listaPeliculas.addEventListener("click", (e) => {
  // Obtené con closest('li') el <li> padre del elemento clickeado.
  const padre = e.target.closest("li");
  // Leé el data-id del <li> y convertilo a número con Number().
  const id = Number(padre.dataset.id);
  // Si e.target tiene la clase btn-editar → llamá a editarPelicula(id).
  if (e.target.classList.contains("btn-editar")) {
    editarPelicula(id);
  }
  // Si e.target tiene la clase btn-eliminar → llamá a eliminarPelicula(id).
  if (e.target.classList.contains("btn-eliminar")) {
    eliminarPelicula(id);
  }
});

// Punto de entrada: lee el input, crea la película y actualiza el estado
const agregarPelicula = () => {
  // Leé el value del inputPelicula como constante "titulo".
  const titulo = inputPelicula.value.trim();
  // Si está vacío o solo tiene espacios hacé un return (para que no haga nada).
  if (titulo === "") {
    return;
  }
  // Creá un objeto { id: nextId++, titulo } y agregalo a peliculas con push().
  const nuevaPelicula = {
    id: nextId++,
    titulo,
  };
  peliculas.push(nuevaPelicula);
  // Llamá a renderPeliculas() para mostrar la lista actualizada.
  renderPeliculas();
  // Limpiá el value del inputPelicula.
  inputPelicula.value = "";
  // Agregale la clase 'oculto' a panelEdicion con classList.add() para ocultarlo de nuevo.
  panelEdicion.classList.add("oculto");
};

// Conecta el botón agregar con la función y renderiza el estado inicial
// NO EDITAR LAS LINEAS SIGUIENTES
btnAgregar.addEventListener("click", agregarPelicula);
renderPeliculas();
