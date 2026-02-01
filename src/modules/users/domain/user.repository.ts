import { User } from "./user.entity";
import { UserRoles } from "./user-roles.types";
import { UserData } from "./data/user.data";

export type CreateUserData = {
    nome_usuario: string;
    email: string;
    senha: string;
    role: keyof typeof UserRoles;
    hash_empresa?: string | null;
    id_usuario?: number | null;
}

export type UpdateUserData = Partial<CreateUserData>;

export interface UserRepository {
    createUser: (data: CreateUserData) => Promise<Partial<User>>;
    findByEmail: (email: string) => Promise<User | null>;
    getUserById: (id: number, data: UserData) => Promise<User | null>;
    getAllUsers: (data: UserData) => Promise<Partial<User>[]>;
    updateUser: (id: number, data: UpdateUserData) => Promise<Partial<User>>;
    deleteUser: (id: number, data: UserData) => Promise<void>;
    getUserByNameAndEmpresaId: (nome_usuario: string, hash_empresa: string) => Promise<User | null>;
}