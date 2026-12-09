const lista = document.getElementById("lista");


async function fetchData(){
    const url="https://pokeapi.co/api/v2/pokemon?limit=20";
    const respuesta = await fetch(url);
    const respuestaJson= await respuesta.json();
    for (const pokemon of respuestaJson.results) {
        const item = document.createElement("li");
        item.textContent = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1,);
        lista.appendChild(item);
    }
}
fetchData()