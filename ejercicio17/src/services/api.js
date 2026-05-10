import axios from "axios";

const API_URL = "https://rickandmortyapi.com/api/character";

export const getCharacters = async () => {
  const response = await axios.get(API_URL);
  return response.data; // { info, results }
};