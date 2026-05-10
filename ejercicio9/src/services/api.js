// src/services/api.js

import axios from "axios";

const BASE_URL =
  "https://www.thecocktaildb.com/api/json/v1/1";


// Obtener cóctel aleatorio
export const getRandomCocktail =
  async () => {

    try {

      const response = await axios.get(
        `${BASE_URL}/random.php`
      );

      return response.data;

    } catch (error) {

      console.error(error);

      throw error;
    }
  };