import {
  Controller,
  Post,
  Body,
  Req,
  UseGuards,
  Get,
  Res,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { UsersService } from '../users/users.service';
import type { Request, Response } from 'express';
import { IUser } from 'src/users/schemas/user.schema';

@Controller('auth')
export class AuthController {
  constructor(private readonly usersService: UsersService) {}

  @Post('register')
  async register(
    @Body() body: { username: string; password: string; displayName?: string },
  ) {
    const exists = await this.usersService.findByUsername(body.username);
    if (exists) throw new Error('Пользователь уже существует');

    const user = await this.usersService.createUser(
      body.username,
      body.password,
      body.displayName,
    );

    return {
      id: String(user._id),
      username: user.username,
      displayName: user.displayName,
    };
  }

  @UseGuards(AuthGuard('local'))
  @Post('login')
  login(@Req() req: Request) {
    const user = req.user as IUser;
    return {
      id: user._id.toString(),
      username: user.username,
      displayName: user.displayName,
    };
  }

  @Get('logout')
  logout(@Req() req: Request, @Res() res: Response) {
    req.logOut(() => {});
    res.send({ ok: true });
  }

  @Get('me')
  me(@Req() req: Request) {
    const user = req.user as IUser | undefined;
    if (!user) return null;

    return {
      id: user._id.toString(),
      username: user.username,
      displayName: user.displayName,
    };
  }

  @Get('google')
  @UseGuards(AuthGuard('google'))
  google() {}

  @Get('google/callback')
  @UseGuards(AuthGuard('google'))
  googleCallback(@Req() req: Request, @Res() res: Response) {
    res.redirect(process.env.FRONTEND_URL || 'http://localhost:5173');
  }
}
