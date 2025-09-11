// src\components\Header\TopHeader.tsx
"use client";

import { TextInput, Avatar, ActionIcon } from "@mantine/core";
import { IconSearch, IconAdjustmentsHorizontal } from "@tabler/icons-react";
import classes from "./TopHeader.module.css";

export default function TopHeader() {
	return (
		<header className={classes.header}>
			<div className={classes.inner}>
				{/* kiri: tombol dummy (mis. open sidebar/settings) */}
				<ActionIcon
					variant="transparent"
					type="button"
					aria-label="Menu"
					className={classes.leftBtn}>
					{/* <IconAdjustmentsHorizontal size={20} /> */}
				</ActionIcon>

				{/* tengah: search */}
				<div className={classes.center}>
					<TextInput
						placeholder="Search"
						radius="xl"
						size="md"
						className={classes.search}
						leftSection={<IconSearch size={16} />}
					/>
				</div>

				{/* kanan: avatar inisial */}
				<div className={classes.right}>
					<Avatar radius="xl" className={classes.avatar}>
						H
					</Avatar>
				</div>
			</div>
		</header>
	);
}
