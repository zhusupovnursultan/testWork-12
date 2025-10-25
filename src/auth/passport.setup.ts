import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { UserDocument } from '../users/schemas/user.schema';
import { Types } from 'mongoose';

export const setupPassport = (usersService: UsersService) => {
  passport.use(
    new LocalStrategy(
      { usernameField: 'username', passwordField: 'password' },
      (username, password, done) => {
        usersService
          .findByUsername(username)
          .then(async (user) => {
            if (!user)
              return done(null, false, { message: 'Неверные учётные данные' });

            const isValid = await bcrypt.compare(password, user.passwordHash);
            if (!isValid)
              return done(null, false, { message: 'Неверные учётные данные' });

            done(null, user);
          })
          .catch((err) => done(err as Error));
      },
    ),
  );

  passport.serializeUser((user: UserDocument, done) => {
    done(null, (user._id as Types.ObjectId).toString());
  });

  passport.deserializeUser((id: string, done) => {
    usersService
      .findById(id)
      .then((user) => done(null, user || false))
      .catch((err) => done(err as Error, false));
  });
};
