import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { fetchRecipes } from '../../app/slices/recipesSlice';
import RecipeCard from '../../components/RecipeCard';
import Loader from '../../components/Loader';

const HomePage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { recipes, loading, error } = useAppSelector((state) => state.recipes);

  useEffect(() => {
    dispatch(fetchRecipes());
  }, [dispatch]);

  if (loading) return <Loader />;
  if (error) return <div>{error}</div>;

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
      {recipes.map((recipe) => (
        <RecipeCard key={recipe._id} recipe={recipe} />
      ))}
    </div>
  );
};

export default HomePage;
