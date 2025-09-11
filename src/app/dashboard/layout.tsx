// src\app\dashboard\layout.tsx
import Navbar from "@/components/Navbar/Navbar";
import TopHeader from "@/components/Header/TopHeader";

export default function DashboardLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className="flex min-h-screen">
			<Navbar />

			<div className="flex flex-1 flex-col bg-[var(--mantine-color-blue-1)]">
				<TopHeader />
				<div className="m-4 flex-1 rounded-md border-2 border-blue-400 bg-white p-4">
					{children}
				</div>
			</div>
		</div>
	);
}
