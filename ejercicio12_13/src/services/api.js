// src/services/api.js

import axios from "axios";

const BASE_URL =
  "https://rickandmortyapi.com/api";



  // Buscar personajes
export const searchCharacters =
  async (name) => {

    try {

      const response = await axios.get(
        `${BASE_URL}/character/?name=${name}`
      );

      return response.data;

    } catch (error) {

      console.error(error);

      throw error;
    }
  };
  
// Obtener personajes
export const getCharacters =
  async () => {

    try {

      const response = await axios.get(
        `${BASE_URL}/character`
      );

      return response.data;

    } catch (error) {

      console.error(error);

      throw error;
    }
  };