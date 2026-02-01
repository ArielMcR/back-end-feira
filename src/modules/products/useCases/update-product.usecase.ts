import { Inject, Injectable } from "@nestjs/common";
import type { ProductRepository } from "../domain/product.repository";
import { UpdateProductDTO } from "../presentation/dto/update-product.dto";
import { Product } from "../domain/product.entity";

@Injectable()
export class UpdateProductUseCase {
    constructor(
        @Inject("ProductRepository")
        private readonly productRepository: ProductRepository
    ) { }
    async execute(id_produto: number, data: UpdateProductDTO): Promise<Product> {
        try {
            const updateProduct = {
                hash_empresa: data.hash_empresa,
                nome_produto: data.nome_produto,
                vr_custo: data.vr_custo,
                vr_venda: data.vr_venda,
                status_ativo: data.status_ativo,
            };
            return await this.productRepository.update(id_produto, updateProduct);
        } catch (error) {
            console.error("Error in UpdateProductUseCase:", error);
            throw error;
        }
    }
}