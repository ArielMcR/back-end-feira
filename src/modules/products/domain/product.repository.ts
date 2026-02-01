import { ProductData } from "./data/product.data";
import { Product } from "./product.entity";

export interface ProductRepository {
    findById(id_produto: number): Promise<Product | null>;
    findAll(): Promise<Product[]>;
    create(data: ProductData): Promise<Product>;
    update(id_produto: number, data: ProductData): Promise<Product>;
    delete(id_produto: number): Promise<void>;
}