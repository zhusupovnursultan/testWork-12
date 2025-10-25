import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Comment, CommentDocument } from './schemas/comment.schema';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UserDocument } from '../users/schemas/user.schema';
import { exec } from 'node:child_process';

@Injectable()
export class CommentsService {
  constructor(
    @InjectModel(Comment.name) private commentModel: Model<CommentDocument>,
  ) {}

  async create(
    dto: CreateCommentDto,
    user: UserDocument,
    recipeId: Types.ObjectId,
  ) {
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
