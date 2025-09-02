import { useRecipeContext } from '../context/RecipeContext';

const Recipe = ({ id, title, description, image, chef, ingredients, precautions, methods, onDelete }) => {
  const { favourites, toggleFavourite } = useRecipeContext();

  const isFavourite = favourites.some((r) => r.id === id);

  return (
    <div className="bg-white shadow-md rounded-xl p-6 m-4 hover:shadow-lg transition-all relative">
      {image && <img src={image} alt={title} className="w-2xl h-72 object-cover rounded-lg mb-4" />}
      <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
      <p className="text-gray-600 mt-2">{description}</p>
      <p className="text-gray-600 mt-2">{chef}</p>
      <p className="text-gray-600 mt-2">{ingredients?.join(', ')}</p>
      <p className="text-gray-600 mt-2">{precautions?.join(', ')}</p>
      <p className="text-gray-600 mt-2">{methods?.join(', ')}</p>

      {/* Favourite Button */}
      <button
        className="absolute top-4 right-4 text-2xl"
        onClick={() => toggleFavourite({ id, title, description, image, chef, ingredients, precautions, methods })}
      >
        {isFavourite ? "💖" : "🤍"}
      </button>

      {/* Delete Button */}
      {onDelete && (
        <button
          className="absolute bottom-4 right-4 text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
          onClick={onDelete}
        >
          Delete
        </button>
      )}
    </div>
  );
};

export default Recipe;
