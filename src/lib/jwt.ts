import { SignJWT, jwtVerify, type JWTPayload } from "jose";

const secret = () => {
	const s = process.env.AUTH_SECRET;
	if (!s) throw new Error("AUTH_SECRET is not set");
	return new TextEncoder().encode(s);
};

export type AuthPayload = JWTPayload & {
	sub: string; // user id
	email: string;
	role: "USER" | "ADMIN";
};

export async function signAuthToken(payload: AuthPayload) {
	return new SignJWT(payload)
		.setProtectedHeader({ alg: "HS256" })
		.setIssuedAt()
		.setExpirationTime("7d")
		.sign(secret());
}

export async function verifyAuthToken(token: string) {
	const { payload } = await jwtVerify(token, secret());
	return payload as AuthPayload;
}
