import "server-only";
import { WorkoraHttpError, type WorkoraHttp } from "@/shared/lib/workora-http";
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

  async findSessionUser(token: string) {
    try {
      return await this.http.read(
        AuthRoutes.api.session,
        AuthUserSchema,
        undefined,
        token,
      );
    } catch (error) {
      if (error instanceof WorkoraHttpError && error.status === 401)
        return undefined;
      throw error;
    }
  }

  async logout(token: string) {
    try {
      await this.http.submit(AuthRoutes.api.logout, undefined, token);
    } catch (error) {
      if (error instanceof WorkoraHttpError && error.status === 401) return;
      throw error;
    }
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
