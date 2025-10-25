import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  findByUsername = async (username: string): Promise<UserDocument | null> =>
    this.userModel.findOne({ username }).exec();

  findById = async (id: string): Promise<UserDocument | null> =>
    this.userModel.findById(id).exec();

  createUser = async (
    username: string,
    password: string,
    displayName?: string,
  ) => {
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);
    const created = new this.userModel({ username, passwordHash, displayName });
    return created.save();
  };

  findOrCreateGoogle = async (profile: {
    id: string;
    displayName?: string;
  }) => {
    let user = await this.userModel.findOne({ googleId: profile.id }).exec();
    if (!user) {
      user = new this.userModel({
        googleId: profile.id,
        username: `google_${profile.id}`,
        displayName: profile.displayName,
      });
      await user.save();
    }
    return user;
  };
}
