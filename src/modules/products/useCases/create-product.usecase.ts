import { Inject, Injectable } from "@nestjs/common";
import type { ProductRepository } from "../domain/product.repository";
import { CreateProductDTO } from "../presentation/dto/create-product.dto";
import { ProductData } from "../domain/data/product.data";
import { Product } from "../domain/product.entity";

@Injectable()
export class CreateProductUseCase {
    constructor(@Inject("ProductRepository")
    private readonly productRepository: ProductRepository) { }

    async execute(data: CreateProductDTO): Promise<Product> {
        try {
            const createData: ProductData = {
                hash_empresa: data.hash_empresa,
                nome_produto: data.nome_produto,
                vr_custo: data.vr_custo,
                vr_venda: data.vr_venda,
                status_ativo: true
            };
            return await this.productRepository.create(createData);
        } catch (error) {
            console.error("Error in CreateProductUseCase:", error);
            throw error;
        }
    }
}