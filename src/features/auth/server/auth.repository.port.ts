import type {
  AuthSession,
  AuthUser,
  GoogleCallback,
  GoogleStart,
  LoginInput,
  RegisterInput,
} from "../auth";

export interface AuthRepository {
  register(input: RegisterInput): Promise<void>;
  login(input: LoginInput): Promise<AuthSession>;
  findSessionUser(token: string): Promise<AuthUser | undefined>;
  logout(token: string): Promise<void>;
  startGoogle(redirectUri: string): Promise<GoogleStart>;
  completeGoogle(
    input: GoogleCallback & { transaction: string; redirectUri: string },
  ): Promise<AuthSession>;
}
