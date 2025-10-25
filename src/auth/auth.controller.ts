import {
  Controller,
  Post,
  Body,
  Req,
  UseGuards,
  Get,
  Res,
  ConflictException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import type { Request, Response } from 'express';
import { UsersService } from '../users/users.service';
import { UserDocument } from '../users/schemas/user.schema';
import { Types } from 'mongoose';

@Controller('auth')
export class AuthController {
  constructor(private readonly usersService: UsersService) {}

  @Post('register')
  async register(
    @Body() body: { username: string; password: string; displayName?: string },
  ) {
    const exists = await this.usersService.findByUsername(body.username);
    if (exists) throw new ConflictException('Пользователь уже существует');

    const user = await this.usersService.createUser(
      body.username,
      body.password,
      body.displayName,
    );
    return {
      id: (user._id as Types.ObjectId).toString(),
      username: user.username,
      displayName: user.displayName,
    };
  }

  @UseGuards(AuthGuard('local'))
  @Post('login')
  login(@Req() req: Request) {
    return new Promise((resolve, reject) => {
      const user = req.user as UserDocument | undefined;

      if (!user) return reject(new Error('User not found'));

      req.logIn(user, (err) => {
        if (err instanceof Error) return reject(err);
        resolve({
          id: (user._id as Types.ObjectId).toString(),
          username: user.username,
          displayName: user.displayName,
        });
      });
    });
  }

  @Get('logout')
  logout(@Req() req: Request, @Res() res: Response) {
    req.logOut((err?: unknown) => {
      if (err instanceof Error)
        return res.status(500).send({ ok: false, error: err.message });
      res.send({ ok: true });
    });
  }

  @Get('me')
  me(@Req() req: Request) {
    const user = req.user as UserDocument | undefined;
    if (!user) return null;

    return {
      id: (user._id as Types.ObjectId).toString(),
      username: user.username,
      displayName: user.displayName,
    };
  }
}
