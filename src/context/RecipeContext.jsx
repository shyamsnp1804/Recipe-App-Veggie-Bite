import { createContext, useState, useContext } from "react";

const RecipeContext = createContext();

export const RecipeProvider = ({ children }) => {
  const [favourites, setFavourites] = useState([]);

  const toggleFavourite = (recipe) => {
    setFavourites((prev) =>
      prev.some((fav) => fav.id === recipe.id)
        ? prev.filter((fav) => fav.id !== recipe.id)
        : [...prev, recipe]
    );
  };

  const removeFavourite = (id) => {
    setFavourites((prev) => prev.filter((fav) => fav.id !== id));
  };

  return (
    <RecipeContext.Provider value={{ favourites, toggleFavourite, removeFavourite }}>
      {children}
    </RecipeContext.Provider>
  );
};

export const useRecipeContext = () => useContext(RecipeContext);
