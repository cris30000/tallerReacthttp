// src/services/api.js

import axios from "axios";

const BASE_URL = "https://api.chucknorris.io/jokes";


// Buscar chistes
export const searchJokes = async (text) => {
  try {

    const response = await axios.get(
      `${BASE_URL}/search?query=${text}`
    );

    return response.data;

  } catch (error) {

    console.error("Error buscando chistes:", error);
    throw error;
  }
};