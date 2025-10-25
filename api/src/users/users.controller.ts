import {
  Controller,
  Get,
  NotFoundException,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { RecipesService } from '../recipes/recipes.service';
import { AuthGuard } from '../common/guards/auth.guard';
import { type Request } from 'express';
import { IUser } from './schemas/user.schema';

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly recipesService: RecipesService,
  ) {}

  @Get('me')
  @UseGuards(AuthGuard)
  getMe(@Req() req: Request & { user?: IUser }) {
    const user = req.user;
    if (!user) return null;
    return {
      id: user._id,
      username: user.username,
      displayName: user.displayName,
    };
  }

  @Get(':id')
  async getById(@Param('id') id: string) {
    const user = await this.usersService.findById(id);
    if (!user) throw new NotFoundException('Пользователь не найден');
    return {
      id: user._id,
      username: user.username,
      displayName: user.displayName,
    };
  }

  @Get(':id/recipes')
  async getRecipes(@Param('id') id: string) {
    const user = await this.usersService.findById(id);
    if (!user) throw new NotFoundException('Пользователь не найден');
    return await this.recipesService.findByAuthor(id);
  }
}
