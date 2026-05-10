// src/components/JokeCard.jsx
// EJERCICIO1: Mostrar un chiste aleatotrio de api

import { useEffect, useState } from "react";
import { getRandomJoke } from "../services/api";

import styles from "./JokeCard.module.css";

const JokeCard = () => {
  const [joke, setJoke] = useState("");

  const fetchJoke = async () => {
    try {
      const data = await getRandomJoke();
      setJoke(data.value);
    } catch (error) {
      setJoke("Error cargando chiste");
    }
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>✨✨ Chiste de Chuck Norris ✨✨</h1>

        <p className={styles.joke}>{joke}</p>

        <button className={styles.button} onClick={fetchJoke}>
          Otro chiste
        </button>
      </div>
    </div>
  );
};

export default JokeCard;