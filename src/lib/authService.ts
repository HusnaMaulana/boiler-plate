import { DEMO_USER } from "./mock/user";

export type AuthUser = {
	id: string;
	name: string;
	email: string;
	role: "USER" | "ADMIN";
};
export type LoginInput = { email: string; password: string };
export type RegisterInput = { name: string; email: string; password: string };
export type AuthResult = { user: AuthUser };

const isMock = process.env.USE_MOCK_AUTH === "true";

export const authService = {
	async login({ email, password }: LoginInput): Promise<AuthResult> {
		if (isMock) {
			if (email === DEMO_USER.email && password === DEMO_USER.password) {
				const user: AuthUser = {
					id: DEMO_USER.id,
					name: DEMO_USER.name,
					email: DEMO_USER.email,
					role: DEMO_USER.role,
				};
				return { user };
			}
			throw new Error("Invalid credentials");
		}
		throw new Error("Real login API not implemented");
	},

	async register({
		name,
		email,
		password,
	}: RegisterInput): Promise<AuthResult> {
		if (isMock) {
			// password tidak dipakai pada mock, gunakan void agar tak dianggap unused
			void password;

			const user: AuthUser = {
				id: "user_mock_new",
				name,
				email,
				role: "USER",
			};
			return { user };
		}
		throw new Error("Real register API not implemented");
	},
};
