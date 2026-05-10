// src/components/Categories.jsx
// EJERCICIO 2:Obtener y mostrar todas las categorías disponibles.

import { useEffect, useState } from "react";

import {
  getCategories,
  getJokeByCategory,
} from "../services/api";

import styles from "./Categories.module.css";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [joke, setJoke] = useState("");

  // Obtener categorías
  const fetchCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (error) {
      console.error(error);
    }
  };

  // Obtener chiste por categoría
  const fetchJoke = async (category) => {
    try {
      const data = await getJokeByCategory(category);
      setJoke(data.value);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.card}>

        <h1 className={styles.title}>
          🐶 Categorías de Chuck Norris
        </h1>

        <div className={styles.categories}>
          {categories.map((category) => (
            <button
              key={category}
              className={styles.button}
              onClick={() => fetchJoke(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {joke && (
          <div className={styles.jokeBox}>
            <p className={styles.jokeText}>
              {joke}
            </p>
          </div>
        )}

      </div>
    </div>
  );
};

export default Categories;