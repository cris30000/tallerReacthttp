// src/services/api.js

import axios from "axios";

const BASE_URL = "https://www.thecocktaildb.com/api/json/v1/1";


// Buscar cóctel
export const searchCocktail = async (name) => {

  try {

    const response = await axios.get(
      `${BASE_URL}/search.php?s=${name}`
    );

    return response.data;

  } catch (error) {

    console.error("Error buscando cóctel:", error);
    throw error;
  }
};