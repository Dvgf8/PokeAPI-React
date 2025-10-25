import React from "react";

export default function PokemonCard({ pokemonData }) {
    if (!pokemonData){
        return <p>Loading...</p>;
    }
    return (
    <div className="bg-white">
      <img src={pokemonData.sprites.front_default}      
      alt="pokemonimage" 
      className="w-full h-48 object-cover" />
        <div>
            <h2 className="text-xl font-semibold capitalize">
                {pokemonData.name}
            </h2>
            <p >{pokemonData.id}</p>
        </div>
    </div>
  );
}
