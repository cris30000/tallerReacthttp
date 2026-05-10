// src/components/RandomCocktail.jsx

import { useState } from "react";

import {
  getRandomCocktail,
} from "../services/api";

import styles from "./RandomCocktail.module.css";

const RandomCocktail = () => {

  const [drink, setDrink] =
    useState(null);

  // Obtener cóctel aleatorio
  const handleRandom = async () => {

    try {

      const data =
        await getRandomCocktail();

      setDrink(data.drinks[0]);

    } catch (error) {

      console.error(error);
    }
  };

  return (

    <div className={styles.container}>

      <div className={styles.card}>

        <h1 className={styles.title}>
          🍹 Cóctel Sorpresa
        </h1>

        {/* BOTÓN */}
        <button
          onClick={handleRandom}
          className={styles.button}
        >
          🎲 Sorpresa
        </button>

        {/* RESULTADO */}
        {drink && (

          <div className={styles.drinkCard}>

            <img
              src={drink.strDrinkThumb}
              alt={drink.strDrink}
              className={styles.image}
            />

            <h2 className={styles.name}>
              🍸 {drink.strDrink}
            </h2>

            <p className={styles.category}>
              <strong>Categoría:</strong>{" "}
              {drink.strCategory}
            </p>

            <p className={styles.instructions}>
              {drink.strInstructions}
            </p>

          </div>

        )}

      </div>

    </div>
  );
};

export default RandomCocktail;