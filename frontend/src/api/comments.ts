import axios from 'axios';
import type { Comment as CommentType } from '../types';

const API_URL = 'http://localhost:3000/comments';

export const fetchCommentsByRecipe = async (recipeId: string): Promise<CommentType[]> => {
  const response = await axios.get<CommentType[]>(`${API_URL}/recipe/${recipeId}`, { withCredentials: true });
  return response.data;
};

export const createComment = async (recipeId: string, text: string): Promise<CommentType> => {
  const response = await axios.post<CommentType>(
    `${API_URL}/recipe/${recipeId}`,
    { text },
    { withCredentials: true },
  );
  return response.data;
};

export const deleteComment = async (commentId: string, recipeOwnerId: string): Promise<void> => {
  await axios.delete(`${API_URL}/${commentId}/${recipeOwnerId}`, { withCredentials: true });
};
