import { useEffect, useState } from "react";
import { getEpisodes } from "../services/api";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import styles from "../styles/EpisodesPage.module.css";

const EpisodesPage = () => {
  const [episodes, setEpisodes] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadEpisodes = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getEpisodes(page);
      setEpisodes(data.results);
      setTotalPages(data.info.pages);
    } catch (err) {
      setEpisodes([]);
      setTotalPages(1);

      if (err.response?.status === 404) {
        setError("No se encontraron episodios.");
      } else {
        setError("Error cargando episodios.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEpisodes();
  }, [page]);

  return (
    <div className={styles.container}>
      <h1>Lista de Episodios</h1>

      {loading && <Loader />}
      {error && <p className={styles.error}>{error}</p>}

      {!loading && !error && (
        <>
          <div className={styles.list}>
            {episodes.map((ep) => (
              <Link key={ep.id} to={`/episodios/${ep.id}`} className={styles.card}>
                <h3>{ep.name}</h3>
                <p>{ep.episode}</p>
              </Link>
            ))}
          </div>

          <div className={styles.pagination}>
            <button disabled={page === 1} onClick={() => setPage(page - 1)}>
              ⬅ Anterior
            </button>

            <span>
              Página {page} de {totalPages}
            </span>

            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
            >
              Siguiente ➡
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default EpisodesPage;