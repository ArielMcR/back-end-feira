import { Inject, Injectable } from "@nestjs/common";
import type { ProductRepository } from "../domain/product.repository";
import { Product } from "../domain/product.entity";

@Injectable()
export class FindAllProductUseCase {
    constructor(
        @Inject("ProductRepository")
        private readonly productRepository: ProductRepository
    ) { }
    async execute(): Promise<Product[]> {
        try {
            return await this.productRepository.findAll();
        } catch (error) {
            console.error("Error in FindAllProductUseCase:", error);
            throw error;
        }
    }
}