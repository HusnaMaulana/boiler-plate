// src/middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyAuthToken } from "@/lib/jwt";

const AUTH_PREFIX = "/auth";
const LOGOUT_PATH = "/auth/logout";
const PROTECTED_PREFIXES = ["/dashboard"];

export async function middleware(request: NextRequest) {
	const { pathname, origin } = request.nextUrl;
	const token = request.cookies.get("auth_token")?.value;

	const isAuthRoute =
		pathname === AUTH_PREFIX || pathname.startsWith(`${AUTH_PREFIX}/`);
	const isLogout = pathname === LOGOUT_PATH;
	const isProtectedRoute = PROTECTED_PREFIXES.some(
		(p) => pathname === p || pathname.startsWith(`${p}/`)
	);

	const valid = token
		? await verifyAuthToken(token)
				.then(() => true)
				.catch(() => false)
		: false;

	// redirect root
	if (pathname === "/") {
		return NextResponse.redirect(
			new URL(valid ? "/dashboard" : "/auth/login", origin),
			303
		);
	}

	// ⛔ penting: izinkan /auth/logout (GET/POST) lewat ke route handler
	if (isLogout) {
		return NextResponse.next();
	}

	// sudah login: jangan boleh ke /auth/* (kecuali /auth/logout di atas)
	if (valid && isAuthRoute) {
		return NextResponse.redirect(new URL("/dashboard", origin), 303);
	}

	// belum login: blokir route protected
	if (!valid && isProtectedRoute) {
		const url = new URL("/auth/login", origin);
		url.searchParams.set("next", pathname);
		return NextResponse.redirect(url, 303);
	}

	return NextResponse.next();
}

export const config = {
	matcher: [
		"/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\.(?:png|jpg|jpeg|svg|gif|ico|css|js)).*)",
	],
};
