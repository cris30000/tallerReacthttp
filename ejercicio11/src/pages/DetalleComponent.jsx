// src/pages/DetalleComponent.jsx

import { useEffect, useState } from "react";

import { useParams, Link }
from "react-router-dom";

import {
  getCocktailDetails,
} from "../services/api";

import styles
from "./DetalleComponent.module.css";

const DetalleComponent = () => {

  // Capturar ID desde URL
  const { id } = useParams();

  const [drink, setDrink] =
    useState(null);

  // Obtener detalles
  const fetchDetails = async () => {

    try {

      const data =
        await getCocktailDetails(id);

      setDrink(data.drinks[0]);

    } catch (error) {

      console.error(error);
    }
  };

  useEffect(() => {

    fetchDetails();

  }, [id]);

  // Ingredientes dinámicos
  const getIngredients = (drink) => {

    const ingredients = [];

    for (let i = 1; i <= 15; i++) {

      const ingredient =
        drink[`strIngredient${i}`];

      if (ingredient) {

        ingredients.push(ingredient);
      }
    }

    return ingredients;
  };

  if (!drink) {

    return <h2>Cargando...</h2>;
  }

  return (

    <div className={styles.container}>

      <div className={styles.card}>

        <Link
          to="/"
          className={styles.back}
        >
          ⬅ Volver
        </Link>

        <h1 className={styles.title}>
          🍹 {drink.strDrink}
        </h1>

        <img
          src={drink.strDrinkThumb}
          alt={drink.strDrink}
          className={styles.image}
        />

        <p>
          <strong>Categoría:</strong>{" "}
          {drink.strCategory}
        </p>

        <p>
          <strong>Tipo:</strong>{" "}
          {drink.strAlcoholic}
        </p>

        <p className={styles.instructions}>
          {drink.strInstructions}
        </p>

        <h3>
          🧾 Ingredientes
        </h3>

        <ul>

          {getIngredients(drink).map(
            (ingredient, index) => (

              <li key={index}>
                {ingredient}
              </li>

            )
          )}

        </ul>

      </div>

    </div>
  );
};

export default DetalleComponent;