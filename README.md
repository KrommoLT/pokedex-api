# Pokédex

A web app that uses the [PokéAPI](https://pokeapi.co/) to display the first 151 Pokémon and their details. A practice project built with vanilla JavaScript, no frameworks.

**Live demo:** [pokedapi.netlify.app](https://pokedapi.netlify.app/)

![Pokédex on mobile](screenshots/mobileView.gif)
![Pokédex on window](screenshots/windowsView.png)

## Features

- List of the first 151 Pokémon with number, name and image.
- Name search that filters the list as you type, with a message when nothing matches.
- Detail view when you click a card: image, number, name, types (each type has its own color), weight and height.
- Loading and error messages for both the list and the detail view.
- Responsive layout for mobile and desktop.

## Built with

- HTML5
- CSS3 (Grid, Flexbox, media queries)
- JavaScript (fetch, async/await, DOM manipulation)
- [PokéAPI](https://pokeapi.co/) for the data
- Netlify for deployment

## What I learned

- How to call an API with `fetch`, `async` and `await`, and why two `await`s are needed (one for the response and one to parse it as JSON).
- That `fetch` does not throw an error when the server answers with a 404 or a 500, so you have to check `response.ok` and throw the error yourself.
- That a `try/catch` that is too broad can hide code errors behind a generic "network error" message, so it is worth logging the real error with `console.error`.
- How to split code into small functions that each do one thing (`crearTarjeta`, `mostrarPokemon`, `filtroPokemon`...).
- How to debug with the browser dev tools (Console, Network and Elements).
- How to check color contrast so text stays readable.

## Run it locally

1. Clone the repository:

   ```bash
   git clone https://github.com/KrommoLT/pokedex-api.git
   ```

2. Open the project folder.
3. Open `index.html` in your browser (or use the Live Server extension in VS Code).

You need an internet connection to load the data and images.

## Credits

- Data: [PokéAPI](https://pokeapi.co/).
- Images: [PokeAPI/sprites](https://github.com/PokeAPI/sprites) repository.
- Design inspiration: the "App Pokemon" community file on Figma.
- Pokémon is a trademark of Nintendo, Game Freak and Creatures Inc. This is a learning project with no commercial purpose.
