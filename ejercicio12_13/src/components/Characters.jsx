//Ejercicio 12 y 13 buscar y ver todos


import {
  useEffect,
  useState
} from "react";

import {
  getCharacters
} from "../services/api";

import styles
from "./Characters.module.css";

const Characters = () => {

  const [characters, setCharacters] =
    useState([]);

  useEffect(() => {

    fetchCharacters();

  }, []);

  const fetchCharacters = async () => {

    try {

      const data =
        await getCharacters();

      setCharacters(data.results);

    } catch (error) {

      console.error(error);
    }
  };

  return (

    <div className={styles.container}>

      <h1 className={styles.title}>
        🌎 Todos los personajes
      </h1>

      <div className={styles.grid}>

        {characters.map((character) => (

          <div
            key={character.id}
            className={styles.card}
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

export default Characters;