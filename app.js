const lista = document.getElementById("lista");
const pCarga = document.getElementById("estado");

async function fetchData() {
  try {
    pCarga.textContent = "Cargando...";
    const url = "https://pokeapi.co/api/v2/pokemon?limit=20";
    const respuesta = await fetch(url);
    if (!respuesta.ok) {
      throw new error(respuesta.status);
    }
    const respuestaJson = await respuesta.json();
    for (const pokemon of respuestaJson.results) {
      const item = document.createElement("li");
      item.textContent =
        pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
      lista.appendChild(item);
      const pokemonUrl = pokemon.url.split("/");
      const id = pokemonUrl[6];
      const pokemonImg = document.createElement("img");
      pokemonImg.src =
        "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/" +
        id +
        ".png";
      pokemonImg.alt = pokemon.name;
      item.appendChild(pokemonImg);
    }
    pCarga.textContent = "";
  } catch (error) {
    pCarga.textContent = "No se pudieron cargar los Pokémon";
    console.error("Error al cargar los Pokémon:", error);
  }
}
fetchData();
