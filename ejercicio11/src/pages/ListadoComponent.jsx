// src/pages/ListadoComponent.jsx
//EJERCICIO 11. lISTADO DE COCKTELES

import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import { getCocktails }
from "../services/api";

import styles
from "./ListadoComponent.module.css";

const ListadoComponent = () => {

  const [cocktails, setCocktails] =
    useState([]);

  // Obtener cócteles
  const fetchCocktails = async () => {

    try {

      const data =
        await getCocktails();

      setCocktails(data.drinks);

    } catch (error) {

      console.error(error);
    }
  };

  useEffect(() => {

    fetchCocktails();

  }, []);

  return (

    <div className={styles.container}>

      <h1 className={styles.title}>
        🍹 Lista de Cócteles
      </h1>

      <div className={styles.results}>

        {cocktails.map((cocktail) => (

          <Link
            key={cocktail.idDrink}

            to={`/detalle/${cocktail.idDrink}`}

            className={styles.link}
          >

            <div className={styles.card}>

              <img
                src={cocktail.strDrinkThumb}
                alt={cocktail.strDrink}
                className={styles.image}
              />

              <h3>
                🍸 {cocktail.strDrink}
              </h3>

            </div>

          </Link>

        ))}

      </div>

    </div>
  );
};

export default ListadoComponent;

