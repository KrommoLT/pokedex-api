const lista = document.getElementById("lista");
const pCarga = document.getElementById("estado");
const inputBusqueda = document.getElementById("barraBusqueda");

let todosLosPokemones = [];

async function fetchData() {
  try {
    pCarga.textContent = "Cargando...";
    const url = "https://pokeapi.co/api/v2/pokemon?limit=151";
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

function mostrarPokemon(pokemones) {
  lista.textContent = "";
  for (const pokemon of pokemones) {
    const item = document.createElement("li");
    const pokemonUrl = pokemon.url.split("/");
    const id = pokemonUrl[6];
    const numeroPokemon = document.createElement("p");
    numeroPokemon.textContent = "#" + id.padStart(3, "0");

    lista.addEventListener("click", () => {
      return console.log("https://pokeapi.co/api/v2/pokemon/" + id);
    });
    const nombrePokemon = document.createElement("h2");
    nombrePokemon.textContent =
      pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);

    const pokemonImg = document.createElement("img");
    pokemonImg.src =
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/" +
      id +
      ".png";
    pokemonImg.alt = pokemon.name;

    item.appendChild(pokemonImg);
    item.appendChild(nombrePokemon);
    item.appendChild(numeroPokemon);
    lista.appendChild(item);
  }
}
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

async function recibirUrl() {
  try {
    const urlInfo = "https://pokeapi.co/api/v2/pokemon/1";
    const info = await fetch(urlInfo);
    if (!info.ok) {
      throw new Error(info.status);
    }
    const infoJson = await info.json();

    alturaPokemon = infoJson.height;
    pesoPokemon = infoJson.weight;
    tipoPokemon = infoJson.types[0].type.name;
  } catch (error) {
    console.error("Error al cargar los datos de los Pokémon:", error);
  }
}

recibirUrl();

function mostrarInfoPokemon(pokemones) {
  for (const pokemon of pokemones) {
  }
}
