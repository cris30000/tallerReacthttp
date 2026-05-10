// src/components/AlcoholicCocktails.jsx

import { useState } from "react";

import {
  getCocktailsByType,
} from "../services/api";

import styles from "./AlcoholicCocktails.module.css";

const AlcoholicCocktails = () => {

  const [type, setType] =
    useState("");

  const [cocktails, setCocktails] =
    useState([]);

  // Obtener cócteles
  const fetchCocktails = async (
    cocktailType
  ) => {

    try {

      const data =
        await getCocktailsByType(
          cocktailType
        );

      setCocktails(data.drinks || []);

    } catch (error) {

      console.error(error);
    }
  };

  // Cambio del select
  const handleChange = async (e) => {

    const selectedType =
      e.target.value;

    setType(selectedType);

    fetchCocktails(selectedType);
  };

  return (

    <div className={styles.container}>

      <div className={styles.card}>

        <h1 className={styles.title}>
          🍹 Cócteles por Tipo
        </h1>

        {/* SELECT */}
        <select
          value={type}
          onChange={handleChange}
          className={styles.select}
        >

          <option value="">
            Selecciona un tipo
          </option>

          <option value="Alcoholic">
            Alcoholic
          </option>

          <option value="Non_Alcoholic">
            Non Alcoholic
          </option>

          <option value="Optional_alcohol">
            Optional Alcohol
          </option>

        </select>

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
                🍸 {cocktail.strDrink}
              </h3>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
};

export default AlcoholicCocktails;