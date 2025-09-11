// src\components\Navbar\Navbar.tsx
"use client";

import { useCallback, ComponentType } from "react";
import {
	IconCalendarStats,
	IconDeviceDesktopAnalytics,
	IconFingerprint,
	IconGauge,
	IconHome2,
	IconLogout,
	IconSettings,
	IconSwitchHorizontal,
	IconUser,
	IconProps,
} from "@tabler/icons-react";
import { Center, Stack, Tooltip, UnstyledButton } from "@mantine/core";
import { MantineLogo } from "@mantinex/mantine-logo";
import { usePathname, useRouter } from "next/navigation";
import classes from "./Navbar.module.css";
type IconType = ComponentType<IconProps>;

interface NavbarLinkProps {
	icon: IconType;
	label: string;
	active?: boolean;
	onClick?: () => void;
}

function NavbarLink({ icon: Icon, label, active, onClick }: NavbarLinkProps) {
	return (
		<Tooltip label={label} position="right" transitionProps={{ duration: 0 }}>
			<UnstyledButton
				onClick={onClick}
				type="button"
				className={classes.link}
				data-active={active || undefined}
				aria-label={label}>
				<Icon size={20} stroke={1.5} />
			</UnstyledButton>
		</Tooltip>
	);
}

const navItems: Array<{ icon: IconType; label: string; href?: string }> = [
	{ icon: IconHome2, label: "Home", href: "/dashboard" },
	{ icon: IconGauge, label: "Dashboard", href: "/dashboard/overview" },
	{
		icon: IconDeviceDesktopAnalytics,
		label: "Analytics",
		href: "/dashboard/analytics",
	},
	{ icon: IconCalendarStats, label: "Releases", href: "/dashboard/releases" },
	{ icon: IconUser, label: "Account", href: "/dashboard/account" },
	{ icon: IconFingerprint, label: "Security", href: "/dashboard/security" },
	{ icon: IconSettings, label: "Settings", href: "/dashboard/settings" },
];

export default function Navbar() {
	const pathname = usePathname();
	const router = useRouter();

	const isActive = useCallback(
		(href?: string) =>
			href ? pathname === href || pathname.startsWith(href + "/") : false,
		[pathname]
	);

	const handleLogout = async () => {
		await fetch("/auth/logout", { method: "POST" });
		router.replace("/auth/login");
		window.location.href = "/auth/logout";
	};

	return (
		<nav className={classes.navbar}>
			<Center>
				<MantineLogo type="mark" inverted size={30} />
			</Center>

			<div className={classes.navbarMain}>
				<Stack justify="center" gap={0}>
					{navItems.map((link) => (
						<NavbarLink
							key={link.label}
							icon={link.icon}
							label={link.label}
							active={isActive(link.href)}
							onClick={() => link.href && router.push(link.href)}
						/>
					))}
				</Stack>
			</div>

			<Stack justify="center" gap={0}>
				<NavbarLink
					icon={IconSwitchHorizontal}
					label="Change account"
					onClick={() => router.push("/dashboard/account")}
				/>
				<NavbarLink icon={IconLogout} label="Logout" onClick={handleLogout} />
			</Stack>
		</nav>
	);
}
