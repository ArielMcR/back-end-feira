import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from '../users/users.module';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { ApiExceptionFilter } from '../common/filters/exception.filters';
import { BcryptModule } from '../bcrypt/bcrypt.module';
import { AuthModule } from '../auth/auth.module';
import { JwtAuthGuard } from '../auth/infra/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/infra/guards/roles.guard';
import { InjectUserBodyInterceptor } from '../common/presentation/interceptors/inject-user-body.interceptor';

@Module({
  imports: [UsersModule, BcryptModule, AuthModule],
  controllers: [AppController],
  providers: [AppService, {
    provide: APP_FILTER,
    useClass: ApiExceptionFilter
  },
    {
      provide: APP_INTERCEPTOR,
      useClass: InjectUserBodyInterceptor
    }
  ],
})
export class AppModule { }
