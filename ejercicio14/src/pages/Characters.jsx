// src/pages/Characters.jsx

import { useEffect, useState }
from "react";

import { Link }
from "react-router-dom";

import {
  getCharacters,
} from "../services/api";

import styles
from "./Characters.module.css";

const Characters = () => {

  const [characters, setCharacters] =
    useState([]);

  // Obtener personajes
  const fetchCharacters = async () => {

    try {

      const data =
        await getCharacters();

      setCharacters(data.results);

    } catch (error) {

      console.error(error);
    }
  };

  useEffect(() => {

    fetchCharacters();

  }, []);

  return (

    <div className={styles.container}>

      <h1 className={styles.title}>
        🚀 Rick and Morty
      </h1>

      <div className={styles.grid}>

        {characters.map((character) => (

          <Link
            key={character.id}

            to={`/personaje/${character.id}`}

            className={styles.link}
          >

            <div className={styles.card}>

              <img
                src={character.image}
                alt={character.name}
                className={styles.image}
              />

              <h2 className={styles.name}>
                {character.name}
              </h2>

            </div>

          </Link>

        ))}

      </div>

    </div>
  );
};

export default Characters;