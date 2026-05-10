import { useState } from "react";
import Loader from "../components/Loader";
import { getCharactersCount, getCharacterById } from "../services/api";
import styles from "../styles/RandomCharacterPage.module.css";

const RandomCharacterPage = () => {
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getRandomCharacter = async () => {
    try {
      setLoading(true);
      setError("");

      const count = await getCharactersCount();

      const randomId = Math.floor(Math.random() * count) + 1;

      const data = await getCharacterById(randomId);

      setCharacter(data);
    } catch (err) {
      setError("Error cargando personaje aleatorio.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <h1>Personaje Aleatorio</h1>

      <button className={styles.button} onClick={getRandomCharacter}>
        🎲 Generar personaje
      </button>

      {loading && <Loader />}
      {error && <p className={styles.error}>{error}</p>}

      {character && !loading && (
        <div className={styles.card}>
          <img src={character.image} alt={character.name} />
          <h2>{character.name}</h2>

          <p><b>Status:</b> {character.status}</p>
          <p><b>Species:</b> {character.species}</p>
          <p><b>Gender:</b> {character.gender}</p>
          <p><b>Origin:</b> {character.origin.name}</p>
          <p><b>Location:</b> {character.location.name}</p>
        </div>
      )}
    </div>
  );
};

export default RandomCharacterPage;