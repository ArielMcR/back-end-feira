import { PartialType } from "@nestjs/mapped-types";
import { CreateProductDTO } from "./create-product.dto";
import { IsOptional } from "class-validator";

export class UpdateProductDTO extends CreateProductDTO {
    @IsOptional()
    status_ativo: boolean;
}