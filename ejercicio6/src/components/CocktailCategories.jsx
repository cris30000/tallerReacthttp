// src/components/CocktailCategories.jsx

import { useEffect, useState } from "react";

import {
  getCategories,
  getCocktailsByCategory,
} from "../services/api";

import styles from "./CocktailCategories.module.css";

const CocktailCategories = () => {

  const [categories, setCategories] = useState([]);

  const [selectedCategory, setSelectedCategory] =
    useState("");

  const [cocktails, setCocktails] = useState([]);

  // Obtener categorías
  const fetchCategories = async () => {

    try {

      const data = await getCategories();

      setCategories(data.drinks);

    } catch (error) {

      console.error(error);
    }
  };

  // Obtener cócteles
  const fetchCocktails = async (category) => {

    try {

      const data =
        await getCocktailsByCategory(category);

      setCocktails(data.drinks);

    } catch (error) {

      console.error(error);
    }
  };

  // Cargar categorías al iniciar
  useEffect(() => {

    fetchCategories();

  }, []);

  // Cuando cambia el select
  const handleChange = (e) => {

    const category = e.target.value;

    setSelectedCategory(category);

    fetchCocktails(category);
  };

  return (

    <div className={styles.container}>

      <div className={styles.card}>

        <h1 className={styles.title}>
          🍹 Cócteles por Categoría
        </h1>

        {/* Select */}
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

        {/* Resultados */}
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

export default CocktailCategories;