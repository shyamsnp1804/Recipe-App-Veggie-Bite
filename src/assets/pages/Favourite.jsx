import React from 'react';
import { useRecipeContext } from '../../context/RecipeContext';
import Recipe from '../../components/Recipe';
import { toast } from 'react-toastify';

const Favourite = () => {
  const { favourites, removeFavourite } = useRecipeContext();
const handleRemove = (id) => {
  removeFavourite(id);
  toast.info("Removed from favourites");
};
  return (
    <div className="min-h-screen bg-pink-50 p-8">
      <h1 className="text-3xl font-bold text-pink-800 mb-6 text-center">Favourite Recipes</h1>
      {favourites.length === 0 ? (
        <p className="text-gray-600 text-center">You haven't added any favourites yet.</p>
      ) : (
        favourites.map((recipe) => (
         <Recipe key={recipe.id} {...recipe} onDelete={() => handleRemove(recipe.id)} />
        ))
      )}
    </div>
  );
};

export default Favourite;
