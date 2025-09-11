// src/app/auth/login/page.tsx
import AuthForm from "@/components/AuthForms/AuthForms";

type SP = Record<string, string | string[] | undefined>;

export default async function LoginPage({
	searchParams,
}: {
	searchParams?: Promise<SP>;
}) {
	const sp = await searchParams;
	const rawNext = sp?.next;
	const next = (Array.isArray(rawNext) ? rawNext[0] : rawNext) ?? "/dashboard";

	const rawErr = sp?.error;
	const err = Array.isArray(rawErr) ? rawErr[0] : rawErr;
	const errorMessage = err ? decodeURIComponent(err) : "";

	return (
		// biarkan penuh – jangan center di sini
		<main className="min-h-screen">
			{errorMessage && (
				<p className="m-4 rounded-md bg-red-50 p-3 text-sm text-red-700 inline-block">
					{errorMessage}
				</p>
			)}
			<AuthForm
				action="/api/auth/login"
				extraFields={<input type="hidden" name="next" value={next} />}
			/>
		</main>
	);
}
