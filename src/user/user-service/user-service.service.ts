import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Userr } from '../User';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import { UserDto } from '../UserDto';

@Injectable()
export class UsersService {
  constructor(@InjectModel(Userr.name) private userModel: Model<Userr>, private jwtService: JwtService) {}

  async getUserName(user: {login: string}) {
    const findUser = await this.userModel.findOne({login: user.login})
    return findUser?.name
  }

  async enter(body: {login: string, password: string}) {
    const err = 'ERR'
    const findUser = await this.userModel.findOne({login: body.login})
    console.log(findUser)
    if (findUser) {
      if (findUser?.password) {
        const verifyPass = await argon2.verify(findUser?.password, body.password)
        if (verifyPass) {
          const token = this.jwtService.sign({login: findUser.login})
          return token
        } else {
          return err
        }
      }
    } else {
      return err
    }
  }

  async createUser(user: UserDto) {
    const findUser = await this.userModel.findOne({login: user.login})
    if (findUser) {
      return 'ERR'
    } else {
      const hashPass = await argon2.hash(user.password)
      const newUser = new this.userModel({login: user.login, name: user.name, password: hashPass})
      await newUser.save()
      const token = this.jwtService.sign({login: user.login})
      return token
    }
  }

}