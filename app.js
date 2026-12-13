const lista = document.getElementById("lista");
const pCarga = document.getElementById("estado");
const inputBusqueda = document.getElementById("barraBusqueda");
const detalle = document.getElementById("detalle");

let todosLosPokemones = [];
/*-------OBTENER POKEMONES------- */

async function fetchData() {
  try {
    pCarga.textContent = "Cargando...";
    const url = "https://pokeapi.co/api/v2/pokemon?limit=300";
    const respuesta = await fetch(url);
    if (!respuesta.ok) {
      throw new Error(respuesta.status);
    }
    const respuestaJson = await respuesta.json();
    todosLosPokemones = respuestaJson.results;
    mostrarPokemon(todosLosPokemones);
    pCarga.textContent = "";
  } catch (error) {
    pCarga.textContent = "No se pudieron cargar los Pokémon";
    console.error("Error al cargar los Pokémon:", error);
  }
}
fetchData();

/*-----------PINTAR POKEMONES--------- */
function mostrarPokemon(pokemones) {
  lista.textContent = "";
  for (const pokemon of pokemones) {
    const tarjeta = crearTarjeta(pokemon);
    lista.appendChild(tarjeta);
  }
}

/*-----------FILTRO DE POKEMONES----------- */
function filtroPokemon(texto) {
  const pokemonesFiltrados = todosLosPokemones.filter((pokemon) => {
    return pokemon.name.includes(texto);
  });
  mostrarPokemon(pokemonesFiltrados);

  if (pokemonesFiltrados.length === 0) {
    pCarga.textContent = "No se encontró ningún Pokémon con ese nombre";
  } else {
    pCarga.textContent = "";
  }
}
inputBusqueda.addEventListener("input", () => {
  filtroPokemon(inputBusqueda.value.toLowerCase().trim());
});

/*-------OBTENER DETALLE ------------ */

async function obtenerDetalle(url) {
  try {
    detalle.textContent = "Cargando...";
    const info = await fetch(url);
    if (!info.ok) {
      throw new Error(info.status);
    }
    const infoJson = await info.json();
    mostrarInfoPokemon(infoJson);
  } catch (error) {
    console.error("Error al cargar los datos de los Pokémon:", error);
    detalle.textContent = "No se pueden cargar los datos de este pokémon";
  }
}

/*----------CREAR TARJETA---------- */

function crearTarjeta(pokemon) {
  const item = document.createElement("li");
  const pokemonUrl = pokemon.url.split("/");
  const id = pokemonUrl[6];
  const numeroPokemon = document.createElement("p");
  numeroPokemon.textContent = "#" + id.padStart(3, "0");
  const nombrePokemon = document.createElement("h2");
  nombrePokemon.textContent = capitalizarTexto(pokemon.name);
  item.addEventListener("click", () => {
    obtenerDetalle(pokemon.url);
  });

  const pokemonImg = document.createElement("img");
  pokemonImg.src =
    "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/" +
    id +
    ".png";
  pokemonImg.alt = pokemon.name;
  pokemonImg.loading = "lazy";
  const infoPokemon = document.createElement("div");
  infoPokemon.classList.add("infoPokemon");

  item.appendChild(pokemonImg);
  infoPokemon.appendChild(numeroPokemon);
  infoPokemon.appendChild(nombrePokemon);
  item.appendChild(infoPokemon);

  return item;
}

/*---------CAPITALIZAR TEXTO-------- */

function capitalizarTexto(texto) {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

/*-------------MOSTRAR INFO POKEMON------------- */
function mostrarInfoPokemon(pokemon) {
  detalle.textContent = "";
  const titulo = document.createElement("h2");
  const altura = document.createElement("p");
  const peso = document.createElement("p");
  const numeroPokemon = document.createElement("p");
  const id = pokemon.id.toString();
  numeroPokemon.textContent = "#" + id.padStart(3, "0");
  const nombrePokemon = capitalizarTexto(pokemon.name);
  titulo.textContent = nombrePokemon;
  const imagenPokemon = document.createElement("img");
  imagenPokemon.src =
    "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/" +
    pokemon.id +
    ".png";
  imagenPokemon.alt = nombrePokemon;

  const tipos = document.createElement("div");
  tipos.classList.add("tiposPokemon");

  const pesoPokemon = pokemon.weight / 10 + " kg";
  const alturaPokemon = pokemon.height / 10 + " m";
  altura.textContent = alturaPokemon;
  peso.textContent = pesoPokemon;

  const numeroNombre = document.createElement("div");
  numeroNombre.classList.add("numeroNombre");

  numeroNombre.appendChild(numeroPokemon);
  numeroNombre.appendChild(titulo);
  detalle.appendChild(numeroNombre);
  detalle.appendChild(imagenPokemon);
  for (const tipo of pokemon.types) {
    const tipoPokemon = document.createElement("span");
    tipoPokemon.textContent = capitalizarTexto(tipo.type.name);
    tipoPokemon.classList.add("tipo-" + tipo.type.name);
    tipos.appendChild(tipoPokemon);
  }
  const pesoAltura = document.createElement("div");
  pesoAltura.classList.add("pesoAltura");

  detalle.appendChild(tipos);
  pesoAltura.appendChild(peso);
  pesoAltura.appendChild(altura);
  detalle.appendChild(pesoAltura);
  detalle.scrollIntoView({ behavior: "smooth" });
}
