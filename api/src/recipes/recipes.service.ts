import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  Inject,
  forwardRef,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Recipe, RecipeDocument } from './schemas/recipe.schema';
import { CommentsService } from '../comments/comments.service';

@Injectable()
export class RecipesService {
  constructor(
    @InjectModel(Recipe.name) private recipeModel: Model<RecipeDocument>,
    @Inject(forwardRef(() => CommentsService))
    private commentsService: CommentsService,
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

  async deleteById(id: string, userId: string) {
    const recipe = await this.recipeModel.findById(id).exec();
    if (!recipe) throw new NotFoundException('Рецепт не найден');
    if (recipe.author.toString() !== userId.toString())
      throw new ForbiddenException('Нет доступа');
    await this.recipeModel.deleteOne({ _id: recipe._id }).exec();
    return { ok: true };
  }

  async findByAuthor(authorId: string) {
    return this.recipeModel
      .find({ author: authorId })
      .populate('author', 'username displayName')
      .exec();
  }
}
