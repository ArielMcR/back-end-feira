import { Default } from "src/modules/common/domain/default/default.domain";
export class Product extends Default {
    id_produto: number;
    hash_empresa: string;
    nome_produto: string;
    vr_custo: number;
    vr_venda: number
    status_ativo: boolean;
}