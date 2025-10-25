import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { IUser } from '../users/schemas/user.schema';

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService) {}

  validateUser = async (username: string, password: string): Promise<IUser> => {
    const user = await this.usersService.findByUsername(username);
    if (!user) throw new UnauthorizedException('Неверные учётные данные');

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid)
      throw new UnauthorizedException('Неверные учётные данные');

    return {
      _id: user._id,
      username: user.username,
      displayName: user.displayName,
      passwordHash: user.passwordHash,
      googleId: user.googleId,
    } as IUser;
  };
}
