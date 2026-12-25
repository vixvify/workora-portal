import "server-only";
import { isWorkoraHttpError } from "@/shared/errors/workora.error";
import { AUTH_MESSAGES, AUTH_NOTICES } from "../auth.constants";
import type { GoogleCallback, LoginInput, RegisterInput } from "../auth";
import { GoogleAuthorizationSchema, GoogleCallbackRequestSchema } from "../auth.schema";
import { handleAuthError } from "./auth.errors";
import type { AuthRepository } from "./auth.repository.port";

export class AuthService {
  constructor(private readonly repository: AuthRepository) {}

  async register(input: RegisterInput) {
    try {
      await this.repository.register(input);
    } catch (error) {
      return handleAuthError(error, AUTH_MESSAGES.submit.registerFailed);
    }
  }

  async login(input: LoginInput) {
    try {
      return await this.repository.login(input);
    } catch (error) {
      return handleAuthError(error, AUTH_MESSAGES.submit.loginFailed);
    }
  }

  async getSessionUser(token: string) {
    try {
      return await this.repository.findSessionUser(token);
    } catch (error) {
      if (isWorkoraHttpError(error, 401)) return undefined;
      return handleAuthError(error, AUTH_MESSAGES.submit.loginFailed);
    }
  }

  async logout(token: string) {
    try {
      await this.repository.logout(token);
    } catch (error) {
      if (!isWorkoraHttpError(error, 401))
        return handleAuthError(error, AUTH_NOTICES["logout-failed"]);
    }
  }

  async startGoogle(redirectUri: string) {
    try {
      const start = await this.repository.startGoogle(redirectUri);
      const authorization = GoogleAuthorizationSchema(redirectUri).parse(start.authorizationUrl);
      return { ...authorization, transaction: start.transaction };
    } catch (error) {
      return handleAuthError(error, AUTH_NOTICES["google-failed"]);
    }
  }

  async completeGoogle(
    input: GoogleCallback,
    flow: { transaction: string; state: string },
    redirectUri: string,
  ) {
    const request = GoogleCallbackRequestSchema(flow.state).parse({
      ...input,
      transaction: flow.transaction,
      redirectUri,
    });
    try {
      return await this.repository.completeGoogle(request);
    } catch (error) {
      return handleAuthError(error, AUTH_NOTICES["google-failed"]);
    }
  }
}
