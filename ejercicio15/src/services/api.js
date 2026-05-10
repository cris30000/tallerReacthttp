import axios from "axios";

const BASE_URL =
  "https://rickandmortyapi.com/api";


// Obtener episodios
export const getEpisodes =
  async () => {

    const response = await axios.get(
      `${BASE_URL}/episode`
    );

    return response.data;
  };


// Obtener personaje por URL (IMPORTANTE)
export const getCharacterByUrl =
  async (url) => {

    const response = await axios.get(url);

    return response.data;
  };