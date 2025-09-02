import Recipe from '../../components/Recipe';
import { Link } from 'react-router-dom';

const Recipes = ({ recipeList, deleteRecipe }) => {
  return (
    <div>
      <div className="flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-semibold text-gray-800">All Recipes</h1>
        <Link to="/create" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          + Create Recipe
        </Link>
      </div>
      {recipeList.map((recipe) => (
        <Recipe key={recipe.id} {...recipe} onDelete={() => deleteRecipe(recipe.id)} />
      ))}
    </div>
  );
};

export default Recipes;
