// src/components/SearchJokes.jsx
// 3. Buscar un chiste por texto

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
          🔍 Buscar chistes de Chuck Norris
        </h1>

        <div className={styles.searchBox}>

          <input
            type="text"
            placeholder="Buscar chiste..."
            className={styles.input}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <button
            className={styles.button}
            onClick={handleSearch}
          >
            Buscar
          </button>

        </div>

        <div className={styles.results}>

          {jokes.map((joke) => (
            <div
              key={joke.id}
              className={styles.jokeCard}
            >
              <p className={styles.jokeText}>
                😂 {joke.value}
              </p>
            </div>
          ))}

        </div>

      </div>

    </div>
  );
};

export default SearchJokes;