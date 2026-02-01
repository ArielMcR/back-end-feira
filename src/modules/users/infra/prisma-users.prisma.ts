import { PrismaService } from "src/modules/prisma/prisma.service";
import { User } from "../domain/user.entity";
import { CreateUserData, UpdateUserData, UserRepository } from "../domain/user.repository";
import { HttpException, Injectable } from "@nestjs/common";
import { UserData } from "../domain/data/user.data";

@Injectable()
export class PrismaUserRepository implements UserRepository {
    constructor(private readonly prisma: PrismaService) { }

    async createUser(data: CreateUserData): Promise<Partial<User>> {
        const usuario = await this.prisma.usuario.create({
            data: {
                nome_usuario: data.nome_usuario,
                email: data.email,
                senha: data.senha,
                role: data.role,
                hash_empresa: data.hash_empresa!,
            },
            select: {
                id_usuario: true,
                nome_usuario: true,
                email: true,
                hash_empresa: true,
                dt_hr_cadastro: true,
                dt_hr_alteracao: true
            }
        });
        return usuario;
    }

    async findByEmail(email: string): Promise<User | null> {
        const usuario = await this.prisma.usuario.findFirst({
            where: { email, dt_hr_exclusao: null }, select: {
                id_usuario: true,
                nome_usuario: true,
                email: true,
                hash_empresa: true,
                dt_hr_cadastro: true,
                dt_hr_alteracao: true
            }
        });
        return usuario as User | null;
    }

    async getUserById(id: number, data: UserData): Promise<User | null> {
        const usuario = await this.prisma.usuario.findUnique({
            where: { id_usuario: id, dt_hr_exclusao: null, hash_empresa: data.hash_empresa }, select: {
                id_usuario: true,
                nome_usuario: true,
                email: true,
                hash_empresa: true,
                dt_hr_cadastro: true,
                dt_hr_alteracao: true
            }
        });
        return usuario as User | null;
    }

    async getAllUsers(data: UserData): Promise<Partial<User>[]> {
        const usuarios = await this.prisma.usuario.findMany({
            select: {
                id_usuario: true,
                nome_usuario: true,
                email: true,
                hash_empresa: true,
                dt_hr_cadastro: true,
                dt_hr_alteracao: true
            },
            where: { dt_hr_exclusao: null, hash_empresa: data.hash_empresa }
        });
        return usuarios;
    }

    async updateUser(id: number, data: UpdateUserData): Promise<Partial<User>> {
        try {
            const { hash_empresa, id_usuario, ...updateData } = data;
            console.log('Updating user with ID:', data);
            console.log('Update data:', updateData);
            const usuario = await this.prisma.usuario.update({
                where: { id_usuario: id, dt_hr_exclusao: null, hash_empresa: data.hash_empresa! },
                data: { ...updateData, dt_hr_alteracao: new Date() },
                select: {
                    id_usuario: true,
                    nome_usuario: true,
                    email: true,
                    hash_empresa: true,
                    dt_hr_cadastro: true,
                    dt_hr_alteracao: true
                }
            });
            return usuario;
        } catch (error) {
            throw new HttpException('An error occurred while updating the user', 404);
        }
    }

    async deleteUser(id: number, data: UserData): Promise<void> {
        await this.prisma.usuario.update({
            where: { id_usuario: id, hash_empresa: data.hash_empresa, dt_hr_exclusao: null },
            data: { dt_hr_exclusao: new Date() }
        });
    }

    async getUserByNameAndEmpresaId(nome: string, hash_empresa: string): Promise<any> {
        const usuario = await this.prisma.usuario.findFirst({
            where: { nome_usuario: nome, hash_empresa, dt_hr_exclusao: null }
        });
        if (!usuario) throw new HttpException('User not found', 404);
        return usuario;
    }
}