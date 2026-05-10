import { useEffect, useState } from "react";
import { getCharacters } from "./services/api";
import CharacterTable from "./components/CharacterTable";
import Pagination from "./components/Pagination";

function App() {
  const [characters, setCharacters] = useState([]);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const loadCharacters = async () => {
    try {
      setError("");
      const data = await getCharacters(page);

      setCharacters(data.results);
      setTotalPages(data.info.pages);
    } catch (err) {
      setCharacters([]);
      setError("Error cargando personajes");
    }
  };

  useEffect(() => {
    loadCharacters();
  }, [page]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Tabla Rick and Morty con Paginación</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <CharacterTable characters={characters} />

      <Pagination page={page} totalPages={totalPages} setPage={setPage} />
    </div>
  );
}

export default App;