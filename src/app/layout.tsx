import type { Metadata } from "next";
import { ColorSchemeScript } from "@mantine/core";
import "@mantine/core/styles.css";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
	title: "Boilerplate",
	description: "Next.js + Mantine",
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		// suppressHydrationWarning mencegah warning jika atribut diubah oleh script awal
		<html lang="en" suppressHydrationWarning>
			<head>
				{/* Pastikan default sama dengan Provider */}
				<ColorSchemeScript defaultColorScheme="light" />
			</head>
			<body>
				<Providers>{children}</Providers>
			</body>
		</html>
	);
}
