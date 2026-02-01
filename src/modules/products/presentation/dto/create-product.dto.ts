import { IsNotEmpty, IsOptional } from "class-validator";

export class CreateProductDTO {
    @IsNotEmpty({ message: "O campo hash_empresa é obrigatório" })
    hash_empresa: string;
    @IsNotEmpty({ message: "O campo nome_produto é obrigatório" })
    nome_produto: string;
    @IsOptional()
    vr_custo: number;
    @IsNotEmpty({ message: "O campo vr_venda é obrigatório" })
    vr_venda: number;
}