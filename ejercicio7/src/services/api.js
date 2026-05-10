// src/services/api.js

import axios from "axios";

const BASE_URL =
  "https://www.thecocktaildb.com/api/json/v1/1";


// Obtener categorías
export const getCategories = async () => {

  const response = await axios.get(
    `${BASE_URL}/list.php?c=list`
  );

  return response.data;
};


// Obtener cócteles por categoría
export const getCocktailsByCategory = async (
  category
) => {

  const response = await axios.get(
    `${BASE_URL}/filter.php?c=${category}`
  );

  return response.data;
};


// Obtener detalles por ID
export const getCocktailDetails = async (id) => {

  const response = await axios.get(
    `${BASE_URL}/lookup.php?i=${id}`
  );

  return response.data;
};