import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks';
import { fetchComments, addComment, deleteComment } from '../app/slices/commentsSlice';
import type { Comment as CommentType } from '../types';

interface CommentsListProps {
  recipeId: string;
  currentUserId?: string;
  recipeOwnerId?: string;
}

const CommentsList: React.FC<CommentsListProps> = ({
                                                     recipeId,
                                                     currentUserId,
                                                     recipeOwnerId,
                                                   }) => {
  const dispatch = useAppDispatch();
  const { comments, loading, error } = useAppSelector((state) => state.comments);

  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    dispatch(fetchComments(recipeId));
  }, [dispatch, recipeId]);

  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    try {
      await dispatch(addComment({ recipeId, text: newComment })).unwrap();
      setNewComment('');
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteComment = async (comment: CommentType) => {
    if (!currentUserId || !recipeOwnerId) return;
    try {
      await dispatch(deleteComment({ commentId: comment._id, recipeOwnerId })).unwrap();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h3>Комментарии</h3>
      {loading && <p>Загрузка...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <ul>
        {comments.map((comment) => (
          <li key={comment._id}>
            <strong>{comment.author.displayName || comment.author.username}</strong>: {comment.text}
            {(currentUserId === comment.author.id || currentUserId === recipeOwnerId) && (
              <button onClick={() => handleDeleteComment(comment)}>Удалить</button>
            )}
          </li>
        ))}
      </ul>

      {currentUserId && (
        <div>
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Напишите комментарий"
          />
          <button onClick={handleAddComment}>Добавить</button>
        </div>
      )}
    </div>
  );
};

export default CommentsList;
