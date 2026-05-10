// src/services/api.js

import axios from "axios";

const BASE_URL =
  "https://www.thecocktaildb.com/api/json/v1/1";


// Obtener cócteles
export const getCocktails = async () => {

  const response = await axios.get(
    `${BASE_URL}/filter.php?c=Cocktail`
  );

  return response.data;
};


// Obtener detalles
export const getCocktailDetails =
  async (id) => {

    const response = await axios.get(
      `${BASE_URL}/lookup.php?i=${id}`
    );

    return response.data;
  };