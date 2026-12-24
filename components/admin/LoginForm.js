"use client";

import { useActionState } from "react";
import Field from "@/components/Field";
import Button from "@/components/Button";
import { login } from "@/app/admin/actions";

export default function LoginForm() {
  // "action" seedha server function ko jaata hai (app/admin/actions.js ka login).
  // Yahan onSubmit nahi use kiya, kyunki page load hone se pehle submit ho to password URL mein dikh jaata.
  const [result, action, sending] = useActionState(login, null);

  return (
    <form action={action} className="max-w-md mx-auto bg-surface-low border border-outline-variant rounded p-6 md:p-10 flex flex-col gap-6">
      <h1 className="font-display text-headline-lg">Admin login</h1>
      <Field label="Password" name="password" type="password" error={result?.message} autoComplete="current-password" required />
      <Button type="submit" disabled={sending} className="disabled:opacity-60">
        {sending ? "Checking…" : "Log in"}
      </Button>
    </form>
  );
}
