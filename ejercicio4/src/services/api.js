// src/services/api.js

import axios from "axios";

const BASE_URL = "https://api.chucknorris.io/jokes";

export const searchJokes = async (text) => {

  try {

    const response = await axios.get(
      `${BASE_URL}/search?query=${text}`
    );

    return response.data;

  } catch (error) {

    console.error(error);
    throw error;
  }
};