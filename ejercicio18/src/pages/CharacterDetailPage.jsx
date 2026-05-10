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
  if (error) return <h2>{error}</h2>;
  if (!character) return null;

  return (
    <div>
      <Link to="/personajes">⬅ Volver</Link>
      <h1>{character.name}</h1>
      <img src={character.image} alt={character.name} />
      <p>Status: {character.status}</p>
      <p>Species: {character.species}</p>
      <p>Origin: {character.origin.name}</p>
      <p>Location: {character.location.name}</p>
    </div>
  );
};

export default CharacterDetailPage;