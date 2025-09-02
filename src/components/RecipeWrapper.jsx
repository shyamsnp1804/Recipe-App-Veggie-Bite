import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Recipes from "../assets/pages/Recipes";
import Create from "../assets/pages/Create";
import { toast } from 'react-toastify';
const RecipeWrapper = () => {
  const [recipeList, setRecipeList] = useState([
    {
      id: 1,
      title: 'Paneer Butter Masala',
      description: 'Rich creamy North Indian dish',
      image: 'https://...',
      chef: 'Chef Arjun',
      ingredients: ['Paneer', 'Butter', 'Tomato', 'Cream', 'Spices'],
      precautions: ['Do not overcook paneer', 'Use fresh cream for best taste'],
      methods: ['Heat butter and sauté tomatoes', 'Add spices and cook till oil separates', 'Add paneer and cream, simmer for 5 minutes']
    },
    {
      id: 2,
      title: 'Veg Biryani',
      description: 'Spiced rice with mixed vegetables',
      image: 'https://...',
      chef: 'Chef Priya',
      ingredients: ['Basmati Rice', 'Mixed Vegetables', 'Spices', 'Yogurt'],
      precautions: ['Do not overcook rice', 'Use fresh vegetables'],
      methods: ['Cook rice till 70% done', 'Prepare vegetable masala', 'Layer rice and masala, cook on low heat']
    },
    {
      id: 3,
      title: 'Paneer Korma',
      description: 'Spiced paneer with small size',
      image: 'https://...',
      chef: 'Chef Meera',
      ingredients: ['Paneer', 'Cashew Paste', 'Onion', 'Spices'],
      precautions: ['Soak cashews properly', 'Do not burn onions'],
      methods: ['Make a paste of cashews and onions', 'Cook with spices and add paneer', 'Simmer till thick']
    }
  ]);

  const addRecipe = (recipe) => {
    const newRecipe = {
      ...recipe,
      id: recipeList.length + 1,
    };
    setRecipeList([...recipeList, newRecipe]);
  };

 const deleteRecipe = (id) => {
  setRecipeList((prev) => prev.filter((recipe) => recipe.id !== id));
  toast.success("Recipe deleted successfully!");
};

  return (
    <Routes>
      <Route path="/recipes" element={<Recipes recipeList={recipeList} deleteRecipe={deleteRecipe} />} />
      <Route path="/create" element={<Create addRecipe={addRecipe} />} />
    </Routes>
  );
};

export default RecipeWrapper;
