import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { User } from "src/modules/users/domain/user.entity";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor() {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: process.env.JWT_SECRET!
        })
    }
    async validate(payload: any): Promise<Partial<User>> {
        return {
            id_usuario: payload.id_usuario,
            nome_usuario: payload.nome_usuario,
            email: payload.email,
            role: payload.role,
            hash_empresa: payload.hash_empresa,
        };
    }

}