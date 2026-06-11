class Biblioteca {
  #peliculas;

  constructor(peliculas = []) {
    this.#peliculas = peliculas;
  }

  getPeliculas() {
    return this.#peliculas;
  }

  getpelicula(posicion) {
    console.log(this.#peliculas[posicion]);
    return this.#peliculas[posicion];
  }

  setPelicula(nuevoPelicula, posicion) {
    this.#peliculas[posicion] = nuevoPelicula;
  }

  añadirPelicula(nuevoPelicula) {
    this.#peliculas.push(nuevoPelicula);
  }

  crearPelicula(titulo, año, actoresPrincipales, duracion, generos, url) {
    let pelicula = new Pelicula(
      titulo,
      año,
      actoresPrincipales,
      duracion,
      generos,
      url,
    );
    this.añadirPelicula(pelicula);
  }

  crearCard(contenedor, posicion) {
  let pelicula = this.getpelicula(posicion); 
  let actores = pelicula.getActores();
  let generos = pelicula.getGeneros();


  contenedor.insertAdjacentHTML('beforeend', `
    <article class="movieCard">
      <h2 class="tituloPelicula">${pelicula.getTitulo()}</h2>
      <h4 class="añoPelicula">${pelicula.getAño()}</h4>
      <h4 class="subtitulo">Actores</h4> 
      <ul class="list actorList">${actores.map((actor) => `<li>${actor}</li>`).join("")}</ul>
      <ul class="list genreList">${generos.map((genero) => `<li>${genero}</li>`).join("")}</ul>
      <a href="https://youtu.be/dQw4w9WgXcQ?si=hft8CFYPhN82tFQe" target="_blank" class="playButton">reproducir trailer</a>
    </article>
  `);


  let ultimaCard = contenedor.lastElementChild;


  generos.forEach((genero) => {
    ultimaCard.classList.add(genero);
  });

  console.log(contenedor);
}

  crearFiltros(contenedor) {
    let generos = ["todos"];
    let peliculas = this.getPeliculas();
    peliculas.forEach((pelicula) => {
      let generosPelicula = pelicula.getGeneros();
      generosPelicula.forEach((genero) => {
        if (!generos.includes(genero)) {
          generos.push(genero);
        }
      });
    });
    contenedor.innerHTML = `<div>${generos.map((genero) => 
  `<button onclick="filtrarCards('contenedorPeliculas', '${genero}')">${genero}</button>`
).join("")}</div>`;
  }
}

function filtrarCards(contenedorId, genero) {
  // Grab the actual DOM element using the ID string
  const contenedor = document.getElementById(contenedorId);
  
  let cards = contenedor.querySelectorAll(".movieCard");
  
  if (genero !== "todos") {
    cards.forEach((card) => {
      if (!card.classList.contains(genero)) {
        card.classList.add("hide");
      } else {
        card.classList.remove("hide"); // Good idea to unhide if it matches!
      }
    });
  } else {
    cards.forEach((card) => {
      card.classList.remove("hide");
    });
  }
  console.log("funciona el boton");
}
class Pelicula {
  #titulo;
  #año;
  #actoresPrincipales;
  #duracion;
  #generos;
  #url;

  constructor(
    titulo = "",
    año = 0,
    actoresPrincipales = [],
    duracion = 0,
    generos = [],
    url = "",
  ) {
    this.#titulo = titulo;
    this.#año = año;
    this.#actoresPrincipales = actoresPrincipales;
    this.#duracion = duracion;
    this.#generos = generos;
    this.#url = url;
  }

  //-----Funciones de get an set-----
  getTitulo() {
    return this.#titulo;
  }

  setTitulo(nuevoTitulo) {
    if (nuevoTitulo.trim() === "") {
      nuevoTitulo = "Sin titulo";
    }
    this.#titulo = nuevoTitulo;
  }

  getAño() {
    return this.#año;
  }

  setAño(nuevoAño) {
    if (nuevoAño < 1895) {
      nuevoAño = 1895;
    }
    this.#año = nuevoAño;
  }

  getActores() {
    return this.#actoresPrincipales;
  }

  getActor(posicion) {
    return this.#actoresPrincipales[posicion];
  }

  setActor(nuevoActor, posicion) {
    if (nuevoActor.trim() === "") {
      nuevoActor = "sin actor";
    }
    this.#actoresPrincipales[posicion] = nuevoActor;
  }

  getDuracion() {
    return this.#duracion;
  }

  setDuracion(nuevoDuracion) {
    if (nuevoDuracion < 0) {
      nuevoDuracion = 0;
    }
    this.#duracion = nuevoDuracion;
  }

  getGeneros() {
    return this.#generos;
  }

  getActor(posicion) {
    return this.#generos[posicion];
  }

  setActor(nuevoGenero, posicion) {
    if (nuevoGenero.trim() === "") {
      nuevoGeneros = "sin genero";
    }
    this.#generos[posicion] = nuevoGenero;
  }

  getUrl() {
    return this.#url;
  }

  setUrl(nuevoUrl) {
    if (nuevoUrl.trim() === "") {
      nuevoUrl = "Sin url";
    }
    this.#url = nuevoUrl;
  }
}

function main() {
  let formulario = document.getElementById("formulario");
  let bibilotecas = document.getElementById("bibilotecas");
  let filtros = document.getElementById("filtros");
  let bibilotecaActual = new Biblioteca();
  console.log(bibilotecaActual);
  bibilotecaActual.crearPelicula(
    "The Matrix",
    1999,
    ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
    136,
    ["accion", "ciencia-ficcion"],
    "https://images.unsplash.com/photo-1536440136628-849c177e76a1",
  );
  bibilotecaActual.crearPelicula(
    "El Padrino",
    1972,
    ["Marlon Brando", "Al Pacino", "James Caan"],
    175,
    ["drama", "crimen"],
    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
  );
  bibilotecaActual.crearPelicula(
    "Toy Story",
    1995,
    ["Tom Hanks", "Tim Allen"],
    81,
    ["animacion", "aventura", "comedia"],
    "https://images.unsplash.com/photo-1608889174637-3c44f6326f2a",
  );
  bibilotecaActual.crearPelicula(
    "El Conjuro",
    2013,
    ["Vera Farmiga", "Patrick Wilson"],
    112,
    ["terror", "misterio"],
    "https://images.unsplash.com/photo-1509248961158-e54f6934749c",
  );
  bibilotecaActual.crearPelicula(
    "Bastardos Sin Gloria",
    2009,
    ["Brad Pitt", "Christoph Waltz", "Mélanie Laurent"],
    153,
    ["accion", "drama"],
    "https://images.unsplash.com/photo-1594909122845-11baa439b7bf",
  );
  console.log(bibilotecaActual);
  bibilotecaActual.crearFiltros(filtros);

  for(let i = 0; i<bibilotecaActual.getPeliculas().length;i++){
    bibilotecaActual.crearCard(bibilotecas, i)
    console.log(i)
  }
}

main();
