import { IsNotEmpty, IsNumber } from "class-validator";

export class UserDTO {
    @IsNotEmpty({
        message: "O campo hash_empresa é obrigatório"
    })
    @IsNumber()
    hash_empresa: string;

    email?: string;
}