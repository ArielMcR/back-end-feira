
import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { Request } from 'express';
import { User } from 'src/modules/users/domain/user.entity';
import { ValidateUserUseCase } from '../../useCases/validate-user.usecase';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
    constructor(private authService: ValidateUserUseCase) {
        super({
            usernameField: 'nome_usuario',
            passwordField: 'senha',
            passReqToCallback: true,
        });
    }

    async validate(req: Request, nome_usuario: string, senha: string): Promise<User> {
        const hash_empresa = req.body.hash_empresa!;
        const user = await this.authService.execute(nome_usuario, senha, hash_empresa);
        if (!user) {
            throw new UnauthorizedException();
        }
        return user;
    }
}
