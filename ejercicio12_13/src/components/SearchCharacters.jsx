import { useState } from "react";

import {
  searchCharacters
} from "../services/api";

import styles
from "./SearchCharacters.module.css";

const SearchCharacters = () => {

  const [text, setText] =
    useState("");

  const [characters, setCharacters] =
    useState([]);

  const [error, setError] =
    useState("");

  // Buscar personajes
  const handleSearch = async () => {

    if (text.trim() === "") return;

    try {

      setError("");

      const data =
        await searchCharacters(text);

      setCharacters(data.results);

    } catch (error) {

      setCharacters([]);

      setError(
        "No se encontraron personajes 😢"
      );

      console.error(error);
    }
  };

  return (

    <div className={styles.container}>

      <h1 className={styles.title}>
        🚀 Buscar Personajes
      </h1>

      {/* BUSCADOR */}
      <div className={styles.searchBox}>

        <input
          type="text"
          placeholder="Buscar personaje..."
          value={text}
          onChange={(e) =>
            setText(e.target.value)
          }
          className={styles.input}
        />

        <button
          onClick={handleSearch}
          className={styles.button}
        >
          Buscar
        </button>

      </div>

      {/* ERROR */}
      {error && (

        <p className={styles.error}>
          {error}
        </p>

      )}

      {/* RESULTADOS */}
      <div className={styles.grid}>

        {characters.map((character) => (

          <div
            key={character.id}
            className={styles.characterCard}
          >

            <img
              src={character.image}
              alt={character.name}
              className={styles.image}
            />

            <h2 className={styles.name}>
              {character.name}
            </h2>

          </div>

        ))}

      </div>

    </div>
  );
};

export default SearchCharacters;