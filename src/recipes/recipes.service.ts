import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Recipe, RecipeDocument } from './schemas/recipe.schema';
import { Model, Types } from 'mongoose';
import { UserDocument } from '../users/schemas/user.schema';

@Injectable()
export class RecipesService {
  constructor(
    @InjectModel(Recipe.name) private recipeModel: Model<RecipeDocument>,
  ) {}

  findAll = async () =>
    this.recipeModel.find().populate('author', 'username displayName').exec();

  findById = async (id: string) => {
    const recipe = await this.recipeModel
      .findById(id)
      .populate('author', 'username displayName')
      .exec();
    if (!recipe) throw new NotFoundException('Рецепт не найден');
    return recipe;
  };

  create = async (data: {
    title: string;
    text: string;
    imagePath: string;
    author: string | Types.ObjectId;
  }) => this.recipeModel.create(data);

  deleteById = async (id: string, userId: string) => {
    const recipe = await this.recipeModel.findById(id).exec();
    if (!recipe) throw new NotFoundException('Рецепт не найден');
    if (recipe.author.toString() !== userId.toString())
      throw new ForbiddenException('Нет доступа');
    await this.recipeModel.deleteOne({ _id: recipe._id }).exec();
    return { ok: true };
  };

  findByAuthor = async (authorId: string) =>
    this.recipeModel
      .find({ author: authorId })
      .populate('author', 'username displayName')
      .exec();

  async remove(recipeId: Types.ObjectId, user: UserDocument) {
    const recipe = await this.recipeModel
      .findById(recipeId)
      .populate<{ author: UserDocument }>('author')
      .exec();

    if (!recipe) throw new NotFoundException('Рецепт не найден');

    const authorId = recipe.author._id as Types.ObjectId;
    const userId = user._id as Types.ObjectId;

    if (!authorId.equals(userId)) {
      throw new ForbiddenException('Вы не можете удалить этот рецепт');
    }

    await this.recipeModel
      .deleteOne({ _id: recipe._id as Types.ObjectId })
      .exec();

    return { message: 'Recipe deleted' };
  }
}
