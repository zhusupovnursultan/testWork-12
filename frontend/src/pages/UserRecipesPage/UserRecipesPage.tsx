import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { fetchUserRecipes } from '../../app/slices/recipesSlice';
import UserRecipeItem from '../../components/UserRecipeItem';
import axios from 'axios';
import Loader from '../../components/Loader';
import AddRecipeForm from '../../components/AddRecipeForm';

const UserRecipesPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { recipes, loading } = useAppSelector((state) => state.recipes);
  const [currentUser, setCurrentUser] = useState<{ id: string } | null>(null);
  useNavigate();
  useEffect(() => {
    dispatch(fetchUserRecipes(id!));

    axios.get('http://localhost:3000/users/me', { withCredentials: true })
      .then(res => setCurrentUser(res.data))
      .catch(() => setCurrentUser(null));
  }, [dispatch, id]);

  const canAdd = currentUser?.id === id;

  return (
    <div>
      <h1>Рецепты пользователя</h1>
      {canAdd && <AddRecipeForm />}
      {loading ? <Loader /> : recipes.map(r => (
        <UserRecipeItem key={r._id} recipe={r} canDelete={canAdd} />
      ))}
    </div>
  );
};

export default UserRecipesPage;
