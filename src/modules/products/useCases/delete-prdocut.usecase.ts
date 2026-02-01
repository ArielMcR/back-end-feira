import { Inject, Injectable } from "@nestjs/common";
import type { ProductRepository } from "../domain/product.repository";

@Injectable()
export class DeleteProductUseCase {
    constructor(
        @Inject("ProductRepository")
        private readonly productRepository: ProductRepository
    ) { }
    async execute(id_produto: number): Promise<void> {
        try {
            await this.productRepository.delete(id_produto);
        } catch (error) {
            console.error("Error in DeleteProductUseCase:", error);
            throw error;
        }
    }
}