import styled from "styled-components";

export const ContenedorGeneral = styled.div`
  background-color: #f9efc4ff;
  margin: 0;
  padding: 0;
  font-family: "Dangrek", sans-serif;
`;

export const ContenedorTitulo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Logo = styled.img`
  padding-top: 1rem;
  width: 22rem;
`;

export const TituloPrincipal = styled.h1`
  color: #003a70;
  font-family: "Dangrek", sans-serif;
  font-size: 2.5rem;
  margin-top: -30px;
  font-weight: 900;
  text-transform: uppercase;
  text-align: center;
`;

export const SubtituloSeccion = styled.h2`
  color: #3d7dca;
  font-family: "Dangrek", sans-serif;
  font-size: 1.8rem;
  font-weight: 900;
  text-transform: uppercase;
  margin-top: 0px;
  margin-bottom: 15px;
  text-align: center;
`;

export const GridPokemon = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  margin-bottom: 80px;
  padding: 0 20px;
`;
