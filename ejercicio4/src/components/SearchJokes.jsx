// src/components/SearchJokes.jsx

import { useState } from "react";

import { searchJokes } from "../services/api";

import styles from "./SearchJokes.module.css";

const SearchJokes = () => {

  const [text, setText] = useState("");
  const [jokes, setJokes] = useState([]);

  // Buscar chistes
  const handleSearch = async () => {

    if (text.trim() === "") return;

    try {

      const data = await searchJokes(text);

      setJokes(data.result);

    } catch (error) {

      console.error(error);
    }
  };

  return (

    <div className={styles.container}>

      <div className={styles.card}>

        <h1 className={styles.title}>
          🔍 Buscar chistes con Imagen
        </h1>

        <div className={styles.searchBox}>

          <input
            type="text"
            placeholder="Buscar..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className={styles.input}
            onKeyDown={(e) => {
  if (e.key === "Enter") {
    handleSearch();
  }
}}
          />

          <button
            onClick={handleSearch}
            className={styles.button}
          >
            Buscar
          </button>

        </div>

        <div className={styles.results}>
            {jokes.length === 0 && (
  <p>No hay resultados 🚀</p>
)}

          {jokes.map((joke) => (

            <div
              key={joke.id}
              className={styles.jokeCard}
            >

              {/* Imagen */}
              <img
                src={joke.icon_url}
                alt="Chuck Norris"
                className={styles.image}
              />

              {/* Texto */}
              <p className={styles.jokeText}>
                {joke.value}
              </p>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
};

export default SearchJokes;