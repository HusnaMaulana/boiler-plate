import { redirect } from "next/navigation";

export default function HomePage() {
	// otomatis redirect ke /auth/login
	redirect("/auth/login");
}
