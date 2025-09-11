// Tempatkan logic asli di sini (DB / fetch ke service eksternal)
// Semua function async → selalu pakai await di dalamnya.
export async function login(email: string, password: string) {
	// contoh IO: await fetch / await prisma / await bcrypt.compare
	await new Promise((r) => setTimeout(r, 200)); // simulasi latensi
	if (email === "admin@demo.com" && password === "secret123") {
		return { token: "dummy_token_login" };
	}
	throw new Error("Invalid credentials");
}

export async function registerUser(
	name: string,
	email: string,
	password: string
) {
	void name;
	void email;
	void password;
	// TODO: implement when real backend is ready
}
