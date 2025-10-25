export interface User {
  id: string;
  username: string;
  displayName?: string;
}

export interface Recipe {
  _id: string;
  title: string;
  text: string;
  imagePath: string;
  author: User;
}

export interface Comment {
  _id: string;
  text: string;
  author: {
    id: string;
    username: string;
    displayName?: string;
  };
  recipe: string;
  createdAt: string;
  updatedAt: string;
}
