import {
  Controller,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
  Get,
} from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { GetUser } from '../auth/decorators/get-user.decorator';
import { AuthGuard } from '@nestjs/passport';
import { Types } from 'mongoose';
import * as userSchema from '../users/schemas/user.schema';

@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @UseGuards(AuthGuard())
  @Post('recipe/:recipeId')
  async createComment(
    @Param('recipeId') recipeId: string,
    @Body() dto: CreateCommentDto,
    @GetUser() user: userSchema.UserDocument,
  ) {
    return this.commentsService.create(dto, user, new Types.ObjectId(recipeId));
  }

  @Get('recipe/:recipeId')
  async getCommentsByRecipe(@Param('recipeId') recipeId: string) {
    return this.commentsService.findByRecipe(new Types.ObjectId(recipeId));
  }

  @UseGuards(AuthGuard())
  @Delete(':commentId/:recipeOwnerId')
  async deleteComment(
    @Param('commentId') commentId: string,
    @Param('recipeOwnerId') recipeOwnerId: string,
    @GetUser() user: userSchema.UserDocument,
  ) {
    return this.commentsService.remove(
      new Types.ObjectId(commentId),
      user,
      new Types.ObjectId(recipeOwnerId),
    );
  }
}
