import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as commentsAPI from '../../api/comments';
import type { Comment as CommentType } from '../../types';

interface CommentsState {
  comments: CommentType[];
  loading: boolean;
  error: string | null;
}

const initialState: CommentsState = {
  comments: [],
  loading: false,
  error: null,
};

export const fetchComments = createAsyncThunk<CommentType[], string>(
  'comments/fetchByRecipe',
  async (recipeId: string) => {
    return await commentsAPI.fetchCommentsByRecipe(recipeId);
  },
);

export const addComment = createAsyncThunk<
  CommentType,
  { recipeId: string; text: string }
>('comments/addComment', async ({ recipeId, text }) => {
  return await commentsAPI.createComment(recipeId, text);
});

export const deleteComment = createAsyncThunk<
  string,
  { commentId: string; recipeOwnerId: string }
>('comments/deleteComment', async ({ commentId, recipeOwnerId }) => {
  await commentsAPI.deleteComment(commentId, recipeOwnerId);
  return commentId;
});

const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchComments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchComments.fulfilled, (state, action) => {
        state.loading = false;
        state.comments = action.payload;
      })
      .addCase(fetchComments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Ошибка загрузки комментариев';
      })
      .addCase(addComment.fulfilled, (state, action) => {
        state.comments.push(action.payload);
      })
      .addCase(deleteComment.fulfilled, (state, action) => {
        state.comments = state.comments.filter((c) => c._id !== action.payload);
      });
  },
});

export default commentsSlice.reducer;
