import { useEffect, useState } from "react";
import { getCharacters } from "./services/api";
import Filters from "./components/Filters";
import CharacterList from "./components/CharacterList";

function App() {
  const [characters, setCharacters] = useState([]);
  const [status, setStatus] = useState("");
  const [gender, setGender] = useState("");
  const [error, setError] = useState("");

  const loadCharacters = async () => {
    try {
      setError("");
      const data = await getCharacters(status, gender);
      setCharacters(data.results);
    } catch (err) {
      setCharacters([]);
      setError("No characters found with these filters.");
    }
  };

  useEffect(() => {
    loadCharacters();
  }, [status, gender]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Rick and Morty Filters</h1>

      <Filters
        status={status}
        gender={gender}
        setStatus={setStatus}
        setGender={setGender}
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <CharacterList characters={characters} />
    </div>
  );
}

export default App;