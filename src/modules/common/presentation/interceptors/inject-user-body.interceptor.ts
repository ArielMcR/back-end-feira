import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";

@Injectable()
export class InjectUserBodyInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler) {
        const request = context.switchToHttp().getRequest();
        if (!request.user) {
            return next.handle();
        }
        request.body = { ...request.body, empresaId: request.user.empresaId, usuarioId: request.user.id, unidadeId: request.user.unidadeId };
        return next.handle();
    }
}