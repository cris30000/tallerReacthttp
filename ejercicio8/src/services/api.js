// src/services/api.js

import axios from "axios";

const BASE_URL =
  "https://www.thecocktaildb.com/api/json/v1/1";


// Buscar cócteles por ingrediente
export const getCocktailsByIngredient =
  async (ingredient) => {

    try {

      const response = await axios.get(
        `${BASE_URL}/filter.php?i=${ingredient}`
      );

      return response.data;

    } catch (error) {

      console.error(error);

      throw error;
    }
  };