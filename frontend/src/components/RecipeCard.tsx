import React from 'react';
import { Link } from 'react-router-dom';
import type { Recipe } from '../types';

interface Props {
  recipe: Recipe;
}

const RecipeCard: React.FC<Props> = ({ recipe }) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', width: '250px' }}>
      <Link to={`/recipes/${recipe._id}`}>
        <img
          src={`http://localhost:3000${recipe.imagePath}`}
          alt={recipe.title}
          style={{ width: '100%', height: '150px', objectFit: 'cover' }}
        />
        <h3>{recipe.title}</h3>
      </Link>
      <p>
        Автор: <Link to={`/users/${recipe.author.id}/recipes`}>{recipe.author.displayName || recipe.author.username}</Link>
      </p>
    </div>
  );
};

export default RecipeCard;
