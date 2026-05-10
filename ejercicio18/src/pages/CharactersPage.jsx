import { useEffect, useState } from "react";
import { getCharacters } from "../services/api";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import SearchBar from "../components/SearchBar";
import styles from "../styles/CharactersPage.module.css";

const CharactersPage = () => {
  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadCharacters = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getCharacters(page, search);

      setCharacters(data.results);
      setTotalPages(data.info.pages);
    } catch (err) {
      setCharacters([]);
      setTotalPages(1);

      if (err.response?.status === 404) {
        setError("No se encontraron personajes.");
      } else {
        setError("Error cargando personajes.");
      }
    } finally {
      setLoading(false);
    }
  };

  // 🔥 importante: si buscas algo nuevo vuelve a página 1
  useEffect(() => {
    setPage(1);
  }, [search]);

  // 🔥 cuando cambia page o search vuelve a consultar
  useEffect(() => {
    loadCharacters();
  }, [page, search]);

  return (
    <div className={styles.container}>
      <h1>Lista de Personajes</h1>

      <SearchBar search={search} setSearch={setSearch} />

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

export default CharactersPage;