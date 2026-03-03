import { useState } from "react";

export default function Pokemon() {

  const [numero, setNumero] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [erro, setErro] = useState("");

  function buscarPokemon() {

    fetch("https://pokeapi.co/api/v2/pokemon/" + numero)
      .then(function(response) {
        return response.json();
      })
      .then(function(dados) {
        setErro("");
        setPokemon(dados);
      })
      .catch(function() {
        setErro("Pokémon não encontrado!");
        setPokemon(null);
      });
  }

  return (
    <div className="container">
      <h1>Pokédex</h1>

      <input
        type="number"
        value={numero}
        onChange={(e) => setNumero(e.target.value)}
        placeholder="Digite o número"
      />

      <button onClick={buscarPokemon}>Buscar</button>

      {erro && <p style={{color:"red"}}>{erro}</p>}

      {pokemon && (
        <div>
          <h2>{pokemon.name}</h2>

          <img
            src={
              pokemon.sprites?.versions?.["generation-v"]?.["black-white"]?.animated?.front_default
            }
            width="150"
          />

          <p>
            <strong>Ataque 1:</strong> {pokemon.moves[0]?.move.name}
          </p>

          <p>
            <strong>Ataque 2:</strong> {pokemon.moves[1]?.move.name}
          </p>
        </div>
      )}

    </div>
  );
}