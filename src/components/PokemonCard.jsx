import {
  TarjetaPokemon,
  NombrePokemon,
  ImagenPokemon,
  ListaPoderes,
  Poder,
} from "../styles/PokemonCard.Styles.js";

const handleClick = (pokemon) => {
  alert(`Has seleccionado a ${pokemon.pokemonName}`)
}

const handleMouseEnter = (e) => {
  e.currentTarget.style.backgroundColor = "#b4b4b4ff"
}

const handleMouseLeave = (e) => {
  e.currentTarget.style.backgroundColor = "#FFCB05"
}

export default function PokemonCard(pokemon) {
  return (
    <TarjetaPokemon onClick={() => handleClick(pokemon)} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <NombrePokemon>{pokemon.pokemonName}</NombrePokemon>
      <ImagenPokemon src={pokemon.avatar} alt={pokemon.pokemonName} />
      <ListaPoderes> Poderes:
        {pokemon?.power?.one && <Poder>{pokemon.power.one}</Poder>}
        {pokemon?.power?.three && <Poder>{pokemon.power.two}</Poder>}
        {pokemon?.power?.four && <Poder>{pokemon.power.four}</Poder>}
      </ListaPoderes>
    </TarjetaPokemon>
  );
}
