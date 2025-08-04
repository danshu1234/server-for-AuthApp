import { Body, Controller, Get, Post, Request, UseGuards, UsePipes } from '@nestjs/common';
import { UsersService } from '../user-service/user-service.service';
import { JwtAuthGuard } from 'src/guards/jwt-auth.guard';
import { UserDto } from '../UserDto';
import { ValidationPipe } from '@nestjs/common';

@Controller('user')
export class UserController {
    constructor(private readonly usersService: UsersService) {}

    @UseGuards(JwtAuthGuard)
    @Get('get/name')
    getUserName(@Request() req) {
        return this.usersService.getUserName(req.user)
    }

    @Post('enter')
    enter(@Body() body: {login: string, password: string}) {
        return this.usersService.enter(body)
    }

    @Post('create/user')
    @UsePipes(new ValidationPipe())
    createUser(@Body() user: UserDto) {
        return this.usersService.createUser(user)
    }

}
