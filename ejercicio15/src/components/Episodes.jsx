// src/components/Episodes.jsx

import { useEffect, useState }
from "react";

import {
  getEpisodes,
  getCharacterByUrl,
} from "../services/api";

import styles
from "./Episodes.module.css";

const Episodes = () => {

  const [episodes, setEpisodes] =
    useState([]);

  const [characters, setCharacters] =
    useState([]);

  const [selectedEpisode, setSelectedEpisode]
    = useState(null);

  // Obtener episodios
  const fetchEpisodes = async () => {

    try {

      const data =
        await getEpisodes();

      setEpisodes(data.results);

    } catch (error) {

      console.error(error);
    }
  };

  // Obtener personajes del episodio
  const fetchCharacters = async (episode) => {

    try {

      setSelectedEpisode(episode);

      // characters = array de URLs
      const requests =
        episode.characters.map((url) =>
          getCharacterByUrl(url)
        );

      const results =
        await Promise.all(requests);

      setCharacters(results);

    } catch (error) {

      console.error(error);
    }
  };

  useEffect(() => {

    fetchEpisodes();

  }, []);

  return (

    <div className={styles.container}>

      <h1 className={styles.title}>
        🎬 Episodios
      </h1>

      {/* LISTA EPISODIOS */}
      <div className={styles.grid}>

        {episodes.map((ep) => (

          <div
            key={ep.id}
            className={styles.card}
            onClick={() =>
              fetchCharacters(ep)
            }
          >

            <h3>{ep.name}</h3>

            <p>{ep.episode}</p>

          </div>

        ))}

      </div>

      {/* PERSONAJES DEL EPISODIO */}
      {selectedEpisode && (

        <div className={styles.section}>

          <h2>
            👥 Personajes en{" "}
            {selectedEpisode.episode}
          </h2>

          <div className={styles.characters}>

            {characters.map((char) => (

              <div
                key={char.id}
                className={styles.characterCard}
              >

                <img
                  src={char.image}
                  alt={char.name}
                  className={styles.image}
                />

                <p>{char.name}</p>

              </div>

            ))}

          </div>

        </div>

      )}

    </div>
  );
};

export default Episodes;