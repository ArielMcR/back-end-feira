import { HttpException, Injectable } from "@nestjs/common";
import { BcryptService } from "src/modules/bcrypt/bcrypt.service";
import { FindByNameAndEmpresaUseCase } from "src/modules/users/useCases/find-by-name-and-empresa.usecase";

@Injectable()
export class ValidateUserUseCase {
    constructor(
        private readonly bcryptService: BcryptService,
        private readonly findByNameAndEmpresaUseCase: FindByNameAndEmpresaUseCase,
    ) { }
    async execute(nome_usuario: string, senha: string, hash_empresa: string): Promise<any> {
        const user = await this.findByNameAndEmpresaUseCase.execute(nome_usuario, hash_empresa);
        if (user && user.senha != null) {
            const isPasswordValid = await this.bcryptService.comparePassword(senha, user.senha);
            if (!isPasswordValid) {
                throw new HttpException('Invalid credentials', 401);
            }
        }
        return user;
    }
}