import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getFilteredCharacters } from "../services/api";
import Loader from "../components/Loader";
import Filters from "../components/Filters";

import styles from "../styles/FilteredCharactersPage.module.css";

const FilteredCharactersPage = () => {
  const [characters, setCharacters] = useState([]);

  const [status, setStatus] = useState("");
  const [gender, setGender] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadCharacters = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getFilteredCharacters(page, status, gender);

      setCharacters(data.results);
      setTotalPages(data.info.pages);
    } catch (err) {
      setCharacters([]);
      setTotalPages(1);

      if (err.response?.status === 404) {
        setError("No se encontraron personajes con esos filtros.");
      } else {
        setError("Error cargando personajes.");
      }
    } finally {
      setLoading(false);
    }
  };

  // si cambian filtros reiniciar página
  useEffect(() => {
    setPage(1);
  }, [status, gender]);

  useEffect(() => {
    loadCharacters();
  }, [page, status, gender]);

  return (
    <div className={styles.container}>
      <h1>Personajes con Filtros</h1>

      <Filters
        status={status}
        gender={gender}
        setStatus={setStatus}
        setGender={setGender}
      />

      {loading && <Loader />}
      {error && <p className={styles.error}>{error}</p>}

      {!loading && !error && (
        <>
          <div className={styles.grid}>
            {characters.map((char) => (
              <Link
                key={char.id}
                to={`/personajes/${char.id}`}
                className={styles.card}
              >
                <img src={char.image} alt={char.name} />
                <h3>{char.name}</h3>
                <p>{char.status} - {char.gender}</p>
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

export default FilteredCharactersPage;