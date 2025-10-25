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
import type { UserDocument } from '../users/schemas/user.schema';
import { Types } from 'mongoose';
import { AuthGuard } from '@nestjs/passport';
import { GetUser } from '../auth/decorators/get-user.decorator';

@Controller('comments')
export class CommentsController {
  constructor(private commentsService: CommentsService) {}

  @UseGuards(AuthGuard)
  @Post('recipe/:recipeId')
  async create(
    @Param('recipeId') recipeId: string,
    @Body() dto: CreateCommentDto,
    @GetUser() user: UserDocument,
  ) {
    return this.commentsService.create(dto, user, new Types.ObjectId(recipeId));
  }

  @Get('recipe/:recipeId')
  async findByRecipe(@Param('recipeId') recipeId: string) {
    return this.commentsService.findByRecipe(new Types.ObjectId(recipeId));
  }

  @UseGuards(AuthGuard)
  @Delete(':id/:recipeOwnerId')
  async remove(
    @Param('id') commentId: string,
    @Param('recipeOwnerId') recipeOwnerId: string,
    @GetUser() user: UserDocument,
  ) {
    return this.commentsService.remove(
      new Types.ObjectId(commentId),
      user,
      new Types.ObjectId(recipeOwnerId),
    );
  }
}
