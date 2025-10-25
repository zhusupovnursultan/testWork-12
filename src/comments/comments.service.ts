import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  Inject,
  forwardRef,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Comment, CommentDocument } from './schemas/comment.schema';
import { CreateCommentDto } from './dto/create-comment.dto';
import { RecipesService } from '../recipes/recipes.service';
import { UserDocument } from '../users/schemas/user.schema';

@Injectable()
export class CommentsService {
  constructor(
    @InjectModel(Comment.name) private commentModel: Model<CommentDocument>,
    @Inject(forwardRef(() => RecipesService))
    private recipesService: RecipesService,
  ) {}

  async create(
    dto: CreateCommentDto,
    user: UserDocument,
    recipeId: Types.ObjectId,
  ) {
    const recipe = await this.recipesService.findById(recipeId.toString());
    if (!recipe) throw new NotFoundException('Рецепт не найден');

    const comment = new this.commentModel({
      text: dto.text,
      author: user._id,
      recipe: recipeId,
    });

    return comment.save();
  }

  async findByRecipe(recipeId: Types.ObjectId) {
    return this.commentModel
      .find({ recipe: recipeId })
      .populate('author', 'username displayName')
      .exec();
  }

  async remove(
    commentId: Types.ObjectId,
    user: UserDocument,
    recipeOwnerId: Types.ObjectId,
  ) {
    const comment = await this.commentModel.findById(commentId);
    if (!comment) throw new NotFoundException('Комментарий не найден');

    const userId = user._id as Types.ObjectId;

    if (!comment.author.equals(userId) && !recipeOwnerId.equals(userId)) {
      throw new ForbiddenException('Вы не можете удалить этот комментарий');
    }

    return this.commentModel.findByIdAndDelete(commentId);
  }
}
