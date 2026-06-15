"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { AuthState } from "@/app/(auth)/actions";

type AuthAction = (prev: AuthState, formData: FormData) => Promise<AuthState>;

interface AuthFormProps {
  mode: "login" | "register";
  action: AuthAction;
  initialError?: string | null;
}

const COPY = {
  login: {
    title: "Anmelden",
    submit: "Anmelden",
    switchText: "Noch kein Konto?",
    switchHref: "/register",
    switchLabel: "Registrieren",
  },
  register: {
    title: "Konto erstellen",
    submit: "Registrieren",
    switchText: "Bereits registriert?",
    switchHref: "/login",
    switchLabel: "Anmelden",
  },
} as const;

export function AuthForm({ mode, action, initialError = null }: AuthFormProps) {
  const [state, formAction, pending] = useActionState<AuthState, FormData>(
    action,
    { error: initialError },
  );
  const copy = COPY[mode];

  return (
    <div className="w-full max-w-sm rounded-2xl border border-black/10 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-neutral-900">
      <h1 className="mb-6 text-2xl font-semibold">{copy.title}</h1>

      <form action={formAction} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium">E-Mail</span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            className="rounded-lg border border-black/15 px-3 py-2 outline-none focus:border-emerald-500 dark:border-white/15 dark:bg-neutral-800"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium">Passwort</span>
          <input
            type="password"
            name="password"
            required
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            className="rounded-lg border border-black/15 px-3 py-2 outline-none focus:border-emerald-500 dark:border-white/15 dark:bg-neutral-800"
          />
        </label>

        {state.error && (
          <p role="alert" className="text-sm text-red-600">
            {state.error}
          </p>
        )}

        {state.message && (
          <p
            role="status"
            className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
          >
            {state.message}
          </p>
        )}

        <button
          type="submit"
          disabled={pending || Boolean(state.message)}
          className="mt-2 rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white transition hover:bg-emerald-700 disabled:opacity-60"
        >
          {pending ? "Bitte warten…" : copy.submit}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-black/60 dark:text-white/60">
        {copy.switchText}{" "}
        <Link href={copy.switchHref} className="font-medium text-emerald-600 hover:underline">
          {copy.switchLabel}
        </Link>
      </p>
    </div>
  );
}
