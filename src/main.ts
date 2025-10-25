import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import passport from 'passport';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { ValidationPipe } from '@nestjs/common';
import { AuthService } from './auth/auth.service';
import { setupPassport } from './auth/passport.setup';
import { UsersService } from './users/users.service';

dotenv.config();

async function bootstrap() {
  await mongoose.connect(
    process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/recipes',
  );

  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  app.use(
    session({
      secret: process.env.SESSION_SECRET || 'dev-secret',
      resave: false,
      saveUninitialized: false,
      store: MongoStore.create({
        mongoUrl: process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/recipes',
        collectionName: 'sessions',
      }),
      cookie: { maxAge: 1000 * 60 * 60 * 24, httpOnly: true, sameSite: 'lax' },
    }),
  );

  const usersService = app.get(UsersService);
  setupPassport(usersService);

  app.use(passport.initialize());
  app.use(passport.session());

  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  });

  await app.listen(process.env.PORT || 3000);
  console.log(
    `🚀 Server started on http://localhost:${process.env.PORT || 3000}`,
  );
}

bootstrap();
