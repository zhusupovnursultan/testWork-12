import { configureStore } from '@reduxjs/toolkit';
import recipesReducer from './slices/recipesSlice';
import commentsReducer from './slices/commentsSlice';

export const store = configureStore({
  reducer: {
    recipes: recipesReducer,
    comments: commentsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
