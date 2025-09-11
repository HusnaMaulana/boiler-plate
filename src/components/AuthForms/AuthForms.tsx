"use client";

import {
	Anchor,
	Button,
	Checkbox,
	Paper,
	PasswordInput,
	Text,
	TextInput,
	Title,
	PaperProps,
} from "@mantine/core";
import { useFormStatus } from "react-dom";
import { ReactNode } from "react";
import classes from "./AuthForms.module.css";

type FormAction = string | ((formData: FormData) => void | Promise<void>);

type Props = Omit<PaperProps, "children"> & {
	/** URL API (string) atau Server Action (function) */
	action?: FormAction;
	/** field tambahan (hidden input, dsb.) */
	extraFields?: ReactNode;
	/** link opsional di bawah tombol (mis. forgot password) */
	secondaryLink?: ReactNode;
};

function SubmitButton({ children }: { children: React.ReactNode }) {
	const { pending } = useFormStatus();
	return (
		<Button
			type="submit"
			fullWidth
			mt="xl"
			size="md"
			radius="md"
			loading={pending}
			disabled={pending}>
			{children}
		</Button>
	);
}

export default function AuthForm({
	action,
	extraFields,
	secondaryLink,
	...paperProps
}: Props) {
	// jika action string → <form action="..." method="post">
	// jika function (server action) → <form action={fn}>
	const formAttrs =
		typeof action === "string"
			? { action, method: "post" as const }
			: action
			? ({ action } as const)
			: ({} as const);

	return (
		<div className={classes.wrapper}>
			<Paper className={classes.form} radius={0} withBorder {...paperProps}>
				<Title order={1} className={classes.title}>
					Login
				</Title>

				<form {...formAttrs}>
					<TextInput
						name="email"
						label="Email address"
						placeholder="hello@gmail.com"
						size="md"
						radius="md"
						required
					/>
					<PasswordInput
						name="password"
						label="Password"
						placeholder="Your password"
						mt="md"
						size="md"
						radius="md"
						required
						minLength={6}
					/>
					<Checkbox
						name="remember"
						value="on"
						label="Keep me logged in"
						mt="xl"
						size="md"
					/>

					{/* hidden/extra fields, mis. next */}
					{extraFields}

					<SubmitButton>Login</SubmitButton>

					{secondaryLink && (
						<Text ta="center" mt="md">
							<Anchor component="span" fw={500}>
								{secondaryLink}
							</Anchor>
						</Text>
					)}
				</form>
			</Paper>
		</div>
	);
}
