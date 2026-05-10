import axios from "axios";

const API = "https://rickandmortyapi.com/api";

// PERSONAJES
export const getCharacters = async (page = 1, name = "") => {
  const res = await axios.get(`${API}/character`, {
    params: {
      page,
      name,
    },
  });

  return res.data;
};

export const getCharacterById = async (id) => {
  const res = await axios.get(`${API}/character/${id}`);
  return res.data;
};

// EPISODIOS
export const getEpisodes = async (page = 1) => {
  const res = await axios.get(`${API}/episode`, {
    params: { page },
  });
  return res.data;
};

export const getEpisodeById = async (id) => {
  const res = await axios.get(`${API}/episode/${id}`);
  return res.data;
};