// src/services/api.js

import axios from "axios";

const BASE_URL =
  "https://rickandmortyapi.com/api";


// Obtener personajes
export const getCharacters =
  async () => {

    const response = await axios.get(
      `${BASE_URL}/character`
    );

    return response.data;
  };


// Obtener personaje por ID
export const getCharacterById =
  async (id) => {

    const response = await axios.get(
      `${BASE_URL}/character/${id}`
    );

    return response.data;
  };