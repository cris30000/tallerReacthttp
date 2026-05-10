import axios from "axios";

const API = "https://rickandmortyapi.com/api";

// PERSONAJES
export const getCharacters = async (page = 1, name = "") => {
  const res = await axios.get(`${API}/character`, {
    params: { page, name },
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

// UBICACIONES
export const getLocations = async (page = 1) => {
  const res = await axios.get(`${API}/location`, {
    params: { page },
  });
  return res.data;
};

// COUNTS (lo que pide el ejercicio)
export const getCounts = async () => {
  const [charactersRes, episodesRes, locationsRes] = await Promise.all([
    axios.get(`${API}/character`),
    axios.get(`${API}/episode`),
    axios.get(`${API}/location`),
  ]);

  return {
    characters: charactersRes.data.info.count,
    episodes: episodesRes.data.info.count,
    locations: locationsRes.data.info.count,
  };
};
// ya existentes... agregando caracyeres de ejercicio 20

export const getCharactersCount = async () => {
  const res = await axios.get(`${API}/character`);
  return res.data.info.count;
};
// agregando filtros
export const getFilteredCharacters = async (
  page = 1,
  status = "",
  gender = ""
) => {
  const res = await axios.get(`${API}/character`, {
    params: {
      page,
      status,
      gender,
    },
  });

  return res.data;
};