import { useState, useEffect } from "react";
import PokemonCard from "./components/PokemonCard.jsx";

function App() {
  const [pokemonData, setPokemonData] = useState([]);
  const BASE_URL = "https://pokeapi.co/api/v2/pokemon/";

  const fetchPokemon = async (id) => {
    try {
      const response = await fetch(`${BASE_URL}${id}`);
      const data = await response.json();

      setPokemonData((prevpokemonData) => [...prevpokemonData, data]);

    } catch (error) {
      console.error("Error fetching Pokémon data:", error);
    }
  };

  const fetchAllPokemons = () => 
  {
    for (let i = 1; i <= 19;i++) {
      fetchPokemon(i);
    }
  };

  useEffect(() => {
    fetchAllPokemons();
  }, []);

  return (
    <>
      <h1 className="text-4xl font-semibold text-center my-6"> PokeDex Demo</h1>
      <div className="px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {pokemonData.map((pokemon, index) => (
            <PokemonCard key={index} pokemonData={pokemon} />
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
