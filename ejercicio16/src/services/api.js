import axios from "axios";

const API_URL = "https://rickandmortyapi.com/api/character";

export const getCharacters = async (status, gender) => {
  const response = await axios.get(API_URL, {
    params: {
      status,
      gender,
    },
  });

  return response.data;
};