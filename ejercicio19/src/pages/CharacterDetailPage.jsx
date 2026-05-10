import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getCharacterById } from "../services/api";
import Loader from "../components/Loader";

const CharacterDetailPage = () => {
  const { id } = useParams();

  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadCharacter = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getCharacterById(id);
        setCharacter(data);
      } catch (err) {
        setError("No se pudo cargar el personaje.");
      } finally {
        setLoading(false);
      }
    };

    loadCharacter();
  }, [id]);

  if (loading) return <Loader />;
  if (error) return <h2 style={{ color: "red" }}>{error}</h2>;
  if (!character) return null;

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/personajes">⬅ Volver</Link>

      <h1>{character.name}</h1>
      <img src={character.image} alt={character.name} />

      <p><b>Status:</b> {character.status}</p>
      <p><b>Species:</b> {character.species}</p>
      <p><b>Gender:</b> {character.gender}</p>
      <p><b>Origin:</b> {character.origin.name}</p>
      <p><b>Location:</b> {character.location.name}</p>
    </div>
  );
};

export default CharacterDetailPage;