const lista = document.getElementById("lista");


async function fetchData(){
    const url="https://pokeapi.co/api/v2/pokemon?limit=20";
    const respuesta = await fetch(url);
    const respuestaJson= await respuesta.json();
    for (const pokemon of respuestaJson.results) {
        const crearLista = document.createElement("li")
        crearLista.textContent = pokemon.name;
        lista.appendChild(crearLista);
    }
}
fetchData()