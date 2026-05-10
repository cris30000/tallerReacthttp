import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { getEpisodeById } from "../services/api";
import Loader from "../components/Loader";
import styles from "../styles/EpisodeDetailPage.module.css";

const EpisodeDetailPage = () => {
  const { id } = useParams();

  const [episode, setEpisode] = useState(null);
  const [characters, setCharacters] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadEpisode = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getEpisodeById(id);
        setEpisode(data);

        const charactersData = await Promise.all(
          data.characters.map((url) => axios.get(url))
        );

        setCharacters(charactersData.map((res) => res.data));
      } catch (err) {
        if (err.response?.status === 404) {
          setError("Episodio no encontrado.");
        } else {
          setError("Error cargando episodio.");
        }
      } finally {
        setLoading(false);
      }
    };

    loadEpisode();
  }, [id]);

  if (loading) return <Loader />;
  if (error) return <h2 style={{ color: "red" }}>{error}</h2>;
  if (!episode) return null;

  return (
    <div className={styles.container}>
      <Link to="/episodios">⬅ Volver</Link>

      <h1>{episode.name}</h1>
      <p><b>Código:</b> {episode.episode}</p>
      <p><b>Fecha:</b> {episode.air_date}</p>

      <h2>Personajes en este episodio:</h2>

      <div className={styles.grid}>
        {characters.map((char) => (
          <Link
            key={char.id}
            to={`/personajes/${char.id}`}
            className={styles.card}
          >
            <img src={char.image} alt={char.name} />
            <p>{char.name}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default EpisodeDetailPage;