import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Userr, UserSchema } from './User';
import { UsersService } from './user-service/user-service.service';
import { UserController } from './userController/user.controller';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtStrategy } from 'src/guards/jwt.strategy';

@Module({
  imports: [
    ConfigModule, 
    MongooseModule.forFeature([{ name: Userr.name, schema: UserSchema }]),
    JwtModule.registerAsync({ 
      imports: [ConfigModule], 
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: configService.get<string>('JWT_EXPIRES_IN', '5m') },
      }),
      inject: [ConfigService], 
    }),
  ],
  controllers: [UserController],
  providers: [UsersService, JwtStrategy],
})
export class UsersModule {}