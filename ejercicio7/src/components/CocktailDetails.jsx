// src/components/CocktailDetails.jsx

import { useEffect, useState } from "react";

import {
  getCategories,
  getCocktailsByCategory,
  getCocktailDetails,
} from "../services/api";

import styles from "./CocktailDetails.module.css";

const CocktailDetails = () => {

  // Estados
  const [categories, setCategories] = useState([]);

  const [selectedCategory, setSelectedCategory] =
    useState("");

  const [cocktails, setCocktails] = useState([]);

  const [selectedDrink, setSelectedDrink] =
    useState(null);

  // Obtener categorías
  const fetchCategories = async () => {

    try {

      const data = await getCategories();

      setCategories(data.drinks);

    } catch (error) {

      console.error(error);
    }
  };

  // Obtener cócteles por categoría
  const fetchCocktails = async (category) => {

    try {

      const data =
        await getCocktailsByCategory(category);

      setCocktails(data.drinks);

    } catch (error) {

      console.error(error);
    }
  };

  // Obtener detalle de cóctel
 const fetchDetails = async (id) => {

  try {

    const data =
      await getCocktailDetails(id);

    setSelectedDrink(data.drinks[0]);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  } catch (error) {

    console.error(error);
  }
};

  // Obtener ingredientes dinámicamente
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

  // Cargar categorías al iniciar
  useEffect(() => {

    fetchCategories();

  }, []);

  // Cambio de categoría
  const handleChange = (e) => {

    const category = e.target.value;

    setSelectedCategory(category);

    fetchCocktails(category);

    // Limpiar detalle anterior
    setSelectedDrink(null);
  };

  return (

    <div className={styles.container}>

      <div className={styles.card}>

        <h1 className={styles.title}>
          🍹 Cócteles
        </h1>

        {/* SELECT */}
        <select
          value={selectedCategory}
          onChange={handleChange}
          className={styles.select}
        >

          <option value="">
            Selecciona una categoría
          </option>

          {categories.map((category, index) => (

            <option
              key={index}
              value={category.strCategory}
            >
              {category.strCategory}
            </option>

          ))}

        </select>


 {/* DETALLES */}
        {selectedDrink && (

          <div className={styles.details}>

            <h2 className={styles.detailTitle}>
              🍹 {selectedDrink.strDrink}
            </h2>

            <img
              src={selectedDrink.strDrinkThumb}
              alt={selectedDrink.strDrink}
              className={styles.detailImage}
            />

            <p className={styles.detailText}>
              <strong>Categoría:</strong>{" "}
              {selectedDrink.strCategory}
            </p>

            <p className={styles.detailText}>
              <strong>Tipo:</strong>{" "}
              {selectedDrink.strAlcoholic}
            </p>

            <p className={styles.detailText}>
              <strong>Vaso:</strong>{" "}
              {selectedDrink.strGlass}
            </p>

            <p className={styles.instructions}>
              <strong>Instrucciones:</strong>{" "}
              {selectedDrink.strInstructions}
            </p>

            {/* INGREDIENTES */}
            <div>

              <h3>
                🧾 Ingredientes
              </h3>

              <ul className={styles.ingredients}>

                {getIngredients(selectedDrink).map(
                  (ingredient, index) => (

                    <li key={index}>
                      {ingredient}
                    </li>

                  )
                )}

              </ul>

            </div>

          </div>

        )}

      </div>

        {/* LISTA DE CÓCTELES */}
        <div className={styles.results}>

          {cocktails.map((cocktail) => (

            <div
              key={cocktail.idDrink}
              className={styles.cocktailCard}

              onClick={() =>
                fetchDetails(cocktail.idDrink)
              }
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
  );
};

export default CocktailDetails;