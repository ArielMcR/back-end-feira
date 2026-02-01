import { Inject, Injectable } from "@nestjs/common";
import type { CreateUserData, UserRepository } from "../domain/user.repository";
import { User } from "../domain/user.entity";
import { CreateUserDTO } from "../presentation/dtos/create-user.dto";

@Injectable()
export class CreateUserUseCase {
    constructor(
        @Inject("UserRepository")
        private readonly userRepository: UserRepository
    ) { }

    async execute(data: CreateUserDTO): Promise<Partial<User>> {
        // Validação de regra de negócio: verificar permissões do usuário criador
        const userData: CreateUserData = {
            nome_usuario: data.nome_usuario,
            email: data.email,
            senha: data.senha,
            role: data.role,
            hash_empresa: data.hash_empresa,
        };
        return await this.userRepository.createUser(userData);
    }
}
