import axios from "axios";
const BASE_URL="https://www.thecocktaildb.com/api/json/v1/1";

// para obtener categorias
export const getCategories= async()=>{
    try{
        const response = await axios.get(

            `${BASE_URL}/list.php?c=list`
        );
        return response.data;
    } catch(error){
console.error("Erro al obtener Categorias: " ,error);
    throw error;
    }
         
};

//obtener cocteles por categoria
export const getCocktailsByCategory = async (category) => {

  try {

    const response = await axios.get(
      `${BASE_URL}/filter.php?c=${category}`
    );

    return response.data;

  } catch (error) {

    console.error("Error obteniendo cócteles:", error);

    throw error;
  }
};