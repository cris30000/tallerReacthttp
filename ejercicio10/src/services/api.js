// src/services/api.js

import axios from "axios";

const BASE_URL =
  "https://www.thecocktaildb.com/api/json/v1/1";


// Obtener cócteles por tipo
export const getCocktailsByType =
  async (type) => {

    try {

      const response = await axios.get(
        `${BASE_URL}/filter.php?a=${type}`
      );

      return response.data;

    } catch (error) {

      console.error(error);

      throw error;
    }
  };