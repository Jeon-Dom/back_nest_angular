import { IsEmail, IsNotEmpty, MinLength } from "class-validator";

export class LoginAuthDto {
    @IsEmail()
    @IsNotEmpty()
    email: string;
    
    @MinLength(6)
    @IsNotEmpty()
    password: string;

    // Agregar name como opcional si lo envías en el login
    name?: string;
}