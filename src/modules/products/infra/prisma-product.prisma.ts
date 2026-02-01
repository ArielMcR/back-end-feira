import { Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common";
import { ProductRepository } from "../domain/product.repository";
import { PrismaService } from "src/modules/prisma/prisma.service";
import { Product } from "../domain/product.entity";
import { ProductData } from "../domain/data/product.data";

@Injectable()
export class PrismaProductRepository implements ProductRepository {
    constructor(private readonly prisma: PrismaService) { }

    async findById(id_produto: number): Promise<Product> {
        try {
            const product = await this.prisma.produto.findUnique({
                where: { id_produto },
            });
            return product as unknown as Product;
        } catch (error) {
            console.error("Error finding product by ID:", error);
            throw new NotFoundException("Product not found");
        }
    }

    async findAll(): Promise<Product[]> {
        try {
            const products = await this.prisma.produto.findMany();
            return products as unknown as Product[];
        } catch (error) {
            console.error("Error finding all products:", error);
            throw new InternalServerErrorException("Failed to retrieve products");
        }

    }

    async create(data: ProductData): Promise<Product> {
        try {
            const product = await this.prisma.produto.create({ data });
            return product as unknown as Product;
        } catch (error) {
            console.error("Error creating product:", error);
            throw new InternalServerErrorException("Failed to create product");
        }
    }

    async update(id_produto: number, data: ProductData): Promise<Product> {
        try {
            const product = await this.prisma.produto.update({
                where: { id_produto },
                data,
            });
            return product as unknown as Product;
        } catch (error) {
            console.error("Error updating product:", error);
            throw new InternalServerErrorException("Failed to update product");
        }
    }

    async delete(id_produto: number): Promise<void> {
        try {
            await this.prisma.produto.update({
                data: { dt_hr_exclusao: new Date() },
                where: { id_produto }
            });
        } catch (error) {
            console.error("Error deleting product:", error);
            throw new InternalServerErrorException("Failed to delete product");
        }
    }
}