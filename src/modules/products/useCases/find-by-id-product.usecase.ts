import { Inject, Injectable } from "@nestjs/common";
import type { ProductRepository } from "../domain/product.repository";
import { Product } from "../domain/product.entity";

@Injectable()
export class FindByIdProductUseCase {
    constructor(
        @Inject("ProductRepository")
        private readonly productRepository: ProductRepository
    ) { }
    async execute(id_produto: number): Promise<Product | null> {
        try {
            const produto = await this.productRepository.findById(id_produto);
            return produto;
        } catch (error) {
            console.error("Error in FindByIdProductUseCase:", error);
            throw error;
        }
    }
}