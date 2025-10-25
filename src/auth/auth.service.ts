import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { UserDocument } from '../users/schemas/user.schema';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService) {}

  validateUser = async (
    username: string,
    password: string,
  ): Promise<UserDocument> => {
    const user = await this.usersService.findByUsername(username);
    if (!user) throw new UnauthorizedException('Неверные учётные данные');

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid)
      throw new UnauthorizedException('Неверные учётные данные');

    return user;
  };
}
