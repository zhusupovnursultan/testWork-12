import React from 'react';
import type { Comment } from '../types';

interface Props {
  comment: Comment;
}

const CommentItem: React.FC<Props> = ({ comment }) => {
  return (
    <div style={{ borderBottom: '1px solid #ccc', padding: '5px 0' }}>
      <strong>{comment.author.displayName || comment.author.username}:</strong> {comment.text}
    </div>
  );
};

export default CommentItem;
