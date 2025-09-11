// src\app\auth\page.tsx
import { redirect } from "next/navigation";

export default function AuthIndexPage() {
	// RSC: panggil redirect di dalam komponen
	redirect("/auth/login");
}
