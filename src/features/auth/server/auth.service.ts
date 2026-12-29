import "server-only";
import { createServiceRequest } from "@/shared/lib/service-request";
import { handleAuthError } from "./auth.errors";
import { isWorkoraHttpError } from "@/shared/errors/workora.error";
import { AUTH_MESSAGES, AUTH_NOTICES } from "../auth.constants";
import type { GoogleCallback, LoginInput, RegisterInput } from "../auth";
import {
  GoogleAuthorizationSchema,
  GoogleCallbackRequestSchema,
} from "../auth.schema";
import type { AuthRepository } from "./auth.repository.port";

const request = createServiceRequest(handleAuthError);

export class AuthService {
  constructor(private readonly repository: AuthRepository) {}

  register(input: RegisterInput) {
    return request(AUTH_MESSAGES.submit.registerFailed, () =>
      this.repository.register(input),
    );
  }

  login(input: LoginInput) {
    return request(AUTH_MESSAGES.submit.loginFailed, () =>
      this.repository.login(input),
    );
  }

  getSessionUser(token: string) {
    return request(
      AUTH_MESSAGES.submit.loginFailed,
      () => this.repository.findSessionUser(token),
      (error) => isWorkoraHttpError(error, 401),
    );
  }

  logout(token: string) {
    return request(
      AUTH_NOTICES["logout-failed"],
      () => this.repository.logout(token),
      (error) => isWorkoraHttpError(error, 401),
    );
  }

  startGoogle(redirectUri: string) {
    return request(AUTH_NOTICES["google-failed"], async () => {
      const start = await this.repository.startGoogle(redirectUri);
      const authorization = GoogleAuthorizationSchema(redirectUri).parse(
        start.authorizationUrl,
      );
      return { ...authorization, transaction: start.transaction };
    });
  }

  completeGoogle(
    input: GoogleCallback,
    flow: { transaction: string; state: string },
    redirectUri: string,
  ) {
    const payload = GoogleCallbackRequestSchema(flow.state).parse({
      ...input,
      transaction: flow.transaction,
      redirectUri,
    });
    return request(AUTH_NOTICES["google-failed"], () =>
      this.repository.completeGoogle(payload),
    );
  }
}
