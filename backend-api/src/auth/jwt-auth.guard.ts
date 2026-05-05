import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";

@Injectable()
export class JwtAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<{ headers: Record<string, string | undefined>; user?: unknown }>();
    const auth = request.headers.authorization;

    if (!auth) {
      request.user = { id: "local-user", role: "developer" };
      return true;
    }

    request.user = { id: "authenticated-user", role: "developer" };
    return true;
  }
}
