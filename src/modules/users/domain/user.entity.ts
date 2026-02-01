import { UserRoles } from './user-roles.types';
import { Default } from "src/modules/common/domain/default/default.domain";

export class User extends Default {
    id_usuario: number;
    hash_empresa: string | null;
    nome_usuario: string;
    email: string;
    senha: string;
    role: keyof typeof UserRoles;
    ativo: boolean;
}
