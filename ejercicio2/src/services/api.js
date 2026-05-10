// src/services/api.js

import axios from "axios";

const BASE_URL = "https://api.chucknorris.io/jokes";


// Obtener categorías
export const getCategories = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/categories`);
    return response.data;
  } catch (error) {
    console.error("Error obteniendo categorías:", error);
    throw error;
  }
};


// Obtener chiste por categoría
export const getJokeByCategory = async (category) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/random?category=${category}`
    );

    return response.data;
  } catch (error) {
    console.error("Error obteniendo chiste:", error);
    throw error;
  }
};