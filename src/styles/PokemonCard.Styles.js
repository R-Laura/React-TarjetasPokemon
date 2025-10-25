import styled from "styled-components";

export const TarjetaPokemon = styled.div`
  background-color: #ffcb05;
  border-radius: 16px;
  padding: 20px 100px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
  color: #333;
  cursor: pointer;
  text-align: center;
  transition: transform 0.2s ease, background-color 0.3s ease;
`;

export const NombrePokemon = styled.h2`
  margin: 0 0 12px 0;
  font-size: 1.5rem;
  color: #3d7dca;
`;

export const ImagenPokemon = styled.img`
  width: 140px;
  height: auto;
  margin-bottom: 15px;
`;

export const ListaPoderes = styled.ul`
  list-style: none;
  font-size: 1.2rem;
  padding: 0;
  margin: 0;
`;

export const Poder = styled.li`
  font-size: 1.2rem;
  margin: 4px 0;
  font-weight: 600;
  color: #666;
`;
