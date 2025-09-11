// src/app/api/auth/login/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { signAuthToken } from "@/lib/jwt";
import { authService } from "@/lib/authService";

type LoginBody = { email?: string; password?: string; next?: string };

export async function POST(request: Request) {
	const contentType = request.headers.get("content-type") || "";
	let email = "",
		password = "",
		next = "/dashboard";

	if (contentType.includes("application/json")) {
		const body: LoginBody = await request.json();
		email = String(body.email ?? "");
		password = String(body.password ?? "");
		next = String(body.next ?? next);
	} else {
		const form = await request.formData();
		email = String(form.get("email") ?? "");
		password = String(form.get("password") ?? "");
		next = String(form.get("next") ?? next);
	}

	try {
		const { user } = await authService.login({ email, password });

		const token = await signAuthToken({
			sub: user.id,
			email: user.email,
			role: user.role,
		});

		const store = await cookies();
		store.set("auth_token", token, {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "lax",
			path: "/",
			maxAge: 60 * 60 * 24 * 7,
		});

		return NextResponse.redirect(new URL(next, request.url));
	} catch (e: unknown) {
		const message = e instanceof Error ? e.message : "Login failed";
		return NextResponse.json({ error: message }, { status: 401 });
	}
}
