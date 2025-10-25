import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import { User, UserDocument, UserSchema } from './users/schemas/user.schema';
import {
  Recipe,
  RecipeDocument,
  RecipeSchema,
} from './recipes/schemas/recipe.schema';
import {
  Comment,
  CommentDocument,
  CommentSchema,
} from './comments/schemas/comment.schema';

dotenv.config();

const MONGO_URL = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/recipes';

const connectDB = async () => {
  await mongoose.connect(MONGO_URL);
  console.log('Connected to MongoDB');
};

const clearCollections = async () => {
  if (!mongoose.connection.db) return;
  await mongoose.connection.db.dropDatabase();
  console.log('Database cleared');
};

const UserModel = mongoose.model<User>('User', UserSchema);
const RecipeModel = mongoose.model<Recipe>('Recipe', RecipeSchema);
const CommentModel = mongoose.model<Comment>('Comment', CommentSchema);

const createUsers = async (): Promise<UserDocument[]> => {
  const passwordHash = await bcrypt.hash('password123', 10);

  const userData = [
    { username: 'nursultan', displayName: 'Nursultan', passwordHash },
    { username: 'mirel', displayName: 'Mirel', passwordHash },
    { username: 'guest', displayName: 'Guest', passwordHash },
  ];

  const users: UserDocument[] = [];

  for (const data of userData) {
    const user = new UserModel(data) as UserDocument;
    await user.save();
    users.push(user);
  }

  console.log(
    'Users created:',
    users.map((u) => u.username),
  );
  return users;
};

const createRecipes = async (
  users: UserDocument[],
): Promise<RecipeDocument[]> => {
  const recipeData = [
    {
      title: 'Pancakes',
      text: 'Mix flour, eggs, milk...',
      imagePath: '/uploads/recipes/pancakes.jpg',
      author: users[0]._id,
    },
    {
      title: 'Salad',
      text: 'Chop vegetables...',
      imagePath: '/uploads/recipes/salad.jpg',
      author: users[1]._id,
    },
    {
      title: 'Smoothie',
      text: 'Blend fruits and yogurt...',
      imagePath: '/uploads/recipes/smoothie.jpg',
      author: users[2]._id,
    },
  ];

  const recipes: RecipeDocument[] = [];

  for (const data of recipeData) {
    const recipe = new RecipeModel(data) as RecipeDocument;
    await recipe.save();
    recipes.push(recipe);
  }

  console.log(
    'Recipes created:',
    recipes.map((r) => r.title),
  );
  return recipes;
};

const createComments = async (
  users: UserDocument[],
  recipes: RecipeDocument[],
): Promise<CommentDocument[]> => {
  const commentData = [
    { text: 'Очень вкусно!', author: users[1]._id, recipe: recipes[0]._id },
    { text: 'Попробую сделать.', author: users[2]._id, recipe: recipes[0]._id },
    {
      text: 'Спасибо за рецепт!',
      author: users[0]._id,
      recipe: recipes[1]._id,
    },
  ];

  const comments: CommentDocument[] = [];

  for (const data of commentData) {
    const comment = new CommentModel(data) as CommentDocument;
    await comment.save();
    comments.push(comment);
  }

  console.log(
    'Comments created:',
    comments.map((c) => c.text),
  );
  return comments;
};

const runFixtures = async () => {
  try {
    await connectDB();
    await clearCollections();

    const users = await createUsers();
    const recipes = await createRecipes(users);
    await createComments(users, recipes);
  } catch (err) {
    console.error('Error running fixtures:', err);
  } finally {
    await mongoose.disconnect();
    console.log('Fixtures completed');
  }
};

runFixtures();
