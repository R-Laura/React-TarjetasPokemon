import { createGlobalStyle } from "styled-components";
import PokemonCard from "./components/PokemonCard";
import { Pokemon } from "./data/Pokemon.js";
import {
  TituloPrincipal,
  SubtituloSeccion,
  GridPokemon,
  Logo,
  ContenedorTitulo,
  ContenedorGeneral,
} from "./styles/App.Styles.js";

const GlobalStyle = createGlobalStyle`
  html, body {
    margin: 0;
    padding: 0;
    background-color: #f9efc4ff;
  }
`;

function App() {
  return (
    <>
      <GlobalStyle />
      <ContenedorGeneral>
        <ContenedorTitulo>
          <Logo
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/International_Pok%C3%A9mon_logo.svg/2560px-International_Pok%C3%A9mon_logo.svg.png"
            alt="pokemon"
          />
          <TituloPrincipal>CARDS</TituloPrincipal>
        </ContenedorTitulo>
        <section>
          <SubtituloSeccion>Pokemon de fuego 🔥</SubtituloSeccion>
          <GridPokemon>
            {Pokemon.fire.map((pokemon) => (
              <PokemonCard key={pokemon.id} {...pokemon} />
            ))}
          </GridPokemon>
        </section>
        <section>
          <SubtituloSeccion>Pokemon de agua 🌊</SubtituloSeccion>
          <GridPokemon>
            {Pokemon.water.map((pokemon) => (
              <PokemonCard key={pokemon.id} {...pokemon} />
            ))}
          </GridPokemon>
        </section>
        <SubtituloSeccion>Pokemon de roca 🗿</SubtituloSeccion>
        <GridPokemon>
          {Pokemon.rock.map((pokemon) => (
            <PokemonCard key={pokemon.id} {...pokemon} />
          ))}
        </GridPokemon>
      </ContenedorGeneral>
    </>
  );
}

export default App;
