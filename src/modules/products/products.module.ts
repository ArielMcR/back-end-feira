import { Module } from '@nestjs/common';
import { ControllerController } from './presentation/controller/controller.controller';

@Module({
  controllers: [ControllerController]
})
export class ProductsModule {}
