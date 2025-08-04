import { ConfigModule, ConfigService } from '@nestjs/config';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './user/user.module';

@Module({
  imports: [
    ConfigModule.forRoot(), 
    MongooseModule.forRootAsync({
      imports: [ConfigModule, UsersModule],
      useFactory: async (config: ConfigService) => ({
        uri: config.get<string>('MONGO_URI'), 
      }),
      inject: [ConfigService],
    }),
  ],
})

export class AppModule {}