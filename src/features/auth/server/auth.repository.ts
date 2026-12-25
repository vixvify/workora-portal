import "server-only";
import type { WorkoraHttp } from "@/shared/lib/workora-http";
import type { GoogleCallback, LoginInput, RegisterInput } from "../auth";
import { AuthRoutes } from "../auth.routes";
import {
  AuthSessionSchema,
  AuthUserSchema,
  GoogleStartSchema,
} from "../auth.schema";
import type { AuthRepository } from "./auth.repository.port";

export class AuthRepositoryImpl implements AuthRepository {
  constructor(private readonly http: WorkoraHttp) {}

  register(input: RegisterInput) {
    return this.http.submit(AuthRoutes.api.register, input);
  }

  login(input: LoginInput) {
    return this.http.send(AuthRoutes.api.login, input, AuthSessionSchema);
  }

  findSessionUser(token: string) {
    return this.http.read(AuthRoutes.api.session, AuthUserSchema, undefined, token);
  }

  logout(token: string) {
    return this.http.submit(AuthRoutes.api.logout, undefined, token);
  }

  startGoogle(redirectUri: string) {
    return this.http.send(
      AuthRoutes.api.googleStart,
      { redirectUri },
      GoogleStartSchema,
    );
  }

  completeGoogle(
    input: GoogleCallback & { transaction: string; redirectUri: string },
  ) {
    return this.http.send(
      AuthRoutes.api.googleCallback,
      input,
      AuthSessionSchema,
    );
  }
}
