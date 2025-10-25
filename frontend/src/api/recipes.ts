import axios from 'axios';
import type { Recipe } from '../types';

const API_URL = 'http://localhost:3000/recipes';

export const fetchRecipes = async (): Promise<Recipe[]> => {
  const res = await axios.get<Recipe[]>(API_URL, { withCredentials: true });
  return res.data;
};

export const fetchRecipesByUser = async (userId: string): Promise<Recipe[]> => {
  const res = await axios.get<Recipe[]>(`http://localhost:3000/users/${userId}/recipes`, { withCredentials: true });
  return res.data;
};

export const createRecipe = async (data: { title: string; text: string; image: File }): Promise<Recipe> => {
  const formData = new FormData();
  formData.append('title', data.title);
  formData.append('text', data.text);
  formData.append('image', data.image);

  const res = await axios.post<Recipe>(API_URL, formData, { withCredentials: true });
  return res.data;
};

export const deleteRecipe = async (id: string): Promise<{ ok: boolean }> => {
  const res = await axios.delete(`${API_URL}/${id}`, { withCredentials: true });
  return res.data;
};
