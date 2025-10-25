import {
  Controller,
  UseInterceptors,
  Get,
  Post,
  UploadedFile,
  Body,
  Param,
  Delete,
  Req,
  UseGuards,
  ConflictException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { RecipesService } from './recipes.service';
import { CreateRecipeDto } from './dtos/create-recipe.dto';
import { AuthGuard } from '../common/guards/auth.guard';
import { v4 as uuidv4 } from 'uuid';
import * as path from 'path';
import type { IUser } from '../users/schemas/user.schema';
import type { Request } from 'express';

const storage = diskStorage({
  destination: './uploads/recipes',
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${uuidv4()}${ext}`);
  },
});

@Controller('recipes')
export class RecipesController {
  constructor(private readonly recipesService: RecipesService) {}

  @Get()
  async getAll() {
    return this.recipesService.findAll();
  }

  @Get(':id')
  async getOne(@Param('id') id: string) {
    return this.recipesService.findById(id);
  }

  @UseGuards(AuthGuard)
  @Post()
  @UseInterceptors(FileInterceptor('image', { storage }))
  async create(
    @UploadedFile() file: Express.Multer.File,
    @Body() dto: CreateRecipeDto,
    @Req() req: Request,
  ) {
    if (!file) throw new ConflictException('Файл изображения обязателен');

    const user = req.user as IUser;
    return this.recipesService.create({
      ...dto,
      imagePath: `/uploads/recipes/${file.filename}`,
      author: user._id,
    });
  }

  @UseGuards(AuthGuard)
  @Delete(':id')
  async delete(@Param('id') id: string, @Req() req: Request) {
    const user = req.user as IUser;
    return this.recipesService.deleteById(id, user._id.toString());
  }
}
