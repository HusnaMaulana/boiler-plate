// src\app\auth\logout\route.tsx
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(request: Request) {
	const store = await cookies();
	store.delete("auth_token");
	return NextResponse.redirect(new URL("/auth/login", request.url));
}

export async function GET(request: Request) {
	const store = await cookies();
	store.delete("auth_token");
	return NextResponse.redirect(new URL("/auth/login", request.url));
}
