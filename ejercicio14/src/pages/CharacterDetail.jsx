// src/pages/CharacterDetail.jsx

import { useEffect, useState }
from "react";

import {
  useParams,
  Link,
} from "react-router-dom";

import {
  getCharacterById,
} from "../services/api";

import styles
from "./CharacterDetail.module.css";

const CharacterDetail = () => {

  // Obtener ID desde la URL
  const { id } = useParams();

  const [character, setCharacter] =
    useState(null);

  // Obtener detalle
  const fetchCharacter = async () => {

    try {

      const data =
        await getCharacterById(id);

      setCharacter(data);

    } catch (error) {

      console.error(error);
    }
  };

  useEffect(() => {

    fetchCharacter();

  }, [id]);

  // Mientras carga
  if (!character) {

    return <h2>Cargando...</h2>;
  }

  return (

    <div className={styles.container}>

      <div className={styles.card}>

        {/* VOLVER */}
        <Link
          to="/"
          className={styles.back}
        >
          ⬅ Volver
        </Link>

        {/* IMAGEN */}
        <img
          src={character.image}
          alt={character.name}
          className={styles.image}
        />

        {/* NOMBRE */}
        <h1 className={styles.name}>
          {character.name}
        </h1>

        {/* DETALLES */}
        <p>
          <strong>Estado:</strong>{" "}
          {character.status}
        </p>

        <p>
          <strong>Especie:</strong>{" "}
          {character.species}
        </p>

        <p>
          <strong>Género:</strong>{" "}
          {character.gender}
        </p>

        <p>
          <strong>Origen:</strong>{" "}
          {character.origin.name}
        </p>

        <p>
          <strong>Ubicación:</strong>{" "}
          {character.location.name}
        </p>

      </div>

    </div>
  );
};

export default CharacterDetail;