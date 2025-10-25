import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { fetchRecipes } from '../../app/slices/recipesSlice';
import { fetchComments } from '../../app/slices/commentsSlice';
import CommentsList from '../../components/CommentsList';
import axios from 'axios';

const RecipePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { recipes } = useAppSelector(state => state.recipes);
  const recipe = recipes.find(r => r._id === id);

  const [currentUser, setCurrentUser] = React.useState<{ id: string } | null>(null);

  useEffect(() => {
    if (!recipes.length) dispatch(fetchRecipes());
    dispatch(fetchComments(id!));

    axios.get('http://localhost:3000/users/me', { withCredentials: true })
      .then(res => setCurrentUser(res.data))
      .catch(() => setCurrentUser(null));
  }, [dispatch, id, recipes.length]);

  if (!recipe) return <p>Загрузка рецепта...</p>;

  const isOwner = currentUser?.id === recipe.author.id;

  const handleDeleteRecipe = async () => {
    if (!window.confirm('Удалить рецепт?')) return;
    try {
      await axios.delete(`http://localhost:3000/recipes/${recipe._id}`, { withCredentials: true });
      navigate('/');
    } catch (err) {
      console.error(err);
      alert('Ошибка при удалении');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>{recipe.title}</h1>
      <p>Автор: <span style={{ cursor: 'pointer', color: 'blue' }}
                      onClick={() => navigate(`/users/${recipe.author.id}`)}>
        {recipe.author.displayName || recipe.author.username}
      </span></p>
      <img src={`http://localhost:3000${recipe.imagePath}`} alt={recipe.title} style={{ maxWidth: '100%', marginBottom: 20 }} />
      <p>{recipe.text}</p>

      {isOwner && (
        <button onClick={handleDeleteRecipe} style={{ marginBottom: 20 }}>
          Удалить рецепт
        </button>
      )}

      <CommentsList recipeId={recipe._id} recipeOwnerId={recipe.author.id} />
    </div>
  );
};

export default RecipePage;
