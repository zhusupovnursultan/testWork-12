import React from 'react';
import { useAppDispatch } from '../hooks';
import { removeRecipe } from '../app/slices/recipesSlice';
import { useNavigate } from 'react-router-dom';
import type { Recipe } from '../types';

interface Props {
  recipe: Recipe;
  canDelete: boolean;
}

const UserRecipeItem: React.FC<Props> = ({ recipe, canDelete }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleDelete = () => {
    if (window.confirm('Удалить рецепт?')) {
      dispatch(removeRecipe(recipe._id));
    }
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: 10, marginBottom: 10 }}>
      <h3 style={{ cursor: 'pointer' }} onClick={() => navigate(`/recipes/${recipe._id}`)}>
        {recipe.title}
      </h3>
      <img src={`http://localhost:3000${recipe.imagePath}`} alt={recipe.title} style={{ width: 200 }} />
      {canDelete && <button onClick={handleDelete}>Удалить</button>}
    </div>
  );
};

export default UserRecipeItem;
