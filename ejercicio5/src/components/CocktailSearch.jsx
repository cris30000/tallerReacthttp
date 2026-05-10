// src/components/CocktailSearch.jsx

import { useState } from "react";

import { searchCocktail } from "../services/api";

import styles from "./CocktailSearch.module.css";

const CocktailSearch = () => {

  const [text, setText] = useState("");
  const [drinks, setDrinks] = useState([]);

  // Buscar cócteles
  const handleSearch = async () => {

    if (text.trim() === "") return;

    try {

      const data = await searchCocktail(text);

      setDrinks(data.drinks || []);

    } catch (error) {

      console.error(error);
    }
  };

  // Obtener ingredientes dinámicamente
  const getIngredients = (drink) => {

    const ingredients = [];

    for (let i = 1; i <= 15; i++) {

      const ingredient = drink[`strIngredient${i}`];

      if (ingredient) {
        ingredients.push(ingredient);
      }
    }

    return ingredients;
  };

  return (

    <div className={styles.container}>

      <div className={styles.card}>

        <h1 className={styles.title}>
          🍹 Buscar Cócteles
        </h1>

        <div className={styles.searchBox}>

          <input
            type="text"
            placeholder="Buscar cóctel..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className={styles.input}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
          />

          <button
            onClick={handleSearch}
            className={styles.button}
          >
            Buscar
          </button>

        </div>

        <div className={styles.results}>

          {drinks.map((drink) => (

            <div
              key={drink.idDrink}
              className={styles.drinkCard}
            >

              {/* Imagen */}
              <img
                src={drink.strDrinkThumb}
                alt={drink.strDrink}
                className={styles.image}
              />

              <div className={styles.content}>

                {/* Nombre */}
                <h2 className={styles.drinkName}>
                  🍸 {drink.strDrink}
                </h2>

                {/* Instrucciones */}
                <p className={styles.instructions}>
                  {drink.strInstructions}
                </p>

                {/* Ingredientes */}
                <div>

                  <h3>🧾 Ingredientes:</h3>

                  <ul>

                    {getIngredients(drink).map((ingredient, index) => (

                      <li key={index}>
                        {ingredient}
                      </li>

                    ))}

                  </ul>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
};

export default CocktailSearch;