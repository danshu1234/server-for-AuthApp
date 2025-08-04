import { IsNotEmpty, MinLength } from 'class-validator';

export class UserDto {
    @IsNotEmpty()
    @MinLength(1, {message: 'Please, enter a login'})
    login: string;

    @IsNotEmpty()
    @MinLength(1,  {message: 'Please, enter your name'})
    name: string;

    @IsNotEmpty()
    @MinLength(8,  {message: 'Password must be 8 or more length'})
    password: string;
}
