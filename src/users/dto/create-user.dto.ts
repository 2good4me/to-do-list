import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class CreateUserDto {
    @IsNotEmpty({ message: 'user name is not empty' })
    @IsString({ message: 'user name must be a string' })
    user_name!: string;

    @IsEmail({},{message: 'email must be a valid email address'})
    @IsNotEmpty({ message: 'email is not empty' })
    email!: string;

    @IsString({ message: 'password must be a string' })
    @IsNotEmpty({ message: 'password is not empty' })
    password!: string;
}
