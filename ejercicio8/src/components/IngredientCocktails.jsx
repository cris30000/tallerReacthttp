// src/components/IngredientCocktails.jsx

import { useState } from "react";

import {
  getCocktailsByIngredient,
} from "../services/api";

import styles from "./IngredientCocktails.module.css";

const IngredientCocktails = () => {

  const [ingredient, setIngredient] =
    useState("");

  const [cocktails, setCocktails] =
    useState([]);

  // Buscar cócteles
  const handleSearch = async () => {

    if (ingredient.trim() === "") return;

    try {

      const data =
        await getCocktailsByIngredient(
          ingredient
        );

      setCocktails(data.drinks || []);

    } catch (error) {

      console.error(error);
    }
  };

  return (

    <div className={styles.container}>

      <div className={styles.card}>

        <h1 className={styles.title}>
          🍸 Buscar por Ingrediente
        </h1>

        {/* BUSCADOR */}
        <div className={styles.searchBox}>

          <input
            type="text"
            placeholder="Ej: Gin"
            value={ingredient}
            onChange={(e) =>
              setIngredient(e.target.value)
            }

            onKeyDown={(e) => {

              if (e.key === "Enter") {

                handleSearch();
              }
            }}

            className={styles.input}
          />

          <button
            onClick={handleSearch}
            className={styles.button}
          >
            Buscar
          </button>

        </div>

        {/* RESULTADOS */}
        <div className={styles.results}>

          {cocktails.map((cocktail) => (

            <div
              key={cocktail.idDrink}
              className={styles.cocktailCard}
            >

              <img
                src={cocktail.strDrinkThumb}
                alt={cocktail.strDrink}
                className={styles.image}
              />

              <h3 className={styles.name}>
                🍹 {cocktail.strDrink}
              </h3>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
};

export default IngredientCocktails;