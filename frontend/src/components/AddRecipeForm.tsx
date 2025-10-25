import React, { useState } from 'react';
import { useAppDispatch } from '../hooks';
import { addRecipe } from '../app/slices/recipesSlice';

const AddRecipeForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !text || !image) {
      setError('Все поля обязательны');
      return;
    }
    setError('');
    await dispatch(addRecipe({ title, text, image }));
    setTitle('');
    setText('');
    setImage(null);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
      <h3>Создать новый рецепт</h3>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <input placeholder="Название" value={title} onChange={e => setTitle(e.target.value)} />
      <textarea placeholder="Текст рецепта" value={text} onChange={e => setText(e.target.value)} />
      <input type="file" onChange={e => setImage(e.target.files?.[0] || null)} />
      <button type="submit">Добавить</button>
    </form>
  );
};

export default AddRecipeForm;
