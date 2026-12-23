import "server-only";
import type { GoogleCallback, LoginInput, RegisterInput } from "../auth";
import { AuthTokenSchema } from "../auth.schema";
import type { AuthRepository } from "./auth.repository.port";

export class AuthService {
  constructor(private readonly authRepository: AuthRepository) {}

  register(input: RegisterInput) {
    return this.authRepository.register(input);
  }

  login(input: LoginInput) {
    return this.authRepository.login(input);
  }

  getSessionUser(token: string) {
    return this.authRepository.findSessionUser(token);
  }

  logout(token: string) {
    return this.authRepository.logout(token);
  }

  async startGoogle(redirectUri: string) {
    const start = await this.authRepository.startGoogle(redirectUri);
    const url = new URL(start.authorizationUrl);
    const state = AuthTokenSchema.parse(url.searchParams.get("state"));

    if (
      url.origin !== "https://accounts.google.com" ||
      url.username ||
      url.password ||
      url.hash ||
      url.pathname !== "/o/oauth2/v2/auth" ||
      url.searchParams.get("response_type") !== "code" ||
      url.searchParams.get("redirect_uri") !== redirectUri ||
      url.searchParams.get("code_challenge_method") !== "S256" ||
      !url.searchParams.get("code_challenge")
    ) {
      throw new Error(
        "Workora API returned an invalid Google authorization URL",
      );
    }

    return {
      authorizationUrl: url.href,
      transaction: start.transaction,
      state,
    };
  }

  completeGoogle(
    input: GoogleCallback,
    flow: { transaction: string; state: string },
    redirectUri: string,
  ) {
    if (input.state !== flow.state) throw new Error("Invalid OAuth state");
    return this.authRepository.completeGoogle({
      ...input,
      transaction: flow.transaction,
      redirectUri,
    });
  }
}
