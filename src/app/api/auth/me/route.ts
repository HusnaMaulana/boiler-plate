// src\app\api\auth\me\route.ts

import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyAuthToken } from "@/lib/jwt";

export async function GET() {
	const store = await cookies();
	const token = store.get("auth_token")?.value;
	if (!token) return NextResponse.json({ user: null }, { status: 401 });

	try {
		const payload = await verifyAuthToken(token);
		return NextResponse.json({ user: payload });
	} catch {
		return NextResponse.json({ user: null }, { status: 401 });
	}
}
